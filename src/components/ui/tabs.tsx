"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

type TabsCtx = {
  value: string;
  setValue: (v: string) => void;
  variant: "line" | "pill" | "enclosed";
};
const Ctx = React.createContext<TabsCtx | null>(null);

export function Tabs({
  defaultValue,
  value,
  onValueChange,
  variant = "line",
  className,
  children,
}: {
  defaultValue?: string;
  value?: string;
  onValueChange?: (v: string) => void;
  variant?: "line" | "pill" | "enclosed";
  className?: string;
  children: React.ReactNode;
}) {
  const [internal, setInternal] = React.useState(defaultValue ?? "");
  const current = value ?? internal;
  return (
    <Ctx.Provider
      value={{
        value: current,
        setValue: (v) => {
          setInternal(v);
          onValueChange?.(v);
        },
        variant,
      }}
    >
      <div className={cn("flex flex-col gap-4", className)}>{children}</div>
    </Ctx.Provider>
  );
}

export function TabsList({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const ctx = React.useContext(Ctx)!;
  return (
    <div
      role="tablist"
      className={cn(
        "flex items-center gap-1",
        ctx.variant === "line" && "border-b border-border gap-4",
        ctx.variant === "pill" && "rounded-lg bg-muted p-1",
        ctx.variant === "enclosed" && "border-b border-border",
        className
      )}
    >
      {children}
    </div>
  );
}

export function TabsTrigger({
  value,
  children,
  className,
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ctx = React.useContext(Ctx)!;
  const active = ctx.value === value;
  return (
    <button
      role="tab"
      type="button"
      aria-selected={active}
      onClick={() => ctx.setValue(value)}
      className={cn(
        "relative inline-flex items-center gap-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/40 rounded-md",
        ctx.variant === "line" &&
          cn(
            "pb-2.5 -mb-px border-b-2 border-transparent px-0.5 text-muted-foreground hover:text-foreground",
            active && "border-primary text-foreground"
          ),
        ctx.variant === "pill" &&
          cn(
            "rounded-md px-3 py-1.5 text-muted-foreground hover:text-foreground",
            active && "bg-background text-foreground shadow-sm"
          ),
        ctx.variant === "enclosed" &&
          cn(
            "rounded-t-lg border border-transparent px-4 py-2 -mb-px text-muted-foreground hover:text-foreground",
            active &&
              "border-border border-b-background bg-background text-foreground"
          ),
        className
      )}
    >
      {children}
    </button>
  );
}

export function TabsContent({
  value,
  children,
  className,
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ctx = React.useContext(Ctx)!;
  if (ctx.value !== value) return null;
  return <div className={cn("animate-enter", className)}>{children}</div>;
}
