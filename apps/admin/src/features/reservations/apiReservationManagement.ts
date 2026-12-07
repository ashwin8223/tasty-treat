import { createClient } from "@/data/supabase-client";

export async function getReservationManagementRole(): Promise<string | null> {
  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) return null;

  const { data, error } = await supabase
    .from("userRoles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) throw new Error(error.message);

  return data?.role ?? null;
}
