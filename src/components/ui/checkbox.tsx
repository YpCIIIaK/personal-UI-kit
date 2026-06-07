"use client";

import * as React from "react";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/cn";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  indeterminate?: boolean;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, indeterminate, checked, disabled, id, ...props }, ref) => {
    const innerRef = React.useRef<HTMLInputElement>(null);
    React.useImperativeHandle(ref, () => innerRef.current as HTMLInputElement);
    React.useEffect(() => {
      if (innerRef.current) innerRef.current.indeterminate = !!indeterminate;
    }, [indeterminate]);

    const autoId = React.useId();
    const fieldId = id ?? autoId;

    return (
      <label
        htmlFor={fieldId}
        className={cn(
          "inline-flex cursor-pointer items-center gap-2 text-sm",
          disabled && "cursor-not-allowed opacity-50",
          className
        )}
      >
        <span className="relative inline-flex">
          <input
            ref={innerRef}
            id={fieldId}
            type="checkbox"
            checked={checked}
            disabled={disabled}
            className="peer sr-only"
            {...props}
          />
          <span
            className={cn(
              "flex size-5 items-center justify-center rounded-md border border-input bg-background text-primary-foreground transition-colors",
              "peer-checked:border-primary peer-checked:bg-primary peer-indeterminate:border-primary peer-indeterminate:bg-primary",
              "peer-focus-visible:ring-2 peer-focus-visible:ring-ring/40",
              "[&_svg]:opacity-0 peer-checked:[&_svg]:opacity-100 peer-indeterminate:[&_svg]:opacity-100"
            )}
          >
            {indeterminate ? (
              <Minus className="size-3.5 stroke-[3]" />
            ) : (
              <Check className="size-3.5 stroke-[3] transition-opacity" />
            )}
          </span>
        </span>
        {label && <span className="select-none">{label}</span>}
      </label>
    );
  }
);
Checkbox.displayName = "Checkbox";
