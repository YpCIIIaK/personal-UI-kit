import * as React from "react";
import { cn } from "@/lib/cn";

const colorMap = {
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  destructive: "bg-destructive",
  info: "bg-info",
};

export function Progress({
  value = 0,
  max = 100,
  color = "primary",
  size = "md",
  showValue = false,
  className,
}: {
  value?: number;
  max?: number;
  color?: keyof typeof colorMap;
  size?: "sm" | "md" | "lg";
  showValue?: boolean;
  className?: string;
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const h = size === "sm" ? "h-1.5" : size === "lg" ? "h-3" : "h-2";
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className={cn("w-full overflow-hidden rounded-full bg-muted", h)}>
        <div
          className={cn("h-full rounded-full transition-[width] duration-500 ease-out", colorMap[color])}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showValue && (
        <span className="w-9 text-right text-xs tabular-nums text-muted-foreground">
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}

export function CircularProgress({
  value = 0,
  max = 100,
  size = 64,
  thickness = 6,
  color = "var(--primary)",
  trackColor = "var(--muted)",
  showValue = true,
  label,
  className,
}: {
  value?: number;
  max?: number;
  size?: number;
  thickness?: number;
  color?: string;
  trackColor?: string;
  showValue?: boolean;
  label?: React.ReactNode;
  className?: string;
}) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={trackColor}
          strokeWidth={thickness}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {showValue && (
          <span className="text-sm font-semibold tabular-nums">
            {Math.round(pct)}%
          </span>
        )}
        {label && (
          <span className="text-[10px] text-muted-foreground">{label}</span>
        )}
      </div>
    </div>
  );
}
