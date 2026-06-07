"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { CHART_COLORS, niceCeil, ticks, smoothPath, linePath } from "./utils";
import { useChartTooltip } from "./tooltip";

export interface Series {
  name: string;
  data: number[];
  color?: string;
}

export function LineChart({
  series,
  labels,
  height = 240,
  area = false,
  smooth = true,
  showGrid = true,
  showLegend = true,
  className,
}: {
  series: Series[];
  labels: string[];
  height?: number;
  area?: boolean;
  smooth?: boolean;
  showGrid?: boolean;
  showLegend?: boolean;
  className?: string;
}) {
  const W = 600;
  const H = height;
  const pad = { top: 16, right: 16, bottom: 28, left: 36 };
  const iw = W - pad.left - pad.right;
  const ih = H - pad.top - pad.bottom;

  const maxVal = niceCeil(
    Math.max(1, ...series.flatMap((s) => s.data))
  );
  const yticks = ticks(maxVal, 4);
  const n = labels.length;
  const x = (i: number) => pad.left + (n <= 1 ? iw / 2 : (i / (n - 1)) * iw);
  const y = (v: number) => pad.top + ih - (v / maxVal) * ih;

  const [hover, setHover] = React.useState<number | null>(null);
  const ref = React.useRef<SVGSVGElement>(null);
  const tip = useChartTooltip();

  const onMove = (e: React.MouseEvent) => {
    const rect = ref.current!.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * W;
    const idx = Math.max(0, Math.min(n - 1, Math.round(((px - pad.left) / iw) * (n - 1))));
    setHover(idx);
    tip.show(e, {
      title: labels[idx],
      rows: series.map((s, si) => ({
        label: s.name,
        value: s.data[idx],
        color: s.color ?? CHART_COLORS[si % CHART_COLORS.length],
      })),
    });
  };

  const uid = React.useId().replace(/:/g, "");

  return (
    <div className={cn("w-full", className)}>
      <svg
        ref={ref}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        style={{ height }}
        onMouseMove={onMove}
        onMouseLeave={() => {
          setHover(null);
          tip.hide();
        }}
      >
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

        {labels.map((l, i) => (
          <text
            key={i}
            x={x(i)}
            y={H - 8}
            textAnchor="middle"
            className="fill-[var(--muted-foreground)] text-[10px]"
          >
            {l}
          </text>
        ))}

        {series.map((s, si) => {
          const color = s.color ?? CHART_COLORS[si % CHART_COLORS.length];
          const pts = s.data.map((v, i) => [x(i), y(v)] as [number, number]);
          const path = smooth ? smoothPath(pts) : linePath(pts);
          return (
            <g key={s.name}>
              {area && (
                <>
                  <defs>
                    <linearGradient
                      id={`grad-${uid}-${si}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor={color} stopOpacity={0.28} />
                      <stop offset="100%" stopColor={color} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <path
                    d={`${path} L ${x(n - 1)} ${y(0)} L ${x(0)} ${y(0)} Z`}
                    fill={`url(#grad-${uid}-${si})`}
                  />
                </>
              )}
              <path
                d={path}
                fill="none"
                stroke={color}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {hover !== null && (
                <circle
                  cx={x(hover)}
                  cy={y(s.data[hover])}
                  r={4}
                  fill="var(--background)"
                  stroke={color}
                  strokeWidth={2}
                />
              )}
            </g>
          );
        })}

        {hover !== null && (
          <line
            x1={x(hover)}
            x2={x(hover)}
            y1={pad.top}
            y2={pad.top + ih}
            stroke="var(--muted-foreground)"
            strokeWidth={1}
            strokeDasharray="3 3"
          />
        )}
      </svg>

      {showLegend && (
        <div className="mt-3 flex flex-wrap gap-4">
          {series.map((s, si) => (
            <span
              key={s.name}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
            >
              <span
                className="size-2.5 rounded-full"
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
