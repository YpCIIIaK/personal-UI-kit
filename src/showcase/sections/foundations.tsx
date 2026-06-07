"use client";

import * as React from "react";
import { Section, Demo } from "../ui";

const tokens = [
  "background",
  "foreground",
  "card",
  "primary",
  "secondary",
  "muted",
  "accent",
  "destructive",
  "success",
  "warning",
  "info",
  "border",
];

const charts = ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5", "chart-6"];

export function FoundationsSection() {
  return (
    <Section
      id="foundations"
      title="Foundations"
      description="Design tokens drive every component. Switch the theme in the header — all swatches re-derive from CSS variables."
    >
      <Demo title="Semantic colors" contentClassName="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {tokens.map((t) => (
          <div key={t} className="flex flex-col gap-2">
            <div
              className="h-16 w-full rounded-lg border border-border"
              style={{ background: `var(--${t})` }}
            />
            <span className="font-mono text-xs text-muted-foreground">
              --{t}
            </span>
          </div>
        ))}
      </Demo>

      <Demo title="Chart palette" contentClassName="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {charts.map((t) => (
          <div key={t} className="flex flex-col gap-2">
            <div
              className="h-12 w-full rounded-lg"
              style={{ background: `var(--${t})` }}
            />
            <span className="font-mono text-xs text-muted-foreground">{t}</span>
          </div>
        ))}
      </Demo>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Typography" contentClassName="flex-col items-start gap-3">
          <h1 className="text-4xl font-bold tracking-tight">Display</h1>
          <h2 className="text-2xl font-semibold">Heading</h2>
          <p className="text-base">Body — the quick brown fox jumps over.</p>
          <p className="text-sm text-muted-foreground">
            Muted — secondary supporting copy.
          </p>
          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
            const code = true;
          </code>
        </Demo>

        <Demo title="Radii & shadows" contentClassName="flex-col items-stretch gap-4">
          <div className="flex items-center gap-3">
            {[
              ["sm", "rounded-sm"],
              ["md", "rounded-md"],
              ["lg", "rounded-lg"],
              ["xl", "rounded-xl"],
              ["2xl", "rounded-2xl"],
            ].map(([r, cls]) => (
              <div
                key={r}
                className={`flex size-14 items-center justify-center border border-border bg-secondary text-xs text-muted-foreground ${cls}`}
              >
                {r}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {["shadow-sm", "shadow-md", "shadow-lg", "shadow-xl"].map((s) => (
              <div
                key={s}
                className={`flex h-14 flex-1 items-center justify-center rounded-lg bg-card text-xs text-muted-foreground ${s}`}
              >
                {s}
              </div>
            ))}
          </div>
        </Demo>
      </div>
    </Section>
  );
}
