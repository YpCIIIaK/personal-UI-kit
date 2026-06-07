"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

type AccordionCtx = {
  open: string[];
  toggle: (v: string) => void;
};
const Ctx = React.createContext<AccordionCtx | null>(null);

export function Accordion({
  type = "single",
  defaultValue = [],
  className,
  children,
}: {
  type?: "single" | "multiple";
  defaultValue?: string[];
  className?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState<string[]>(defaultValue);
  const toggle = (v: string) =>
    setOpen((prev) =>
      prev.includes(v)
        ? prev.filter((x) => x !== v)
        : type === "single"
        ? [v]
        : [...prev, v]
    );
  return (
    <Ctx.Provider value={{ open, toggle }}>
      <div className={cn("divide-y divide-border rounded-xl border border-border", className)}>
        {children}
      </div>
    </Ctx.Provider>
  );
}

export function AccordionItem({
  value,
  title,
  children,
  className,
}: {
  value: string;
  title: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const ctx = React.useContext(Ctx)!;
  const isOpen = ctx.open.includes(value);
  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => ctx.toggle(value)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-sm font-medium transition-colors hover:bg-accent/40 outline-none focus-visible:bg-accent/40"
        aria-expanded={isOpen}
      >
        {title}
        <ChevronDown
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
            isOpen && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "grid transition-all duration-200 ease-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4 pt-0 text-sm text-muted-foreground">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
