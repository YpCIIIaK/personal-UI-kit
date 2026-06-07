"use client";

import * as React from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/cn";

export interface RatingProps {
  value?: number;
  defaultValue?: number;
  max?: number;
  allowHalf?: boolean;
  readOnly?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
  onChange?: (value: number) => void;
}

const sizes = { sm: "size-4", md: "size-5", lg: "size-7" };

export function Rating({
  value,
  defaultValue = 0,
  max = 5,
  allowHalf = false,
  readOnly = false,
  size = "md",
  className,
  onChange,
}: RatingProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const [hover, setHover] = React.useState<number | null>(null);
  const current = value ?? internal;
  const display = hover ?? current;

  const set = (v: number) => {
    if (readOnly) return;
    setInternal(v);
    onChange?.(v);
  };

  return (
    <div
      className={cn("inline-flex items-center gap-0.5", className)}
      onMouseLeave={() => setHover(null)}
    >
      {Array.from({ length: max }).map((_, i) => {
        const full = i + 1;
        const half = i + 0.5;
        const fill =
          display >= full ? "full" : display >= half ? "half" : "empty";
        return (
          <div key={i} className="relative">
            {allowHalf && !readOnly && (
              <button
                type="button"
                aria-label={`${half} stars`}
                onMouseEnter={() => setHover(half)}
                onClick={() => set(half)}
                className="absolute inset-y-0 left-0 z-10 w-1/2"
              />
            )}
            {!readOnly && (
              <button
                type="button"
                aria-label={`${full} stars`}
                onMouseEnter={() => setHover(full)}
                onClick={() => set(full)}
                className={cn("absolute inset-y-0 right-0 z-10", allowHalf ? "w-1/2" : "w-full")}
              />
            )}
            <span className="relative block">
              <Star
                className={cn(sizes[size], "text-muted-foreground/30")}
                fill="currentColor"
              />
              <span
                className="absolute inset-0 overflow-hidden text-amber-400"
                style={{ width: fill === "full" ? "100%" : fill === "half" ? "50%" : "0%" }}
              >
                <Star className={cn(sizes[size])} fill="currentColor" />
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
