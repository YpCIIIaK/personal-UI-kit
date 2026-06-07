"use client";

import * as React from "react";
import { Section, Demo, Row } from "../ui";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Stat } from "@/components/ui/stat";
import { DataTable, type Column } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionItem } from "@/components/ui/accordion";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Timeline } from "@/components/ui/timeline";
import { Stepper } from "@/components/ui/stepper";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Pagination } from "@/components/ui/pagination";
import { Separator } from "@/components/ui/misc";
import { Sparkline } from "@/components/charts/sparkline";
import {
  Users,
  DollarSign,
  Activity,
  TrendingUp,
  Home,
  GitCommit,
  GitPullRequest,
  GitMerge,
} from "lucide-react";

interface UserRow {
  name: string;
  role: string;
  status: "active" | "invited" | "suspended";
  usage: number;
  [key: string]: unknown;
}

const rows: UserRow[] = [
  { name: "Ada Lovelace", role: "Owner", status: "active", usage: 92 },
  { name: "Alan Turing", role: "Admin", status: "active", usage: 78 },
  { name: "Grace Hopper", role: "Editor", status: "invited", usage: 12 },
  { name: "Linus Torvalds", role: "Viewer", status: "suspended", usage: 40 },
  { name: "Margaret Hamilton", role: "Admin", status: "active", usage: 64 },
];

const statusVariant = {
  active: "success",
  invited: "info",
  suspended: "destructive",
} as const;

export function DataSection() {
  const [page, setPage] = React.useState(3);

  const columns: Column<UserRow>[] = [
    {
      key: "name",
      header: "Member",
      sortable: true,
      render: (r) => (
        <div className="flex items-center gap-2.5">
          <Avatar name={r.name} size="sm" />
          <span className="font-medium">{r.name}</span>
        </div>
      ),
    },
    { key: "role", header: "Role", sortable: true },
    {
      key: "status",
      header: "Status",
      sortable: true,
      render: (r) => (
        <Badge variant={statusVariant[r.status]} dot>
          {r.status}
        </Badge>
      ),
    },
    {
      key: "usage",
      header: "Usage",
      sortable: true,
      align: "right",
      render: (r) => <span className="tabular-nums">{r.usage}%</span>,
    },
  ];

  return (
    <Section
      id="data"
      title="Data Display"
      description="Stats, tables, tabs, accordions, timelines, steppers and navigation."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat
          label="Total users"
          value="12,840"
          delta={12.5}
          icon={<Users />}
        />
        <Stat label="Revenue" value="$48.2k" delta={8.1} icon={<DollarSign />} />
        <Stat
          label="Active now"
          value="1,204"
          delta={-3.2}
          icon={<Activity />}
        />
        <Stat
          label="Conversion"
          value="3.6%"
          delta={1.4}
          icon={<TrendingUp />}
          hint="vs. last week"
        />
      </div>

      <Demo title="Data table — click headers to sort" contentClassName="p-0">
        <DataTable columns={columns} data={rows} rowKey={(r) => r.name} />
      </Demo>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Avatars" contentClassName="flex-col items-start gap-4">
          <Row>
            <Avatar name="Ada Lovelace" size="xs" />
            <Avatar name="Alan Turing" size="sm" status="online" />
            <Avatar name="Grace Hopper" size="md" status="busy" />
            <Avatar
              src="https://i.pravatar.cc/100?img=5"
              name="Photo"
              size="lg"
              status="online"
            />
            <Avatar name="XL" size="xl" />
          </Row>
          <AvatarGroup
            avatars={[
              { name: "Ada Lovelace" },
              { name: "Alan Turing" },
              { name: "Grace Hopper" },
              { name: "Linus T" },
              { name: "Margaret H" },
              { name: "Donald K" },
            ]}
          />
        </Demo>

        <Demo title="Tabs" contentClassName="flex-col items-stretch gap-6">
          <Tabs defaultValue="overview" variant="line">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="reports">Reports</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <p className="text-sm text-muted-foreground">
                A high-level summary of your workspace activity.
              </p>
            </TabsContent>
            <TabsContent value="analytics">
              <Sparkline
                data={[5, 8, 6, 12, 9, 15, 11, 18, 14, 20]}
                width={220}
                height={48}
              />
            </TabsContent>
            <TabsContent value="reports">
              <p className="text-sm text-muted-foreground">
                Generated reports will appear here.
              </p>
            </TabsContent>
          </Tabs>
          <Tabs defaultValue="a" variant="pill">
            <TabsList>
              <TabsTrigger value="a">Pill</TabsTrigger>
              <TabsTrigger value="b">Style</TabsTrigger>
              <TabsTrigger value="c">Tabs</TabsTrigger>
            </TabsList>
            <TabsContent value="a">
              <span className="text-sm text-muted-foreground">Pill content</span>
            </TabsContent>
            <TabsContent value="b">
              <span className="text-sm text-muted-foreground">Second</span>
            </TabsContent>
            <TabsContent value="c">
              <span className="text-sm text-muted-foreground">Third</span>
            </TabsContent>
          </Tabs>
        </Demo>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Accordion" contentClassName="p-0 block">
          <Accordion type="single" defaultValue={["1"]}>
            <AccordionItem value="1" title="What is included?">
              Every component, chart and flow primitive in this kit, fully themed
              for light and dark.
            </AccordionItem>
            <AccordionItem value="2" title="Can I reuse it?">
              Yes — copy the <code>components</code> folder into any Next.js +
              Tailwind project and import from the barrel.
            </AccordionItem>
            <AccordionItem value="3" title="Any dependencies?">
              Just clsx, tailwind-merge and lucide-react. Charts and flows are
              dependency-free SVG.
            </AccordionItem>
          </Accordion>
        </Demo>

        <Demo title="Timeline" contentClassName="block">
          <Timeline
            items={[
              {
                title: "Pushed 3 commits",
                time: "2h ago",
                description: "feat: add donut chart",
                icon: <GitCommit className="size-4" />,
                color: "var(--chart-1)",
              },
              {
                title: "Opened pull request",
                time: "5h ago",
                description: "#128 — Flow canvas",
                icon: <GitPullRequest className="size-4" />,
                color: "var(--chart-3)",
              },
              {
                title: "Merged to main",
                time: "1d ago",
                icon: <GitMerge className="size-4" />,
                color: "var(--success)",
              },
            ]}
          />
        </Demo>
      </div>

      <Demo title="Stepper" contentClassName="block">
        <Stepper
          current={2}
          steps={[
            { label: "Account", description: "Create login" },
            { label: "Profile", description: "Add details" },
            { label: "Billing", description: "Payment" },
            { label: "Done", description: "All set" },
          ]}
        />
      </Demo>

      <Demo title="Navigation" contentClassName="flex-col items-start gap-5">
        <Breadcrumb
          items={[
            { label: "Home", href: "#", icon: <Home className="size-3.5" /> },
            { label: "Projects", href: "#" },
            { label: "Personal UI", href: "#" },
            { label: "Settings" },
          ]}
        />
        <Separator />
        <Pagination page={page} total={12} onChange={setPage} />
      </Demo>
    </Section>
  );
}
