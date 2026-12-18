"use client";

import { useMemo, useState } from "react";
import type {
  MenuItem,
  DietaryFilter,
  MenuSortOption,
} from "@/features/menu/types/menu";

import { MenuCard } from "./MenuCard";
import { MenuFilters } from "./MenuFilters";
import { MenuPagination } from "./MenuPagination";
import { MenuEmptyState } from "./MenuEmptyState";

const ITEMS_PER_PAGE = 12;

type MenuClientProps = {
  menuItems: MenuItem[];
};

export function MenuClient({ menuItems }: MenuClientProps) {
  const [cuisine, setCuisine] = useState("All");
  const [category, setCategory] = useState("All");
  const [dietaryType, setDietaryType] = useState<DietaryFilter>("All");
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<MenuSortOption>("popular");
  const [currentPage, setCurrentPage] = useState(1);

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

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        menuItems
          .filter((item) => {
            const itemCuisine = item.categories?.cuisines?.name ?? "";

            return (
              cuisine === "All" ||
              itemCuisine === cuisine ||
              itemCuisine === "Shared"
            );
          })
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
  }, [menuItems, cuisine]);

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

  const sortedItems = useMemo(() => {
    const items = [...filteredItems];

    switch (sortBy) {
      case "popular":
        return items.sort(
          (a, b) =>
            b.popularity - a.popularity ||
            b.averageRating - a.averageRating ||
            a.name.localeCompare(b.name),
        );

      case "rated":
        return items.sort(
          (a, b) =>
            b.averageRating - a.averageRating ||
            b.reviewCount - a.reviewCount ||
            a.name.localeCompare(b.name),
        );

      case "price-low":
        return items.sort(
          (a, b) => a.price - b.price || a.name.localeCompare(b.name),
        );

      case "price-high":
        return items.sort(
          (a, b) => b.price - a.price || a.name.localeCompare(b.name),
        );

      case "newest":
        return items.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
        );

      case "name-asc":
        return items.sort((a, b) => a.name.localeCompare(b.name));

      case "name-desc":
        return items.sort((a, b) => b.name.localeCompare(a.name));

      case "recommended":
      default: {
        const categoryOrder = new Map(
          categories
            .filter((item) => item !== "All")
            .map((item, index) => [item.toLowerCase(), index]),
        );

        return items.sort((a, b) => {
          const categoryA = a.categories?.name?.toLowerCase() ?? "";
          const categoryB = b.categories?.name?.toLowerCase() ?? "";

          const orderA =
            categoryOrder.get(categoryA) ?? Number.MAX_SAFE_INTEGER;
          const orderB =
            categoryOrder.get(categoryB) ?? Number.MAX_SAFE_INTEGER;

          return orderA - orderB;
        });
      }
    }
  }, [filteredItems, sortBy, categories]);

  const totalPages = Math.ceil(sortedItems.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentItems = sortedItems.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  function handleCuisineChange(value: string) {
    setCuisine(value);
    setCategory("All");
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

  function handleSortChange(value: MenuSortOption) {
    setSortBy(value);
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
        sortBy={sortBy}
        onCuisineChange={handleCuisineChange}
        onCategoryChange={handleCategoryChange}
        onDietaryChange={handleDietaryChange}
        onQueryChange={handleQueryChange}
        onSortChange={handleSortChange}
      />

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
