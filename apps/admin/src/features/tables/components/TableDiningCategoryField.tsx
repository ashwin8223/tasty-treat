import { Controller } from "react-hook-form";

import type { Control, UseFormSetValue } from "react-hook-form";
import type { TableFormValues } from "../types";

import { Select } from "@/components/ui/Select";

import {
  LOCATION_OPTIONS,
  getCapacityOptions,
} from "../utils/tableFormOptions";
import { TableFormGroup } from "./TableFormGroup";

type TableDiningCategoryFieldProps = {
  control: Control<TableFormValues>;
  setValue: UseFormSetValue<TableFormValues>;
  capacity: string;
  error?: string;
  disabled: boolean;
};

export function TableDiningCategoryField({
  control,
  setValue,
  capacity,
  error,
  disabled,
}: TableDiningCategoryFieldProps) {
  return (
    <Controller
      name="location"
      control={control}
      rules={{
        required: "Please select a dining category.",
      }}
      render={({ field }) => (
        <TableFormGroup
          id="table-location"
          label="Dining category"
          error={error}
        >
          <Select
            value={field.value}
            options={LOCATION_OPTIONS}
            onChange={(value) => {
              field.onChange(value);

              const nextOptions = getCapacityOptions(value);

              if (
                capacity &&
                !nextOptions.some((option) => option.value === capacity)
              ) {
                setValue("capacity", "", {
                  shouldDirty: true,
                  shouldValidate: true,
                });
              }
            }}
            ariaLabel="Dining category"
            className="w-full"
            disabled={disabled}
          />
        </TableFormGroup>
      )}
    />
  );
}
