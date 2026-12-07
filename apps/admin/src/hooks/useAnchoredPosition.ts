import { useEffect, useState } from "react";
import type { RefObject } from "react";

interface Position {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
}

export function useAnchoredPosition<T extends HTMLElement>(
  isOpen: boolean,
  triggerRef: RefObject<T | null>,
  itemCount: number,
) {
  const [position, setPosition] = useState<Position>({
    top: 0,
    left: 0,
    width: 0,
    maxHeight: 280,
  });

  useEffect(() => {
    if (!isOpen) return;

    function updatePosition() {
      const trigger = triggerRef.current;
      if (!trigger) return;

      const rect = trigger.getBoundingClientRect();
      const margin = 12;
      const gap = 6;

      const width = Math.min(rect.width, window.innerWidth - margin * 2);
      const left = Math.max(
        margin,
        Math.min(rect.left, window.innerWidth - width - margin),
      );

      const spaceAbove = rect.top - margin - gap;
      const spaceBelow = window.innerHeight - rect.bottom - margin - gap;
      const opensAbove = spaceBelow < 280 && spaceAbove > spaceBelow;

      const availableSpace = opensAbove ? spaceAbove : spaceBelow;
      const maxHeight = Math.max(80, Math.min(280, availableSpace));
      const height = Math.min(itemCount * 40 + 8, maxHeight);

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
  }, [isOpen, triggerRef, itemCount]);

  return position;
}
