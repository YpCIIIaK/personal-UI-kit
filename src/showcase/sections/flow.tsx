"use client";

import * as React from "react";
import { Section, Demo } from "../ui";
import { TreeView, type TreeNode } from "@/components/flow/tree-view";
import { FlowCanvas } from "@/components/flow/flow-canvas";
import { GraphView } from "@/components/flow/graph-view";
import { Badge } from "@/components/ui/badge";
import {
  Database,
  Cpu,
  Cloud,
  GitBranch,
  Webhook,
  Mail,
  FileJson,
  Braces,
} from "lucide-react";

const tree: TreeNode[] = [
  {
    id: "src",
    label: "src",
    children: [
      {
        id: "components",
        label: "components",
        children: [
          { id: "ui", label: "ui", badge: <Badge variant="outline">24</Badge> },
          { id: "charts", label: "charts", badge: <Badge variant="outline">5</Badge> },
          { id: "flow", label: "flow", badge: <Badge variant="outline">3</Badge> },
        ],
      },
      {
        id: "app",
        label: "app",
        children: [
          { id: "layout", label: "layout.tsx", icon: <Braces className="size-4 text-chart-3" /> },
          { id: "page", label: "page.tsx", icon: <Braces className="size-4 text-chart-3" /> },
          { id: "globals", label: "globals.css", icon: <FileJson className="size-4 text-chart-2" /> },
        ],
      },
      { id: "lib", label: "lib", children: [{ id: "cn", label: "cn.ts" }] },
    ],
  },
  {
    id: "config",
    label: "package.json",
    icon: <FileJson className="size-4 text-chart-5" />,
  },
];

export function FlowSection() {
  return (
    <Section
      id="flow"
      title="Trees, Flows & Graphs"
      description="Hierarchical trees, an xflow-style node editor (drag nodes, pan, scroll to zoom) and a force-directed graph (drag the nodes)."
    >
      <div className="grid gap-5 lg:grid-cols-[280px_1fr]">
        <Demo title="Tree view" contentClassName="block p-3">
          <TreeView data={tree} defaultExpanded={["src", "components"]} />
        </Demo>

        <Demo title="Flow editor — pipeline (drag · pan · zoom)" contentClassName="block p-0">
          <FlowCanvas
            height={420}
            direction="LR"
            nodes={[
              { id: "trigger", x: 0, y: 150, title: "Webhook", subtitle: "POST /ingest", icon: <Webhook />, accent: "var(--chart-2)" },
              { id: "queue", x: 240, y: 60, title: "Queue", subtitle: "events.raw", icon: <GitBranch />, accent: "var(--chart-3)" },
              { id: "process", x: 240, y: 240, title: "Transform", subtitle: "worker.ts", icon: <Cpu />, accent: "var(--chart-1)" },
              { id: "db", x: 500, y: 60, title: "Postgres", subtitle: "analytics", icon: <Database />, accent: "var(--chart-5)" },
              { id: "notify", x: 500, y: 240, title: "Email", subtitle: "SendGrid", icon: <Mail />, accent: "var(--chart-4)" },
              { id: "cdn", x: 740, y: 150, title: "Edge cache", subtitle: "Cloudflare", icon: <Cloud />, accent: "var(--chart-6)" },
            ]}
            edges={[
              { source: "trigger", target: "queue", animated: true },
              { source: "trigger", target: "process", animated: true },
              { source: "queue", target: "db", label: "insert" },
              { source: "process", target: "db" },
              { source: "process", target: "notify" },
              { source: "db", target: "cdn" },
              { source: "notify", target: "cdn" },
            ]}
          />
        </Demo>
      </div>

      <Demo title="Force-directed graph — drag any node" contentClassName="block p-0">
        <GraphView
          height={440}
          nodes={[
            { id: "core", label: "core", group: 0, size: 20 },
            { id: "ui", label: "ui", group: 1, size: 16 },
            { id: "charts", label: "charts", group: 2 },
            { id: "flow", label: "flow", group: 3 },
            { id: "theme", label: "theme", group: 1 },
            { id: "utils", label: "utils", group: 0 },
            { id: "icons", label: "icons", group: 4 },
            { id: "app", label: "app", group: 5, size: 18 },
            { id: "lib", label: "lib", group: 0 },
            { id: "tokens", label: "tokens", group: 1 },
          ]}
          links={[
            { source: "app", target: "core", value: 3 },
            { source: "core", target: "ui" },
            { source: "core", target: "charts" },
            { source: "core", target: "flow" },
            { source: "ui", target: "theme" },
            { source: "ui", target: "icons", value: 2 },
            { source: "charts", target: "utils" },
            { source: "flow", target: "utils" },
            { source: "ui", target: "tokens" },
            { source: "theme", target: "tokens" },
            { source: "core", target: "lib" },
            { source: "lib", target: "utils" },
            { source: "app", target: "ui", value: 2 },
          ]}
        />
      </Demo>
    </Section>
  );
}
