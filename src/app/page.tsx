"use client";

import * as React from "react";
import { useTheme } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toast";
import { CommandPalette } from "@/components/ui/command";
import { Kbd } from "@/components/ui/misc";
import { Badge } from "@/components/ui/badge";
import { IconButton } from "@/components/ui/button";
import { Moon, Sun, Command, Sparkles } from "lucide-react";

import { FoundationsSection } from "@/showcase/sections/foundations";
import { ButtonsSection } from "@/showcase/sections/buttons";
import { FormsSection } from "@/showcase/sections/forms";
import { FormsAdvancedSection } from "@/showcase/sections/forms-advanced";
import { FeedbackSection } from "@/showcase/sections/feedback";
import { OverlaysSection } from "@/showcase/sections/overlays";
import { UtilitiesSection } from "@/showcase/sections/utilities";
import { DataSection } from "@/showcase/sections/data";
import { BoardsSection } from "@/showcase/sections/boards";
import { ChartsSection } from "@/showcase/sections/charts";
import { ChartsExtraSection } from "@/showcase/sections/charts-extra";
import { FlowSection } from "@/showcase/sections/flow";
import { ThemeCustomizer } from "@/components/ui/theme-customizer";

const NAV = [
  { id: "foundations", label: "Foundations" },
  { id: "buttons", label: "Buttons & Badges" },
  { id: "forms", label: "Forms & Inputs" },
  { id: "forms-advanced", label: "Advanced Inputs" },
  { id: "feedback", label: "Feedback" },
  { id: "overlays", label: "Overlays" },
  { id: "utilities", label: "Overlays & Layout" },
  { id: "data", label: "Data Display" },
  { id: "boards", label: "Boards & Lists" },
  { id: "charts", label: "Charts" },
  { id: "charts-extra", label: "More Charts" },
  { id: "flow", label: "Trees, Flows & Graphs" },
];

export default function Home() {
  const { theme, toggle } = useTheme();
  const [cmd, setCmd] = React.useState(false);
  const [active, setActive] = React.useState("foundations");

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmd((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const go = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Sparkles className="size-5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold">Personal UI Kit</div>
              <div className="text-xs text-muted-foreground">
                components · charts · flows
              </div>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setCmd(true)}
              className="hidden items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent sm:flex"
            >
              <Command className="size-3.5" />
              Search
              <Kbd className="ml-2">⌘K</Kbd>
            </button>
            <IconButton onClick={toggle} aria-label="Toggle theme">
              {theme === "dark" ? <Sun /> : <Moon />}
            </IconButton>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-7xl gap-8 px-4 sm:px-6">
        {/* Sidebar */}
        <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-56 shrink-0 overflow-y-auto py-8 lg:block">
          <nav className="flex flex-col gap-1">
            <span className="px-3 pb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Components
            </span>
            {NAV.map((n) => (
              <button
                key={n.id}
                onClick={() => go(n.id)}
                className={
                  "rounded-lg px-3 py-2 text-left text-sm transition-colors " +
                  (active === n.id
                    ? "bg-accent font-medium text-accent-foreground"
                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground")
                }
              >
                {n.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <main className="min-w-0 flex-1 py-8">
          {/* Hero */}
          <div className="mb-12 rounded-2xl border border-border bg-linear-to-br from-primary/8 via-card to-card p-8 sm:p-10">
            <Badge variant="primary" className="mb-4">
              v1.0 · personal
            </Badge>
            <h1 className="max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
              A complete, themeable UI kit built for my own projects.
            </h1>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Buttons, forms, overlays, data display, dependency-free charts, and
              interactive tree / flow / graph canvases — all driven by CSS design
              tokens with first-class light &amp; dark modes. Copy the{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">
                src/components
              </code>{" "}
              folder into any Next.js + Tailwind app.
            </p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs text-muted-foreground">
              {["Next.js 16", "React 19", "Tailwind v4", "TypeScript", "SVG charts", "Portals"].map(
                (t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border bg-card px-3 py-1"
                  >
                    {t}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="flex flex-col gap-20">
            <FoundationsSection />
            <ButtonsSection />
            <FormsSection />
            <FormsAdvancedSection />
            <FeedbackSection />
            <OverlaysSection />
            <UtilitiesSection />
            <DataSection />
            <BoardsSection />
            <ChartsSection />
            <ChartsExtraSection />
            <FlowSection />
          </div>

          <footer className="mt-20 border-t border-border py-8 text-center text-sm text-muted-foreground">
            Personal UI Kit — built with Next.js, Tailwind &amp; a lot of SVG.
          </footer>
        </main>
      </div>

      <ThemeCustomizer />
      <Toaster />
      <CommandPalette
        open={cmd}
        onOpenChange={setCmd}
        actions={NAV.map((n) => ({
          id: n.id,
          label: n.label,
          group: "Jump to section",
          onSelect: () => go(n.id),
        }))}
      />
    </div>
  );
}
