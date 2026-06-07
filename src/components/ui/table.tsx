"use client";

import * as React from "react";
import { ChevronUp, ChevronDown, ChevronsUpDown, Search } from "lucide-react";
import { cn } from "@/lib/cn";

export interface Column<T> {
  key: keyof T | string;
  header: React.ReactNode;
  sortable?: boolean;
  align?: "left" | "right" | "center";
  className?: string;
  render?: (row: T, index: number) => React.ReactNode;
  sortValue?: (row: T) => string | number;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  rowKey,
  onRowClick,
  dense = false,
  className,
  // --- pro features (all optional, backward compatible) ---
  filterable = false,
  searchPlaceholder = "Search…",
  searchKeys,
  selectable = false,
  onSelectionChange,
  pageSize,
  toolbar,
}: {
  columns: Column<T>[];
  data: T[];
  rowKey?: (row: T, i: number) => React.Key;
  onRowClick?: (row: T) => void;
  dense?: boolean;
  className?: string;
  filterable?: boolean;
  searchPlaceholder?: string;
  searchKeys?: (keyof T)[];
  selectable?: boolean;
  onSelectionChange?: (rows: T[]) => void;
  pageSize?: number;
  toolbar?: React.ReactNode;
}) {
  const [sort, setSort] = React.useState<{ key: string; dir: "asc" | "desc" } | null>(null);
  const [query, setQuery] = React.useState("");
  const [page, setPage] = React.useState(0);
  const [selected, setSelected] = React.useState<Set<React.Key>>(new Set());

  const keyOf = React.useCallback(
    (row: T, i: number): React.Key => rowKey?.(row, i) ?? i,
    [rowKey]
  );

  const filtered = React.useMemo(() => {
    if (!filterable || !query.trim()) return data;
    const q = query.toLowerCase();
    const keys = searchKeys ?? (columns.map((c) => c.key) as (keyof T)[]);
    return data.filter((row) =>
      keys.some((k) => String(row[k] ?? "").toLowerCase().includes(q))
    );
  }, [data, query, filterable, searchKeys, columns]);

  const sorted = React.useMemo(() => {
    if (!sort) return filtered;
    const col = columns.find((c) => String(c.key) === sort.key);
    if (!col) return filtered;
    const get =
      col.sortValue ??
      ((row: T) => row[col.key as keyof T] as unknown as string | number);
    return [...filtered].sort((a, b) => {
      const av = get(a);
      const bv = get(b);
      if (av === bv) return 0;
      const r = av > bv ? 1 : -1;
      return sort.dir === "asc" ? r : -r;
    });
  }, [filtered, sort, columns]);

  const totalPages = pageSize ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const pageRows = React.useMemo(
    () => (pageSize ? sorted.slice(page * pageSize, page * pageSize + pageSize) : sorted),
    [sorted, page, pageSize]
  );

  React.useEffect(() => {
    if (page > totalPages - 1) setPage(0);
  }, [page, totalPages]);

  const emitSelection = (next: Set<React.Key>) => {
    setSelected(next);
    onSelectionChange?.(
      data.filter((row, i) => next.has(keyOf(row, i)))
    );
  };

  const allOnPageSelected =
    pageRows.length > 0 &&
    pageRows.every((row, i) => selected.has(keyOf(row, sorted.indexOf(row))));

  const toggleAll = () => {
    const next = new Set(selected);
    if (allOnPageSelected) pageRows.forEach((r) => next.delete(keyOf(r, sorted.indexOf(r))));
    else pageRows.forEach((r) => next.add(keyOf(r, sorted.indexOf(r))));
    emitSelection(next);
  };

  const toggleSort = (key: string) =>
    setSort((prev) =>
      prev?.key === key
        ? prev.dir === "asc"
          ? { key, dir: "desc" }
          : null
        : { key, dir: "asc" }
    );

  const pad = dense ? "px-3 py-2" : "px-4 py-3";
  const colSpan = columns.length + (selectable ? 1 : 0);

  return (
    <div className={cn("w-full", className)}>
      {(filterable || toolbar) && (
        <div className="mb-3 flex items-center justify-between gap-3">
          {filterable && (
            <div className="relative w-full max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={searchPlaceholder}
                className="h-9 w-full rounded-lg border border-input bg-background pl-9 pr-3 text-sm shadow-xs outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
              />
            </div>
          )}
          {toolbar}
        </div>
      )}

      <div className="w-full overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/40">
              {selectable && (
                <th className={cn(pad, "w-10")}>
                  <input
                    type="checkbox"
                    checked={allOnPageSelected}
                    onChange={toggleAll}
                    className="size-4 accent-[var(--primary)]"
                  />
                </th>
              )}
              {columns.map((c) => {
                const key = String(c.key);
                const active = sort?.key === key;
                return (
                  <th
                    key={key}
                    className={cn(
                      pad,
                      "font-semibold text-muted-foreground",
                      c.align === "right" && "text-right",
                      c.align === "center" && "text-center",
                      !c.align && "text-left",
                      c.className
                    )}
                  >
                    {c.sortable ? (
                      <button
                        onClick={() => toggleSort(key)}
                        className={cn(
                          "inline-flex items-center gap-1 transition-colors hover:text-foreground",
                          c.align === "right" && "flex-row-reverse",
                          active && "text-foreground"
                        )}
                      >
                        {c.header}
                        {active ? (
                          sort!.dir === "asc" ? (
                            <ChevronUp className="size-3.5" />
                          ) : (
                            <ChevronDown className="size-3.5" />
                          )
                        ) : (
                          <ChevronsUpDown className="size-3.5 opacity-50" />
                        )}
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {pageRows.map((row) => {
              const idx = sorted.indexOf(row);
              const k = keyOf(row, idx);
              const isSel = selected.has(k);
              return (
                <tr
                  key={k}
                  onClick={() => onRowClick?.(row)}
                  className={cn(
                    "transition-colors hover:bg-accent/40",
                    isSel && "bg-primary/5",
                    onRowClick && "cursor-pointer"
                  )}
                >
                  {selectable && (
                    <td className={pad} onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isSel}
                        onChange={() => {
                          const next = new Set(selected);
                          if (isSel) next.delete(k);
                          else next.add(k);
                          emitSelection(next);
                        }}
                        className="size-4 accent-[var(--primary)]"
                      />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td
                      key={String(c.key)}
                      className={cn(
                        pad,
                        c.align === "right" && "text-right",
                        c.align === "center" && "text-center",
                        c.className
                      )}
                    >
                      {c.render
                        ? c.render(row, idx)
                        : (row[c.key as keyof T] as React.ReactNode)}
                    </td>
                  ))}
                </tr>
              );
            })}
            {pageRows.length === 0 && (
              <tr>
                <td colSpan={colSpan} className="px-4 py-10 text-center text-muted-foreground">
                  No data
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {(pageSize || selectable) && (
        <div className="mt-3 flex items-center justify-between gap-3 text-sm text-muted-foreground">
          <span>
            {selectable && selected.size > 0
              ? `${selected.size} selected`
              : `${sorted.length} row${sorted.length === 1 ? "" : "s"}`}
          </span>
          {pageSize && totalPages > 1 && (
            <div className="flex items-center gap-1">
              <button
                disabled={page === 0}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-md border border-border px-2.5 py-1 transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-40"
              >
                Prev
              </button>
              <span className="px-2 text-foreground">
                {page + 1} / {totalPages}
              </span>
              <button
                disabled={page >= totalPages - 1}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-md border border-border px-2.5 py-1 transition-colors hover:bg-accent disabled:pointer-events-none disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
