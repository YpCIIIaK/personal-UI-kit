"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

/**
 * Two-pane resizable split. Drag the handle to resize the first pane.
 * `direction` horizontal => side-by-side; vertical => stacked.
 */
export function Resizable({
  first,
  second,
  direction = "horizontal",
  defaultSize = 50,
  min = 15,
  max = 85,
  className,
}: {
  first: React.ReactNode;
  second: React.ReactNode;
  direction?: "horizontal" | "vertical";
  defaultSize?: number; // percent for first pane
  min?: number;
  max?: number;
  className?: string;
}) {
  const [size, setSize] = React.useState(defaultSize);
  const [dragging, setDragging] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const horizontal = direction === "horizontal";

  React.useEffect(() => {
    if (!dragging) return;
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const pct = horizontal
        ? ((e.clientX - rect.left) / rect.width) * 100
        : ((e.clientY - rect.top) / rect.height) * 100;
      setSize(Math.min(max, Math.max(min, pct)));
    };
    const onUp = () => setDragging(false);
    document.addEventListener("mousemove", onMove);
    document.addEventListener("mouseup", onUp);
    document.body.style.userSelect = "none";
    document.body.style.cursor = horizontal ? "col-resize" : "row-resize";
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    };
  }, [dragging, horizontal, min, max]);

  return (
    <div
      ref={ref}
      className={cn(
        "flex overflow-hidden rounded-xl border border-border",
        horizontal ? "flex-row" : "flex-col",
        className
      )}
    >
      <div style={{ flexBasis: `${size}%` }} className="min-h-0 min-w-0 overflow-auto">
        {first}
      </div>
      <div
        onMouseDown={() => setDragging(true)}
        className={cn(
          "group relative flex shrink-0 items-center justify-center bg-border transition-colors hover:bg-primary/40",
          horizontal ? "w-px cursor-col-resize" : "h-px cursor-row-resize",
          dragging && "bg-primary"
        )}
      >
        <span
          className={cn(
            "absolute rounded-full bg-muted-foreground/30 transition-colors group-hover:bg-primary",
            horizontal ? "h-8 w-1" : "h-1 w-8"
          )}
        />
      </div>
      <div style={{ flexBasis: `${100 - size}%` }} className="min-h-0 min-w-0 overflow-auto">
        {second}
      </div>
    </div>
  );
}
