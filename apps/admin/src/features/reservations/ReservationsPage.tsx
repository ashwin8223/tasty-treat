"use client";

import { useMemo, useState } from "react";
import { CalendarDays, Users, Clock3 } from "lucide-react";
import { DataTable } from "../../components/ui/DataTable";
import { EmptyRow } from "../../components/ui/EmptyRow";
import { PageHeading } from "../../components/ui/PageHeading";
import { Panel } from "../../components/ui/Panel";
import { PrimaryButton } from "../../components/ui/PrimaryButton";
import { SearchInput } from "../../components/ui/SearchInput";
import { SoftBadge } from "../../components/ui/SoftBadge";
import { TableCell } from "../../components/ui/TableCell";

const reservations = [
  {
    id: "RES-2041",
    guest: "Sophia Carter",
    date: "Dec 04, 2026",
    time: "12:30 PM",
    party: 2,
    table: "T-04",
    status: "Confirmed",
  },
  {
    id: "RES-2042",
    guest: "Noah Williams",
    date: "Dec 04, 2026",
    time: "01:00 PM",
    party: 4,
    table: "T-08",
    status: "Seated",
  },
  {
    id: "RES-2043",
    guest: "Ava Johnson",
    date: "Dec 04, 2026",
    time: "07:00 PM",
    party: 6,
    table: "T-12",
    status: "Confirmed",
  },
  {
    id: "RES-2044",
    guest: "Liam Brown",
    date: "Dec 04, 2026",
    time: "07:30 PM",
    party: 2,
    table: "T-02",
    status: "Pending",
  },
  {
    id: "RES-2045",
    guest: "Mia Davis",
    date: "Dec 05, 2026",
    time: "08:00 PM",
    party: 5,
    table: "T-10",
    status: "Cancelled",
  },
];
const statuses = [
  "All",
  "Confirmed",
  "Seated",
  "Pending",
  "Cancelled",
] as const;

export function ReservationsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<(typeof statuses)[number]>("All");
  const filtered = useMemo(
    () =>
      reservations.filter(
        (item) =>
          `${item.guest} ${item.id}`
            .toLowerCase()
            .includes(search.toLowerCase()) &&
          (status === "All" || item.status === status),
      ),
    [search, status],
  );
  return (
    <div>
      <PageHeading
        title="Reservation management"
        description="Review guest bookings, party sizes and table assignments."
        action={
          <PrimaryButton
            onClick={() =>
              window.alert(
                "Reservation creation will be connected in a later sprint.",
              )
            }
          >
            <CalendarDays size={16} /> Add reservation
          </PrimaryButton>
        }
      />
      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: "Today's reservations", value: "18", icon: CalendarDays },
          { label: "Guests expected", value: "54", icon: Users },
          { label: "Awaiting confirmation", value: "3", icon: Clock3 },
        ].map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="rounded-xl border p-4 shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="flex items-center justify-between">
              <span
                className="text-[11px] font-semibold"
                style={{ color: "var(--text-secondary)" }}
              >
                {label}
              </span>
              <Icon size={18} style={{ color: "var(--accent)" }} />
            </div>
            <p className="mb-0 mt-3 text-2xl font-extrabold">{value}</p>
          </div>
        ))}
      </div>
      <Panel
        title="Bookings"
        description={`${filtered.length} matching sample reservations`}
        toolbar={
          <div className="flex flex-col gap-2 sm:flex-row">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search guest or booking ID..."
            />
            <select
              aria-label="Filter reservations"
              className="h-10 rounded-lg border px-3 text-xs"
              style={{
                background: "var(--surface)",
                borderColor: "var(--border)",
                color: "var(--text-primary)",
              }}
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as (typeof statuses)[number])
              }
            >
              {statuses.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        }
      >
        <DataTable
          headings={[
            "Booking",
            "Guest",
            "Date & time",
            "Party",
            "Table",
            "Status",
          ]}
        >
          {filtered.length ? (
            filtered.map((item) => (
              <tr key={item.id}>
                <TableCell strong>{item.id}</TableCell>
                <TableCell>{item.guest}</TableCell>
                <TableCell>
                  <div>{item.date}</div>
                  <div
                    className="mt-1 text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.time}
                  </div>
                </TableCell>
                <TableCell>{item.party} guests</TableCell>
                <TableCell>{item.table}</TableCell>
                <TableCell>
                  <SoftBadge
                    tone={
                      item.status === "Confirmed" || item.status === "Seated"
                        ? "green"
                        : item.status === "Pending"
                          ? "orange"
                          : "neutral"
                    }
                  >
                    {item.status}
                  </SoftBadge>
                </TableCell>
              </tr>
            ))
          ) : (
            <EmptyRow
              colSpan={6}
              message="No reservations match your filters."
            />
          )}
        </DataTable>
      </Panel>
      <p className="mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
        Sample reservations only · Booking actions and live table availability
        will be added with backend integration.
      </p>
    </div>
  );
}
