"use client";

import * as React from "react";
import { Section, Demo, Row } from "../ui";
import { Field } from "@/components/ui/label";
import { NumberInput } from "@/components/ui/number-input";
import { OTPInput } from "@/components/ui/otp-input";
import { Rating } from "@/components/ui/rating";
import { TagInput } from "@/components/ui/tag-input";
import { ColorPicker } from "@/components/ui/color-picker";
import { Combobox, MultiSelect } from "@/components/ui/combobox";
import { DatePicker, DateRangePicker } from "@/components/ui/date-picker";
import { FileUpload } from "@/components/ui/file-upload";

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "nuxt", label: "Nuxt" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "solid", label: "SolidStart" },
];

export function FormsAdvancedSection() {
  const [qty, setQty] = React.useState(2);
  const [tags, setTags] = React.useState(["design", "ui"]);

  return (
    <Section
      id="forms-advanced"
      title="Advanced Inputs"
      description="Date pickers, comboboxes, file uploads, OTP, ratings and more — all portal-aware and themeable."
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Number, rating & tags" contentClassName="flex-col items-stretch gap-5">
          <Field label={`Quantity — ${qty}`}>
            <NumberInput value={qty} onChange={setQty} min={0} max={10} />
          </Field>
          <Row label="Rating">
            <Rating defaultValue={3} />
            <Rating defaultValue={3.5} allowHalf size="lg" />
            <Rating value={4} readOnly size="sm" />
          </Row>
          <Field label="Tags">
            <TagInput value={tags} onChange={setTags} placeholder="Add tag…" />
          </Field>
        </Demo>

        <Demo title="OTP & color" contentClassName="flex-col items-stretch gap-5">
          <Field label="Verification code">
            <OTPInput length={6} />
          </Field>
          <Row label="Color picker">
            <ColorPicker defaultValue="#6366f1" />
          </Row>
        </Demo>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Demo title="Combobox & multi-select" contentClassName="flex-col items-stretch gap-5">
          <Field label="Framework (searchable)">
            <Combobox options={frameworks} defaultValue="next" />
          </Field>
          <Field label="Stack (multiple)">
            <MultiSelect options={frameworks} defaultValue={["next", "astro"]} />
          </Field>
        </Demo>

        <Demo title="Date pickers" contentClassName="flex-col items-start gap-5">
          <Field label="Single date">
            <DatePicker defaultValue={new Date(2026, 5, 7)} />
          </Field>
          <Field label="Date range">
            <DateRangePicker
              defaultValue={[new Date(2026, 5, 3), new Date(2026, 5, 12)]}
            />
          </Field>
        </Demo>
      </div>

      <Demo title="File upload (drag & drop)" contentClassName="flex-col items-stretch">
        <FileUpload hint="PNG, JPG or PDF" accept="image/*,.pdf" maxSize={5 * 1024 * 1024} />
      </Demo>
    </Section>
  );
}
