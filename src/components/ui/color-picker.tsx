"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";
import { Popover } from "./popover";

const SWATCHES = [
  "#ef4444", "#f97316", "#f59e0b", "#eab308", "#84cc16", "#22c55e",
  "#10b981", "#14b8a6", "#06b6d4", "#0ea5e9", "#3b82f6", "#6366f1",
  "#8b5cf6", "#a855f7", "#d946ef", "#ec4899", "#f43f5e", "#64748b",
  "#000000", "#ffffff",
];

export interface ColorPickerProps {
  value?: string;
  defaultValue?: string;
  swatches?: string[];
  className?: string;
  onChange?: (color: string) => void;
}

export function ColorPicker({
  value,
  defaultValue = "#6366f1",
  swatches = SWATCHES,
  className,
  onChange,
}: ColorPickerProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const color = value ?? internal;

  const set = (c: string) => {
    setInternal(c);
    onChange?.(c);
  };

  return (
    <Popover
      width={216}
      trigger={
        <button
          type="button"
          className={cn(
            "inline-flex h-10 items-center gap-2 rounded-lg border border-input bg-background px-2.5 text-sm shadow-xs transition-colors hover:bg-accent/40",
            className
          )}
        >
          <span
            className="size-5 rounded-md border border-border"
            style={{ background: color }}
          />
          <span className="font-mono text-xs uppercase">{color}</span>
        </button>
      }
    >
      {(close) => (
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-6 gap-1.5">
            {swatches.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  set(s);
                  close();
                }}
                className="flex aspect-square items-center justify-center rounded-md border border-border transition-transform hover:scale-110"
                style={{ background: s }}
              >
                {s.toLowerCase() === color.toLowerCase() && (
                  <Check
                    className={cn(
                      "size-3.5",
                      s === "#ffffff" ? "text-black" : "text-white"
                    )}
                  />
                )}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-border pt-3">
            <input
              type="color"
              value={color}
              onChange={(e) => set(e.target.value)}
              className="size-8 cursor-pointer rounded border border-border bg-transparent p-0.5"
            />
            <input
              type="text"
              value={color}
              onChange={(e) => set(e.target.value)}
              className="h-8 w-full rounded-md border border-input bg-background px-2 font-mono text-xs uppercase outline-none focus-visible:border-ring"
            />
          </div>
        </div>
      )}
    </Popover>
  );
}
