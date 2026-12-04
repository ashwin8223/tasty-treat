"use client";

import { useMemo, useState } from "react";
import type { MenuItem } from "@/data/data-service";
import { MenuCard } from "./MenuCard";
import { MenuFilters } from "./MenuFilters";
import { MenuPagination } from "./MenuPagination";
import { MenuEmptyState } from "./MenuEmptyState";
import type { DietaryFilter } from "../types/menu";

const ITEMS_PER_PAGE = 12;

type MenuClientProps = {
  menuItems: MenuItem[];
};

export function MenuClient({ menuItems }: MenuClientProps) {
  const [cuisine, setCuisine] = useState("All");
  const [category, setCategory] = useState("All");
  const [dietaryType, setDietaryType] = useState<DietaryFilter>("All");
  const [query, setQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Get unique cuisine names from menu items.
  const cuisines = useMemo(() => {
    const uniqueCuisines = Array.from(
      new Set(
        menuItems
          .map((item) => item.categories?.cuisines?.name)
          .filter((name): name is string => Boolean(name) && name !== "Shared"),
      ),
    );

    return ["All", ...uniqueCuisines.sort((a, b) => a.localeCompare(b))];
  }, [menuItems]);

  // Get unique category names and place Desserts and Beverages at the end.
  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        menuItems
          .map((item) => item.categories?.name)
          .filter((name): name is string => Boolean(name)),
      ),
    );

    const sortedCategories = uniqueCategories.sort((a, b) =>
      a.localeCompare(b),
    );

    const desserts = sortedCategories.filter(
      (name) => name.toLowerCase() === "desserts",
    );

    const beverages = sortedCategories.filter(
      (name) => name.toLowerCase() === "beverages",
    );

    const mainCategories = sortedCategories.filter(
      (name) =>
        name.toLowerCase() !== "desserts" && name.toLowerCase() !== "beverages",
    );

    return ["All", ...mainCategories, ...desserts, ...beverages];
  }, [menuItems]);

  // Filter menu items.
  const filteredItems = useMemo(
    () =>
      menuItems.filter((item) => {
        const itemCuisine = item.categories?.cuisines?.name ?? "";
        const itemCategory = item.categories?.name ?? "";

        return (
          (cuisine === "All" ||
            itemCuisine === cuisine ||
            itemCuisine === "Shared") &&
          (category === "All" || itemCategory === category) &&
          (dietaryType === "All" || item.dietaryType === dietaryType) &&
          `${item.name} ${item.description ?? ""} ${itemCategory}`
            .toLowerCase()
            .includes(query.toLowerCase())
        );
      }),
    [menuItems, cuisine, category, dietaryType, query],
  );

  // Calculate pagination.
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentItems = filteredItems.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  // Reset pagination whenever a filter changes.
  function handleCuisineChange(value: string) {
    setCuisine(value);
    setCurrentPage(1);
  }

  function handleCategoryChange(value: string) {
    setCategory(value);
    setCurrentPage(1);
  }

  function handleDietaryChange(value: DietaryFilter) {
    setDietaryType(value);
    setCurrentPage(1);
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    setCurrentPage(1);
  }

  return (
    <section className="mx-auto w-[min(1160px,calc(100%-48px))] py-25 max-[700px]:w-[min(calc(100%-32px),560px)] max-[700px]:py-12">
      <MenuFilters
        cuisines={cuisines}
        categories={categories}
        cuisine={cuisine}
        category={category}
        dietaryType={dietaryType}
        query={query}
        onCuisineChange={handleCuisineChange}
        onCategoryChange={handleCategoryChange}
        onDietaryChange={handleDietaryChange}
        onQueryChange={handleQueryChange}
      />

      {/* Menu items and pagination */}
      {currentItems.length > 0 ? (
        <>
          <div className="grid grid-cols-4 gap-5 max-[950px]:grid-cols-2 max-[700px]:gap-x-3.25 max-[700px]:gap-y-6">
            {currentItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <MenuPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      ) : (
        <MenuEmptyState />
      )}
    </section>
  );
}
