import { createBrowserClient } from "@supabase/ssr";

import type { Database } from "@tasty-treat/database";

export function createClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      "Missing Supabase configuration. Check NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_KEY.",
    );
  }

  return createBrowserClient<Database>(supabaseUrl, supabaseKey, {
    cookieOptions: {
      name: "tasty-treat-admin-auth",
    },
  });
}
