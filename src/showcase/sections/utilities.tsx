"use client";

import * as React from "react";
import { Section, Demo } from "../ui";
import { Button } from "@/components/ui/button";
import { AlertDialog } from "@/components/ui/alert-dialog";
import { ContextMenu } from "@/components/ui/context-menu";
import { HoverCard } from "@/components/ui/hover-card";
import { Collapsible } from "@/components/ui/collapsible";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Resizable } from "@/components/ui/resizable";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/toast";
import { Copy, Edit, Trash2, Star } from "lucide-react";

export function UtilitiesSection() {
  const [confirm, setConfirm] = React.useState(false);

  return (
    <Section
      id="utilities"
      title="Overlays & Layout Utilities"
      description="Right-click menus, hover cards, confirm dialogs, collapsibles, custom scrollbars and resizable panes."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Context menu — right-click the box" contentClassName="justify-center">
          <ContextMenu
            items={[
              { label: "Edit", icon: <Edit />, shortcut: "⌘E", onSelect: () => { toast.info("Edit"); } },
              { label: "Duplicate", icon: <Copy />, shortcut: "⌘D", onSelect: () => { toast.info("Duplicated"); } },
              { separator: true },
              { label: "Favorite", icon: <Star />, onSelect: () => { toast.success("Starred"); } },
              { label: "Delete", icon: <Trash2 />, destructive: true, onSelect: () => { toast.error("Deleted"); } },
            ]}
          >
            <div className="flex h-32 w-full items-center justify-center rounded-xl border border-dashed border-border text-sm text-muted-foreground">
              Right-click me
            </div>
          </ContextMenu>
        </Demo>

        <Demo title="Hover card" contentClassName="justify-center">
          <span className="text-sm text-muted-foreground">
            Hover over{" "}
            <HoverCard
              trigger={<span className="cursor-pointer font-medium text-primary underline-offset-2 hover:underline">@personal-ui</span>}
            >
              <div className="flex gap-3">
                <Avatar name="Personal UI" />
                <div>
                  <div className="text-sm font-semibold">Personal UI Kit</div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    A themeable component library. 40+ components, zero-dep charts.
                  </p>
                  <div className="mt-2 flex gap-2">
                    <Badge variant="primary">React 19</Badge>
                    <Badge>Tailwind v4</Badge>
                  </div>
                </div>
              </div>
            </HoverCard>{" "}
            to preview.
          </span>
        </Demo>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Confirm dialog" contentClassName="justify-center">
          <Button variant="destructive" onClick={() => setConfirm(true)}>
            Delete account
          </Button>
          <AlertDialog
            open={confirm}
            onOpenChange={setConfirm}
            destructive
            title="Delete your account?"
            description="This action is permanent and cannot be undone. All your data will be removed."
            confirmText="Delete"
            onConfirm={() => {
              toast.success("Account deleted");
            }}
          />
        </Demo>

        <Demo title="Collapsible" contentClassName="flex-col items-stretch gap-0">
          <Collapsible trigger="What is included?" defaultOpen>
            Buttons, forms, overlays, data tables, 12 chart types and flow canvases.
          </Collapsible>
          <Collapsible trigger="How do I theme it?">
            Edit the CSS variables in globals.css or use the floating customizer.
          </Collapsible>
          <Collapsible trigger="Is it dependency-free?">
            Charts and flows are pure SVG. Only clsx, tailwind-merge and lucide-react.
          </Collapsible>
        </Demo>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Scroll area" contentClassName="block">
          <ScrollArea maxHeight={180} className="rounded-lg border border-border">
            <div className="flex flex-col gap-2 p-3">
              {Array.from({ length: 20 }).map((_, i) => (
                <div key={i} className="rounded-md bg-muted/50 px-3 py-2 text-sm">
                  Item {i + 1}
                </div>
              ))}
            </div>
          </ScrollArea>
        </Demo>

        <Demo title="Resizable panes — drag the divider" contentClassName="block">
          <Resizable
            className="h-44"
            first={
              <div className="flex h-full items-center justify-center bg-muted/40 text-sm text-muted-foreground">
                Sidebar
              </div>
            }
            second={
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                Content
              </div>
            }
          />
        </Demo>
      </div>
    </Section>
  );
}
