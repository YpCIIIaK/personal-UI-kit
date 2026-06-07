"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";

type Align = "start" | "end";

export function DropdownMenu({
  trigger,
  children,
  align = "start",
  className,
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: Align;
  className?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [coords, setCoords] = React.useState({ top: 0, left: 0, width: 0 });
  const [mounted, setMounted] = React.useState(false);
  const triggerRef = React.useRef<HTMLDivElement>(null);
  const menuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => setMounted(true), []);

  const place = React.useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setCoords({
      top: r.bottom + 6,
      left: align === "end" ? r.right : r.left,
      width: r.width,
    });
  }, [align]);

  React.useEffect(() => {
    if (!open) return;
    place();
    const onScroll = () => place();
    const onDown = (e: MouseEvent) => {
      if (triggerRef.current?.contains(e.target as Node)) return;
      if (menuRef.current?.contains(e.target as Node)) return;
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
            ref={menuRef}
            role="menu"
            onClick={() => setOpen(false)}
            style={{
              position: "fixed",
              top: coords.top,
              left: coords.left,
              transform: align === "end" ? "translateX(-100%)" : undefined,
              minWidth: Math.max(coords.width, 192),
            }}
            className={cn(
              "animate-enter z-[120] overflow-hidden rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg",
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

export function DropdownItem({
  children,
  icon,
  shortcut,
  destructive,
  disabled,
  onSelect,
  className,
}: {
  children: React.ReactNode;
  icon?: React.ReactNode;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  onSelect?: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      role="menuitem"
      disabled={disabled}
      onClick={onSelect}
      className={cn(
        "flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm transition-colors outline-none",
        "hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent",
        "disabled:pointer-events-none disabled:opacity-50",
        destructive &&
          "text-destructive hover:bg-destructive/10 hover:text-destructive",
        className
      )}
    >
      {icon && <span className="[&_svg]:size-4">{icon}</span>}
      <span className="flex-1 text-left">{children}</span>
      {shortcut && (
        <span className="text-xs tracking-widest text-muted-foreground">
          {shortcut}
        </span>
      )}
    </button>
  );
}

export function DropdownLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="px-2.5 py-1.5 text-xs font-semibold text-muted-foreground">
      {children}
    </div>
  );
}

export function DropdownSeparator() {
  return <div className="my-1 h-px bg-border" />;
}
