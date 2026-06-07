"use client";

import * as React from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, Info, AlertTriangle, XCircle, X } from "lucide-react";

type ToastVariant = "default" | "success" | "error" | "warning" | "info";
export interface ToastItem {
  id: number;
  title: React.ReactNode;
  description?: React.ReactNode;
  variant?: ToastVariant;
  duration?: number;
}

type Listener = (toasts: ToastItem[]) => void;

let toasts: ToastItem[] = [];
let listeners: Listener[] = [];
let counter = 0;

function emit() {
  listeners.forEach((l) => l(toasts));
}

export function toast(opts: Omit<ToastItem, "id">) {
  const id = ++counter;
  const item: ToastItem = { id, duration: 4000, variant: "default", ...opts };
  toasts = [...toasts, item];
  emit();
  if (item.duration && item.duration > 0) {
    setTimeout(() => dismiss(id), item.duration);
  }
  return id;
}
toast.success = (title: React.ReactNode, description?: React.ReactNode) =>
  toast({ title, description, variant: "success" });
toast.error = (title: React.ReactNode, description?: React.ReactNode) =>
  toast({ title, description, variant: "error" });
toast.warning = (title: React.ReactNode, description?: React.ReactNode) =>
  toast({ title, description, variant: "warning" });
toast.info = (title: React.ReactNode, description?: React.ReactNode) =>
  toast({ title, description, variant: "info" });

export function dismiss(id: number) {
  toasts = toasts.filter((t) => t.id !== id);
  emit();
}

const icons = {
  default: null,
  success: <CheckCircle2 className="size-5 text-success" />,
  error: <XCircle className="size-5 text-destructive" />,
  warning: <AlertTriangle className="size-5 text-warning" />,
  info: <Info className="size-5 text-info" />,
};

export function Toaster() {
  const [items, setItems] = React.useState<ToastItem[]>([]);
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
    const listener: Listener = (t) => setItems([...t]);
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  }, []);

  if (!mounted) return null;

  return createPortal(
    <div className="pointer-events-none fixed bottom-4 right-4 z-[200] flex w-full max-w-sm flex-col gap-2.5">
      {items.map((t) => (
        <div
          key={t.id}
          className="animate-slide-up pointer-events-auto flex items-start gap-3 rounded-xl border border-border bg-popover p-4 text-popover-foreground shadow-lg"
        >
          {icons[t.variant ?? "default"]}
          <div className="flex-1">
            <div className="text-sm font-semibold">{t.title}</div>
            {t.description && (
              <div className="mt-0.5 text-sm text-muted-foreground">
                {t.description}
              </div>
            )}
          </div>
          <button
            onClick={() => dismiss(t.id)}
            className="rounded-md p-0.5 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Dismiss"
          >
            <X className="size-4" />
          </button>
        </div>
      ))}
    </div>,
    document.body
  );
}
