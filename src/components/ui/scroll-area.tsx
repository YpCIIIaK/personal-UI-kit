"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

/**
 * Scroll container with a thin, theme-aware overlay scrollbar that appears on
 * scroll/hover. Falls back to native scrolling everywhere.
 */
export function ScrollArea({
  children,
  className,
  viewportClassName,
  maxHeight,
}: {
  children: React.ReactNode;
  className?: string;
  viewportClassName?: string;
  maxHeight?: number | string;
}) {
  const viewportRef = React.useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = React.useState<{ height: number; top: number } | null>(null);
  const [active, setActive] = React.useState(false);
  const hideTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const update = React.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const { scrollHeight, clientHeight, scrollTop } = el;
    if (scrollHeight <= clientHeight) {
      setThumb(null);
      return;
    }
    const height = Math.max(24, (clientHeight / scrollHeight) * clientHeight);
    const top = (scrollTop / (scrollHeight - clientHeight)) * (clientHeight - height);
    setThumb({ height, top });
  }, []);

  React.useEffect(() => {
    update();
    const el = viewportRef.current;
    if (!el) return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [update]);

  const flash = () => {
    setActive(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setActive(false), 800);
  };

  return (
    <div className={cn("group relative overflow-hidden", className)}>
      <div
        ref={viewportRef}
        onScroll={() => {
          update();
          flash();
        }}
        style={{ maxHeight }}
        className={cn(
          "h-full overflow-y-auto pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          viewportClassName
        )}
      >
        {children}
      </div>
      {thumb && (
        <div className="pointer-events-none absolute right-0.5 top-0 h-full w-1.5">
          <div
            className={cn(
              "w-full rounded-full bg-muted-foreground/40 transition-opacity duration-200",
              active ? "opacity-100" : "opacity-0 group-hover:opacity-60"
            )}
            style={{ height: thumb.height, transform: `translateY(${thumb.top}px)` }}
          />
        </div>
      )}
    </div>
  );
}
