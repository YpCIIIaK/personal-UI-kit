"use client";

import * as React from "react";
import { Section, Demo } from "../ui";
import { Button, IconButton } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Drawer } from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownItem,
  DropdownLabel,
  DropdownSeparator,
} from "@/components/ui/dropdown";
import { Popover } from "@/components/ui/popover";
import { CommandPalette } from "@/components/ui/command";
import { Field } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  MoreHorizontal,
  User,
  Settings,
  CreditCard,
  LogOut,
  Plus,
  Home,
  FileText,
  Calendar,
  Search,
} from "lucide-react";

export function OverlaysSection() {
  const [dialog, setDialog] = React.useState(false);
  const [drawer, setDrawer] = React.useState(false);
  const [cmd, setCmd] = React.useState(false);

  return (
    <Section
      id="overlays"
      title="Overlays"
      description="Dialogs, drawers, dropdown menus, popovers and a command palette — all portal-rendered."
    >
      <Demo title="Triggers" contentClassName="flex-wrap gap-3">
        <Button onClick={() => setDialog(true)}>Open dialog</Button>
        <Button variant="outline" onClick={() => setDrawer(true)}>
          Open drawer
        </Button>
        <Button variant="secondary" onClick={() => setCmd(true)}>
          <Search /> Command palette
        </Button>

        <DropdownMenu
          trigger={
            <IconButton aria-label="menu">
              <MoreHorizontal />
            </IconButton>
          }
        >
          <DropdownLabel>My account</DropdownLabel>
          <DropdownItem icon={<User />} shortcut="⌘P">
            Profile
          </DropdownItem>
          <DropdownItem icon={<CreditCard />} shortcut="⌘B">
            Billing
          </DropdownItem>
          <DropdownItem icon={<Settings />}>Settings</DropdownItem>
          <DropdownSeparator />
          <DropdownItem icon={<LogOut />} destructive>
            Log out
          </DropdownItem>
        </DropdownMenu>

        <Popover
          trigger={<Button variant="outline" leftIcon={<Plus />}>Quick add</Button>}
        >
          {(close) => (
            <div className="flex flex-col gap-3">
              <div className="text-sm font-medium">Create item</div>
              <Field label="Title">
                <Input placeholder="Untitled" autoFocus />
              </Field>
              <div className="flex justify-end gap-2">
                <Button size="sm" variant="ghost" onClick={close}>
                  Cancel
                </Button>
                <Button size="sm" onClick={close}>
                  Create
                </Button>
              </div>
            </div>
          )}
        </Popover>
      </Demo>

      <Dialog
        open={dialog}
        onOpenChange={setDialog}
        title="Delete project"
        description="This action cannot be undone. This will permanently remove the project and all of its data."
        footer={
          <>
            <Button variant="ghost" onClick={() => setDialog(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={() => setDialog(false)}>
              Delete
            </Button>
          </>
        }
      />

      <Drawer
        open={drawer}
        onOpenChange={setDrawer}
        title="Edit profile"
        description="Update your personal information."
        footer={
          <>
            <Button variant="ghost" onClick={() => setDrawer(false)}>
              Cancel
            </Button>
            <Button onClick={() => setDrawer(false)}>Save</Button>
          </>
        }
      >
        <div className="flex flex-col gap-4">
          <Field label="Name">
            <Input defaultValue="Ada Lovelace" />
          </Field>
          <Field label="Email">
            <Input defaultValue="ada@analytic.engine" />
          </Field>
          <Field label="Bio">
            <Input defaultValue="Mathematician & first programmer" />
          </Field>
        </div>
      </Drawer>

      <CommandPalette
        open={cmd}
        onOpenChange={setCmd}
        actions={[
          { id: "home", label: "Go to Dashboard", group: "Navigation", icon: <Home />, shortcut: "G H" },
          { id: "docs", label: "Open Documents", group: "Navigation", icon: <FileText /> },
          { id: "cal", label: "Open Calendar", group: "Navigation", icon: <Calendar /> },
          { id: "new", label: "Create new project", group: "Actions", icon: <Plus />, shortcut: "⌘N" },
          { id: "settings", label: "Settings", group: "Actions", icon: <Settings /> },
          { id: "profile", label: "View profile", group: "Actions", icon: <User /> },
        ]}
      />
    </Section>
  );
}
