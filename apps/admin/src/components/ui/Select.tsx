"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import type { KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";

import { useAnchoredPosition } from "@/hooks/useAnchoredPosition";
import { useClickOutside } from "@/hooks/useClickOutside";

export type SelectOption<T extends string = string> = {
  value: T;
  label: string;
};

type SelectProps<T extends string> = {
  value: T;
  options: readonly SelectOption<T>[];
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
  disabled?: boolean;
};

export function Select<T extends string>({
  value,
  options,
  onChange,
  ariaLabel,
  className = "",
  disabled = false,
}: SelectProps<T>) {
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const selectedOption = options.find((option) => option.value === value);

  const effectiveActiveIndex =
    options.length === 0 ? -1 : Math.min(activeIndex, options.length - 1);

  const position = useAnchoredPosition(isOpen, triggerRef, options.length);

  const refs = useMemo(() => [triggerRef, popupRef], []);

  const closeSelect = useCallback((restoreFocus = true) => {
    setIsOpen(false);

    if (restoreFocus) {
      triggerRef.current?.focus();
    }
  }, []);

  const handleClickOutside = useCallback(() => {
    closeSelect(false);
  }, [closeSelect]);

  useClickOutside(refs, handleClickOutside, isOpen);

  useEffect(() => {
    if (isOpen) {
      popupRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || effectiveActiveIndex < 0) return;

    document
      .getElementById(`${id}-option-${effectiveActiveIndex}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [effectiveActiveIndex, id, isOpen]);

  function openSelect() {
    if (disabled || options.length === 0) return;

    const selectedIndex = options.findIndex((option) => option.value === value);

    setActiveIndex(Math.max(0, selectedIndex));
    setIsOpen(true);
  }

  function selectOption(option: SelectOption<T>) {
    onChange(option.value);
    closeSelect();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      closeSelect();
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) =>
        options.length ? (current + 1) % options.length : 0,
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) =>
        options.length ? (current - 1 + options.length) % options.length : 0,
      );
    }

    if (event.key === "Home" && options.length > 0) {
      event.preventDefault();
      setActiveIndex(0);
    }

    if (event.key === "End" && options.length > 0) {
      event.preventDefault();
      setActiveIndex(options.length - 1);
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();

      const option = options[effectiveActiveIndex];

      if (option) {
        selectOption(option);
      }
    }

    if (event.key === "Tab") {
      closeSelect(false);
    }
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={`${id}-listbox`}
        disabled={disabled}
        onClick={() => (isOpen ? closeSelect() : openSelect())}
        className={`flex h-10 min-w-0 shrink-0 items-center justify-between gap-2 rounded-lg border px-2 text-left text-xs outline-none transition-colors focus:border-(--accent) disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
        style={{
          background: "var(--surface)",
          borderColor: "var(--border)",
          color: "var(--text-primary)",
        }}
      >
        <span className="min-w-0 flex-1 truncate">
          {selectedOption?.label ?? "Select an option"}
        </span>

        <ChevronDown
          size={15}
          className={`shrink-0 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen &&
        !disabled &&
        createPortal(
          <div
            ref={popupRef}
            id={`${id}-listbox`}
            role="listbox"
            aria-label={ariaLabel}
            aria-activedescendant={
              effectiveActiveIndex >= 0
                ? `${id}-option-${effectiveActiveIndex}`
                : undefined
            }
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="fixed z-100 overflow-y-auto rounded-lg border p-1 shadow-xl outline-none"
            style={{
              top: position.top,
              left: position.left,
              width: position.width,
              maxHeight: position.maxHeight,
              background: "var(--surface)",
              borderColor: "var(--border)",
              color: "var(--text-primary)",
            }}
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isActive = index === effectiveActiveIndex;

              return (
                <div
                  key={option.value}
                  id={`${id}-option-${index}`}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => selectOption(option)}
                  className="flex min-h-9 cursor-pointer items-center justify-between gap-2 rounded-md px-3 py-2 text-xs"
                  style={{
                    background: isActive ? "var(--accent-soft)" : "transparent",
                    color: isSelected ? "var(--accent)" : "var(--text-primary)",
                    fontWeight: isSelected ? 700 : 500,
                  }}
                >
                  <span className="min-w-0 wrap-break-word">
                    {option.label}
                  </span>

                  {isSelected && <Check size={14} className="shrink-0" />}
                </div>
              );
            })}
          </div>,
          document.body,
        )}
    </>
  );
}
