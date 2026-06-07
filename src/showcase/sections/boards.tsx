"use client";

import * as React from "react";
import { Section, Demo } from "../ui";
import { Kanban, type KanbanColumn } from "@/components/ui/kanban";
import { VirtualList } from "@/components/ui/virtual-list";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { FolderOpen, Plus } from "lucide-react";
import { seededRandom } from "@/components/charts/utils";

const initial: KanbanColumn[] = [
  {
    id: "todo",
    title: "To do",
    accent: "#94a3b8",
    cards: [
      { id: "1", title: "Design tokens audit", description: "Review color + spacing scale", badge: <Badge variant="warning">Med</Badge> },
      { id: "2", title: "Write changelog", badge: <Badge>Low</Badge> },
    ],
  },
  {
    id: "doing",
    title: "In progress",
    accent: "#6366f1",
    cards: [
      { id: "3", title: "Build DatePicker", description: "Range mode + keyboard nav", badge: <Badge variant="primary">High</Badge> },
    ],
  },
  {
    id: "done",
    title: "Done",
    accent: "#22c55e",
    cards: [
      { id: "4", title: "Portal overlays fix", badge: <Badge variant="success">Done</Badge> },
    ],
  },
];

const rand = seededRandom(99);
const bigList = Array.from({ length: 5000 }, (_, i) => ({
  id: i,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  online: rand() > 0.5,
}));

export function BoardsSection() {
  return (
    <Section
      id="boards"
      title="Boards & Lists"
      description="A drag-and-drop kanban, a virtualized 5,000-row list, and empty states."
    >
      <Demo title="Kanban — drag cards between columns" contentClassName="block">
        <Kanban defaultColumns={initial} className="w-full" />
      </Demo>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Virtual list — 5,000 rows" contentClassName="block">
          <VirtualList
            items={bigList}
            rowHeight={56}
            height={300}
            renderItem={(u) => (
              <div className="flex items-center gap-3 border-b border-border px-4 py-2">
                <Avatar name={u.name} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{u.name}</div>
                  <div className="truncate text-xs text-muted-foreground">{u.email}</div>
                </div>
                <Badge variant={u.online ? "success" : "secondary"} dot>
                  {u.online ? "online" : "offline"}
                </Badge>
              </div>
            )}
          />
        </Demo>

        <Demo title="Empty state" contentClassName="block">
          <EmptyState
            icon={<FolderOpen />}
            title="No projects yet"
            description="Create your first project to start organizing your work."
            action={
              <Button leftIcon={<Plus />} size="sm">
                New project
              </Button>
            }
          />
        </Demo>
      </div>
    </Section>
  );
}
