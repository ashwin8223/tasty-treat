"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import {
  AlertTriangle,
  LoaderCircle,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";

import { formatCurrency } from "../../data/mockData";
import { DataTable } from "../../components/ui/DataTable";
import { EmptyRow } from "../../components/ui/EmptyRow";
import { PageHeading } from "../../components/ui/PageHeading";
import { Panel } from "../../components/ui/Panel";
import { PrimaryButton } from "../../components/ui/PrimaryButton";
import { SearchInput } from "../../components/ui/SearchInput";
import { SoftBadge } from "../../components/ui/SoftBadge";
import { TableCell } from "../../components/ui/TableCell";

import type { MenuItem, MenuCategoryOption } from "./apiMenu";
import { useMenuItems } from "./useMenuItems";
import { useCreateMenuItem } from "./useCreateMenuItem";
import { useUpdateMenuItem } from "./useUpdateMenuItem";
import { useDeleteMenuItem } from "./useDeleteMenuItem";

interface MenuFormValues {
  name: string;
  description: string;
  categoryId: string;
  price: string;
  ingredients: string;
  dietaryType: string;
  isAvailable: boolean;
  isFeatured: boolean;
  image: string;
}

const EMPTY_MENU_ITEMS: MenuItem[] = [];
const EMPTY_CATEGORIES: MenuCategoryOption[] = [];

export function MenuPage() {
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [itemToDelete, setItemToDelete] = useState<MenuItem | null>(null);

  const { data, isLoading, isError, error } = useMenuItems();

  const items = data?.items ?? EMPTY_MENU_ITEMS;
  const categories = data?.categories ?? EMPTY_CATEGORIES;

  const { create, isPending: isCreating } = useCreateMenuItem();
  const { update, isPending: isUpdating } = useUpdateMenuItem();
  const { remove, isPending: isDeleting } = useDeleteMenuItem();

  const isSaving = isCreating || isUpdating;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<MenuFormValues>({
    defaultValues: {
      name: "",
      description: "",
      categoryId: "",
      price: "",
      ingredients: "",
      dietaryType: "",
      isAvailable: true,
      isFeatured: false,
      image: "",
    },
  });

  const filtered = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return items;

    return items.filter((item) =>
      `${item.name ?? ""} ${item.cuisineName ?? ""} ${item.categoryName ?? ""} ${item.id}`
        .toLowerCase()
        .includes(searchValue),
    );
  }, [items, search]);

  const availableCount = items.filter(
    (item) => item.isAvailable === true,
  ).length;

  const unavailableCount = items.length - availableCount;

  function openCreateDialog() {
    setEditingItem(null);

    reset({
      name: "",
      description: "",
      categoryId: "",
      price: "",
      ingredients: "",
      dietaryType: "",
      isAvailable: true,
      isFeatured: false,
      image: "",
    });

    setIsDialogOpen(true);
  }

  function openEditDialog(item: MenuItem) {
    setEditingItem(item);

    reset({
      name: item.name ?? "",
      description: item.description ?? "",
      categoryId: item.categoryId?.toString() ?? "",
      price: item.price?.toString() ?? "",
      ingredients: item.ingredients ?? "",
      dietaryType: item.dietaryType ?? "",
      isAvailable: item.isAvailable ?? false,
      isFeatured: item.isFeatured ?? false,
      image: item.image ?? "",
    });

    setIsDialogOpen(true);
  }

  function closeDialog() {
    if (isSaving) return;

    setIsDialogOpen(false);
    setEditingItem(null);
    reset();
  }

  function onSubmit(values: MenuFormValues) {
    const payload = {
      name: values.name.trim(),
      description: values.description.trim() || null,
      categoryId: values.categoryId ? Number(values.categoryId) : null,
      price: values.price.trim() ? Number(values.price) : null,
      ingredients: values.ingredients.trim() || null,
      dietaryType: values.dietaryType.trim() || null,
      isAvailable: values.isAvailable,
      isFeatured: values.isFeatured,
      image: values.image.trim() || null,
    };

    if (editingItem) {
      update(
        {
          id: editingItem.id,
          updates: payload,
        },
        {
          onSuccess: () => {
            setIsDialogOpen(false);
            setEditingItem(null);
            reset();
          },
        },
      );

      return;
    }

    create(payload, {
      onSuccess: () => {
        setIsDialogOpen(false);
        reset();
      },
    });
  }

  function toggleAvailability(item: MenuItem) {
    update({
      id: item.id,
      updates: {
        isAvailable: item.isAvailable !== true,
      },
    });
  }

  function openDeleteDialog(item: MenuItem) {
    if (isDeleting) return;
    setItemToDelete(item);
  }

  function closeDeleteDialog() {
    if (isDeleting) return;
    setItemToDelete(null);
  }

  function confirmDelete() {
    if (!itemToDelete || isDeleting) return;

    remove(itemToDelete.id, {
      onSuccess: () => {
        setItemToDelete(null);
      },
    });
  }

  return (
    <div>
      <PageHeading
        title="Menu management"
        description="Manage dishes, pricing and availability across your restaurant menu."
        action={
          <PrimaryButton onClick={openCreateDialog}>
            <Plus size={16} /> Add menu item
          </PrimaryButton>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {[
          { label: "Total items", value: items.length },
          { label: "Available", value: availableCount },
          { label: "Unavailable", value: unavailableCount },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-xl border p-4 shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <p
              className="m-0 text-[11px] font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              {card.label}
            </p>
            <p className="mb-0 mt-2 text-2xl font-extrabold">{card.value}</p>
          </div>
        ))}
      </div>

      <Panel
        title="All menu items"
        description={`${filtered.length} of ${items.length} menu items`}
        toolbar={
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search menu items..."
          />
        }
      >
        {isLoading ? (
          <div
            className="flex items-center justify-center gap-2 p-10 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <LoaderCircle size={16} className="animate-spin" />
            Loading menu items...
          </div>
        ) : isError ? (
          <p
            className="px-5 py-10 text-center text-xs"
            style={{ color: "var(--accent)" }}
          >
            {error instanceof Error
              ? error.message
              : "Unable to load menu items. Please try again."}
          </p>
        ) : (
          <DataTable
            headings={[
              "Item",
              "Cuisine",
              "Category",
              "Price",
              "Availability",
              "Featured",
              "Actions",
            ]}
          >
            {filtered.length ? (
              filtered.map((item) => (
                <tr key={item.id}>
                  <TableCell>
                    <div className="font-bold">
                      {item.name || "Untitled item"}
                    </div>
                    <div
                      className="mt-1 text-[9px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      ID: {item.id}
                    </div>
                  </TableCell>

                  <TableCell>{item.cuisineName || "—"}</TableCell>

                  <TableCell>{item.categoryName || "Uncategorized"}</TableCell>

                  <TableCell strong>
                    {formatCurrency(item.price ?? 0)}
                  </TableCell>

                  <TableCell>
                    <SoftBadge
                      tone={item.isAvailable === true ? "green" : "orange"}
                    >
                      {item.isAvailable === true ? "Available" : "Unavailable"}
                    </SoftBadge>
                  </TableCell>

                  <TableCell>
                    {item.isFeatured === true ? (
                      <SoftBadge tone="green">Featured</SoftBadge>
                    ) : (
                      <span
                        className="text-[10px]"
                        style={{ color: "var(--text-muted)" }}
                      >
                        —
                      </span>
                    )}
                  </TableCell>

                  <TableCell>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <button
                        type="button"
                        onClick={() => toggleAvailability(item)}
                        disabled={isUpdating}
                        className="text-[10px] font-bold disabled:opacity-50"
                        style={{ color: "var(--accent)" }}
                      >
                        Mark{" "}
                        {item.isAvailable === true
                          ? "unavailable"
                          : "available"}
                      </button>

                      <button
                        type="button"
                        onClick={() => openEditDialog(item)}
                        className="inline-flex items-center gap-1 text-[10px] font-bold"
                        style={{ color: "var(--accent)" }}
                        aria-label={`Edit ${item.name ?? "menu item"}`}
                      >
                        <Pencil size={12} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => openDeleteDialog(item)}
                        disabled={isDeleting}
                        className="inline-flex items-center gap-1 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
                        style={{ color: "var(--accent)" }}
                        aria-label={`Delete ${item.name ?? "menu item"}`}
                      >
                        <Trash2 size={12} />
                        Delete
                      </button>
                    </div>
                  </TableCell>
                </tr>
              ))
            ) : (
              <EmptyRow
                colSpan={7}
                message="No menu items match your search."
              />
            )}
          </DataTable>
        )}
      </Panel>

      <p className="mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
        Menu information is managed directly in Supabase.
      </p>

      {/* Add / Edit menu item dialog */}
      {isDialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0, 0, 0, 0.45)" }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDialog();
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="menu-dialog-title"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div
              className="flex items-center justify-between border-b p-4"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <h2 id="menu-dialog-title" className="m-0 text-sm font-bold">
                  {editingItem ? "Edit menu item" : "Add menu item"}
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
                onClick={closeDialog}
                disabled={isSaving}
                className="rounded-lg p-2 disabled:opacity-50"
                style={{ color: "var(--text-muted)" }}
                aria-label="Close dialog"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4">
              <div>
                <label
                  htmlFor="menu-name"
                  className="mb-2 block text-[11px] font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Item name
                </label>

                <input
                  id="menu-name"
                  type="text"
                  placeholder="e.g. Classic Smash Burger"
                  disabled={isSaving}
                  {...register("name", {
                    required: "Item name is required.",
                    validate: (value) =>
                      value.trim().length > 0 || "Item name cannot be empty.",
                  })}
                  className="h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60"
                  style={{
                    background: "var(--surface)",
                    borderColor: errors.name
                      ? "var(--accent)"
                      : "var(--border)",
                    color: "var(--text-primary)",
                  }}
                />

                {errors.name && (
                  <p
                    className="mt-1 text-[10px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="menu-description"
                  className="mb-2 block text-[11px] font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Description
                </label>

                <textarea
                  id="menu-description"
                  rows={3}
                  placeholder="Describe the menu item..."
                  disabled={isSaving}
                  {...register("description")}
                  className="w-full rounded-lg border p-3 text-xs outline-none disabled:opacity-60"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="menu-category"
                    className="mb-2 block text-[11px] font-semibold"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Category
                  </label>

                  <select
                    id="menu-category"
                    disabled={isSaving}
                    {...register("categoryId")}
                    className="h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <option value="">No category assigned</option>

                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name || "Unnamed category"}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="menu-price"
                    className="mb-2 block text-[11px] font-semibold"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Price
                  </label>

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
                    className="h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60"
                    style={{
                      background: "var(--surface)",
                      borderColor: errors.price
                        ? "var(--accent)"
                        : "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  />

                  {errors.price && (
                    <p
                      className="mt-1 text-[10px]"
                      style={{ color: "var(--accent)" }}
                    >
                      {errors.price.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="menu-ingredients"
                  className="mb-2 block text-[11px] font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Ingredients
                </label>

                <textarea
                  id="menu-ingredients"
                  rows={2}
                  placeholder="Enter ingredients..."
                  disabled={isSaving}
                  {...register("ingredients")}
                  className="w-full rounded-lg border p-3 text-xs outline-none disabled:opacity-60"
                  style={{
                    background: "var(--surface)",
                    borderColor: "var(--border)",
                    color: "var(--text-primary)",
                  }}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="menu-dietary-type"
                    className="mb-2 block text-[11px] font-semibold"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Dietary type
                  </label>

                  <input
                    id="menu-dietary-type"
                    type="text"
                    placeholder="e.g. Vegetarian"
                    disabled={isSaving}
                    {...register("dietaryType")}
                    className="h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60"
                    style={{
                      background: "var(--surface)",
                      borderColor: "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="menu-image"
                    className="mb-2 block text-[11px] font-semibold"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Image URL
                  </label>

                  <input
                    id="menu-image"
                    type="url"
                    placeholder="https://..."
                    disabled={isSaving}
                    {...register("image", {
                      validate: (value) => {
                        if (!value.trim()) return true;

                        try {
                          const url = new URL(value);
                          return (
                            url.protocol === "http:" ||
                            url.protocol === "https:" ||
                            "Enter a valid image URL."
                          );
                        } catch {
                          return "Enter a valid image URL.";
                        }
                      },
                    })}
                    className="h-11 w-full rounded-lg border px-3 text-xs outline-none disabled:opacity-60"
                    style={{
                      background: "var(--surface)",
                      borderColor: errors.image
                        ? "var(--accent)"
                        : "var(--border)",
                      color: "var(--text-primary)",
                    }}
                  />

                  {errors.image && (
                    <p
                      className="mt-1 text-[10px]"
                      style={{ color: "var(--accent)" }}
                    >
                      {errors.image.message}
                    </p>
                  )}
                </div>
              </div>

              <div
                className="flex flex-wrap gap-5 rounded-lg border p-3"
                style={{ borderColor: "var(--border)" }}
              >
                <label className="flex cursor-pointer items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    disabled={isSaving}
                    {...register("isAvailable")}
                    className="accent-(--accent)"
                  />
                  Available
                </label>

                <label className="flex cursor-pointer items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    disabled={isSaving}
                    {...register("isFeatured")}
                    className="accent-(--accent)"
                  />
                  Featured item
                </label>
              </div>

              <div
                className="flex justify-end gap-2 border-t pt-4"
                style={{ borderColor: "var(--border)" }}
              >
                <button
                  type="button"
                  onClick={closeDialog}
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
                  {isSaving && (
                    <LoaderCircle size={14} className="animate-spin" />
                  )}

                  {isSaving
                    ? "Saving..."
                    : editingItem
                      ? "Save changes"
                      : "Create menu item"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {/* Delete menu item confirmation dialog */}
      {itemToDelete && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-4"
          style={{ background: "rgba(0, 0, 0, 0.45)" }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDeleteDialog();
            }
          }}
        >
          <section
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-menu-title"
            aria-describedby="delete-menu-description"
            className="w-full max-w-sm overflow-hidden rounded-xl border shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="p-5">
              <div
                className="mb-4 grid h-11 w-11 place-items-center rounded-xl"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                <AlertTriangle size={21} />
              </div>

              <h2 id="delete-menu-title" className="m-0 text-sm font-bold">
                Delete menu item?
              </h2>

              <p
                id="delete-menu-description"
                className="mb-0 mt-2 text-xs leading-relaxed"
                style={{ color: "var(--text-secondary)" }}
              >
                Are you sure you want to delete{" "}
                <span
                  className="font-bold"
                  style={{ color: "var(--text-primary)" }}
                >
                  {itemToDelete.name || "this menu item"}
                </span>
                ? This action cannot be undone.
              </p>
            </div>

            <div
              className="flex justify-end gap-2 border-t p-4"
              style={{ borderColor: "var(--border)" }}
            >
              <button
                type="button"
                onClick={closeDeleteDialog}
                disabled={isDeleting}
                className="h-10 rounded-lg border px-4 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-secondary)",
                }}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                disabled={isDeleting}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
                style={{ background: "var(--accent)" }}
              >
                {isDeleting ? (
                  <>
                    <LoaderCircle size={14} className="animate-spin" />
                    Deleting...
                  </>
                ) : (
                  <>
                    <Trash2 size={14} />
                    Delete menu item
                  </>
                )}
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
