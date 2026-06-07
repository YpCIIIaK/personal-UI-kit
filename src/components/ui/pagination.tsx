"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/cn";

function range(start: number, end: number) {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

function paginate(current: number, total: number, siblings = 1): (number | "…")[] {
  const totalNumbers = siblings * 2 + 5;
  if (total <= totalNumbers) return range(1, total);
  const left = Math.max(current - siblings, 2);
  const right = Math.min(current + siblings, total - 1);
  const showLeftDots = left > 2;
  const showRightDots = right < total - 1;
  const result: (number | "…")[] = [1];
  if (showLeftDots) result.push("…");
  result.push(...range(left, right));
  if (showRightDots) result.push("…");
  result.push(total);
  return result;
}

export function Pagination({
  page,
  total,
  onChange,
  siblings = 1,
  className,
}: {
  page: number;
  total: number;
  onChange: (p: number) => void;
  siblings?: number;
  className?: string;
}) {
  const pages = paginate(page, total, siblings);
  const btn =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border border-border px-2 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-40";

  return (
    <nav className={cn("flex items-center gap-1.5", className)}>
      <button
        className={cn(btn, "hover:bg-accent")}
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label="Previous"
      >
        <ChevronLeft className="size-4" />
      </button>
      {pages.map((p, i) =>
        p === "…" ? (
          <span
            key={`dots-${i}`}
            className="inline-flex h-9 min-w-9 items-center justify-center text-muted-foreground"
          >
            <MoreHorizontal className="size-4" />
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            aria-current={p === page ? "page" : undefined}
            className={cn(
              btn,
              p === page
                ? "border-primary bg-primary text-primary-foreground"
                : "hover:bg-accent"
            )}
          >
            {p}
          </button>
        )
      )}
      <button
        className={cn(btn, "hover:bg-accent")}
        disabled={page >= total}
        onClick={() => onChange(page + 1)}
        aria-label="Next"
      >
        <ChevronRight className="size-4" />
      </button>
    </nav>
  );
}
