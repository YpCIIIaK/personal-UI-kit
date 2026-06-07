"use client";

import * as React from "react";
import { Section, Demo, Row } from "../ui";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Progress, CircularProgress } from "@/components/ui/progress";
import { Spinner, Skeleton } from "@/components/ui/misc";
import { Tooltip } from "@/components/ui/tooltip";
import { toast } from "@/components/ui/toast";

export function FeedbackSection() {
  const [progress, setProgress] = React.useState(66);
  return (
    <Section
      id="feedback"
      title="Feedback"
      description="Alerts, toasts, progress, loading states and tooltips."
    >
      <Demo title="Alerts" contentClassName="flex-col items-stretch gap-3">
        <Alert variant="info" title="Heads up">
          A new version of the kit is available.
        </Alert>
        <Alert variant="success" title="Payment received">
          Your subscription is now active.
        </Alert>
        <Alert variant="warning" title="Storage almost full">
          You&apos;ve used 92% of your quota.
        </Alert>
        <Alert variant="destructive" title="Failed to save">
          Check your connection and try again.
        </Alert>
      </Demo>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Toasts" contentClassName="flex-wrap gap-3">
          <Button
            variant="outline"
            onClick={() => toast.success("Saved!", "Your changes are live.")}
          >
            Success
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.error("Something broke", "Please retry.")}
          >
            Error
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.warning("Low battery", "10% remaining.")}
          >
            Warning
          </Button>
          <Button
            variant="outline"
            onClick={() => toast.info("New message", "From Alex.")}
          >
            Info
          </Button>
        </Demo>

        <Demo title="Tooltips" contentClassName="gap-4">
          <Tooltip content="Top tooltip">
            <Button variant="secondary">Top</Button>
          </Tooltip>
          <Tooltip content="Bottom tooltip" side="bottom">
            <Button variant="secondary">Bottom</Button>
          </Tooltip>
          <Tooltip content="Left" side="left">
            <Button variant="secondary">Left</Button>
          </Tooltip>
          <Tooltip content="Right" side="right">
            <Button variant="secondary">Right</Button>
          </Tooltip>
        </Demo>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Progress" contentClassName="flex-col items-stretch gap-4">
          <Progress value={progress} showValue />
          <Progress value={45} color="success" size="sm" />
          <Progress value={80} color="warning" />
          <Progress value={30} color="destructive" size="lg" />
          <div className="flex items-center gap-6">
            <CircularProgress value={progress} />
            <CircularProgress
              value={92}
              color="var(--success)"
              label="Uptime"
            />
            <CircularProgress
              value={48}
              size={56}
              color="var(--chart-3)"
              showValue
            />
          </div>
          <Row>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setProgress((p) => Math.max(0, p - 10))}
            >
              −10
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setProgress((p) => Math.min(100, p + 10))}
            >
              +10
            </Button>
          </Row>
        </Demo>

        <Demo title="Loading states" contentClassName="flex-col items-stretch gap-4">
          <div className="flex items-center gap-4">
            <Spinner />
            <Spinner size={28} className="text-primary" />
            <Spinner size={16} className="text-muted-foreground" />
          </div>
          <div className="flex items-center gap-3">
            <Skeleton className="size-12 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          </div>
          <Skeleton className="h-24 w-full rounded-xl" />
        </Demo>
      </div>
    </Section>
  );
}
