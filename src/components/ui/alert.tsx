import * as React from "react";
import { cn } from "@/lib/cn";
import {
  Info,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  type LucideIcon,
} from "lucide-react";

type AlertVariant = "info" | "success" | "warning" | "destructive";

const config: Record<
  AlertVariant,
  { icon: LucideIcon; cls: string; iconCls: string }
> = {
  info: {
    icon: Info,
    cls: "border-info/30 bg-info/8 text-foreground",
    iconCls: "text-info",
  },
  success: {
    icon: CheckCircle2,
    cls: "border-success/30 bg-success/8 text-foreground",
    iconCls: "text-success",
  },
  warning: {
    icon: AlertTriangle,
    cls: "border-warning/40 bg-warning/10 text-foreground",
    iconCls: "text-warning",
  },
  destructive: {
    icon: XCircle,
    cls: "border-destructive/30 bg-destructive/8 text-foreground",
    iconCls: "text-destructive",
  },
};

export function Alert({
  variant = "info",
  title,
  children,
  icon,
  className,
}: {
  variant?: AlertVariant;
  title?: React.ReactNode;
  children?: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}) {
  const { icon: Icon, cls, iconCls } = config[variant];
  return (
    <div
      role="alert"
      className={cn(
        "flex gap-3 rounded-lg border p-4 text-sm",
        cls,
        className
      )}
    >
      <span className={cn("mt-0.5 shrink-0", iconCls)}>
        {icon ?? <Icon className="size-5" />}
      </span>
      <div className="flex flex-col gap-0.5">
        {title && <div className="font-semibold">{title}</div>}
        {children && (
          <div className="text-muted-foreground [&_a]:text-primary [&_a]:underline">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
