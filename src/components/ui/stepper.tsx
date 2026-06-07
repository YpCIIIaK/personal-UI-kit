import * as React from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export interface Step {
  label: string;
  description?: string;
}

export function Stepper({
  steps,
  current,
  orientation = "horizontal",
  className,
}: {
  steps: Step[];
  current: number;
  orientation?: "horizontal" | "vertical";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex",
        orientation === "horizontal" ? "items-start" : "flex-col gap-0",
        className
      )}
    >
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        const last = i === steps.length - 1;
        return (
          <div
            key={i}
            className={cn(
              "flex",
              orientation === "horizontal"
                ? "flex-1 flex-col items-center text-center"
                : "gap-3"
            )}
          >
            <div
              className={cn(
                "flex items-center",
                orientation === "horizontal"
                  ? "w-full justify-center relative"
                  : "flex-col"
              )}
            >
              <div
                className={cn(
                  "z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors",
                  done && "border-primary bg-primary text-primary-foreground",
                  active && "border-primary text-primary",
                  !done && !active && "border-border text-muted-foreground"
                )}
              >
                {done ? <Check className="size-4 stroke-[3]" /> : i + 1}
              </div>
              {!last && (
                <div
                  className={cn(
                    orientation === "horizontal"
                      ? "absolute left-1/2 top-4 h-0.5 w-full"
                      : "my-1 h-8 w-0.5",
                    done ? "bg-primary" : "bg-border"
                  )}
                />
              )}
            </div>
            <div
              className={cn(
                orientation === "horizontal" ? "mt-2" : "pb-6 pt-1"
              )}
            >
              <div
                className={cn(
                  "text-sm font-medium",
                  active ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {s.label}
              </div>
              {s.description && (
                <div className="text-xs text-muted-foreground">
                  {s.description}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
