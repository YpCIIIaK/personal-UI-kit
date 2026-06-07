"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type RadioContext = {
  name: string;
  value?: string;
  onChange?: (v: string) => void;
};
const Ctx = React.createContext<RadioContext | null>(null);

export function RadioGroup({
  value,
  onValueChange,
  name,
  className,
  children,
}: {
  value?: string;
  onValueChange?: (v: string) => void;
  name?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const autoName = React.useId();
  return (
    <Ctx.Provider
      value={{ name: name ?? autoName, value, onChange: onValueChange }}
    >
      <div role="radiogroup" className={cn("flex flex-col gap-2.5", className)}>
        {children}
      </div>
    </Ctx.Provider>
  );
}

export function Radio({
  value,
  label,
  disabled,
  className,
}: {
  value: string;
  label?: React.ReactNode;
  disabled?: boolean;
  className?: string;
}) {
  const ctx = React.useContext(Ctx);
  const checked = ctx?.value === value;
  return (
    <label
      className={cn(
        "inline-flex cursor-pointer items-center gap-2 text-sm",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      <span className="relative inline-flex">
        <input
          type="radio"
          name={ctx?.name}
          value={value}
          checked={checked}
          disabled={disabled}
          onChange={() => ctx?.onChange?.(value)}
          className="peer sr-only"
        />
        <span
          className={cn(
            "flex size-5 items-center justify-center rounded-full border border-input bg-background transition-colors",
            "peer-checked:border-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring/40",
            "[&>span]:scale-0 peer-checked:[&>span]:scale-100"
          )}
        >
          <span className="size-2.5 rounded-full bg-primary transition-transform" />
        </span>
      </span>
      {label && <span className="select-none">{label}</span>}
    </label>
  );
}
