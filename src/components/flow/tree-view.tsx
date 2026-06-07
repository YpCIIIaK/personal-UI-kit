"use client";

import * as React from "react";
import { ChevronRight, File, Folder, FolderOpen } from "lucide-react";
import { cn } from "@/lib/cn";

export interface TreeNode {
  id: string;
  label: React.ReactNode;
  icon?: React.ReactNode;
  children?: TreeNode[];
  badge?: React.ReactNode;
}

export function TreeView({
  data,
  defaultExpanded = [],
  selectable = true,
  onSelect,
  className,
}: {
  data: TreeNode[];
  defaultExpanded?: string[];
  selectable?: boolean;
  onSelect?: (node: TreeNode) => void;
  className?: string;
}) {
  const [expanded, setExpanded] = React.useState<Set<string>>(
    new Set(defaultExpanded)
  );
  const [selected, setSelected] = React.useState<string | null>(null);

  const toggle = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const renderNode = (node: TreeNode, depth: number) => {
    const hasChildren = !!node.children?.length;
    const isOpen = expanded.has(node.id);
    const isSelected = selected === node.id;
    return (
      <li key={node.id}>
        <button
          type="button"
          onClick={() => {
            if (hasChildren) toggle(node.id);
            if (selectable) setSelected(node.id);
            onSelect?.(node);
          }}
          className={cn(
            "group flex w-full items-center gap-1.5 rounded-md py-1.5 pr-2 text-sm transition-colors",
            "hover:bg-accent/60",
            isSelected && "bg-accent text-accent-foreground font-medium"
          )}
          style={{ paddingLeft: depth * 16 + 8 }}
        >
          <ChevronRight
            className={cn(
              "size-3.5 shrink-0 text-muted-foreground transition-transform",
              hasChildren ? "opacity-100" : "opacity-0",
              isOpen && "rotate-90"
            )}
          />
          <span className="shrink-0 text-muted-foreground [&_svg]:size-4">
            {node.icon ??
              (hasChildren ? (
                isOpen ? (
                  <FolderOpen className="text-primary" />
                ) : (
                  <Folder className="text-primary" />
                )
              ) : (
                <File />
              ))}
          </span>
          <span className="truncate">{node.label}</span>
          {node.badge && <span className="ml-auto">{node.badge}</span>}
        </button>
        {hasChildren && isOpen && (
          <ul className="relative">
            <span
              className="absolute top-0 bottom-1 w-px bg-border"
              style={{ left: depth * 16 + 15 }}
            />
            {node.children!.map((c) => renderNode(c, depth + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <ul className={cn("select-none", className)}>
      {data.map((n) => renderNode(n, 0))}
    </ul>
  );
}
