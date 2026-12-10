import { useEffect, useState } from "react";
import type { RefObject } from "react";

type Position = {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
};

const DEFAULT_POSITION: Position = {
  top: 0,
  left: 0,
  width: 0,
  maxHeight: 280,
};

export function useAnchoredPosition<T extends HTMLElement>(
  isOpen: boolean,
  triggerRef: RefObject<T | null>,
  itemCount: number,
  minWidth = 160,
) {
  const [position, setPosition] = useState<Position>(DEFAULT_POSITION);

  useEffect(() => {
    if (!isOpen) return;

    function updatePosition() {
      const trigger = triggerRef.current;
      if (!trigger) return;

      const rect = trigger.getBoundingClientRect();
      const margin = 12;
      const gap = 6;
      const preferredHeight = 280;

      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const availableWidth = Math.max(0, viewportWidth - margin * 2);

      const width = Math.min(Math.max(rect.width, minWidth), availableWidth);

      const left = Math.max(
        margin,
        Math.min(rect.left, viewportWidth - width - margin),
      );

      const spaceAbove = Math.max(0, rect.top - margin - gap);
      const spaceBelow = Math.max(
        0,
        viewportHeight - rect.bottom - margin - gap,
      );

      const opensAbove =
        spaceBelow < preferredHeight && spaceAbove > spaceBelow;

      const availableSpace = opensAbove ? spaceAbove : spaceBelow;
      const maxHeight = Math.min(preferredHeight, availableSpace);
      const height = Math.min(Math.max(0, itemCount) * 40 + 8, maxHeight);

      setPosition({
        top: opensAbove ? rect.top - height - gap : rect.bottom + gap,
        left,
        width,
        maxHeight,
      });
    }

    updatePosition();

    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isOpen, triggerRef, itemCount, minWidth]);

  return position;
}
