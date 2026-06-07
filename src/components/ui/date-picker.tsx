"use client";

import * as React from "react";
import { CalendarDays } from "lucide-react";
import { cn } from "@/lib/cn";
import { Popover } from "./popover";
import { Calendar } from "./calendar";

function fmt(d?: Date | null) {
  if (!d) return "";
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function DatePicker({
  value,
  defaultValue,
  onChange,
  placeholder = "Pick a date",
  className,
}: {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
  placeholder?: string;
  className?: string;
}) {
  const [internal, setInternal] = React.useState<Date | null>(defaultValue ?? null);
  const current = value ?? internal;

  return (
    <Popover
      width={272}
      trigger={
        <button
          type="button"
          className={cn(
            "inline-flex h-10 w-56 items-center gap-2 rounded-lg border border-input bg-background px-3 text-sm shadow-xs transition-colors hover:bg-accent/40",
            !current && "text-muted-foreground",
            className
          )}
        >
          <CalendarDays className="size-4 text-muted-foreground" />
          {current ? fmt(current) : placeholder}
        </button>
      }
    >
      {(close) => (
        <Calendar
          value={current}
          onChange={(d) => {
            setInternal(d);
            onChange?.(d);
            close();
          }}
        />
      )}
    </Popover>
  );
}

export function DateRangePicker({
  value,
  defaultValue = [null, null],
  onChange,
  placeholder = "Pick a range",
  className,
}: {
  value?: [Date | null, Date | null];
  defaultValue?: [Date | null, Date | null];
  onChange?: (range: [Date | null, Date | null]) => void;
  placeholder?: string;
  className?: string;
}) {
  const [internal, setInternal] = React.useState<[Date | null, Date | null]>(defaultValue);
  const current = value ?? internal;
  const [start, end] = current;

  return (
    <Popover
      width={272}
      trigger={
        <button
          type="button"
          className={cn(
            "inline-flex h-10 w-64 items-center gap-2 rounded-lg border border-input bg-background px-3 text-sm shadow-xs transition-colors hover:bg-accent/40",
            !start && "text-muted-foreground",
            className
          )}
        >
          <CalendarDays className="size-4 text-muted-foreground" />
          {start ? `${fmt(start)} – ${end ? fmt(end) : "…"}` : placeholder}
        </button>
      }
    >
      {() => (
        <Calendar
          mode="range"
          range={current}
          onRangeChange={(r) => {
            setInternal(r);
            onChange?.(r);
          }}
        />
      )}
    </Popover>
  );
}
