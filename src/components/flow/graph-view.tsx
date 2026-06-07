"use client";

import * as React from "react";
import { cn } from "@/lib/cn";
import { CHART_COLORS } from "../charts/utils";

export interface GraphNode {
  id: string;
  label?: string;
  group?: number;
  size?: number;
}
export interface GraphLink {
  source: string;
  target: string;
  value?: number;
}

interface Sim {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export function GraphView({
  nodes,
  links,
  height = 460,
  className,
}: {
  nodes: GraphNode[];
  links: GraphLink[];
  height?: number;
  className?: string;
}) {
  const W = 800;
  const H = height;
  const [sim, setSim] = React.useState<Sim[]>(() =>
    nodes.map((n, i) => ({
      id: n.id,
      x: Math.round(W / 2 + Math.cos((i / nodes.length) * Math.PI * 2) * 150),
      y: Math.round(H / 2 + Math.sin((i / nodes.length) * Math.PI * 2) * 150),
      vx: 0,
      vy: 0,
    }))
  );
  const raf = React.useRef<number | null>(null);
  const dragId = React.useRef<string | null>(null);
  const svgRef = React.useRef<SVGSVGElement>(null);
  const alphaRef = React.useRef(1);

  React.useEffect(() => {
    const linkMap = links.map((l) => ({
      s: nodes.findIndex((n) => n.id === l.source),
      t: nodes.findIndex((n) => n.id === l.target),
    }));

    const tick = () => {
      setSim((prev) => {
        const next = prev.map((p) => ({ ...p }));
        const alpha = alphaRef.current;
        // repulsion
        for (let i = 0; i < next.length; i++) {
          for (let j = i + 1; j < next.length; j++) {
            const dx = next[j].x - next[i].x;
            const dy = next[j].y - next[i].y;
            const dist2 = dx * dx + dy * dy || 1;
            const dist = Math.sqrt(dist2);
            const force = (4000 / dist2) * alpha;
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;
            next[i].vx -= fx;
            next[i].vy -= fy;
            next[j].vx += fx;
            next[j].vy += fy;
          }
        }
        // springs
        for (const { s, t } of linkMap) {
          if (s < 0 || t < 0) continue;
          const dx = next[t].x - next[s].x;
          const dy = next[t].y - next[s].y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const force = (dist - 110) * 0.04 * alpha;
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          next[s].vx += fx;
          next[s].vy += fy;
          next[t].vx -= fx;
          next[t].vy -= fy;
        }
        // centering + integrate
        for (const p of next) {
          p.vx += (W / 2 - p.x) * 0.002 * alpha;
          p.vy += (H / 2 - p.y) * 0.002 * alpha;
          if (p.id === dragId.current) {
            p.vx = 0;
            p.vy = 0;
            continue;
          }
          p.vx *= 0.85;
          p.vy *= 0.85;
          p.x += p.vx;
          p.y += p.vy;
          p.x = Math.max(20, Math.min(W - 20, p.x));
          p.y = Math.max(20, Math.min(H - 20, p.y));
        }
        return next;
      });
      alphaRef.current *= 0.992;
      if (alphaRef.current > 0.02 || dragId.current) {
        raf.current = requestAnimationFrame(tick);
      }
    };
    raf.current = requestAnimationFrame(tick);
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reheat = () => {
    alphaRef.current = Math.max(alphaRef.current, 0.6);
    if (raf.current == null) return;
  };

  const toSvg = (clientX: number, clientY: number) => {
    const rect = svgRef.current!.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * W,
      y: ((clientY - rect.top) / rect.height) * H,
    };
  };

  const onPointerDown = (e: React.PointerEvent, id: string) => {
    dragId.current = id;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    alphaRef.current = Math.max(alphaRef.current, 0.5);
    raf.current ??= requestAnimationFrame(() => {});
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragId.current) return;
    const { x, y } = toSvg(e.clientX, e.clientY);
    setSim((prev) =>
      prev.map((p) => (p.id === dragId.current ? { ...p, x, y } : p))
    );
  };
  const onPointerUp = () => {
    dragId.current = null;
    reheat();
  };

  const pos = (id: string) => sim.find((s) => s.id === id);

  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-muted/30",
        className
      )}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        style={{ height, width: "100%" }}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {links.map((l, i) => {
          const s = pos(l.source);
          const t = pos(l.target);
          if (!s || !t) return null;
          return (
            <line
              key={i}
              x1={s.x}
              y1={s.y}
              x2={t.x}
              y2={t.y}
              stroke="var(--border)"
              strokeWidth={Math.sqrt(l.value ?? 1) + 0.5}
            />
          );
        })}
        {nodes.map((n) => {
          const p = pos(n.id);
          if (!p) return null;
          const r = n.size ?? 14;
          const color = CHART_COLORS[(n.group ?? 0) % CHART_COLORS.length];
          return (
            <g
              key={n.id}
              transform={`translate(${p.x},${p.y})`}
              className="cursor-grab active:cursor-grabbing"
              onPointerDown={(e) => onPointerDown(e, n.id)}
            >
              <circle
                r={r}
                fill={color}
                stroke="var(--background)"
                strokeWidth={2.5}
              />
              {n.label && (
                <text
                  y={-r - 6}
                  textAnchor="middle"
                  className="pointer-events-none fill-[var(--foreground)] text-[11px] font-medium"
                >
                  {n.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
