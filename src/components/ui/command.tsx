"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Search } from "lucide-react";
import { cn } from "@/lib/cn";

export interface CommandAction {
  id: string;
  label: string;
  group?: string;
  icon?: React.ReactNode;
  shortcut?: string;
  keywords?: string;
  onSelect?: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  actions,
  placeholder = "Type a command or search…",
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  actions: CommandAction[];
  placeholder?: string;
}) {
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  const filtered = React.useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return actions;
    return actions.filter((a) =>
      (a.label + " " + (a.keywords ?? "") + " " + (a.group ?? ""))
        .toLowerCase()
        .includes(q)
    );
  }, [query, actions]);

  React.useEffect(() => setActive(0), [query]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(a + 1, filtered.length - 1));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
      }
      if (e.key === "Enter") {
        e.preventDefault();
        const sel = filtered[active];
        if (sel) {
          sel.onSelect?.();
          onOpenChange(false);
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, filtered, active, onOpenChange]);

  React.useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  if (!mounted || !open) return null;

  const groups = filtered.reduce<Record<string, CommandAction[]>>((acc, a) => {
    const g = a.group ?? "";
    (acc[g] ??= []).push(a);
    return acc;
  }, {});

  let flatIndex = -1;

  return createPortal(
    <div className="fixed inset-0 z-[150] flex items-start justify-center p-4 pt-[12vh]">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-[enter_0.15s_ease-out]"
        onClick={() => onOpenChange(false)}
      />
      <div className="animate-slide-up relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-popover text-popover-foreground shadow-xl">
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={placeholder}
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ESC
          </kbd>
        </div>
        <div className="max-h-80 overflow-auto p-2">
          {filtered.length === 0 && (
            <div className="py-8 text-center text-sm text-muted-foreground">
              No results for “{query}”
            </div>
          )}
          {Object.entries(groups).map(([group, items]) => (
            <div key={group} className="mb-1">
              {group && (
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground">
                  {group}
                </div>
              )}
              {items.map((a) => {
                flatIndex++;
                const isActive = flatIndex === active;
                return (
                  <button
                    key={a.id}
                    onMouseMove={() => setActive(filtered.indexOf(a))}
                    onClick={() => {
                      a.onSelect?.();
                      onOpenChange(false);
                    }}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors",
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "text-foreground"
                    )}
                  >
                    {a.icon && (
                      <span className="text-muted-foreground [&_svg]:size-4">
                        {a.icon}
                      </span>
                    )}
                    <span className="flex-1 text-left">{a.label}</span>
                    {a.shortcut && (
                      <span className="text-xs tracking-widest text-muted-foreground">
                        {a.shortcut}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}
