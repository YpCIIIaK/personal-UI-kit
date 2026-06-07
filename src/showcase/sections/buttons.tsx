"use client";

import * as React from "react";
import { Section, Demo, Row } from "../ui";
import { Button, ButtonGroup, IconButton } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tag } from "@/components/ui/tag";
import { Kbd } from "@/components/ui/misc";
import {
  Heart,
  Download,
  Trash2,
  Plus,
  ArrowRight,
  Settings,
  Bold,
  Italic,
  Underline,
} from "lucide-react";

export function ButtonsSection() {
  const [tags, setTags] = React.useState(["design", "react", "typescript"]);
  return (
    <Section
      id="buttons"
      title="Buttons & Badges"
      description="Variants, sizes, states, groups, plus badges, tags and keyboard hints."
    >
      <Demo title="Variants" contentClassName="flex-col items-start gap-4">
        <Row>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="success">Success</Button>
          <Button variant="link">Link</Button>
        </Row>
        <Row>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </Row>
        <Row>
          <Button leftIcon={<Plus />}>New</Button>
          <Button variant="outline" rightIcon={<ArrowRight />}>
            Continue
          </Button>
          <Button variant="secondary" leftIcon={<Download />}>
            Export
          </Button>
          <Button loading>Saving…</Button>
          <Button disabled>Disabled</Button>
        </Row>
      </Demo>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Icon buttons & groups" contentClassName="flex-col items-start gap-4">
          <Row>
            <IconButton aria-label="like">
              <Heart />
            </IconButton>
            <IconButton variant="outline" aria-label="settings">
              <Settings />
            </IconButton>
            <IconButton variant="primary" aria-label="add">
              <Plus />
            </IconButton>
            <IconButton variant="destructive" aria-label="delete">
              <Trash2 />
            </IconButton>
          </Row>
          <ButtonGroup>
            <Button variant="secondary" size="sm">
              <Bold />
            </Button>
            <Button variant="secondary" size="sm">
              <Italic />
            </Button>
            <Button variant="secondary" size="sm">
              <Underline />
            </Button>
          </ButtonGroup>
        </Demo>

        <Demo title="Badges & tags" contentClassName="flex-col items-start gap-4">
          <Row>
            <Badge>Default</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success" dot>
              Active
            </Badge>
            <Badge variant="warning">Pending</Badge>
            <Badge variant="destructive">Error</Badge>
            <Badge variant="info">Info</Badge>
            <Badge variant="outline">v2.1.0</Badge>
          </Row>
          <Row>
            {tags.map((t) => (
              <Tag
                key={t}
                color="var(--primary)"
                onRemove={() => setTags((p) => p.filter((x) => x !== t))}
              >
                {t}
              </Tag>
            ))}
            {tags.length === 0 && (
              <span className="text-sm text-muted-foreground">
                All tags removed
              </span>
            )}
          </Row>
          <Row>
            <span className="text-sm text-muted-foreground">Press</span>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
            <span className="text-sm text-muted-foreground">to search</span>
          </Row>
        </Demo>
      </div>
    </Section>
  );
}
