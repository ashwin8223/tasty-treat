import { createClient } from "../../data/supabase-client";

const supabase = createClient();

interface UpdateReservationTablesInput {
  reservationId: number;
  currentTableIds: number[];
  selectedTableIds: number[];
}

export async function updateReservationTables({
  reservationId,
  currentTableIds,
  selectedTableIds,
}: UpdateReservationTablesInput): Promise<void> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("You must be signed in to manage table assignments.");
  }

  const { data: roleRecord, error: roleError } = await supabase
    .from("userRoles")
    .select("role")
    .eq("user_id", user.id)
    .maybeSingle();

  if (roleError) {
    throw new Error(roleError.message);
  }

  if (roleRecord?.role !== "admin") {
    throw new Error("Only Admin users can modify table assignments.");
  }

  const additions = selectedTableIds.filter(
    (id) => !currentTableIds.includes(id),
  );

  const removals = currentTableIds.filter(
    (id) => !selectedTableIds.includes(id),
  );

  if (additions.length > 0) {
    const { error } = await supabase.from("reservationTables").insert(
      additions.map((tableId) => ({
        reservationId,
        tableId,
      })),
    );

    if (error) {
      throw new Error(error.message);
    }
  }

  if (removals.length > 0) {
    const { error } = await supabase
      .from("reservationTables")
      .delete()
      .eq("reservationId", reservationId)
      .in("tableId", removals);

    if (error) {
      throw new Error(error.message);
    }
  }
}
