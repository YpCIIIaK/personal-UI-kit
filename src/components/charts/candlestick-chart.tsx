"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { r2, smoothPath } from "./utils";
import { useChartTooltip } from "./tooltip";

export interface Candle {
  label?: string;
  open: number;
  high: number;
  low: number;
  close: number;
}

export type CandlestickMode = "candles" | "line";

export function CandlestickChart({
  data,
  width = 560,
  height = 320,
  upColor = "var(--success, #22c55e)",
  downColor = "var(--destructive)",
  lineColor = "var(--primary)",
  mode: controlledMode,
  defaultMode = "candles",
  showToggle = true,
  className,
}: {
  data: Candle[];
  width?: number;
  height?: number;
  upColor?: string;
  downColor?: string;
  lineColor?: string;
  mode?: CandlestickMode;
  defaultMode?: CandlestickMode;
  showToggle?: boolean;
  className?: string;
}) {
  const [internalMode, setInternalMode] = React.useState<CandlestickMode>(defaultMode);
  const mode = controlledMode ?? internalMode;
  const tip = useChartTooltip();

  const pad = { top: 16, right: 16, bottom: 24, left: 40 };
  const iw = width - pad.left - pad.right;
  const ih = height - pad.top - pad.bottom;

  // Scale to the actual price range (with a small padding), not 0..max —
  // otherwise candles get squashed against the bottom axis.
  const dataMax = Math.max(...data.map((d) => d.high));
  const dataMin = Math.min(...data.map((d) => d.low));
  const margin = (dataMax - dataMin || 1) * 0.08;
  const max = dataMax + margin;
  const min = dataMin - margin;
  const range = max - min || 1;

  const sy = (v: number) => r2(pad.top + ih - ((v - min) / range) * ih);
  const step = iw / data.length;
  const cw = Math.max(2, step * 0.6);
  const cxOf = (i: number) => r2(pad.left + i * step + step / 2);

  const gridTicks = Array.from({ length: 5 }, (_, i) => Math.round(min + (range / 4) * i));

  const closePts = data.map((d, i) => [cxOf(i), sy(d.close)] as [number, number]);
  const linePathStr = smoothPath(closePts);

  const showTip = (e: { clientX: number; clientY: number }, d: Candle, i: number) =>
    tip.show(e, {
      title: d.label ?? `#${i + 1}`,
      rows: [
        { label: "Open", value: d.open },
        { label: "High", value: d.high },
        { label: "Low", value: d.low },
        { label: "Close", value: d.close, color: d.close >= d.open ? upColor : downColor },
      ],
    });

  return (
    <div className={cn("w-full", className)}>
      {showToggle && (
        <div className="mb-2 flex justify-end">
          <div className="inline-flex rounded-lg border border-border bg-muted/40 p-0.5 text-xs">
            {(["candles", "line"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setInternalMode(m)}
                className={cn(
                  "rounded-md px-2.5 py-1 font-medium capitalize transition-colors",
                  mode === m
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      )}

      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height}>
        {gridTicks.map((t, i) => (
          <g key={i}>
            <line x1={pad.left} y1={sy(t)} x2={width - pad.right} y2={sy(t)} stroke="var(--border)" strokeWidth={1} />
            <text x={pad.left - 8} y={sy(t)} textAnchor="end" dominantBaseline="middle" className="fill-[var(--muted-foreground)] text-[10px]">
              {t}
            </text>
          </g>
        ))}

        {mode === "candles" &&
          data.map((d, i) => {
            const up = d.close >= d.open;
            const color = up ? upColor : downColor;
            const cx = cxOf(i);
            const bodyTop = sy(Math.max(d.open, d.close));
            const bodyBot = sy(Math.min(d.open, d.close));
            return (
              <g key={i}>
                <line x1={cx} y1={sy(d.high)} x2={cx} y2={sy(d.low)} stroke={color} strokeWidth={1.5} />
                <rect
                  x={r2(cx - cw / 2)}
                  y={bodyTop}
                  width={r2(cw)}
                  height={Math.max(1, r2(bodyBot - bodyTop))}
                  fill={color}
                  rx={1}
                />
              </g>
            );
          })}

        {mode === "line" && (
          <>
            <path
              d={`${linePathStr} L ${closePts[closePts.length - 1][0]} ${sy(min)} L ${closePts[0][0]} ${sy(min)} Z`}
              fill={lineColor}
              fillOpacity={0.1}
            />
            <path d={linePathStr} fill="none" stroke={lineColor} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </>
        )}

        {/* invisible hover columns — work in both modes */}
        {data.map((d, i) => (
          <rect
            key={`hit-${i}`}
            x={r2(pad.left + i * step)}
            y={pad.top}
            width={r2(step)}
            height={ih}
            fill="transparent"
            onMouseEnter={(e) => showTip(e, d, i)}
            onMouseMove={tip.move}
            onMouseLeave={tip.hide}
          />
        ))}
      </svg>
      {tip.node}
    </div>
  );
}
