"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";

export function HoverCard({
  trigger,
  children,
  width = 288,
  openDelay = 200,
  closeDelay = 120,
  className,
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
  width?: number;
  openDelay?: number;
  closeDelay?: number;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [mounted, setMounted] = React.useState(false);
  const [coords, setCoords] = React.useState({ top: 0, left: 0 });
  const triggerRef = React.useRef<HTMLSpanElement>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => setMounted(true), []);

  const place = () => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setCoords({ top: r.bottom + 8, left: r.left + r.width / 2 });
  };

  const show = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      place();
      setOpen(true);
    }, openDelay);
  };
  const hide = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(false), closeDelay);
  };

  return (
    <>
      <span
        ref={triggerRef}
        className="inline-flex"
        onMouseEnter={show}
        onMouseLeave={hide}
      >
        {trigger}
      </span>
      {mounted &&
        open &&
        createPortal(
          <div
            onMouseEnter={show}
            onMouseLeave={hide}
            style={{
              position: "fixed",
              top: coords.top,
              left: coords.left,
              transform: "translateX(-50%)",
              width,
            }}
            className={cn(
              "animate-enter z-[120] rounded-xl border border-border bg-popover p-4 text-sm text-popover-foreground shadow-lg",
              className
            )}
          >
            {children}
          </div>,
          document.body
        )}
    </>
  );
}
