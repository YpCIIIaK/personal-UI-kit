"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";

type Align = "start" | "end" | "center";

export function Popover({
  trigger,
  children,
  align = "start",
  width = 288,
  className,
}: {
  trigger: React.ReactNode;
  children: React.ReactNode | ((close: () => void) => React.ReactNode);
  align?: Align;
  width?: number;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [coords, setCoords] = React.useState({ top: 0, left: 0 });
  const [mounted, setMounted] = React.useState(false);
  const triggerRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);

  React.useEffect(() => setMounted(true), []);

  const place = React.useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const left =
      align === "end"
        ? r.right
        : align === "center"
        ? r.left + r.width / 2
        : r.left;
    setCoords({ top: r.bottom + 6, left });
  }, [align]);

  React.useEffect(() => {
    if (!open) return;
    place();
    const onScroll = () => place();
    const onDown = (e: MouseEvent) => {
      if (triggerRef.current?.contains(e.target as Node)) return;
      if (panelRef.current?.contains(e.target as Node)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", onScroll);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, place]);

  const transform =
    align === "end"
      ? "translateX(-100%)"
      : align === "center"
      ? "translateX(-50%)"
      : undefined;

  return (
    <>
      <div
        ref={triggerRef}
        className="inline-block"
        onClick={() => setOpen((o) => !o)}
      >
        {trigger}
      </div>
      {mounted &&
        open &&
        createPortal(
          <div
            ref={panelRef}
            style={{
              position: "fixed",
              top: coords.top,
              left: coords.left,
              transform,
              width,
            }}
            className={cn(
              "animate-enter z-[120] rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg",
              className
            )}
          >
            {typeof children === "function" ? children(close) : children}
          </div>,
          document.body
        )}
    </>
  );
}
