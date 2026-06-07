"use client";

import * as React from "react";
import { cn } from "@/lib/cn";

export interface KanbanCard {
  id: string;
  title: string;
  description?: string;
  badge?: React.ReactNode;
}

export interface KanbanColumn {
  id: string;
  title: string;
  accent?: string; // css color for the dot
  cards: KanbanCard[];
}

/**
 * Lightweight kanban board with native HTML5 drag-and-drop between columns.
 * Controlled-optional: pass `columns` + `onChange`, or use as uncontrolled.
 */
export function Kanban({
  columns: controlled,
  defaultColumns,
  onChange,
  renderCard,
  className,
}: {
  columns?: KanbanColumn[];
  defaultColumns?: KanbanColumn[];
  onChange?: (columns: KanbanColumn[]) => void;
  renderCard?: (card: KanbanCard, column: KanbanColumn) => React.ReactNode;
  className?: string;
}) {
  const [internal, setInternal] = React.useState<KanbanColumn[]>(
    defaultColumns ?? controlled ?? []
  );
  const columns = controlled ?? internal;
  const [dragging, setDragging] = React.useState<string | null>(null);
  const [over, setOver] = React.useState<string | null>(null);

  const set = (next: KanbanColumn[]) => {
    setInternal(next);
    onChange?.(next);
  };

  const move = (cardId: string, toCol: string) => {
    let card: KanbanCard | undefined;
    const stripped = columns.map((c) => {
      const found = c.cards.find((k) => k.id === cardId);
      if (found) card = found;
      return { ...c, cards: c.cards.filter((k) => k.id !== cardId) };
    });
    if (!card) return;
    set(
      stripped.map((c) =>
        c.id === toCol ? { ...c, cards: [...c.cards, card!] } : c
      )
    );
  };

  return (
    <div className={cn("flex gap-4 overflow-x-auto pb-2", className)}>
      {columns.map((col) => (
        <div
          key={col.id}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(col.id);
          }}
          onDragLeave={() => setOver((o) => (o === col.id ? null : o))}
          onDrop={() => {
            if (dragging) move(dragging, col.id);
            setOver(null);
            setDragging(null);
          }}
          className={cn(
            "flex w-72 shrink-0 flex-col rounded-xl border border-border bg-muted/30 transition-colors",
            over === col.id && "border-primary/50 bg-primary/5"
          )}
        >
          <div className="flex items-center justify-between px-3 py-2.5">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <span
                className="size-2 rounded-full"
                style={{ background: col.accent ?? "var(--muted-foreground)" }}
              />
              {col.title}
            </div>
            <span className="rounded-full bg-accent px-2 py-0.5 text-xs text-muted-foreground">
              {col.cards.length}
            </span>
          </div>
          <div className="flex flex-1 flex-col gap-2 px-2 pb-2">
            {col.cards.map((card) => (
              <div
                key={card.id}
                draggable
                onDragStart={() => setDragging(card.id)}
                onDragEnd={() => setDragging(null)}
                className={cn(
                  "cursor-grab rounded-lg border border-border bg-card p-3 shadow-xs transition-all active:cursor-grabbing",
                  dragging === card.id && "opacity-40"
                )}
              >
                {renderCard ? (
                  renderCard(card, col)
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-medium">{card.title}</div>
                      {card.badge}
                    </div>
                    {card.description && (
                      <p className="mt-1 text-xs text-muted-foreground">
                        {card.description}
                      </p>
                    )}
                  </>
                )}
              </div>
            ))}
            {col.cards.length === 0 && (
              <div className="rounded-lg border border-dashed border-border py-6 text-center text-xs text-muted-foreground">
                Drop here
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
