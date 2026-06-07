"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  showValue?: boolean;
  onChange?: (v: number) => void;
  className?: string;
}

export function Slider({
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  showValue,
  onChange,
  className,
}: SliderProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const val = value ?? internal;
  const pct = ((val - min) / (max - min)) * 100;

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="relative flex-1">
        <div className="h-2 w-full rounded-full bg-input">
          <div
            className="h-2 rounded-full bg-primary"
            style={{ width: `${pct}%` }}
          />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={val}
          disabled={disabled}
          onChange={(e) => {
            const v = Number(e.target.value);
            setInternal(v);
            onChange?.(v);
          }}
          className="absolute inset-0 h-2 w-full cursor-pointer appearance-none bg-transparent outline-none disabled:cursor-not-allowed
            [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:size-4 [&::-webkit-slider-thumb]:-mt-px [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-primary [&::-webkit-slider-thumb]:bg-background [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:transition-transform [&::-webkit-slider-thumb]:hover:scale-110
            [&::-moz-range-thumb]:size-4 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-primary [&::-moz-range-thumb]:bg-background"
        />
      </div>
      {showValue && (
        <span className="w-10 text-right text-sm tabular-nums text-muted-foreground">
          {val}
        </span>
      )}
    </div>
  );
}
