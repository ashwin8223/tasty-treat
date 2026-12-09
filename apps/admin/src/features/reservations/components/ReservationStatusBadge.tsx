import type { ReservationStatus } from "../types";

type ReservationStatusBadgeProps = {
  status: ReservationStatus;
};

const styles: Record<ReservationStatus, string> = {
  Completed:
    "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
  Confirmed: "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200",
  Pending:
    "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200",
  Rejected: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-200",
  Cancelled: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-200",
  Unknown: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200",
};

export function ReservationStatusBadge({
  status,
}: ReservationStatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[9px] font-bold ${styles[status]}`}
    >
      <span className="h-1.25 w-1.25 rounded-full bg-current" />
      {status}
    </span>
  );
}
