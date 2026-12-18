CREATE OR REPLACE FUNCTION public.consume_chatbot_quota(
    p_windows JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    v_window_count INTEGER;
    v_exceeded RECORD;
BEGIN
    IF jsonb_typeof(p_windows) <> 'array' THEN
        RAISE EXCEPTION 'Quota windows must be a JSON array.';
    END IF;

    SELECT COUNT(*)
    INTO v_window_count
    FROM jsonb_to_recordset(p_windows) AS w(
        scope_key TEXT,
        window_type TEXT,
        window_start TIMESTAMPTZ,
        quota_limit INTEGER,
        reason TEXT,
        retry_after_seconds INTEGER
    );

    IF v_window_count <> 3 THEN
        RAISE EXCEPTION 'Exactly three quota windows are required.';
    END IF;

    IF EXISTS (
        SELECT 1
        FROM jsonb_to_recordset(p_windows) AS w(
            scope_key TEXT,
            window_type TEXT,
            window_start TIMESTAMPTZ,
            quota_limit INTEGER,
            reason TEXT,
            retry_after_seconds INTEGER
        )
        WHERE w.scope_key IS NULL
           OR w.scope_key = ''
           OR w.window_type NOT IN ('daily', 'minute')
           OR w.window_start IS NULL
           OR w.quota_limit <= 0
           OR w.reason NOT IN (
               'global_daily',
               'identity_daily',
               'rate_limit'
           )
           OR w.retry_after_seconds < 0
    ) THEN
        RAISE EXCEPTION 'Invalid quota window configuration.';
    END IF;

    IF (
        SELECT COUNT(DISTINCT (w.scope_key, w.window_type, w.window_start))
        FROM jsonb_to_recordset(p_windows) AS w(
            scope_key TEXT,
            window_type TEXT,
            window_start TIMESTAMPTZ,
            quota_limit INTEGER,
            reason TEXT,
            retry_after_seconds INTEGER
        )
    ) <> 3 THEN
        RAISE EXCEPTION 'Duplicate quota windows are not allowed.';
    END IF;

    INSERT INTO public."chatbotUsage" (
        "scopeKey",
        "windowType",
        "windowStart"
    )
    SELECT
        w.scope_key,
        w.window_type,
        w.window_start
    FROM jsonb_to_recordset(p_windows) AS w(
        scope_key TEXT,
        window_type TEXT,
        window_start TIMESTAMPTZ,
        quota_limit INTEGER,
        reason TEXT,
        retry_after_seconds INTEGER
    )
    ORDER BY w.scope_key, w.window_type, w.window_start
    ON CONFLICT ("scopeKey", "windowType", "windowStart")
    DO NOTHING;

    PERFORM usage.id
    FROM public."chatbotUsage" AS usage
    INNER JOIN jsonb_to_recordset(p_windows) AS w(
        scope_key TEXT,
        window_type TEXT,
        window_start TIMESTAMPTZ,
        quota_limit INTEGER,
        reason TEXT,
        retry_after_seconds INTEGER
    )
        ON usage."scopeKey" = w.scope_key
       AND usage."windowType" = w.window_type
       AND usage."windowStart" = w.window_start
    ORDER BY
        usage."scopeKey",
        usage."windowType",
        usage."windowStart"
    FOR UPDATE OF usage;

    SELECT
        w.reason,
        w.retry_after_seconds
    INTO v_exceeded
    FROM public."chatbotUsage" AS usage
    INNER JOIN jsonb_to_recordset(p_windows) AS w(
        scope_key TEXT,
        window_type TEXT,
        window_start TIMESTAMPTZ,
        quota_limit INTEGER,
        reason TEXT,
        retry_after_seconds INTEGER
    )
        ON usage."scopeKey" = w.scope_key
       AND usage."windowType" = w.window_type
       AND usage."windowStart" = w.window_start
    WHERE usage."requestCount" >= w.quota_limit
    ORDER BY
        CASE w.reason
            WHEN 'global_daily' THEN 1
            WHEN 'identity_daily' THEN 2
            WHEN 'rate_limit' THEN 3
        END
    LIMIT 1;

    IF FOUND THEN
        RETURN jsonb_build_object(
            'allowed', false,
            'reason', v_exceeded.reason,
            'retryAfterSeconds', v_exceeded.retry_after_seconds
        );
    END IF;

    UPDATE public."chatbotUsage" AS usage
    SET "requestCount" = usage."requestCount" + 1
    FROM jsonb_to_recordset(p_windows) AS w(
        scope_key TEXT,
        window_type TEXT,
        window_start TIMESTAMPTZ,
        quota_limit INTEGER,
        reason TEXT,
        retry_after_seconds INTEGER
    )
    WHERE usage."scopeKey" = w.scope_key
      AND usage."windowType" = w.window_type
      AND usage."windowStart" = w.window_start;

    RETURN jsonb_build_object('allowed', true);
END;
$$;

REVOKE ALL ON FUNCTION public.consume_chatbot_quota(JSONB)
FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.consume_chatbot_quota(JSONB)
TO service_role;