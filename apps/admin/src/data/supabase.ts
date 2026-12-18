import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@tasty-treat/database";

export const supabase = createClient<Database>(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_KEY!,
);
