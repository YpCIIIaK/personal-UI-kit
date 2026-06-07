"use client";

import * as React from "react";
import { Plus, Minus, Maximize2 } from "lucide-react";
import { cn } from "@/lib/cn";

export interface FlowNode {
  id: string;
  x: number;
  y: number;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: React.ReactNode;
  accent?: string;
}

export interface FlowEdge {
  source: string;
  target: string;
  label?: string;
  color?: string;
  animated?: boolean;
}

type Dir = "LR" | "TB";

const DEFAULT_W = 176;
const DEFAULT_H = 64;

export function FlowCanvas({
  nodes: initialNodes,
  edges,
  direction = "LR",
  height = 460,
  className,
}: {
  nodes: FlowNode[];
  edges: FlowEdge[];
  direction?: Dir;
  height?: number;
  className?: string;
}) {
  const [nodes, setNodes] = React.useState(initialNodes);
  const [sizes, setSizes] = React.useState<Record<string, { w: number; h: number }>>(
    {}
  );
  const [view, setView] = React.useState({ x: 40, y: 40, k: 1 });
  const containerRef = React.useRef<HTMLDivElement>(null);

  const drag = React.useRef<
    | { type: "node"; id: string; startX: number; startY: number; ox: number; oy: number }
    | { type: "pan"; startX: number; startY: number; ox: number; oy: number }
    | null
  >(null);

  const nodeRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  React.useLayoutEffect(() => {
    const next: Record<string, { w: number; h: number }> = {};
    for (const n of nodes) {
      const el = nodeRefs.current[n.id];
      if (el) next[n.id] = { w: el.offsetWidth, h: el.offsetHeight };
    }
    setSizes(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes.length]);

  const size = (id: string) => sizes[id] ?? { w: DEFAULT_W, h: DEFAULT_H };

  const onPointerDownNode = (e: React.PointerEvent, id: string) => {
    e.stopPropagation();
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    const n = nodes.find((x) => x.id === id)!;
    drag.current = {
      type: "node",
      id,
      startX: e.clientX,
      startY: e.clientY,
      ox: n.x,
      oy: n.y,
    };
  };

  const onPointerDownBg = (e: React.PointerEvent) => {
    drag.current = {
      type: "pan",
      startX: e.clientX,
      startY: e.clientY,
      ox: view.x,
      oy: view.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    if (d.type === "node") {
      const dx = (e.clientX - d.startX) / view.k;
      const dy = (e.clientY - d.startY) / view.k;
      setNodes((prev) =>
        prev.map((n) =>
          n.id === d.id ? { ...n, x: d.ox + dx, y: d.oy + dy } : n
        )
      );
    } else {
      setView((v) => ({
        ...v,
        x: d.ox + (e.clientX - d.startX),
        y: d.oy + (e.clientY - d.startY),
      }));
    }
  };

  const endDrag = () => (drag.current = null);

  // Wheel-zoom must use a non-passive native listener: React's synthetic onWheel
  // is registered as passive, so e.preventDefault() there is ignored and the page
  // scrolls behind the canvas. Attaching it ourselves lets us block page scroll.
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      setView((v) => {
        const k = Math.min(2, Math.max(0.3, v.k * (e.deltaY < 0 ? 1.1 : 0.9)));
        const ratio = k / v.k;
        return {
          k,
          x: mx - (mx - v.x) * ratio,
          y: my - (my - v.y) * ratio,
        };
      });
    };
    el.addEventListener("wheel", handler, { passive: false });
    return () => el.removeEventListener("wheel", handler);
  }, []);

  const zoom = (factor: number) =>
    setView((v) => ({ ...v, k: Math.min(2, Math.max(0.3, v.k * factor)) }));
  const reset = () => setView({ x: 40, y: 40, k: 1 });

  function anchors(s: FlowNode, t: FlowNode) {
    const ss = size(s.id);
    const ts = size(t.id);
    if (direction === "LR") {
      return {
        x1: s.x + ss.w,
        y1: s.y + ss.h / 2,
        x2: t.x,
        y2: t.y + ts.h / 2,
      };
    }
    return {
      x1: s.x + ss.w / 2,
      y1: s.y + ss.h,
      x2: t.x + ts.w / 2,
      y2: t.y,
    };
  }

  function bezier(x1: number, y1: number, x2: number, y2: number) {
    if (direction === "LR") {
      const dx = Math.max(40, Math.abs(x2 - x1) * 0.5);
      return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
    }
    const dy = Math.max(40, Math.abs(y2 - y1) * 0.5);
    return `M ${x1} ${y1} C ${x1} ${y1 + dy}, ${x2} ${y2 - dy}, ${x2} ${y2}`;
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden rounded-xl border border-border bg-muted/30",
        className
      )}
      style={{
        height,
        backgroundImage:
          "radial-gradient(circle, var(--border) 1px, transparent 1px)",
        backgroundSize: `${20 * view.k}px ${20 * view.k}px`,
        backgroundPosition: `${view.x}px ${view.y}px`,
        cursor: drag.current?.type === "pan" ? "grabbing" : "grab",
      }}
      onPointerDown={onPointerDownBg}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerLeave={endDrag}
    >
      <div
        className="absolute left-0 top-0 origin-top-left"
        style={{
          transform: `translate(${view.x}px, ${view.y}px) scale(${view.k})`,
        }}
      >
        <svg
          className="pointer-events-none absolute overflow-visible"
          style={{ width: 1, height: 1 }}
        >
          <defs>
            <marker
              id="flow-arrow"
              markerWidth="10"
              markerHeight="10"
              refX="8"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L8,3 L0,6 Z" fill="var(--muted-foreground)" />
            </marker>
          </defs>
          {edges.map((e, i) => {
            const s = nodes.find((n) => n.id === e.source);
            const t = nodes.find((n) => n.id === e.target);
            if (!s || !t) return null;
            const { x1, y1, x2, y2 } = anchors(s, t);
            const color = e.color ?? "var(--muted-foreground)";
            return (
              <g key={i}>
                <path
                  d={bezier(x1, y1, x2, y2)}
                  fill="none"
                  stroke={color}
                  strokeWidth={2}
                  markerEnd="url(#flow-arrow)"
                  strokeDasharray={e.animated ? "6 6" : undefined}
                >
                  {e.animated && (
                    <animate
                      attributeName="stroke-dashoffset"
                      from="12"
                      to="0"
                      dur="0.6s"
                      repeatCount="indefinite"
                    />
                  )}
                </path>
                {e.label && (
                  <text
                    x={(x1 + x2) / 2}
                    y={(y1 + y2) / 2 - 6}
                    textAnchor="middle"
                    className="fill-[var(--muted-foreground)] text-[11px]"
                  >
                    {e.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {nodes.map((n) => (
          <div
            key={n.id}
            ref={(el) => {
              nodeRefs.current[n.id] = el;
            }}
            onPointerDown={(e) => onPointerDownNode(e, n.id)}
            className="absolute flex w-44 cursor-grab items-center gap-2.5 rounded-xl border border-border bg-card p-3 shadow-sm transition-shadow hover:shadow-md active:cursor-grabbing"
            style={{ left: n.x, top: n.y }}
          >
            <span
              className="h-9 w-1 shrink-0 rounded-full"
              style={{ background: n.accent ?? "var(--primary)" }}
            />
            {n.icon && (
              <span className="text-muted-foreground [&_svg]:size-4">
                {n.icon}
              </span>
            )}
            <div className="min-w-0">
              <div className="truncate text-sm font-medium">{n.title}</div>
              {n.subtitle && (
                <div className="truncate text-xs text-muted-foreground">
                  {n.subtitle}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-3 right-3 flex flex-col gap-1 rounded-lg border border-border bg-card p-1 shadow-sm">
        <button
          onClick={() => zoom(1.2)}
          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          aria-label="Zoom in"
        >
          <Plus className="size-4" />
        </button>
        <button
          onClick={() => zoom(0.8)}
          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          aria-label="Zoom out"
        >
          <Minus className="size-4" />
        </button>
        <button
          onClick={reset}
          className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          aria-label="Reset view"
        >
          <Maximize2 className="size-4" />
        </button>
      </div>

      <div className="pointer-events-none absolute left-3 top-3 rounded-md border border-border bg-card/80 px-2 py-1 text-xs text-muted-foreground backdrop-blur">
        {Math.round(view.k * 100)}%
      </div>
    </div>
  );
}
