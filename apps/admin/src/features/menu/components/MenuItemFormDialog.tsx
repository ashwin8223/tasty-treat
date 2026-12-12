"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { LoaderCircle, X } from "lucide-react";
import toast from "react-hot-toast";

import { useBackdropClose } from "@/hooks/useBackdropClose";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

import type { MenuItem, MenuCategoryOption } from "../api/apiMenu";
import { deleteMenuImage, uploadMenuImage } from "../api/menuStorage";
import type { MenuFormValues } from "../types";
import { getDefaultValues } from "../utils/menuFormUtils";
import { useCreateMenuItem } from "../hooks/useCreateMenuItem";
import { useUpdateMenuItem } from "../hooks/useUpdateMenuItem";
import { MenuItemFormFields } from "./MenuItemFormFields";

type MenuItemFormDialogProps = {
  categories: MenuCategoryOption[];
  item: MenuItem | null;
  onClose: () => void;
};

export function MenuItemFormDialog({
  categories,
  item,
  onClose,
}: MenuItemFormDialogProps) {
  const { createAsync, isPending: isCreating } = useCreateMenuItem();
  const { updateAsync, isPending: isUpdating } = useUpdateMenuItem();

  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<MenuFormValues>({
    defaultValues: getDefaultValues(item),
  });

  const isSaving = isCreating || isUpdating || isSubmitting;

  const handleClose = useCallback(() => {
    if (!isSaving) {
      onClose();
    }
  }, [isSaving, onClose]);

  const handleBackdropMouseDown = useBackdropClose(handleClose, !isSaving);

  useEscapeKey(handleClose, !isSaving);
  useLockBodyScroll();

  async function onSubmit(values: MenuFormValues): Promise<void> {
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
      onMouseDown={handleBackdropMouseDown}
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
            onClick={handleClose}
            disabled={isSaving}
            aria-label="Close dialog"
            className="rounded-lg p-2 disabled:opacity-50"
            style={{ color: "var(--text-muted)" }}
          >
            <X size={17} />
          </button>
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
          <MenuItemFormFields
            categories={categories}
            item={item}
            selectedImage={selectedImage}
            disabled={isSaving}
            control={control}
            errors={errors}
            register={register}
            onImageChange={setSelectedImage}
          />

          <footer
            className="flex justify-end gap-2 border-t pt-4"
            style={{ borderColor: "var(--border)" }}
          >
            <button
              type="button"
              onClick={handleClose}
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
