"use client";

import * as React from "react";
import { Section, Demo, Row } from "../ui";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, Radio } from "@/components/ui/radio";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select } from "@/components/ui/select";
import { Segmented } from "@/components/ui/segmented";
import { Mail, Search, LayoutGrid, List, Columns3 } from "lucide-react";

const countries = [
  { value: "us", label: "United States" },
  { value: "de", label: "Germany" },
  { value: "jp", label: "Japan" },
  { value: "br", label: "Brazil" },
  { value: "au", label: "Australia", disabled: true },
];

export function FormsSection() {
  const [vol, setVol] = React.useState(40);
  const [plan, setPlan] = React.useState("pro");
  const [view, setView] = React.useState("grid");

  return (
    <Section
      id="forms"
      title="Forms & Inputs"
      description="Text fields, selects, toggles, sliders and segmented controls — all keyboard accessible."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Text fields" contentClassName="flex-col items-stretch gap-4">
          <Field label="Email" required hint="We'll never share it.">
            <Input
              type="email"
              placeholder="you@example.com"
              leftIcon={<Mail />}
            />
          </Field>
          <Field label="Search">
            <Input placeholder="Search…" leftIcon={<Search />} />
          </Field>
          <Field label="Password" error="Must be at least 8 characters">
            <Input type="password" defaultValue="123" invalid />
          </Field>
          <Field label="Message">
            <Textarea placeholder="Type your message…" />
          </Field>
        </Demo>

        <Demo title="Selection" contentClassName="flex-col items-stretch gap-5">
          <Field label="Country">
            <Select options={countries} defaultValue="us" />
          </Field>
          <Row label="Checkboxes">
            <div className="flex flex-col gap-2.5">
              <Checkbox label="Email notifications" defaultChecked />
              <Checkbox label="SMS notifications" />
              <Checkbox label="Indeterminate" indeterminate />
              <Checkbox label="Disabled" disabled />
            </div>
          </Row>
          <Row label="Radio group">
            <RadioGroup value={plan} onValueChange={setPlan}>
              <Radio value="free" label="Free" />
              <Radio value="pro" label="Pro — $12/mo" />
              <Radio value="team" label="Team — $49/mo" />
            </RadioGroup>
          </Row>
        </Demo>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Switches & slider" contentClassName="flex-col items-stretch gap-5">
          <div className="flex flex-col gap-3">
            <Switch label="Airplane mode" defaultChecked />
            <Switch label="Wi-Fi" />
            <Switch label="Small" size="sm" defaultChecked />
            <Switch label="Disabled" disabled />
          </div>
          <Field label={`Volume — ${vol}%`}>
            <Slider value={vol} onChange={setVol} showValue />
          </Field>
        </Demo>

        <Demo title="Segmented control" contentClassName="flex-col items-start gap-4">
          <Segmented
            value={view}
            onChange={setView}
            items={[
              { value: "grid", label: "Grid", icon: <LayoutGrid /> },
              { value: "list", label: "List", icon: <List /> },
              { value: "board", label: "Board", icon: <Columns3 /> },
            ]}
          />
          <Segmented
            size="sm"
            defaultValue="m"
            items={[
              { value: "d", label: "Day" },
              { value: "w", label: "Week" },
              { value: "m", label: "Month" },
              { value: "y", label: "Year" },
            ]}
          />
        </Demo>
      </div>
    </Section>
  );
}
