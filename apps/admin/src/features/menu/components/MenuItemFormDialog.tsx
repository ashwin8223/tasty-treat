"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { LoaderCircle, X } from "lucide-react";
import toast from "react-hot-toast";
import type { MenuItem, MenuCategoryOption } from "../apiMenu";
import { uploadMenuImage, deleteMenuImage } from "../menuStorage";
import { useCreateMenuItem } from "../useCreateMenuItem";
import { useUpdateMenuItem } from "../useUpdateMenuItem";
import { MenuFormField } from "./MenuFormField";
import { MenuImageField } from "./MenuImageField";

type DietaryType = "Veg" | "Non-Veg" | "";

interface MenuFormValues {
  name: string;
  description: string;
  categoryId: string;
  price: string;
  ingredients: string;
  dietaryType: DietaryType;
  isAvailable: boolean;
  isFeatured: boolean;
}

interface Props {
  categories: MenuCategoryOption[];
  item: MenuItem | null;
  onClose: () => void;
}

const inputClass =
  "h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60";

const inputStyle = {
  background: "var(--surface)",
  borderColor: "var(--border)",
  color: "var(--text-primary)",
};

function getDefaultValues(item: MenuItem | null): MenuFormValues {
  return {
    name: item?.name ?? "",
    description: item?.description ?? "",
    categoryId: item?.categoryId?.toString() ?? "",
    price: item?.price?.toString() ?? "",
    ingredients: item?.ingredients ?? "",
    dietaryType:
      item?.dietaryType === "Veg" || item?.dietaryType === "Non-Veg"
        ? item.dietaryType
        : "",
    isAvailable: item?.isAvailable ?? true,
    isFeatured: item?.isFeatured ?? false,
  };
}

export function MenuItemFormDialog({ categories, item, onClose }: Props) {
  const { createAsync, isPending: isCreating } = useCreateMenuItem();
  const { updateAsync, isPending: isUpdating } = useUpdateMenuItem();

  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<MenuFormValues>({
    defaultValues: getDefaultValues(item),
  });

  const isSaving = isCreating || isUpdating || isSubmitting;

  function fieldStyle(hasError = false) {
    return {
      ...inputStyle,
      borderColor: hasError ? "var(--accent)" : "var(--border)",
    };
  }

  async function onSubmit(values: MenuFormValues) {
    let uploadedImageUrl: string | null = null;

    try {
      if (selectedImage) {
        uploadedImageUrl = await uploadMenuImage(selectedImage);
      }

      const payload = {
        name: values.name.trim(),
        description: values.description.trim() || null,
        categoryId: values.categoryId ? Number(values.categoryId) : null,
        price: values.price.trim() ? Number(values.price) : null,
        ingredients: values.ingredients.trim() || null,
        dietaryType: values.dietaryType,
        isAvailable: values.isAvailable,
        isFeatured: values.isFeatured,
        image: uploadedImageUrl ?? item?.image ?? null,
      };

      if (item) {
        await updateAsync({ id: item.id, updates: payload });

        if (uploadedImageUrl && item.image) {
          try {
            await deleteMenuImage(item.image);
          } catch {
            toast.error("Previous image could not be removed.");
          }
        }
      } else {
        await createAsync(payload);
      }

      onClose();
    } catch {
      if (uploadedImageUrl) {
        try {
          await deleteMenuImage(uploadedImageUrl);
        } catch {
          toast.error("Uploaded image cleanup failed.");
        }
      }
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isSaving) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-dialog-title"
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border shadow-(--shadow)"
        style={{ background: "var(--surface)", borderColor: "var(--border)" }}
      >
        <header
          className="flex items-center justify-between border-b p-4"
          style={{ borderColor: "var(--border)" }}
        >
          <div>
            <h2 id="menu-dialog-title" className="m-0 text-sm font-bold">
              {item ? "Edit menu item" : "Add menu item"}
            </h2>
            <p
              className="mb-0 mt-1 text-[10px]"
              style={{ color: "var(--text-muted)" }}
            >
              Enter the menu item details below.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isSaving}
            aria-label="Close dialog"
            className="rounded-lg p-2 disabled:opacity-50"
            style={{ color: "var(--text-muted)" }}
          >
            <X size={17} />
          </button>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
          <MenuFormField
            id="menu-name"
            label="Item name"
            error={errors.name?.message}
          >
            <input
              id="menu-name"
              placeholder="e.g. Classic Smash Burger"
              disabled={isSaving}
              {...register("name", {
                required: "Item name is required.",
                validate: (value) =>
                  !!value.trim() || "Item name cannot be empty.",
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
              disabled={isSaving}
              {...register("description")}
              className="w-full rounded-lg border p-3 text-xs outline-none disabled:opacity-60"
              style={inputStyle}
            />
          </MenuFormField>

          <div className="grid gap-4 sm:grid-cols-2">
            <MenuFormField id="menu-category" label="Category">
              <select
                id="menu-category"
                disabled={isSaving}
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
                disabled={isSaving}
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
              disabled={isSaving}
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
                disabled={isSaving}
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
                disabled={isSaving}
                onChange={setSelectedImage}
              />
            </MenuFormField>
          </div>

          <div
            className="flex flex-wrap gap-5 rounded-lg border p-3"
            style={{ borderColor: "var(--border)" }}
          >
            {(["isAvailable", "isFeatured"] as const).map((field) => (
              <label
                key={field}
                className="flex cursor-pointer items-center gap-2 text-xs"
              >
                <input
                  type="checkbox"
                  disabled={isSaving}
                  {...register(field)}
                  className="accent-(--accent)"
                />
                {field === "isAvailable" ? "Available" : "Featured item"}
              </label>
            ))}
          </div>

          <footer
            className="flex justify-end gap-2 border-t pt-4"
            style={{ borderColor: "var(--border)" }}
          >
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="h-10 rounded-lg border px-4 text-xs font-semibold disabled:opacity-50"
              style={{
                borderColor: "var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
              style={{ background: "var(--accent)" }}
            >
              {isSaving && <LoaderCircle size={14} className="animate-spin" />}
              {isSaving
                ? "Saving..."
                : item
                  ? "Save changes"
                  : "Create menu item"}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}
