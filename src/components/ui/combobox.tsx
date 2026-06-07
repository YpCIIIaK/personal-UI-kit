"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { Check, ChevronsUpDown, Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

export interface ComboOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface BaseProps {
  options: ComboOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: string;
  disabled?: boolean;
  className?: string;
}

/* ----------------------------- single Combobox ---------------------------- */

export function Combobox({
  options,
  value,
  defaultValue,
  onChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyText = "No results.",
  disabled,
  className,
}: BaseProps & {
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}) {
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value ?? internal;
  const selected = options.find((o) => o.value === current);

  return (
    <Listbox
      options={options}
      selectedValues={current ? [current] : []}
      onSelect={(v) => {
        setInternal(v);
        onChange?.(v);
      }}
      closeOnSelect
      disabled={disabled}
      className={className}
      searchPlaceholder={searchPlaceholder}
      emptyText={emptyText}
      trigger={
        <span className={cn("truncate", !selected && "text-muted-foreground")}>
          {selected?.label ?? placeholder}
        </span>
      }
    />
  );
}

/* ------------------------------ MultiSelect ------------------------------- */

export function MultiSelect({
  options,
  value,
  defaultValue = [],
  onChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyText = "No results.",
  max,
  disabled,
  className,
}: BaseProps & {
  value?: string[];
  defaultValue?: string[];
  max?: number;
  onChange?: (value: string[]) => void;
}) {
  const [internal, setInternal] = React.useState<string[]>(defaultValue);
  const current = value ?? internal;

  const set = (next: string[]) => {
    setInternal(next);
    onChange?.(next);
  };

  const toggle = (v: string) => {
    if (current.includes(v)) set(current.filter((x) => x !== v));
    else if (max == null || current.length < max) set([...current, v]);
  };

  const selectedOpts = options.filter((o) => current.includes(o.value));

  return (
    <Listbox
      options={options}
      selectedValues={current}
      onSelect={toggle}
      disabled={disabled}
      className={className}
      searchPlaceholder={searchPlaceholder}
      emptyText={emptyText}
      trigger={
        selectedOpts.length ? (
          <span className="flex flex-wrap gap-1">
            {selectedOpts.map((o) => (
              <span
                key={o.value}
                className="inline-flex items-center gap-1 rounded bg-accent px-1.5 py-0.5 text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  toggle(o.value);
                }}
              >
                {o.label}
                <X className="size-3 text-muted-foreground" />
              </span>
            ))}
          </span>
        ) : (
          <span className="text-muted-foreground">{placeholder}</span>
        )
      }
    />
  );
}

/* --------------------------- shared listbox core -------------------------- */

function Listbox({
  options,
  selectedValues,
  onSelect,
  trigger,
  closeOnSelect = false,
  disabled,
  className,
  searchPlaceholder,
  emptyText,
}: {
  options: ComboOption[];
  selectedValues: string[];
  onSelect: (value: string) => void;
  trigger: React.ReactNode;
  closeOnSelect?: boolean;
  disabled?: boolean;
  className?: string;
  searchPlaceholder?: string;
  emptyText?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [mounted, setMounted] = React.useState(false);
  const [coords, setCoords] = React.useState({ top: 0, left: 0, width: 0 });
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => setMounted(true), []);

  const place = React.useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setCoords({ top: r.bottom + 6, left: r.left, width: r.width });
  }, []);

  React.useEffect(() => {
    if (!open) return;
    place();
    setQuery("");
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

  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "flex min-h-10 w-full items-center justify-between gap-2 rounded-lg border border-input bg-background px-3 py-1.5 text-left text-sm shadow-xs transition-colors",
          "focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30",
          "disabled:cursor-not-allowed disabled:opacity-50",
          open && "border-ring ring-2 ring-ring/30",
          className
        )}
      >
        {trigger}
        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground" />
      </button>

      {mounted &&
        open &&
        createPortal(
          <div
            ref={panelRef}
            style={{
              position: "fixed",
              top: coords.top,
              left: coords.left,
              width: coords.width,
            }}
            className="animate-enter z-[120] overflow-hidden rounded-lg border border-border bg-popover text-popover-foreground shadow-lg"
          >
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Search className="size-4 text-muted-foreground" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="h-9 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
            </div>
            <div className="max-h-60 overflow-auto p-1">
              {filtered.length === 0 && (
                <div className="px-2.5 py-6 text-center text-sm text-muted-foreground">
                  {emptyText}
                </div>
              )}
              {filtered.map((o) => {
                const isSel = selectedValues.includes(o.value);
                return (
                  <button
                    key={o.value}
                    type="button"
                    disabled={o.disabled}
                    onClick={() => {
                      onSelect(o.value);
                      if (closeOnSelect) setOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-sm transition-colors",
                      "hover:bg-accent hover:text-accent-foreground",
                      "disabled:pointer-events-none disabled:opacity-50",
                      isSel && "bg-accent/50 font-medium"
                    )}
                  >
                    {o.label}
                    {isSel && <Check className="size-4 text-primary" />}
                  </button>
                );
              })}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
