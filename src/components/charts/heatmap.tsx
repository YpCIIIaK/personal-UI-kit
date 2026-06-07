"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { useChartTooltip } from "./tooltip";

/** GitHub-style contribution heatmap. `values` length = weeks * 7. */
export function Heatmap({
  values,
  weeks = 20,
  cell = 13,
  gap = 3,
  className,
}: {
  values: number[];
  weeks?: number;
  cell?: number;
  gap?: number;
  className?: string;
}) {
  const max = Math.max(1, ...values);
  const level = (v: number) => {
    if (v <= 0) return 0;
    const r = v / max;
    if (r < 0.25) return 1;
    if (r < 0.5) return 2;
    if (r < 0.75) return 3;
    return 4;
  };
  const opacities = [0.08, 0.3, 0.5, 0.72, 1];
  const tip = useChartTooltip();

  return (
    <div className={cn("inline-flex flex-col gap-2", className)}>
      <div
        className="grid grid-flow-col"
        style={{
          gridTemplateRows: `repeat(7, ${cell}px)`,
          gap,
        }}
      >
        {Array.from({ length: weeks * 7 }).map((_, i) => {
          const v = values[i] ?? 0;
          const l = level(v);
          return (
            <div
              key={i}
              onMouseEnter={(e) =>
                tip.show(e, {
                  rows: [{ label: "Contributions", value: v }],
                })
              }
              onMouseMove={tip.move}
              onMouseLeave={tip.hide}
              className="rounded-sm"
              style={{
                width: cell,
                height: cell,
                background:
                  l === 0
                    ? "var(--muted)"
                    : `color-mix(in oklab, var(--primary) ${
                        opacities[l] * 100
                      }%, transparent)`,
              }}
            />
          );
        })}
      </div>
      <div className="flex items-center gap-1.5 self-end text-xs text-muted-foreground">
        <span>Less</span>
        {opacities.map((o, i) => (
          <span
            key={i}
            className="size-3 rounded-sm"
            style={{
              background:
                i === 0
                  ? "var(--muted)"
                  : `color-mix(in oklab, var(--primary) ${o * 100}%, transparent)`,
            }}
          />
        ))}
        <span>More</span>
      </div>
      {tip.node}
    </div>
  );
}
