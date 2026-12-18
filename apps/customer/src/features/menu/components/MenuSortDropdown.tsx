"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useClickOutside } from "@/components/hooks/useClickOutside";
import { menuSortOptions, type MenuSortOption } from "../types/menu";

type MenuSortDropdownProps = {
  value: MenuSortOption;
  onChange: (value: MenuSortOption) => void;
};

export function MenuSortDropdown({ value, onChange }: MenuSortDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const closeDropdown = useCallback(() => {
    setIsOpen(false);
  }, []);

  useClickOutside(dropdownRef, closeDropdown);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const selectedOption = menuSortOptions.find(
    (option) => option.value === value,
  );

  return (
    <div
      className={`relative w-45 flex-[0_0_180px] max-md:w-40 max-md:basis-40 max-[700px]:w-full max-[700px]:min-w-0 max-[700px]:flex-none ${
        isOpen ? "z-30" : "z-10"
      }`}
      ref={dropdownRef}
    >
      <button
        type="button"
        className={`flex min-h-10.5 w-full cursor-pointer items-center justify-between gap-2.5 rounded-[7px] border bg-surface px-3.25 text-left text-[11px] text-foreground transition-colors duration-200 hover:border-accent/60 max-[600px]:min-h-10 ${
          isOpen ? "border-accent/60" : "border-line"
        }`}
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label="Sort menu items"
      >
        <span className="truncate">
          {selectedOption?.label ?? "Recommended"}
        </span>

        <svg
          className={`shrink-0 text-accent transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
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

      {isOpen && (
        <div
          className="scrollbar-tasty animate-dropdown-appear absolute top-[calc(100%+7px)] left-0 max-h-55 w-full overflow-x-hidden overflow-y-auto rounded-lg border border-accent/20 bg-surface p-1.25 shadow-[0_12px_30px_rgba(0,0,0,0.4)] max-md:max-h-47.5 max-[600px]:max-h-45 max-[700px]:max-h-44"
          role="listbox"
        >
          {menuSortOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              role="option"
              aria-selected={value === option.value}
              className={`flex min-h-8.5 w-full cursor-pointer items-center justify-between gap-2 rounded-[5px] border-0 px-2.5 py-1.75 text-left text-[11px] transition-colors duration-150 ${
                value === option.value
                  ? "bg-accent/13 font-bold text-accent"
                  : "bg-transparent text-[#b8bbb5] hover:bg-accent/10 hover:text-foreground"
              }`}
              onClick={() => {
                onChange(option.value);
                setIsOpen(false);
              }}
            >
              <span>{option.label}</span>

              {value === option.value && (
                <span className="text-[12px] font-bold text-accent">
                  {"\u2713"}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
