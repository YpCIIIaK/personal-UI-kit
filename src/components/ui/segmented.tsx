"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface SegmentedItem {
  value: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
}

export function Segmented({
  items,
  value,
  defaultValue,
  onChange,
  size = "md",
  className,
}: {
  items: SegmentedItem[];
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  size?: "sm" | "md";
  className?: string;
}) {
  const [internal, setInternal] = React.useState(
    defaultValue ?? items[0]?.value
  );
  const current = value ?? internal;
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-lg bg-muted p-1",
        className
      )}
    >
      {items.map((it) => {
        const active = it.value === current;
        return (
          <button
            key={it.value}
            type="button"
            onClick={() => {
              setInternal(it.value);
              onChange?.(it.value);
            }}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
              size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-sm",
              active
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {it.icon}
            {it.label}
          </button>
        );
      })}
    </div>
  );
}
