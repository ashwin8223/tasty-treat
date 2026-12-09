"use client";

import type { FieldErrors, UseFormRegister } from "react-hook-form";

import type { MenuCategoryOption, MenuItem } from "../apiMenu";
import type { MenuFormValues } from "../menuFormTypes";
import { MenuFormField } from "./MenuFormField";
import { MenuImageField } from "./MenuImageField";

type MenuItemFormFieldsProps = {
  categories: MenuCategoryOption[];
  item: MenuItem | null;
  selectedImage: File | null;
  disabled: boolean;
  errors: FieldErrors<MenuFormValues>;
  register: UseFormRegister<MenuFormValues>;
  onImageChange: (file: File | null) => void;
};

const inputClass =
  "h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60";

const inputStyle = {
  background: "var(--surface)",
  borderColor: "var(--border)",
  color: "var(--text-primary)",
};

function fieldStyle(hasError = false) {
  return {
    ...inputStyle,
    borderColor: hasError ? "var(--accent)" : "var(--border)",
  };
}

const booleanFields = [
  { name: "isAvailable", label: "Available" },
  { name: "isFeatured", label: "Featured item" },
] as const;

export function MenuItemFormFields({
  categories,
  item,
  selectedImage,
  disabled,
  errors,
  register,
  onImageChange,
}: MenuItemFormFieldsProps) {
  return (
    <>
      <MenuFormField
        id="menu-name"
        label="Item name"
        error={errors.name?.message}
      >
        <input
          id="menu-name"
          placeholder="e.g. Classic Smash Burger"
          disabled={disabled}
          {...register("name", {
            required: "Item name is required.",
            validate: (value) => !!value.trim() || "Item name cannot be empty.",
          })}
          className={inputClass}
          style={fieldStyle(!!errors.name)}
        />
      </MenuFormField>

      <MenuFormField id="menu-description" label="Description">
        <textarea
          id="menu-description"
          rows={3}
          placeholder="Describe the menu item..."
          disabled={disabled}
          {...register("description")}
          className="w-full rounded-lg border p-3 text-xs outline-none disabled:opacity-60"
          style={inputStyle}
        />
      </MenuFormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <MenuFormField id="menu-category" label="Category">
          <select
            id="menu-category"
            disabled={disabled}
            {...register("categoryId")}
            className={inputClass}
            style={inputStyle}
          >
            <option value="">No category assigned</option>
            {categories.map(({ id, name }) => (
              <option key={id} value={id}>
                {name || "Unnamed category"}
              </option>
            ))}
          </select>
        </MenuFormField>

        <MenuFormField
          id="menu-price"
          label="Price"
          error={errors.price?.message}
        >
          <input
            id="menu-price"
            type="number"
            min="0"
            step="0.01"
            placeholder="e.g. 14"
            disabled={disabled}
            {...register("price", {
              required: "Price is required.",
              validate: (value) =>
                (value.trim() !== "" &&
                  Number.isFinite(Number(value)) &&
                  Number(value) >= 0) ||
                "Enter a valid price of zero or more.",
            })}
            className={inputClass}
            style={fieldStyle(!!errors.price)}
          />
        </MenuFormField>
      </div>

      <MenuFormField id="menu-ingredients" label="Ingredients">
        <textarea
          id="menu-ingredients"
          rows={2}
          placeholder="Enter ingredients..."
          disabled={disabled}
          {...register("ingredients")}
          className="w-full rounded-lg border p-3 text-xs outline-none disabled:opacity-60"
          style={inputStyle}
        />
      </MenuFormField>

      <div className="grid gap-4 sm:grid-cols-2">
        <MenuFormField
          id="menu-dietary-type"
          label="Dietary type"
          error={errors.dietaryType?.message}
        >
          <select
            id="menu-dietary-type"
            disabled={disabled}
            {...register("dietaryType", {
              required: "Select a dietary type.",
            })}
            className={inputClass}
            style={fieldStyle(!!errors.dietaryType)}
          >
            <option value="">Select dietary type</option>
            <option value="Veg">Veg</option>
            <option value="Non-Veg">Non-Veg</option>
          </select>
        </MenuFormField>

        <MenuFormField id="menu-image" label="Menu image">
          <MenuImageField
            image={item?.image ?? null}
            file={selectedImage}
            disabled={disabled}
            onChange={onImageChange}
          />
        </MenuFormField>
      </div>

      <div
        className="flex flex-wrap gap-5 rounded-lg border p-3"
        style={{ borderColor: "var(--border)" }}
      >
        {booleanFields.map(({ name, label }) => (
          <label
            key={name}
            className="flex cursor-pointer items-center gap-2 text-xs"
          >
            <input
              type="checkbox"
              disabled={disabled}
              {...register(name)}
              className="accent-(--accent)"
            />
            {label}
          </label>
        ))}
      </div>
    </>
  );
}
