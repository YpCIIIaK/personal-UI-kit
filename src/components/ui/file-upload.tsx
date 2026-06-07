"use client";

import * as React from "react";
import { File as FileIcon, UploadCloud, X } from "lucide-react";
import { cn } from "@/lib/cn";

function humanSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

export interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // bytes
  disabled?: boolean;
  hint?: string;
  className?: string;
  onChange?: (files: File[]) => void;
}

export function FileUpload({
  accept,
  multiple = true,
  maxSize,
  disabled,
  hint,
  className,
  onChange,
}: FileUploadProps) {
  const [files, setFiles] = React.useState<File[]>([]);
  const [dragOver, setDragOver] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const accept_ok = (f: File) => {
    if (maxSize && f.size > maxSize) return false;
    return true;
  };

  const add = (list: FileList | null) => {
    if (!list) return;
    const incoming = Array.from(list).filter(accept_ok);
    const next = multiple ? [...files, ...incoming] : incoming.slice(0, 1);
    setFiles(next);
    onChange?.(next);
  };

  const remove = (i: number) => {
    const next = files.filter((_, idx) => idx !== i);
    setFiles(next);
    onChange?.(next);
  };

  return (
    <div className={cn("w-full", className)}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          add(e.dataTransfer.files);
        }}
        className={cn(
          "flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-input bg-background px-6 py-8 text-center transition-colors",
          "hover:border-ring hover:bg-accent/30",
          dragOver && "border-primary bg-primary/5",
          disabled && "cursor-not-allowed opacity-50"
        )}
      >
        <span
          className={cn(
            "flex size-11 items-center justify-center rounded-full bg-accent text-muted-foreground transition-colors",
            dragOver && "bg-primary/15 text-primary"
          )}
        >
          <UploadCloud className="size-5" />
        </span>
        <span className="text-sm font-medium">
          <span className="text-primary">Click to upload</span> or drag & drop
        </span>
        <span className="text-xs text-muted-foreground">
          {hint ?? (accept ? accept : "Any file")}
          {maxSize ? ` · up to ${humanSize(maxSize)}` : ""}
        </span>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={(e) => add(e.target.files)}
        />
      </button>

      {files.length > 0 && (
        <ul className="mt-3 flex flex-col gap-2">
          {files.map((f, i) => (
            <li
              key={`${f.name}-${i}`}
              className="flex items-center gap-3 rounded-lg border border-border bg-card px-3 py-2"
            >
              <FileIcon className="size-4 shrink-0 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium">{f.name}</div>
                <div className="text-xs text-muted-foreground">{humanSize(f.size)}</div>
              </div>
              <button
                type="button"
                onClick={() => remove(i)}
                className="text-muted-foreground transition-colors hover:text-destructive"
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
