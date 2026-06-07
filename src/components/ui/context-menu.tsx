"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";

export interface ContextMenuEntry {
  label?: string;
  icon?: React.ReactNode;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  separator?: boolean;
  onSelect?: () => void;
}

export function ContextMenu({
  items,
  children,
  className,
}: {
  items: ContextMenuEntry[];
  children: React.ReactNode;
  className?: string;
}) {
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  const [mounted, setMounted] = React.useState(false);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => setMounted(true), []);

  React.useEffect(() => {
    if (!pos) return;
    const close = () => setPos(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPos(null);
    document.addEventListener("click", close);
    document.addEventListener("scroll", close, true);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("scroll", close, true);
      document.removeEventListener("keydown", onKey);
    };
  }, [pos]);

  // keep menu within viewport
  const coords = React.useMemo(() => {
    if (!pos) return null;
    const W = 200;
    const H = items.length * 34 + 8;
    return {
      x: Math.min(pos.x, window.innerWidth - W - 8),
      y: Math.min(pos.y, window.innerHeight - H - 8),
    };
  }, [pos, items.length]);

  return (
    <>
      <div
        onContextMenu={(e) => {
          e.preventDefault();
          setPos({ x: e.clientX, y: e.clientY });
        }}
      >
        {children}
      </div>
      {mounted &&
        coords &&
        createPortal(
          <div
            ref={menuRef}
            style={{ position: "fixed", top: coords.y, left: coords.x, minWidth: 192 }}
            className={cn(
              "animate-enter z-[130] overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg",
              className
            )}
          >
            {items.map((it, i) =>
              it.separator ? (
                <div key={i} className="my-1 h-px bg-border" />
              ) : (
                <button
                  key={i}
                  type="button"
                  disabled={it.disabled}
                  onClick={() => {
                    it.onSelect?.();
                    setPos(null);
                  }}
                  className={cn(
                    "flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm transition-colors outline-none",
                    "hover:bg-accent hover:text-accent-foreground",
                    "disabled:pointer-events-none disabled:opacity-50",
                    it.destructive && "text-destructive hover:bg-destructive/10 hover:text-destructive"
                  )}
                >
                  {it.icon && <span className="[&_svg]:size-4">{it.icon}</span>}
                  <span className="flex-1 text-left">{it.label}</span>
                  {it.shortcut && (
                    <span className="text-xs tracking-widest text-muted-foreground">
                      {it.shortcut}
                    </span>
                  )}
                </button>
              )
            )}
          </div>,
          document.body
        )}
    </>
  );
}
