"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface SwitchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: React.ReactNode;
  size?: "sm" | "md";
}

export const Switch = React.forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, label, disabled, size = "md", id, ...props }, ref) => {
    const autoId = React.useId();
    const fieldId = id ?? autoId;
    const dims =
      size === "sm"
        ? { track: "h-5 w-9", thumb: "size-4", move: "peer-checked:translate-x-4" }
        : { track: "h-6 w-11", thumb: "size-5", move: "peer-checked:translate-x-5" };

    return (
      <label
        htmlFor={fieldId}
        className={cn(
          "inline-flex cursor-pointer items-center gap-2.5 text-sm",
          disabled && "cursor-not-allowed opacity-50",
          className
        )}
      >
        <span className="relative inline-flex">
          <input
            ref={ref}
            id={fieldId}
            type="checkbox"
            disabled={disabled}
            className="peer sr-only"
            {...props}
          />
          <span
            className={cn(
              "rounded-full bg-input transition-colors peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring/40",
              dims.track
            )}
          />
          <span
            className={cn(
              "absolute left-0.5 top-1/2 -translate-y-1/2 rounded-full bg-white shadow-sm transition-transform",
              dims.thumb,
              dims.move
            )}
          />
        </span>
        {label && <span className="select-none">{label}</span>}
      </label>
    );
  }
);
Switch.displayName = "Switch";
