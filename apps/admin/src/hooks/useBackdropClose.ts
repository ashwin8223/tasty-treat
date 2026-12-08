import { useCallback } from "react";
import type { MouseEventHandler } from "react";

export function useBackdropClose(
  onClose: () => void,
  enabled = true,
): MouseEventHandler<HTMLDivElement> {
  return useCallback(
    (event) => {
      if (enabled && event.target === event.currentTarget) {
        onClose();
      }
    },
    [enabled, onClose],
  );
}
