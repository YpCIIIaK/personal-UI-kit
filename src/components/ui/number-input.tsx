"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

export interface NumberInputProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  disabled?: boolean;
  invalid?: boolean;
  placeholder?: string;
  className?: string;
  onChange?: (value: number) => void;
}

export function NumberInput({
  value,
  defaultValue = 0,
  min = -Infinity,
  max = Infinity,
  step = 1,
  precision,
  disabled,
  invalid,
  placeholder,
  className,
  onChange,
}: NumberInputProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const current = value ?? internal;

  const clamp = (n: number) => Math.min(max, Math.max(min, n));
  const round = (n: number) =>
    precision == null ? n : Math.round(n * 10 ** precision) / 10 ** precision;

  const commit = (n: number) => {
    const next = round(clamp(n));
    setInternal(next);
    onChange?.(next);
  };

  return (
    <div
      className={cn(
        "inline-flex h-10 items-stretch overflow-hidden rounded-lg border border-input bg-background shadow-xs transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30",
        invalid &&
          "border-destructive focus-within:border-destructive focus-within:ring-destructive/30",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      <button
        type="button"
        tabIndex={-1}
        disabled={disabled || current <= min}
        onClick={() => commit(current - step)}
        className="flex w-9 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
      >
        <Minus className="size-4" />
      </button>
      <input
        type="text"
        inputMode="decimal"
        disabled={disabled}
        placeholder={placeholder}
        value={Number.isFinite(current) ? current : ""}
        onChange={(e) => {
          const n = parseFloat(e.target.value);
          if (!Number.isNaN(n)) commit(n);
          else if (e.target.value === "" || e.target.value === "-")
            setInternal(0);
        }}
        className="w-16 border-x border-input bg-transparent text-center text-sm outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
      />
      <button
        type="button"
        tabIndex={-1}
        disabled={disabled || current >= max}
        onClick={() => commit(current + step)}
        className="flex w-9 items-center justify-center text-muted-foreground transition-colors hover:bg-accent hover:text-foreground disabled:pointer-events-none disabled:opacity-40"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
