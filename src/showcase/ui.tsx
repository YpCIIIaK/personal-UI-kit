"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

/** A documented section anchor. */
export function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="grid gap-5">{children}</div>
    </section>
  );
}

/** A single labelled preview tile. */
export function Demo({
  title,
  description,
  className,
  contentClassName,
  children,
}: {
  title?: string;
  description?: string;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card",
        className
      )}
    >
      {(title || description) && (
        <div className="border-b border-border px-5 py-3">
          {title && <div className="text-sm font-medium">{title}</div>}
          {description && (
            <div className="text-xs text-muted-foreground">{description}</div>
          )}
        </div>
      )}
      <div
        className={cn(
          "flex flex-wrap items-center gap-4 p-6",
          contentClassName
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function Row({
  label,
  children,
  className,
}: {
  label?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
      )}
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}
