"use client";

import * as React from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function Collapsible({
  trigger,
  children,
  defaultOpen = false,
  open: controlled,
  onOpenChange,
  className,
}: {
  trigger: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const open = controlled ?? internal;
  const toggle = () => {
    setInternal(!open);
    onOpenChange?.(!open);
  };

  return (
    <div className={cn("w-full", className)}>
      <button
        type="button"
        onClick={toggle}
        className="flex w-full items-center gap-2 rounded-lg px-1 py-2 text-left text-sm font-medium transition-colors hover:text-primary"
      >
        <ChevronRight className={cn("size-4 transition-transform", open && "rotate-90")} />
        {trigger}
      </button>
      <div
        className={cn(
          "grid transition-all duration-200",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="px-7 pb-2 pt-0.5 text-sm text-muted-foreground">{children}</div>
        </div>
      </div>
    </div>
  );
}
