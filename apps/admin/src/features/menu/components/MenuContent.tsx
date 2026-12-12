"use client";

import { Panel } from "@/components/ui/Panel";
import { SearchInput } from "@/components/ui/SearchInput";

import type { useMenuPage } from "../hooks/useMenuPage";

import { DeleteMenuItemDialog } from "./DeleteMenuItemDialog";
import { MenuItemFormDialog } from "./MenuItemFormDialog";
import { MenuItemsTable } from "./MenuItemsTable";
import { MenuPagination } from "./MenuPagination";
import { MenuStats } from "./MenuStats";

type MenuContentProps = Pick<
  ReturnType<typeof useMenuPage>,
  | "items"
  | "categories"
  | "filteredItems"
  | "availableCount"
  | "paginatedItems"
  | "search"
  | "currentPage"
  | "pageSize"
  | "totalPages"
  | "isDialogOpen"
  | "editingItem"
  | "itemToDelete"
  | "isUpdating"
  | "isDeleting"
  | "isReadOnly"
  | "roleVerified"
  | "handleSearchChange"
  | "handlePageSizeChange"
  | "openEditDialog"
  | "closeFormDialog"
  | "toggleAvailability"
  | "confirmDelete"
  | "setItemToDelete"
  | "setPage"
>;

export function MenuContent({
  items,
  categories,
  filteredItems,
  availableCount,
  paginatedItems,
  search,
  currentPage,
  pageSize,
  totalPages,
  isDialogOpen,
  editingItem,
  itemToDelete,
  isUpdating,
  isDeleting,
  isReadOnly,
  roleVerified,
  handleSearchChange,
  handlePageSizeChange,
  openEditDialog,
  closeFormDialog,
  toggleAvailability,
  confirmDelete,
  setItemToDelete,
  setPage,
}: MenuContentProps) {
  return (
    <>
      <MenuStats totalCount={items.length} availableCount={availableCount} />

      <Panel
        title="All menu items"
        description={`${filteredItems.length} of ${items.length} menu items`}
        toolbar={
          <div className="flex w-full min-w-0 sm:w-80">
            <SearchInput
              value={search}
              onChange={handleSearchChange}
              placeholder="Search menu items..."
            />
          </div>
        }
      >
        <MenuItemsTable
          items={paginatedItems}
          search={search}
          isUpdating={isUpdating}
          isDeleting={isDeleting}
          isReadOnly={isReadOnly}
          roleVerified={roleVerified}
          onToggleAvailability={toggleAvailability}
          onEdit={openEditDialog}
          onDelete={setItemToDelete}
        />

        {filteredItems.length > 0 && (
          <MenuPagination
            page={currentPage}
            pageSize={pageSize}
            totalItems={filteredItems.length}
            totalPages={totalPages}
            onPageChange={setPage}
            onPageSizeChange={handlePageSizeChange}
          />
        )}
      </Panel>

      <p className="mt-3 text-[10px]" style={{ color: "var(--text-muted)" }}>
        Menu information is managed directly in Supabase.
      </p>

      {isDialogOpen && (
        <MenuItemFormDialog
          categories={categories}
          item={editingItem}
          onClose={closeFormDialog}
        />
      )}

      {itemToDelete && (
        <DeleteMenuItemDialog
          item={itemToDelete}
          isPending={isDeleting}
          onClose={() => {
            if (!isDeleting) {
              setItemToDelete(null);
            }
          }}
          onConfirm={confirmDelete}
        />
      )}
    </>
  );
}
