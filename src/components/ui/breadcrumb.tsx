import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface Crumb {
  label: React.ReactNode;
  href?: string;
  icon?: React.ReactNode;
}

export function Breadcrumb({
  items,
  className,
}: {
  items: Crumb[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex items-center", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              <a
                href={it.href}
                aria-current={last ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded px-1 transition-colors",
                  last
                    ? "font-medium text-foreground pointer-events-none"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {it.icon}
                {it.label}
              </a>
              {!last && (
                <ChevronRight className="size-3.5 text-muted-foreground/60" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
