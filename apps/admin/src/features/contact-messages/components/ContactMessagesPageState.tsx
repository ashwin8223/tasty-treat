import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { PageHeading } from "@/components/ui/PageHeading";

type ContactMessagesPageStateProps =
  | {
      status: "loading";
    }
  | {
      status: "error";
      errorMessage: string;
      onRetry: () => void;
    };

export function ContactMessagesPageState(props: ContactMessagesPageStateProps) {
  return (
    <div>
      <PageHeading
        title="Contact messages"
        description="Review customer enquiries and messages received through your website."
      />

      {props.status === "loading" && (
        <div
          className="flex min-h-80 items-center justify-center rounded-xl border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <LoadingSpinner size="lg" label="Loading contact messages..." />
        </div>
      )}

      {props.status === "error" && (
        <div
          role="alert"
          className="rounded-xl border p-6 text-center"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <p className="mb-3 text-sm font-semibold">
            Unable to load contact messages
          </p>

          <p
            className="mb-4 text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            {props.errorMessage}
          </p>

          <button
            className="rounded-lg px-4 py-2 text-xs font-bold text-white"
            style={{ background: "var(--accent)" }}
            onClick={props.onRetry}
            type="button"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}
