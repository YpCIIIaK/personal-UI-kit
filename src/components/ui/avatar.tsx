"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

const sizes = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
  xl: "size-16 text-lg",
};

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: keyof typeof sizes;
  status?: "online" | "offline" | "busy" | "away";
  className?: string;
}

function initials(name?: string) {
  if (!name) return "?";
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const statusColors = {
  online: "bg-success",
  offline: "bg-muted-foreground",
  busy: "bg-destructive",
  away: "bg-warning",
};

export function Avatar({
  src,
  alt,
  name,
  size = "md",
  status,
  className,
}: AvatarProps) {
  const [errored, setErrored] = React.useState(false);
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary font-medium text-secondary-foreground ring-2 ring-background",
        sizes[size],
        className
      )}
    >
      {src && !errored ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt ?? name ?? ""}
          onError={() => setErrored(true)}
          className="size-full object-cover"
        />
      ) : (
        <span>{initials(name)}</span>
      )}
      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 size-2.5 rounded-full ring-2 ring-background",
            statusColors[status]
          )}
        />
      )}
    </span>
  );
}

export function AvatarGroup({
  max = 4,
  size = "md",
  avatars,
  className,
}: {
  max?: number;
  size?: keyof typeof sizes;
  avatars: AvatarProps[];
  className?: string;
}) {
  const shown = avatars.slice(0, max);
  const rest = avatars.length - shown.length;
  return (
    <div className={cn("flex -space-x-2", className)}>
      {shown.map((a, i) => (
        <Avatar key={i} size={size} {...a} />
      ))}
      {rest > 0 && (
        <span
          className={cn(
            "relative inline-flex shrink-0 items-center justify-center rounded-full bg-muted font-medium text-muted-foreground ring-2 ring-background",
            sizes[size]
          )}
        >
          +{rest}
        </span>
      )}
    </div>
  );
}
