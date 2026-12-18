"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useClickOutside } from "@/components/hooks/useClickOutside";
import {
  dietaryOptions,
  type DietaryFilter,
  type MenuSortOption,
} from "../types/menu";

import { CuisineDropdown } from "./CuisineDropdown";
import { MenuSortDropdown } from "./MenuSortDropdown";

type MenuFiltersProps = {
  cuisines: string[];
  categories: string[];
  cuisine: string;
  category: string;
  dietaryType: DietaryFilter;
  query: string;
  sortBy: MenuSortOption;
  onCuisineChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onDietaryChange: (value: DietaryFilter) => void;
  onQueryChange: (value: string) => void;
  onSortChange: (value: MenuSortOption) => void;
};

export function MenuFilters({
  cuisines,
  categories,
  cuisine,
  category,
  dietaryType,
  query,
  sortBy,
  onCuisineChange,
  onCategoryChange,
  onDietaryChange,
  onQueryChange,
  onSortChange,
}: MenuFiltersProps) {
  const [categoryOpen, setCategoryOpen] = useState(false);
  const categoryRef = useRef<HTMLDivElement>(null);

  const closeCategoryDropdown = useCallback(() => {
    setCategoryOpen(false);
  }, []);

  useClickOutside(categoryRef, closeCategoryDropdown);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setCategoryOpen(false);
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="mb-7.5 flex flex-wrap items-center justify-between gap-4.5 max-[700px]:mb-4 max-[700px]:flex max-[700px]:flex-col max-[700px]:items-stretch max-[700px]:gap-3">
      {/* Cuisine dropdown */}
      <div className="order-1 max-[700px]:order-2">
        <CuisineDropdown
          cuisines={cuisines}
          value={cuisine}
          onChange={onCuisineChange}
        />
      </div>

      {/* Dietary filters */}
      <div
        className="order-2 flex flex-wrap items-center gap-2 max-[950px]:flex-[1_1_100%] max-[700px]:order-3 max-[700px]:flex-nowrap max-[700px]:gap-1.5"
        aria-label="Filter by dietary preference"
      >
        {dietaryOptions.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={dietaryType === option}
            onClick={() => onDietaryChange(option)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-[30px] border px-3.25 py-2.25 text-[10px] font-[750] transition-colors max-[700px]:px-3 max-[700px]:py-2 ${
              dietaryType === option
                ? "border-accent bg-accent text-[#1b1713]"
                : "border-line bg-transparent text-[#b6bbb3]"
            }`}
          >
            {option === "Veg" && (
              <span
                className="h-2 w-2 rounded-full bg-[#69b76b]"
                aria-hidden="true"
              />
            )}

            {option === "Non-veg" && (
              <span
                className="h-2 w-2 rounded-full bg-[#d96b67]"
                aria-hidden="true"
              />
            )}

            {option === "All" ? "All dishes" : option}
          </button>
        ))}
      </div>

      {/* Category and sorting controls */}
      <div className="order-3 flex flex-wrap items-center gap-3 max-[700px]:order-4 max-[700px]:grid max-[700px]:grid-cols-2 max-[700px]:gap-2.5">
        {/* Category dropdown */}
        <div
          className={`relative w-45 flex-[0_0_180px] max-md:w-40 max-md:basis-40 max-[700px]:w-full max-[700px]:min-w-0 max-[700px]:flex-none ${
            categoryOpen ? "z-30" : "z-10"
          }`}
          ref={categoryRef}
        >
          <button
            type="button"
            className={`flex min-h-10.5 w-full cursor-pointer items-center justify-between gap-2.5 rounded-[7px] border bg-surface px-3.25 text-left text-[11px] text-foreground transition-colors duration-200 hover:border-accent/60 max-[600px]:min-h-10 max-[700px]:gap-1.5 max-[700px]:px-2.5 max-[700px]:text-[10px] ${
              categoryOpen ? "border-accent/60" : "border-line"
            }`}
            onClick={() => setCategoryOpen((open) => !open)}
            aria-expanded={categoryOpen}
            aria-haspopup="listbox"
            aria-label="Filter by category"
          >
            <span className="truncate">
              {category === "All" ? "All categories" : category}
            </span>

            <svg
              className={`shrink-0 text-accent transition-transform duration-200 ${
                categoryOpen ? "rotate-180" : ""
              }`}
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {categoryOpen && (
            <div
              className="scrollbar-tasty animate-dropdown-appear absolute top-[calc(100%+7px)] left-0 max-h-55 w-full overflow-x-hidden overflow-y-auto rounded-lg border border-accent/20 bg-surface p-1.25 shadow-[0_12px_30px_rgba(0,0,0,0.4)] max-md:max-h-47.5 max-[600px]:max-h-45 max-[700px]:max-h-44"
              role="listbox"
            >
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="option"
                  aria-selected={category === item}
                  className={`flex min-h-8.5 w-full cursor-pointer items-center justify-between gap-2 rounded-[5px] border-0 px-2.5 py-1.75 text-left text-[11px] transition-colors duration-150 ${
                    category === item
                      ? "bg-accent/13 font-bold text-accent"
                      : "bg-transparent text-[#b8bbb5] hover:bg-accent/10 hover:text-foreground"
                  }`}
                  onClick={() => {
                    onCategoryChange(item);
                    setCategoryOpen(false);
                  }}
                >
                  <span>{item === "All" ? "All categories" : item}</span>

                  {category === item && (
                    <span className="text-[12px] font-bold text-accent">✓</span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        <MenuSortDropdown value={sortBy} onChange={onSortChange} />
      </div>

      {/* Search */}
      <input
        className="order-4 w-55 rounded-[7px] border border-line bg-input-bg px-3.5 py-3.25 text-[12px] text-foreground outline-none placeholder:text-[#737a71] focus:border-accent max-[950px]:w-47.5 max-[950px]:flex-[0_0_190px] max-[700px]:order-1 max-[700px]:h-10 max-[700px]:min-h-10 max-[700px]:w-full max-[700px]:flex-none max-[700px]:px-3 max-[700px]:py-0 max-[700px]:text-[11px] max-[700px]:leading-normal"
        placeholder="Search dishes..."
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
      />
    </div>
  );
}
