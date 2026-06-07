"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

type Side = "left" | "right" | "top" | "bottom";

export function Drawer({
  open,
  onOpenChange,
  side = "right",
  title,
  description,
  children,
  footer,
  className,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: Side;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) =>
      e.key === "Escape" && onOpenChange(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onOpenChange]);

  if (!mounted || !open) return null;

  const panel: Record<Side, string> = {
    right:
      "right-0 top-0 h-full w-full max-w-md border-l animate-[slideR_0.25s_ease-out]",
    left: "left-0 top-0 h-full w-full max-w-md border-r animate-[slideL_0.25s_ease-out]",
    top: "top-0 left-0 w-full max-h-[85vh] border-b animate-[slideT_0.25s_ease-out]",
    bottom:
      "bottom-0 left-0 w-full max-h-[85vh] rounded-t-2xl border-t animate-[slideB_0.25s_ease-out]",
  };

  return createPortal(
    <div className="fixed inset-0 z-[100]">
      <style>{`
        @keyframes slideR{from{transform:translateX(100%)}to{transform:translateX(0)}}
        @keyframes slideL{from{transform:translateX(-100%)}to{transform:translateX(0)}}
        @keyframes slideT{from{transform:translateY(-100%)}to{transform:translateY(0)}}
        @keyframes slideB{from{transform:translateY(100%)}to{transform:translateY(0)}}
      `}</style>
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-[enter_0.15s_ease-out]"
        onClick={() => onOpenChange(false)}
      />
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          "absolute flex flex-col bg-card text-card-foreground shadow-xl border-border",
          panel[side],
          className
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border p-5">
          <div className="flex flex-col gap-1">
            {title && <h2 className="text-lg font-semibold">{title}</h2>}
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
          <button
            onClick={() => onOpenChange(false)}
            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Close"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-5">{children}</div>
        {footer && (
          <div className="flex justify-end gap-2 border-t border-border p-4">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
