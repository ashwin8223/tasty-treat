export type TableSelectOption = {
  value: string;
  label: string;
};

export const LOCATION_OPTIONS: TableSelectOption[] = [
  { value: "Regular Dining", label: "Regular Dining" },
  { value: "Private Dining", label: "Private Dining" },
  { value: "Party Hall", label: "Party Hall" },
];

function createCapacityOptions(capacities: string[]): TableSelectOption[] {
  return [
    { value: "", label: "Select seating capacity" },
    ...capacities.map((capacity) => ({
      value: capacity,
      label:
        capacity === "50"
          ? "50+ seats"
          : `${capacity} ${capacity === "1" ? "seat" : "seats"}`,
    })),
  ];
}

const CAPACITY_OPTIONS: Record<string, TableSelectOption[]> = {
  "Regular Dining": createCapacityOptions(
    Array.from({ length: 8 }, (_, index) => String(index + 1)),
  ),
  "Private Dining": createCapacityOptions(
    Array.from({ length: 11 }, (_, index) => String(index + 2)),
  ),
  "Party Hall": createCapacityOptions([
    "8",
    "10",
    "12",
    "15",
    "20",
    "25",
    "30",
    "40",
    "50",
  ]),
};

export function getCapacityOptions(location: string): TableSelectOption[] {
  return CAPACITY_OPTIONS[location] ?? CAPACITY_OPTIONS["Regular Dining"];
}

export function validatePositiveInteger(value: string): true | string {
  return (
    (Number.isInteger(Number(value)) && Number(value) > 0) ||
    "Enter a valid positive whole number."
  );
}
