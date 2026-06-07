"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { CHART_COLORS, niceCeil, ticks } from "./utils";
import { useChartTooltip } from "./tooltip";
import type { Series } from "./line-chart";

export function BarChart({
  series,
  labels,
  height = 240,
  stacked = false,
  showGrid = true,
  showLegend = true,
  className,
}: {
  series: Series[];
  labels: string[];
  height?: number;
  stacked?: boolean;
  showGrid?: boolean;
  showLegend?: boolean;
  className?: string;
}) {
  const W = 600;
  const H = height;
  const pad = { top: 16, right: 16, bottom: 28, left: 36 };
  const iw = W - pad.left - pad.right;
  const ih = H - pad.top - pad.bottom;

  const totals = labels.map((_, i) =>
    stacked ? series.reduce((sum, s) => sum + (s.data[i] ?? 0), 0) : 0
  );
  const maxVal = niceCeil(
    Math.max(
      1,
      stacked ? Math.max(...totals) : Math.max(...series.flatMap((s) => s.data))
    )
  );
  const yticks = ticks(maxVal, 4);
  const n = labels.length;
  const groupW = iw / n;
  const barGap = 0.25;
  const barW = stacked
    ? groupW * (1 - barGap)
    : (groupW * (1 - barGap)) / series.length;
  const y = (v: number) => pad.top + ih - (v / maxVal) * ih;
  const [hover, setHover] = React.useState<number | null>(null);
  const tip = useChartTooltip();

  return (
    <div className={cn("w-full", className)}>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height }}>
        {showGrid &&
          yticks.map((t) => (
            <g key={t}>
              <line
                x1={pad.left}
                x2={W - pad.right}
                y1={y(t)}
                y2={y(t)}
                stroke="var(--border)"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <text
                x={pad.left - 8}
                y={y(t) + 4}
                textAnchor="end"
                className="fill-[var(--muted-foreground)] text-[10px]"
              >
                {t}
              </text>
            </g>
          ))}

        {labels.map((l, i) => {
          const gx = pad.left + i * groupW;
          let stackY = y(0);
          return (
            <g
              key={i}
              onMouseEnter={(e) => {
                setHover(i);
                tip.show(e, {
                  title: l,
                  rows: series.map((s, si) => ({
                    label: s.name,
                    value: s.data[i] ?? 0,
                    color: s.color ?? CHART_COLORS[si % CHART_COLORS.length],
                  })),
                });
              }}
              onMouseMove={tip.move}
              onMouseLeave={() => {
                setHover(null);
                tip.hide();
              }}
            >
              <rect
                x={gx}
                y={pad.top}
                width={groupW}
                height={ih}
                fill={hover === i ? "var(--accent)" : "transparent"}
                opacity={0.4}
                rx={4}
              />
              {series.map((s, si) => {
                const color = s.color ?? CHART_COLORS[si % CHART_COLORS.length];
                const v = s.data[i] ?? 0;
                const h = (v / maxVal) * ih;
                if (stacked) {
                  stackY -= h;
                  return (
                    <rect
                      key={si}
                      x={gx + groupW * (barGap / 2)}
                      y={stackY}
                      width={barW}
                      height={h}
                      fill={color}
                      rx={3}
                    />
                  );
                }
                const bx = gx + groupW * (barGap / 2) + si * barW;
                return (
                  <rect
                    key={si}
                    x={bx}
                    y={y(v)}
                    width={barW - 2}
                    height={ih - (y(v) - pad.top)}
                    fill={color}
                    rx={3}
                  />
                );
              })}
              <text
                x={gx + groupW / 2}
                y={H - 8}
                textAnchor="middle"
                className="fill-[var(--muted-foreground)] text-[10px]"
              >
                {l}
              </text>
            </g>
          );
        })}
      </svg>

      {showLegend && (
        <div className="mt-3 flex flex-wrap gap-4">
          {series.map((s, si) => (
            <span
              key={s.name}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
            >
              <span
                className="size-2.5 rounded-sm"
                style={{
                  background: s.color ?? CHART_COLORS[si % CHART_COLORS.length],
                }}
              />
              {s.name}
            </span>
          ))}
        </div>
      )}
      {tip.node}
    </div>
  );
}
