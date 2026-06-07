"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function sameDay(a?: Date | null, b?: Date | null) {
  return (
    !!a &&
    !!b &&
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function startOfMonth(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

/** Days to render for a month grid (Mon-first), including leading/trailing. */
function monthGrid(view: Date) {
  const first = startOfMonth(view);
  const offset = (first.getDay() + 6) % 7; // Mon = 0
  const start = new Date(first);
  start.setDate(first.getDate() - offset);
  return Array.from({ length: 42 }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return d;
  });
}

export interface CalendarProps {
  value?: Date | null;
  /** Range mode: [start, end]. */
  range?: [Date | null, Date | null];
  mode?: "single" | "range";
  onChange?: (date: Date) => void;
  onRangeChange?: (range: [Date | null, Date | null]) => void;
  className?: string;
}

export function Calendar({
  value,
  range,
  mode = "single",
  onChange,
  onRangeChange,
  className,
}: CalendarProps) {
  const [view, setView] = React.useState(() =>
    startOfMonth(value ?? range?.[0] ?? new Date())
  );
  const today = React.useMemo(() => new Date(), []);
  const days = monthGrid(view);

  const [rStart, rEnd] = range ?? [null, null];

  const inRange = (d: Date) =>
    mode === "range" &&
    rStart &&
    rEnd &&
    d >= new Date(rStart.getFullYear(), rStart.getMonth(), rStart.getDate()) &&
    d <= new Date(rEnd.getFullYear(), rEnd.getMonth(), rEnd.getDate());

  const handle = (d: Date) => {
    if (mode === "single") {
      onChange?.(d);
      return;
    }
    if (!rStart || (rStart && rEnd)) onRangeChange?.([d, null]);
    else if (d < rStart) onRangeChange?.([d, rStart]);
    else onRangeChange?.([rStart, d]);
  };

  return (
    <div className={cn("w-64 select-none", className)}>
      <div className="mb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}
          className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <ChevronLeft className="size-4" />
        </button>
        <div className="text-sm font-semibold">
          {MONTHS[view.getMonth()]} {view.getFullYear()}
        </div>
        <button
          type="button"
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}
          className="flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
      <div className="mb-1 grid grid-cols-7">
        {WEEKDAYS.map((w) => (
          <div key={w} className="py-1 text-center text-xs font-medium text-muted-foreground">
            {w}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-0.5">
        {days.map((d, i) => {
          const muted = d.getMonth() !== view.getMonth();
          const isToday = sameDay(d, today);
          const selected =
            mode === "single"
              ? sameDay(d, value)
              : sameDay(d, rStart) || sameDay(d, rEnd);
          const between = inRange(d) && !selected;
          return (
            <button
              key={i}
              type="button"
              onClick={() => handle(d)}
              className={cn(
                "mx-auto flex size-8 items-center justify-center rounded-md text-sm transition-colors",
                muted && "text-muted-foreground/40",
                !selected && !between && "hover:bg-accent",
                between && "bg-accent/60 rounded-none",
                isToday && !selected && "font-semibold text-primary",
                selected && "bg-primary font-medium text-primary-foreground hover:bg-primary"
              )}
            >
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
