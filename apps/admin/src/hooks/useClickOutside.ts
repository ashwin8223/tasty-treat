import { useEffect } from "react";

type ElementRef = {
  readonly current: HTMLElement | null;
};

export function useClickOutside(
  refs: readonly ElementRef[],
  onClickOutside: () => void,
  enabled = true,
): void {
  useEffect(() => {
    if (!enabled) return;

    function handlePointerDown(event: PointerEvent): void {
      const target = event.target;

      if (!(target instanceof Node)) return;

      const clickedInside = refs.some((ref) => ref.current?.contains(target));

      if (!clickedInside) {
        onClickOutside();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [refs, onClickOutside, enabled]);
}
