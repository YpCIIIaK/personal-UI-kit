# Personal UI Kit

A complete, themeable component & data-viz library built for reuse across my own
projects. Next.js 16 · React 19 · Tailwind v4 · TypeScript.

Everything is driven by CSS design tokens with first-class **light & dark** modes.
Charts, trees, flows and graphs are **dependency-free SVG** — the only runtime deps
are `clsx`, `tailwind-merge` and `lucide-react`.

```bash
npm run dev      # gallery / live preview at http://localhost:3000
npm run build    # type-check + production build
```

The home page (`/`) is a full gallery with a sidebar, theme toggle and a
`⌘K` command palette — a living preview of every component.

## Using it in another project

1. Copy `src/components`, `src/lib` and the token block in `src/app/globals.css`
   into your Next.js + Tailwind v4 app.
2. Wrap your app with the theme provider (in `app/layout.tsx`):

   ```tsx
   import { ThemeProvider } from "@/components/theme-provider";
   // ...
   <ThemeProvider>{children}</ThemeProvider>
   ```

3. Import from the barrel:

   ```tsx
   import { Button, Card, LineChart, FlowCanvas, toast } from "@/components";

   <Button leftIcon={<Plus />} onClick={() => toast.success("Saved!")}>
     New
   </Button>
   ```

## What's inside

| Group | Components |
| --- | --- |
| **Foundations** | design tokens (color / radius / shadow), `cn()` helper, theme provider |
| **Buttons** | `Button` (7 variants · 4 sizes · loading / icons), `IconButton`, `ButtonGroup` |
| **Display** | `Badge`, `Tag`, `Avatar`, `AvatarGroup`, `Card`, `Stat`, `Kbd`, `Separator`, `Skeleton`, `Spinner` |
| **Forms** | `Input`, `Textarea`, `Select`, `Checkbox`, `Radio`, `Switch`, `Slider`, `Segmented`, `Label`, `Field` |
| **Advanced inputs** | `NumberInput`, `OTPInput`, `Rating`, `TagInput`, `ColorPicker`, `Combobox`, `MultiSelect`, `Calendar`, `DatePicker`, `DateRangePicker`, `FileUpload` |
| **Feedback** | `Alert`, `toast` + `Toaster`, `Progress`, `CircularProgress`, `Tooltip` |
| **Overlays** | `Dialog`, `Drawer`, `DropdownMenu`, `Popover`, `CommandPalette`, `AlertDialog`, `ContextMenu`, `HoverCard` |
| **Layout / utility** | `Collapsible`, `ScrollArea`, `Resizable`, `ThemeCustomizer` + hooks (`useMediaQuery`, `useLocalStorage`, `useDebounce`, `useCopyToClipboard`, `useHotkeys`) |
| **Navigation** | `Tabs` (line/pill/enclosed), `Accordion`, `Breadcrumb`, `Pagination`, `Stepper`, `Timeline` |
| **Data** | `DataTable` (sortable, filter, row-selection, pagination), `Kanban` (drag-n-drop), `VirtualList`, `EmptyState` |
| **Charts** | `LineChart`, area mode, `BarChart` (grouped/stacked), `DonutChart` / pie, `Sparkline`, `Heatmap`, `RadarChart`, `Gauge`, `FunnelChart`, `ScatterChart`, `Treemap`, `CalendarHeatmap`, `CandlestickChart` (candles ↔ line toggle). All share one cursor-following tooltip (`useChartTooltip`). |
| **Flow** | `TreeView`, `FlowCanvas` (drag · pan · zoom node editor), `GraphView` (force-directed) |

## Theming

Tokens live as CSS variables in `src/app/globals.css` under `:root` (light) and
`.dark`. Change a value once and every component updates. Tailwind utilities like
`bg-primary`, `text-muted-foreground`, `border-border`, `text-chart-3` are mapped
from these tokens via `@theme inline`.

```css
:root  { --primary: #6366f1; /* ... */ }
.dark  { --primary: #7c83ff; /* ... */ }
```

## Folder layout

```
src/
  app/            # gallery page + root layout + tokens (globals.css)
  components/
    ui/           # all interface primitives
    charts/       # SVG charts + shared utils
    flow/         # tree / flow / graph
    index.ts      # public barrel — import everything from "@/components"
    theme-provider.tsx
  lib/            # cn(), useClickOutside()
  showcase/       # gallery sections (reference usage of every component)
```
