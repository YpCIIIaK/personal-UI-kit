"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { CHART_COLORS, r2 } from "./utils";
import { useChartTooltip } from "./tooltip";

export interface Slice {
  label: string;
  value: number;
  color?: string;
}

function arc(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p0 = [r2(cx + r * Math.cos(a0)), r2(cy + r * Math.sin(a0))];
  const p1 = [r2(cx + r * Math.cos(a1)), r2(cy + r * Math.sin(a1))];
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M ${p0[0]} ${p0[1]} A ${r} ${r} 0 ${large} 1 ${p1[0]} ${p1[1]}`;
}

export function DonutChart({
  data,
  size = 200,
  thickness = 28,
  donut = true,
  showLegend = true,
  centerLabel,
  className,
}: {
  data: Slice[];
  size?: number;
  thickness?: number;
  donut?: boolean;
  showLegend?: boolean;
  centerLabel?: React.ReactNode;
  className?: string;
}) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = (size - thickness) / 2;
  let angle = -Math.PI / 2;
  const [hover, setHover] = React.useState<number | null>(null);
  const tip = useChartTooltip();
  const pct = (v: number) => `${Math.round((v / total) * 100)}%`;

  const segments = data.map((d, i) => {
    const frac = d.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    return {
      d,
      i,
      color: d.color ?? CHART_COLORS[i % CHART_COLORS.length],
      path: arc(cx, cy, r, a0, a1 - 0.001),
    };
  });

  return (
    <div className={cn("flex flex-wrap items-center gap-6", className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
          {donut ? (
            segments.map((s) => (
              <path
                key={s.i}
                d={s.path}
                fill="none"
                stroke={s.color}
                strokeWidth={hover === s.i ? thickness + 6 : thickness}
                strokeLinecap="butt"
                className="transition-[stroke-width] duration-150"
                onMouseEnter={(e) => {
                  setHover(s.i);
                  tip.show(e, {
                    rows: [
                      { label: s.d.label, value: `${s.d.value} (${pct(s.d.value)})`, color: s.color },
                    ],
                  });
                }}
                onMouseMove={tip.move}
                onMouseLeave={() => {
                  setHover(null);
                  tip.hide();
                }}
              />
            ))
          ) : (
            (() => {
              let a = -Math.PI / 2;
              return data.map((d, i) => {
                const frac = d.value / total;
                const a0 = a;
                const a1 = a + frac * Math.PI * 2;
                a = a1;
                const large = a1 - a0 > Math.PI ? 1 : 0;
                const x0 = r2(cx + r * Math.cos(a0));
                const y0 = r2(cy + r * Math.sin(a0));
                const x1 = r2(cx + r * Math.cos(a1));
                const y1 = r2(cy + r * Math.sin(a1));
                return (
                  <path
                    key={i}
                    d={`M ${cx} ${cy} L ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1} Z`}
                    fill={d.color ?? CHART_COLORS[i % CHART_COLORS.length]}
                    onMouseEnter={(e) => {
                      setHover(i);
                      tip.show(e, {
                        rows: [
                          {
                            label: d.label,
                            value: `${d.value} (${pct(d.value)})`,
                            color: d.color ?? CHART_COLORS[i % CHART_COLORS.length],
                          },
                        ],
                      });
                    }}
                    onMouseMove={tip.move}
                    onMouseLeave={() => {
                      setHover(null);
                      tip.hide();
                    }}
                  />
                );
              });
            })()
          )}
        </svg>
        {donut && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {centerLabel ?? (
              <>
                <span className="text-2xl font-semibold tabular-nums">
                  {hover !== null ? data[hover].value : total}
                </span>
                <span className="text-xs text-muted-foreground">
                  {hover !== null ? data[hover].label : "Total"}
                </span>
              </>
            )}
          </div>
        )}
      </div>

      {showLegend && (
        <div className="flex flex-col gap-2">
          {data.map((d, i) => (
            <div
              key={i}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className="flex items-center gap-2 text-sm"
            >
              <span
                className="size-3 rounded-sm"
                style={{ background: d.color ?? CHART_COLORS[i % CHART_COLORS.length] }}
              />
              <span className="text-muted-foreground">{d.label}</span>
              <span className="ml-auto font-medium tabular-nums">
                {Math.round((d.value / total) * 100)}%
              </span>
            </div>
          ))}
        </div>
      )}
      {tip.node}
    </div>
  );
}
