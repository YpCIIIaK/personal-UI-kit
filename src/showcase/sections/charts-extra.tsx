"use client";

import * as React from "react";
import { Section, Demo } from "../ui";
import { RadarChart } from "@/components/charts/radar-chart";
import { Gauge } from "@/components/charts/gauge";
import { FunnelChart } from "@/components/charts/funnel-chart";
import { ScatterChart } from "@/components/charts/scatter-chart";
import { Treemap } from "@/components/charts/treemap";
import { CalendarHeatmap, type HeatDay } from "@/components/charts/calendar-heatmap";
import { CandlestickChart, type Candle } from "@/components/charts/candlestick-chart";
import { seededRandom } from "@/components/charts/utils";

const rand = seededRandom(7);

// build deterministic heatmap data ending on a fixed date
const HEAT_END = new Date(2026, 5, 7);
const heatData: HeatDay[] = (() => {
  const out: HeatDay[] = [];
  const cursor = new Date(HEAT_END);
  for (let i = 0; i < 371; i++) {
    const iso = cursor.toISOString().slice(0, 10);
    out.push({ date: iso, value: Math.floor(rand() * 6) });
    cursor.setDate(cursor.getDate() - 1);
  }
  return out;
})();

// deterministic candles
const candles: Candle[] = (() => {
  const out: Candle[] = [];
  let price = 100;
  for (let i = 0; i < 30; i++) {
    const open = price;
    const close = open + (rand() - 0.5) * 12;
    const high = Math.max(open, close) + rand() * 5;
    const low = Math.min(open, close) - rand() * 5;
    out.push({
      open: Math.round(open),
      close: Math.round(close),
      high: Math.round(high),
      low: Math.round(low),
    });
    price = close;
  }
  return out;
})();

const scatter = [
  {
    name: "Group A",
    points: Array.from({ length: 18 }, () => ({ x: rand() * 100, y: rand() * 100, r: 4 + rand() * 6 })),
  },
  {
    name: "Group B",
    points: Array.from({ length: 18 }, () => ({ x: rand() * 100, y: rand() * 100, r: 4 + rand() * 6 })),
  },
];

export function ChartsExtraSection() {
  return (
    <Section
      id="charts-extra"
      title="More Charts"
      description="Radar, gauge, funnel, scatter, treemap, GitHub-style contributions and candlesticks — still zero dependencies."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Radar" contentClassName="justify-center">
          <RadarChart
            axes={["Speed", "Power", "Range", "Agility", "Defense", "Stamina"]}
            series={[
              { name: "Model A", values: [80, 65, 90, 70, 55, 85] },
              { name: "Model B", values: [60, 85, 50, 90, 75, 60] },
            ]}
          />
        </Demo>
        <Demo title="Gauges" contentClassName="justify-around">
          <Gauge value={72} label="CPU" unit="%" />
          <Gauge value={48} label="Memory" unit="%" color="var(--chart-3)" />
        </Demo>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Funnel" contentClassName="block">
          <FunnelChart
            data={[
              { label: "Visits", value: 12400 },
              { label: "Sign-ups", value: 7200 },
              { label: "Trials", value: 3800 },
              { label: "Paid", value: 1450 },
            ]}
          />
        </Demo>
        <Demo title="Scatter" contentClassName="block">
          <ScatterChart series={scatter} />
        </Demo>
      </div>

      <Demo title="Treemap" contentClassName="block">
        <Treemap
          data={[
            { label: "TypeScript", value: 540 },
            { label: "CSS", value: 280 },
            { label: "JSON", value: 160 },
            { label: "Markdown", value: 90 },
            { label: "Shell", value: 60 },
            { label: "HTML", value: 45 },
            { label: "YAML", value: 30 },
          ]}
        />
      </Demo>

      <Demo title="Contribution heatmap" contentClassName="block">
        <CalendarHeatmap data={heatData} endDate={HEAT_END} />
      </Demo>

      <Demo title="Candlestick" contentClassName="block">
        <CandlestickChart data={candles} />
      </Demo>
    </Section>
  );
}
