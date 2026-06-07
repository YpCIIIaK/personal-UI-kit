"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { CHART_COLORS, r2 } from "./utils";
import { useChartTooltip } from "./tooltip";

export interface RadarSeries {
  name: string;
  values: number[];
  color?: string;
}

export function RadarChart({
  axes,
  series,
  size = 280,
  max,
  levels = 4,
  className,
}: {
  axes: string[];
  series: RadarSeries[];
  size?: number;
  max?: number;
  levels?: number;
  className?: string;
}) {
  const cx = size / 2;
  const cy = size / 2;
  const radius = size / 2 - 34;
  const n = axes.length;
  const maxVal =
    max ?? Math.max(1, ...series.flatMap((s) => s.values));
  const tip = useChartTooltip();

  const point = (i: number, value: number) => {
    const angle = (i / n) * Math.PI * 2 - Math.PI / 2;
    const r = (value / maxVal) * radius;
    return [r2(cx + r * Math.cos(angle)), r2(cy + r * Math.sin(angle))] as const;
  };

  return (
    <div className={cn("flex flex-wrap items-center gap-6", className)}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
        {/* grid rings */}
        {Array.from({ length: levels }).map((_, l) => {
          const rr = ((l + 1) / levels) * radius;
          const pts = axes
            .map((_, i) => {
              const a = (i / n) * Math.PI * 2 - Math.PI / 2;
              return `${r2(cx + rr * Math.cos(a))},${r2(cy + rr * Math.sin(a))}`;
            })
            .join(" ");
          return (
            <polygon
              key={l}
              points={pts}
              fill="none"
              stroke="var(--border)"
              strokeWidth={1}
            />
          );
        })}
        {/* spokes + labels */}
        {axes.map((axis, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          const ex = r2(cx + radius * Math.cos(a));
          const ey = r2(cy + radius * Math.sin(a));
          const lx = r2(cx + (radius + 16) * Math.cos(a));
          const ly = r2(cy + (radius + 16) * Math.sin(a));
          return (
            <g key={i}>
              <line x1={cx} y1={cy} x2={ex} y2={ey} stroke="var(--border)" strokeWidth={1} />
              <text
                x={lx}
                y={ly}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-[var(--muted-foreground)] text-[10px]"
              >
                {axis}
              </text>
            </g>
          );
        })}
        {/* series polygons */}
        {series.map((s, si) => {
          const color = s.color ?? CHART_COLORS[si % CHART_COLORS.length];
          const pts = s.values.map((v, i) => point(i, v));
          const poly = pts.map((p) => `${p[0]},${p[1]}`).join(" ");
          return (
            <g key={si}>
              <polygon points={poly} fill={color} fillOpacity={0.18} stroke={color} strokeWidth={2} />
              {pts.map((p, i) => (
                <circle
                  key={i}
                  cx={p[0]}
                  cy={p[1]}
                  r={5}
                  fill={color}
                  className="transition-[r]"
                  onMouseEnter={(e) =>
                    tip.show(e, {
                      title: axes[i],
                      rows: [{ label: s.name, value: s.values[i], color }],
                    })
                  }
                  onMouseMove={tip.move}
                  onMouseLeave={tip.hide}
                />
              ))}
            </g>
          );
        })}
      </svg>
      {series.length > 1 && (
        <div className="flex flex-col gap-2">
          {series.map((s, si) => (
            <div key={si} className="flex items-center gap-2 text-sm">
              <span
                className="size-3 rounded-sm"
                style={{ background: s.color ?? CHART_COLORS[si % CHART_COLORS.length] }}
              />
              <span className="text-muted-foreground">{s.name}</span>
            </div>
          ))}
        </div>
      )}
      {tip.node}
    </div>
  );
}
