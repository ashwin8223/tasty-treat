"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { Globe2, LoaderCircle, Pencil, Plus, Trash2, X } from "lucide-react";

import { PageHeading } from "../../components/ui/PageHeading";
import { Panel } from "../../components/ui/Panel";
import { PrimaryButton } from "../../components/ui/PrimaryButton";
import { SearchInput } from "../../components/ui/SearchInput";

import type { Cuisine } from "./apiCuisines";
import { useCuisines } from "./useCuisines";
import { useCreateCuisine } from "./useCreateCuisine";
import { useUpdateCuisine } from "./useUpdateCuisine";
import { useDeleteCuisine } from "./useDeleteCuisine";

interface CuisineFormValues {
  name: string;
}

const EMPTY_CUISINES: Cuisine[] = [];

export function CuisinesPage() {
  const [search, setSearch] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingCuisine, setEditingCuisine] = useState<Cuisine | null>(null);
  const [cuisineToDelete, setCuisineToDelete] = useState<Cuisine | null>(null);

  const { data, isLoading, isError, error } = useCuisines();

  const cuisines = data ?? EMPTY_CUISINES;

  const { create, isPending: isCreating } = useCreateCuisine();
  const { update, isPending: isUpdating } = useUpdateCuisine();
  const { remove, isPending: isDeleting } = useDeleteCuisine();

  const isSaving = isCreating || isUpdating;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CuisineFormValues>({
    defaultValues: {
      name: "",
    },
  });

  const filtered = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) return cuisines;

    return cuisines.filter((cuisine) =>
      (cuisine.name ?? "").toLowerCase().includes(searchValue),
    );
  }, [cuisines, search]);

  function openCreateDialog() {
    setEditingCuisine(null);
    reset({ name: "" });
    setIsDialogOpen(true);
  }

  function openEditDialog(cuisine: Cuisine) {
    setEditingCuisine(cuisine);
    reset({ name: cuisine.name ?? "" });
    setIsDialogOpen(true);
  }

  function closeDialog() {
    if (isSaving) return;

    setIsDialogOpen(false);
    setEditingCuisine(null);
    reset({ name: "" });
  }

  function onSubmit(values: CuisineFormValues) {
    const payload = {
      name: values.name.trim(),
    };

    if (editingCuisine) {
      update(
        {
          id: editingCuisine.id,
          ...payload,
        },
        {
          onSuccess: () => {
            setIsDialogOpen(false);
            setEditingCuisine(null);
            reset({ name: "" });
          },
        },
      );

      return;
    }

    create(payload, {
      onSuccess: () => {
        setIsDialogOpen(false);
        reset({ name: "" });
      },
    });
  }

  function openDeleteDialog(cuisine: Cuisine) {
    if (cuisine.categoryCount > 0 || isDeleting) return;

    setCuisineToDelete(cuisine);
  }

  function closeDeleteDialog() {
    if (isDeleting) return;

    setCuisineToDelete(null);
  }

  function confirmDelete() {
    if (!cuisineToDelete || isDeleting) return;

    remove(cuisineToDelete.id, {
      onSuccess: () => {
        setCuisineToDelete(null);
      },
    });
  }

  return (
    <div>
      <PageHeading
        title="Cuisine management"
        description="Maintain cuisine labels used to organize and describe your menu."
        action={
          <PrimaryButton onClick={openCreateDialog}>
            <Plus size={16} /> Add cuisine
          </PrimaryButton>
        }
      />

      <Panel
        title="Cuisine library"
        description={`${cuisines.length} cuisine types configured`}
        toolbar={
          <SearchInput
            value={search}
            onChange={setSearch}
            placeholder="Search cuisines..."
          />
        }
      >
        {isLoading ? (
          <div
            className="flex items-center justify-center gap-2 p-10 text-xs"
            style={{ color: "var(--text-muted)" }}
          >
            <LoaderCircle size={16} className="animate-spin" />
            Loading cuisines...
          </div>
        ) : isError ? (
          <p
            className="px-5 py-10 text-center text-xs"
            style={{ color: "var(--accent)" }}
          >
            {error instanceof Error
              ? error.message
              : "Unable to load cuisines. Please try again."}
          </p>
        ) : (
          <>
            <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((cuisine) => (
                <article
                  key={cuisine.id}
                  className="rounded-xl border p-4"
                  style={{
                    borderColor: "var(--border)",
                    background: "var(--surface)",
                  }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className="grid h-10 w-10 place-items-center rounded-lg"
                      style={{
                        background: "var(--accent-soft)",
                        color: "var(--accent)",
                      }}
                    >
                      <Globe2 size={18} />
                    </span>
                  </div>

                  <h3 className="mb-1 mt-4 text-sm font-bold">
                    {cuisine.name || "Unnamed cuisine"}
                  </h3>

                  <p
                    className="m-0 min-h-5 text-[11px] leading-5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Cuisine
                  </p>

                  <div
                    className="mt-4 flex items-center justify-between border-t pt-3"
                    style={{ borderColor: "var(--border-subtle)" }}
                  >
                    <span
                      className="text-[10px]"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {cuisine.categoryCount}{" "}
                      {cuisine.categoryCount === 1
                        ? "linked category"
                        : "linked categories"}
                    </span>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openEditDialog(cuisine)}
                        className="inline-flex items-center gap-1 text-[10px] font-bold"
                        style={{ color: "var(--accent)" }}
                        aria-label={`Edit ${cuisine.name ?? "cuisine"}`}
                      >
                        <Pencil size={12} />
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => openDeleteDialog(cuisine)}
                        disabled={cuisine.categoryCount > 0 || isDeleting}
                        title={
                          cuisine.categoryCount > 0
                            ? "Reassign categories before deleting this cuisine."
                            : "Delete cuisine"
                        }
                        className="inline-flex items-center gap-1 text-[10px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
                        style={{ color: "var(--accent)" }}
                        aria-label={`Delete ${cuisine.name ?? "cuisine"}`}
                      >
                        <Trash2 size={12} />
                        Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {!filtered.length && (
              <p
                className="px-5 py-10 text-center text-xs"
                style={{ color: "var(--text-muted)" }}
              >
                {cuisines.length
                  ? "No cuisines match your search."
                  : "No cuisines found. Add your first cuisine to get started."}
              </p>
            )}
          </>
        )}
      </Panel>

      <p className="mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
        Cuisine information is managed directly in Supabase.
      </p>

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
            aria-labelledby="cuisine-dialog-title"
            className="w-full max-w-md overflow-hidden rounded-xl border shadow-(--shadow)"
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
                <h2 id="cuisine-dialog-title" className="m-0 text-sm font-bold">
                  {editingCuisine ? "Edit cuisine" : "Add cuisine"}
                </h2>

                <p
                  className="mb-0 mt-1 text-[10px]"
                  style={{ color: "var(--text-muted)" }}
                >
                  Enter the cuisine name below.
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
                  htmlFor="cuisine-name"
                  className="mb-2 block text-[11px] font-semibold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Cuisine name
                </label>

                <input
                  id="cuisine-name"
                  type="text"
                  placeholder="e.g. Indian"
                  disabled={isSaving}
                  {...register("name", {
                    required: "Cuisine name is required.",
                    validate: (value) =>
                      value.trim().length > 0 ||
                      "Cuisine name cannot be empty.",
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
                    : editingCuisine
                      ? "Save changes"
                      : "Create cuisine"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}

      {cuisineToDelete && (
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
            aria-labelledby="delete-cuisine-title"
            aria-describedby="delete-cuisine-description"
            className="w-full max-w-sm overflow-hidden rounded-xl border shadow-(--shadow)"
            style={{
              background: "var(--surface)",
              borderColor: "var(--border)",
            }}
          >
            <div className="p-5">
              <div
                className="mb-4 grid h-10 w-10 place-items-center rounded-full"
                style={{
                  background: "var(--accent-soft)",
                  color: "var(--accent)",
                }}
              >
                <Trash2 size={18} />
              </div>

              <h2 id="delete-cuisine-title" className="m-0 text-sm font-bold">
                Delete cuisine?
              </h2>

              <p
                id="delete-cuisine-description"
                className="mb-0 mt-2 text-xs leading-5"
                style={{ color: "var(--text-secondary)" }}
              >
                Are you sure you want to delete{" "}
                <strong>{cuisineToDelete.name || "this cuisine"}</strong>? This
                action cannot be undone.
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
                className="h-10 rounded-lg border px-4 text-xs font-semibold disabled:opacity-50"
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
                    Delete cuisine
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
