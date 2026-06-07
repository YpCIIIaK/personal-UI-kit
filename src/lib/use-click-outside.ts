"use client";

import * as React from "react";

export function useClickOutside<T extends HTMLElement>(
  handler: () => void,
  active = true
) {
  const ref = React.useRef<T>(null);
  React.useEffect(() => {
    if (!active) return;
    function onPointer(e: MouseEvent | TouchEvent) {
      const el = ref.current;
      if (el && !el.contains(e.target as Node)) handler();
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") handler();
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("touchstart", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("touchstart", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [handler, active]);
  return ref;
}
