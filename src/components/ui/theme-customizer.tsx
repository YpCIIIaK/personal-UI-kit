"use client";

import * as React from "react";
import { Paintbrush, RotateCcw, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { useTheme } from "../theme-provider";

const PRESETS: { name: string; color: string; fg: string }[] = [
  { name: "Indigo", color: "#6366f1", fg: "#ffffff" },
  { name: "Violet", color: "#8b5cf6", fg: "#ffffff" },
  { name: "Blue", color: "#3b82f6", fg: "#ffffff" },
  { name: "Emerald", color: "#10b981", fg: "#ffffff" },
  { name: "Rose", color: "#f43f5e", fg: "#ffffff" },
  { name: "Amber", color: "#f59e0b", fg: "#1a1a1a" },
  { name: "Cyan", color: "#06b6d4", fg: "#06121a" },
  { name: "Orange", color: "#f97316", fg: "#ffffff" },
];

/**
 * Floating panel that live-tweaks the design tokens (accent color, radius)
 * directly on :root and persists the choice. Drop one anywhere in your app.
 */
export function ThemeCustomizer() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = React.useState(false);
  const [accent, setAccent] = React.useState<string | null>(null);
  const [radius, setRadius] = React.useState(0.65);

  // load persisted
  React.useEffect(() => {
    try {
      const a = localStorage.getItem("pui-accent");
      const r = localStorage.getItem("pui-radius");
      if (a) applyAccent(JSON.parse(a));
      if (r) applyRadius(parseFloat(r));
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const applyAccent = (p: { color: string; fg: string }) => {
    document.documentElement.style.setProperty("--primary", p.color);
    document.documentElement.style.setProperty("--primary-foreground", p.fg);
    document.documentElement.style.setProperty("--ring", p.color);
    document.documentElement.style.setProperty("--chart-1", p.color);
    setAccent(p.color);
    localStorage.setItem("pui-accent", JSON.stringify(p));
  };

  const applyRadius = (r: number) => {
    document.documentElement.style.setProperty("--radius", `${r}rem`);
    setRadius(r);
    localStorage.setItem("pui-radius", String(r));
  };

  const reset = () => {
    for (const v of ["--primary", "--primary-foreground", "--ring", "--chart-1", "--radius"])
      document.documentElement.style.removeProperty(v);
    localStorage.removeItem("pui-accent");
    localStorage.removeItem("pui-radius");
    setAccent(null);
    setRadius(0.65);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Customize theme"
        className="fixed bottom-5 right-5 z-[90] flex size-12 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-lg transition-transform hover:scale-105 active:scale-95"
      >
        <Paintbrush className="size-5" />
      </button>

      {open && (
        <div className="animate-slide-up fixed bottom-20 right-5 z-[90] w-72 rounded-2xl border border-border bg-card p-5 text-card-foreground shadow-xl">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-semibold">Customize</h3>
            <div className="flex items-center gap-1">
              <button
                onClick={reset}
                title="Reset"
                className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <RotateCcw className="size-4" />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>

          <div className="mb-4">
            <div className="mb-2 text-xs font-medium text-muted-foreground">Accent</div>
            <div className="grid grid-cols-4 gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p.name}
                  title={p.name}
                  onClick={() => applyAccent(p)}
                  className={cn(
                    "flex h-9 items-center justify-center rounded-lg border-2 transition-transform hover:scale-105",
                    accent === p.color ? "border-foreground" : "border-transparent"
                  )}
                  style={{ background: p.color }}
                />
              ))}
            </div>
          </div>

          <div className="mb-4">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>Radius</span>
              <span className="tabular-nums">{radius.toFixed(2)}rem</span>
            </div>
            <input
              type="range"
              min={0}
              max={1.5}
              step={0.05}
              value={radius}
              onChange={(e) => applyRadius(parseFloat(e.target.value))}
              className="w-full accent-[var(--primary)]"
            />
          </div>

          <div>
            <div className="mb-2 text-xs font-medium text-muted-foreground">Mode</div>
            <button
              onClick={toggle}
              className="w-full rounded-lg border border-border px-3 py-2 text-sm font-medium capitalize transition-colors hover:bg-accent"
            >
              {theme} mode
            </button>
          </div>
        </div>
      )}
    </>
  );
}
