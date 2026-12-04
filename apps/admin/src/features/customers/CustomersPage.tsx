"use client";

import { useMemo, useState } from "react";
import { Users, UserPlus, ShoppingBag } from "lucide-react";
import { formatCurrency } from "../../data/mockData";
import { DataTable } from "../../components/ui/DataTable";
import { EmptyRow } from "../../components/ui/EmptyRow";
import { PageHeading } from "../../components/ui/PageHeading";
import { Panel } from "../../components/ui/Panel";
import { SearchInput } from "../../components/ui/SearchInput";
import { SoftBadge } from "../../components/ui/SoftBadge";
import { TableCell } from "../../components/ui/TableCell";

const customers = [
  {
    id: "CUS-1001",
    name: "Olivia Rhye",
    email: "olivia@example.com",
    orders: 18,
    spent: 426,
    joined: "Nov 12, 2026",
    tier: "Regular",
  },
  {
    id: "CUS-1002",
    name: "Phoenix Baker",
    email: "phoenix@example.com",
    orders: 9,
    spent: 218,
    joined: "Nov 18, 2026",
    tier: "Regular",
  },
  {
    id: "CUS-1003",
    name: "Lana Steiner",
    email: "lana@example.com",
    orders: 31,
    spent: 782,
    joined: "Oct 29, 2026",
    tier: "VIP",
  },
  {
    id: "CUS-1004",
    name: "Demi Wilkinson",
    email: "demi@example.com",
    orders: 3,
    spent: 64,
    joined: "Dec 01, 2026",
    tier: "New",
  },
  {
    id: "CUS-1005",
    name: "Candice Wu",
    email: "candice@example.com",
    orders: 22,
    spent: 594,
    joined: "Oct 16, 2026",
    tier: "VIP",
  },
];

export function CustomersPage() {
  const [search, setSearch] = useState("");
  const filtered = useMemo(
    () =>
      customers.filter((customer) =>
        `${customer.name} ${customer.email} ${customer.id}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [search],
  );
  return (
    <div>
      <PageHeading
        title="Customer management"
        description="View customer profiles, loyalty segments and purchase activity."
      />
      <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: "Total customers", value: "1,284", icon: Users },
          { label: "New this month", value: "86", icon: UserPlus },
          { label: "Average orders", value: "6.4", icon: ShoppingBag },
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
        title="All customers"
        description={`${filtered.length} of ${customers.length} sample customers`}
        toolbar={
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search name, email or ID..."
          />
        }
      >
        <DataTable
          headings={[
            "Customer",
            "Customer ID",
            "Orders",
            "Total spent",
            "Segment",
            "Joined",
          ]}
        >
          {filtered.length ? (
            filtered.map((customer) => (
              <tr key={customer.id}>
                <TableCell>
                  <div className="font-bold">{customer.name}</div>
                  <div
                    className="mt-1 text-[10px]"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {customer.email}
                  </div>
                </TableCell>
                <TableCell>{customer.id}</TableCell>
                <TableCell>{customer.orders}</TableCell>
                <TableCell strong>{formatCurrency(customer.spent)}</TableCell>
                <TableCell>
                  <SoftBadge
                    tone={
                      customer.tier === "VIP"
                        ? "orange"
                        : customer.tier === "New"
                          ? "blue"
                          : "neutral"
                    }
                  >
                    {customer.tier}
                  </SoftBadge>
                </TableCell>
                <TableCell>{customer.joined}</TableCell>
              </tr>
            ))
          ) : (
            <EmptyRow colSpan={6} message="No customers match your search." />
          )}
        </DataTable>
      </Panel>
      <p className="mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
        Customer profiles are fictional demo records; no personal customer data
        is connected.
      </p>
    </div>
  );
}
