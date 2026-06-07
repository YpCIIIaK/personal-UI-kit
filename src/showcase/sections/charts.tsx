"use client";

import * as React from "react";
import { Section, Demo } from "../ui";
import { LineChart } from "@/components/charts/line-chart";
import { BarChart } from "@/components/charts/bar-chart";
import { DonutChart } from "@/components/charts/donut-chart";
import { Sparkline } from "@/components/charts/sparkline";
import { Heatmap } from "@/components/charts/heatmap";
import { seededRandom } from "@/components/charts/utils";
import { Card, CardContent } from "@/components/ui/card";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];

function randomWalk(rand: () => number, n: number, start = 50, vol = 12) {
  const out = [start];
  for (let i = 1; i < n; i++)
    out.push(Math.max(2, Math.round(out[i - 1] + (rand() - 0.5) * vol)));
  return out;
}

export function ChartsSection() {
  const heat = React.useMemo(() => {
    const rand = seededRandom(7);
    return Array.from({ length: 140 }, () => Math.floor(rand() * 10));
  }, []);
  const sparks = React.useMemo(() => {
    const rand = seededRandom(42);
    return [
      randomWalk(rand, 16, 40),
      randomWalk(rand, 16, 30),
      randomWalk(rand, 16, 60),
    ];
  }, []);

  return (
    <Section
      id="charts"
      title="Charts & Data Viz"
      description="Lightweight, dependency-free SVG charts that adapt to the theme. Hover to inspect."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        <Demo title="Area chart" contentClassName="block">
          <LineChart
            area
            labels={months}
            series={[
              { name: "Revenue", data: [32, 45, 38, 60, 55, 72, 68] },
              { name: "Costs", data: [20, 28, 25, 35, 30, 40, 38] },
            ]}
          />
        </Demo>
        <Demo title="Line chart" contentClassName="block">
          <LineChart
            labels={months}
            series={[
              { name: "Desktop", data: [50, 42, 58, 49, 66, 60, 74] },
              { name: "Mobile", data: [22, 30, 28, 40, 38, 52, 48] },
              { name: "Tablet", data: [10, 12, 15, 13, 18, 16, 22] },
            ]}
          />
        </Demo>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Demo title="Grouped bars" contentClassName="block">
          <BarChart
            labels={months}
            series={[
              { name: "2023", data: [30, 45, 38, 50, 42, 60, 55] },
              { name: "2024", data: [40, 52, 48, 62, 58, 70, 66] },
            ]}
          />
        </Demo>
        <Demo title="Stacked bars" contentClassName="block">
          <BarChart
            stacked
            labels={months}
            series={[
              { name: "Organic", data: [20, 25, 22, 30, 28, 35, 32] },
              { name: "Paid", data: [15, 18, 20, 22, 25, 28, 30] },
              { name: "Referral", data: [8, 10, 9, 12, 11, 14, 13] },
            ]}
          />
        </Demo>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Demo title="Donut chart" contentClassName="block">
          <DonutChart
            data={[
              { label: "Direct", value: 42 },
              { label: "Search", value: 28 },
              { label: "Social", value: 18 },
              { label: "Email", value: 12 },
            ]}
          />
        </Demo>
        <Demo title="Pie chart" contentClassName="block">
          <DonutChart
            donut={false}
            size={180}
            data={[
              { label: "Chrome", value: 64 },
              { label: "Safari", value: 19 },
              { label: "Firefox", value: 9 },
              { label: "Edge", value: 8 },
            ]}
          />
        </Demo>
      </div>

      <Demo title="Sparklines & heatmap" contentClassName="flex-col items-stretch gap-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: "Sessions", color: "var(--chart-1)" },
            { label: "Signups", color: "var(--chart-5)" },
            { label: "Errors", color: "var(--chart-4)" },
          ].map((s, i) => (
            <Card key={s.label}>
              <CardContent className="p-4 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {s.label}
                  </span>
                  <span className="text-lg font-semibold tabular-nums">
                    {sparks[i][sparks[i].length - 1]}
                  </span>
                </div>
                <Sparkline
                  data={sparks[i]}
                  color={s.color}
                  width={240}
                  height={44}
                  className="mt-2 w-full"
                />
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="overflow-x-auto">
          <Heatmap values={heat} weeks={20} />
        </div>
      </Demo>
    </Section>
  );
}
