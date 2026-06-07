"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { CHART_COLORS, r2 } from "./utils";
import { useChartTooltip } from "./tooltip";

export interface TreemapItem {
  label: string;
  value: number;
  color?: string;
}

interface Rect {
  item: TreemapItem;
  i: number;
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Squarified treemap layout (Bruls et al.). */
function squarify(items: TreemapItem[], W: number, H: number): Rect[] {
  const total = items.reduce((s, d) => s + d.value, 0) || 1;
  const scaled = items.map((item, i) => ({ item, i, area: (item.value / total) * W * H }));
  const out: Rect[] = [];
  let x = 0,
    y = 0,
    w = W,
    h = H;
  let row: typeof scaled = [];
  const worst = (r: typeof scaled, side: number) => {
    const sum = r.reduce((s, d) => s + d.area, 0);
    const max = Math.max(...r.map((d) => d.area));
    const min = Math.min(...r.map((d) => d.area));
    const s2 = sum * sum;
    const side2 = side * side;
    return Math.max((side2 * max) / s2, s2 / (side2 * min));
  };

  const layout = (r: typeof scaled, horizontal: boolean) => {
    const sum = r.reduce((s, d) => s + d.area, 0);
    if (horizontal) {
      const rh = sum / w;
      let cx = x;
      for (const d of r) {
        const cw = d.area / rh;
        out.push({ item: d.item, i: d.i, x: cx, y, w: cw, h: rh });
        cx += cw;
      }
      y += rh;
      h -= rh;
    } else {
      const rw = sum / h;
      let cy = y;
      for (const d of r) {
        const ch = d.area / rw;
        out.push({ item: d.item, i: d.i, x, y: cy, w: rw, h: ch });
        cy += ch;
      }
      x += rw;
      w -= rw;
    }
  };

  let rest = [...scaled];
  while (rest.length) {
    const horizontal = w >= h;
    const side = horizontal ? w : h;
    const next = rest[0];
    const withNext = [...row, next];
    if (row.length === 0 || worst(withNext, side) <= worst(row, side)) {
      row = withNext;
      rest = rest.slice(1);
      if (rest.length === 0) layout(row, horizontal);
    } else {
      layout(row, horizontal);
      row = [];
    }
  }
  return out;
}

export function Treemap({
  data,
  width = 520,
  height = 320,
  className,
}: {
  data: TreemapItem[];
  width?: number;
  height?: number;
  className?: string;
}) {
  const rects = React.useMemo(() => squarify(data, width, height), [data, width, height]);
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const tip = useChartTooltip();

  return (
    <div className={cn("w-full", className)}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
        {rects.map((rc) => {
          const color = rc.item.color ?? CHART_COLORS[rc.i % CHART_COLORS.length];
          const big = rc.w > 56 && rc.h > 30;
          return (
            <g
              key={rc.i}
              className="cursor-default transition-opacity hover:opacity-90"
              onMouseEnter={(e) =>
                tip.show(e, {
                  title: rc.item.label,
                  rows: [
                    { label: "Value", value: rc.item.value, color },
                    { label: "Share", value: `${Math.round((rc.item.value / total) * 100)}%` },
                  ],
                })
              }
              onMouseMove={tip.move}
              onMouseLeave={tip.hide}
            >
              <rect
                x={r2(rc.x) + 1}
                y={r2(rc.y) + 1}
                width={Math.max(0, r2(rc.w) - 2)}
                height={Math.max(0, r2(rc.h) - 2)}
                rx={4}
                fill={color}
                fillOpacity={0.85}
              />
              {big && (
                <text x={r2(rc.x) + 8} y={r2(rc.y) + 18} className="fill-white text-[11px] font-medium">
                  {rc.item.label}
                  <tspan x={r2(rc.x) + 8} dy={14} className="fill-white/80 text-[10px]">
                    {rc.item.value}
                  </tspan>
                </text>
              )}
            </g>
          );
        })}
      </svg>
      {tip.node}
    </div>
  );
}
