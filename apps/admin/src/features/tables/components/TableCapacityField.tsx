import { Controller, useWatch } from "react-hook-form";

import type { Control } from "react-hook-form";
import type { TableFormValues } from "../types";

import { Select } from "@/components/ui/Select";

import { getCapacityOptions } from "../utils/tableFormOptions";
import { TableFormGroup } from "./TableFormGroup";

type TableCapacityFieldProps = {
  control: Control<TableFormValues>;
  error?: string;
  disabled: boolean;
};

export function TableCapacityField({
  control,
  error,
  disabled,
}: TableCapacityFieldProps) {
  const location = useWatch({
    control,
    name: "location",
  });

  return (
    <Controller
      name="capacity"
      control={control}
      rules={{
        required: "Seating capacity is required.",
        validate: (value) =>
          (Number.isInteger(Number(value)) && Number(value) > 0) ||
          "Enter a valid positive whole number.",
      }}
      render={({ field }) => {
        const options = getCapacityOptions(location || "Regular Dining");

        const capacityOptions =
          field.value && !options.some((option) => option.value === field.value)
            ? [
                ...options,
                {
                  value: field.value,
                  label: `${field.value} seats (existing)`,
                },
              ]
            : options;

        return (
          <TableFormGroup
            id="table-capacity"
            label="Seating capacity"
            error={error}
          >
            <Select
              value={field.value}
              options={capacityOptions}
              onChange={field.onChange}
              ariaLabel="Seating capacity"
              className="w-full"
              disabled={disabled}
            />
          </TableFormGroup>
        );
      }}
    />
  );
}
