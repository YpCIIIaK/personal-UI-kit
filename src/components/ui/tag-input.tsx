"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

export interface TagInputProps {
  value?: string[];
  defaultValue?: string[];
  placeholder?: string;
  max?: number;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  onChange?: (tags: string[]) => void;
}

export function TagInput({
  value,
  defaultValue = [],
  placeholder = "Add tag…",
  max,
  disabled,
  invalid,
  className,
  onChange,
}: TagInputProps) {
  const [internal, setInternal] = React.useState<string[]>(defaultValue);
  const [draft, setDraft] = React.useState("");
  const tags = value ?? internal;
  const inputRef = React.useRef<HTMLInputElement>(null);

  const set = (next: string[]) => {
    setInternal(next);
    onChange?.(next);
  };

  const add = (raw: string) => {
    const tag = raw.trim();
    if (!tag || tags.includes(tag) || (max != null && tags.length >= max)) return;
    set([...tags, tag]);
    setDraft("");
  };

  const remove = (tag: string) => set(tags.filter((t) => t !== tag));

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add(draft);
    } else if (e.key === "Backspace" && !draft && tags.length) {
      remove(tags[tags.length - 1]);
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className={cn(
        "flex min-h-10 w-full flex-wrap items-center gap-1.5 rounded-lg border border-input bg-background px-2 py-1.5 text-sm shadow-xs transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/30",
        invalid && "border-destructive focus-within:ring-destructive/30",
        disabled && "cursor-not-allowed opacity-50",
        className
      )}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 rounded-md bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground"
        >
          {tag}
          {!disabled && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                remove(tag);
              }}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-3" />
            </button>
          )}
        </span>
      ))}
      <input
        ref={inputRef}
        type="text"
        disabled={disabled || (max != null && tags.length >= max)}
        value={draft}
        placeholder={tags.length === 0 ? placeholder : ""}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={() => add(draft)}
        className="flex-1 bg-transparent px-1 py-0.5 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
      />
    </div>
  );
}
