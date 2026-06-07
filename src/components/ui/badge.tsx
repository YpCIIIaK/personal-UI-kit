import * as React from "react";
import { cn } from "@/lib/cn";

export type BadgeVariant =
  | "default"
  | "primary"
  | "secondary"
  | "outline"
  | "success"
  | "warning"
  | "destructive"
  | "info";

const variants: Record<BadgeVariant, string> = {
  default: "bg-foreground text-background",
  primary: "bg-primary/12 text-primary border border-primary/20",
  secondary: "bg-secondary text-secondary-foreground border border-border",
  outline: "border border-border text-foreground",
  success: "bg-success/12 text-success border border-success/25",
  warning: "bg-warning/15 text-warning border border-warning/30",
  destructive: "bg-destructive/12 text-destructive border border-destructive/25",
  info: "bg-info/12 text-info border border-info/25",
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  dot?: boolean;
}

export function Badge({
  className,
  variant = "default",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
