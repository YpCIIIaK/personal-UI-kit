"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { CHART_COLORS, r2 } from "./utils";
import { useChartTooltip } from "./tooltip";

export interface FunnelStep {
  label: string;
  value: number;
  color?: string;
}

export function FunnelChart({
  data,
  width = 460,
  height = 280,
  className,
}: {
  data: FunnelStep[];
  width?: number;
  height?: number;
  className?: string;
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  const n = data.length;
  const gap = 6;
  const rowH = (height - gap * (n - 1)) / n;
  const tip = useChartTooltip();

  return (
    <div className={cn("w-full", className)}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
        {data.map((d, i) => {
          const frac = d.value / max;
          const nextFrac = i < n - 1 ? data[i + 1].value / max : frac;
          const color = d.color ?? CHART_COLORS[i % CHART_COLORS.length];
          const y = i * (rowH + gap);
          const topW = frac * width;
          const botW = nextFrac * width;
          const tx0 = r2((width - topW) / 2);
          const tx1 = r2((width + topW) / 2);
          const bx0 = r2((width - botW) / 2);
          const bx1 = r2((width + botW) / 2);
          const y1 = r2(y + rowH);
          const pct = Math.round((d.value / data[0].value) * 100);
          return (
            <g
              key={i}
              className="cursor-default transition-opacity hover:opacity-90"
              onMouseEnter={(e) =>
                tip.show(e, {
                  title: d.label,
                  rows: [
                    { label: "Value", value: d.value.toLocaleString(), color },
                    { label: "Of top", value: `${pct}%` },
                  ],
                })
              }
              onMouseMove={tip.move}
              onMouseLeave={tip.hide}
            >
              <path
                d={`M ${tx0} ${r2(y)} L ${tx1} ${r2(y)} L ${bx1} ${y1} L ${bx0} ${y1} Z`}
                fill={color}
                fillOpacity={0.85}
              />
              <text
                x={width / 2}
                y={r2(y + rowH / 2)}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-white text-[12px] font-medium"
              >
                {d.label} · {d.value.toLocaleString()} ({pct}%)
              </text>
            </g>
          );
        })}
      </svg>
      {tip.node}
    </div>
  );
}
