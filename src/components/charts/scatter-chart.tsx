"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { CHART_COLORS, niceCeil, ticks, r2 } from "./utils";
import { useChartTooltip } from "./tooltip";

export interface ScatterPoint {
  x: number;
  y: number;
  r?: number;
  label?: string;
}
export interface ScatterSeries {
  name: string;
  points: ScatterPoint[];
  color?: string;
}

export function ScatterChart({
  series,
  width = 520,
  height = 320,
  className,
}: {
  series: ScatterSeries[];
  width?: number;
  height?: number;
  className?: string;
}) {
  const pad = { top: 16, right: 16, bottom: 32, left: 40 };
  const iw = width - pad.left - pad.right;
  const ih = height - pad.top - pad.bottom;

  const all = series.flatMap((s) => s.points);
  const maxX = niceCeil(Math.max(1, ...all.map((p) => p.x)));
  const maxY = niceCeil(Math.max(1, ...all.map((p) => p.y)));

  const sx = (x: number) => r2(pad.left + (x / maxX) * iw);
  const sy = (y: number) => r2(pad.top + ih - (y / maxY) * ih);
  const tip = useChartTooltip();

  return (
    <div className={cn("w-full", className)}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
        {ticks(maxY).map((t, i) => (
          <g key={i}>
            <line x1={pad.left} y1={sy(t)} x2={width - pad.right} y2={sy(t)} stroke="var(--border)" strokeWidth={1} />
            <text x={pad.left - 8} y={sy(t)} textAnchor="end" dominantBaseline="middle" className="fill-[var(--muted-foreground)] text-[10px]">
              {t}
            </text>
          </g>
        ))}
        {ticks(maxX).map((t, i) => (
          <text key={i} x={sx(t)} y={height - pad.bottom + 16} textAnchor="middle" className="fill-[var(--muted-foreground)] text-[10px]">
            {t}
          </text>
        ))}
        {series.map((s, si) => {
          const color = s.color ?? CHART_COLORS[si % CHART_COLORS.length];
          return s.points.map((p, i) => (
            <circle
              key={`${si}-${i}`}
              cx={sx(p.x)}
              cy={sy(p.y)}
              r={p.r ?? 5}
              fill={color}
              fillOpacity={0.65}
              stroke={color}
              onMouseEnter={(e) =>
                tip.show(e, {
                  title: p.label ?? s.name,
                  rows: [
                    { label: "x", value: Math.round(p.x * 100) / 100, color },
                    { label: "y", value: Math.round(p.y * 100) / 100 },
                  ],
                })
              }
              onMouseMove={tip.move}
              onMouseLeave={tip.hide}
            />
          ));
        })}
      </svg>
      {series.length > 1 && (
        <div className="mt-2 flex flex-wrap gap-4">
          {series.map((s, si) => (
            <div key={si} className="flex items-center gap-2 text-sm">
              <span className="size-3 rounded-full" style={{ background: s.color ?? CHART_COLORS[si % CHART_COLORS.length] }} />
              <span className="text-muted-foreground">{s.name}</span>
            </div>
          ))}
        </div>
      )}
      {tip.node}
    </div>
  );
}
