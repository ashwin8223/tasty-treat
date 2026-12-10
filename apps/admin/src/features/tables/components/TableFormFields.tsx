"use client";

import { useWatch } from "react-hook-form";

import type {
  Control,
  FieldErrors,
  UseFormRegister,
  UseFormSetValue,
} from "react-hook-form";
import type { TableFormValues } from "../types";

import { TableCapacityField } from "./TableCapacityField";
import { TableDiningCategoryField } from "./TableDiningCategoryField";
import { TableFormGroup } from "./TableFormGroup";

type TableFormFieldsProps = {
  register: UseFormRegister<TableFormValues>;
  control: Control<TableFormValues>;
  setValue: UseFormSetValue<TableFormValues>;
  errors: FieldErrors<TableFormValues>;
  disabled: boolean;
};

const TABLE_NUMBER_CLASS =
  "h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60";

export function TableFormFields({
  register,
  control,
  setValue,
  errors,
  disabled,
}: TableFormFieldsProps) {
  const capacity = useWatch({
    control,
    name: "capacity",
  });

  return (
    <>
      <TableFormGroup
        id="table-number"
        label="Table number"
        error={errors.tableNumber?.message}
      >
        <input
          id="table-number"
          type="number"
          min="1"
          step="1"
          placeholder="e.g. 1"
          disabled={disabled}
          aria-invalid={Boolean(errors.tableNumber)}
          aria-describedby={
            errors.tableNumber ? "table-number-error" : undefined
          }
          {...register("tableNumber", {
            required: "Table number is required.",
            validate: (value) =>
              (Number.isInteger(Number(value)) && Number(value) > 0) ||
              "Enter a valid positive whole number.",
          })}
          className={TABLE_NUMBER_CLASS}
          style={{
            background: "var(--surface)",
            borderColor: errors.tableNumber ? "var(--accent)" : "var(--border)",
            color: "var(--text-primary)",
          }}
        />
      </TableFormGroup>

      <TableDiningCategoryField
        control={control}
        setValue={setValue}
        capacity={capacity}
        error={errors.location?.message}
        disabled={disabled}
      />

      <TableCapacityField
        control={control}
        error={errors.capacity?.message}
        disabled={disabled}
      />

      <label
        htmlFor="table-availability"
        className="flex cursor-pointer items-center gap-3 rounded-lg border p-3"
        style={{ borderColor: "var(--border)" }}
      >
        <input
          id="table-availability"
          type="checkbox"
          disabled={disabled}
          {...register("isAvailable")}
          className="h-4 w-4"
          style={{ accentColor: "var(--accent)" }}
        />

        <span>
          <span
            className="block text-[11px] font-semibold"
            style={{ color: "var(--text-primary)" }}
          >
            Available for use
          </span>

          <span
            className="mt-1 block text-[10px]"
            style={{ color: "var(--text-muted)" }}
          >
            Mark this table as available.
          </span>
        </span>
      </label>
    </>
  );
}
