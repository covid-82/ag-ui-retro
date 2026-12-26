import type { ComponentDefinition } from "./types";
import { extraComponents } from "./extra-catalog";
import { utilityComponents } from "./utility-catalog";

export {
  categories,
  type ComponentCategory,
  type ComponentDefinition,
  type ComponentId,
  type PropDefinition,
} from "./types";

const coreComponents: ComponentDefinition[] = [
  {
    id: "button",
    name: "Button",
    category: "Actions",
    description:
      "Action trigger with clear visual hierarchy, icon slots, and focus/disabled states.",
    status: "Stable",
    version: "1.4.0",
    importName: "Button",
    code: `import { Button } from "@covid-82/ag-ui-retro";
import { ArrowRight } from "lucide-react";

export function Example() {
  return (
    <Button variant="primary" size="md" trailingIcon={<ArrowRight size={16} />}>
      Continue
    </Button>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"primary" | "secondary" | "outline" | "ghost" | "accent" | "danger"',
        defaultValue: '"primary"',
        description: "Controls the visual hierarchy of the button.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Controls button height and horizontal padding.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disables button interactions.",
      },
      {
        name: "onClick",
        type: "() => void",
        defaultValue: "—",
        description: "Callback fired when the button is clicked.",
      },
    ],
    keywords: ["action", "cta", "submit", "icon"],
  },
  {
    id: "text-field",
    name: "Text field",
    category: "Forms",
    description:
      "Accessible text input with label, leading icon, helper text, and validation message.",
    status: "Stable",
    version: "1.3.2",
    importName: "TextField",
    code: `// Copy-paste pattern
import { TextField } from "@/components/ui/text-field";
import { Mail } from "lucide-react";

export function Example() {
  return (
    <TextField
      label="Email address"
      placeholder="you@example.com"
      icon={<Mail size={16} />}
      helperText="We'll never share your email."
    />
  );
}`,
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        description: "Label associated with the input.",
      },
      {
        name: "placeholder",
        type: "string",
        defaultValue: "—",
        description: "Short input format hint.",
      },
      {
        name: "error",
        type: "string",
        defaultValue: "—",
        description: "Validation error message shown below the input.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disables the input field.",
      },
    ],
    keywords: ["input", "form", "email", "validation"],
  },
  {
    id: "selection",
    name: "Selection controls",
    category: "Forms",
    description:
      "Checkbox, radio, and switch controls for clear binary and single-choice selection.",
    status: "Stable",
    version: "1.2.0",
    importName: "Checkbox, Radio, Switch",
    code: `// Copy-paste pattern
import { Checkbox, Radio, Switch } from "@/components/ui/selection";

export function Example() {
  return (
    <div className="space-y-4">
      <Checkbox label="Remember me" defaultChecked />
      <Radio label="Monthly billing" name="billing" />
      <Switch label="Notifications" defaultChecked />
    </div>
  );
}`,
    props: [
      {
        name: "checked",
        type: "boolean",
        defaultValue: "false",
        description: "Current checked state.",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        description: "Clickable label text.",
      },
      {
        name: "onChange",
        type: "(checked: boolean) => void",
        defaultValue: "—",
        description: "Callback fired when state changes.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disables the control.",
      },
    ],
    keywords: ["checkbox", "radio", "switch", "toggle", "form"],
  },
  {
    id: "card",
    name: "Card",
    category: "Data display",
    description:
      "Flexible surface container for grouping related content and actions.",
    status: "Stable",
    version: "1.5.1",
    importName: "Card",
    code: `import { Button, Card, CardContent, CardFooter, CardHeader } from "@covid-82/ag-ui-retro";

export function Example() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <h3 className="font-bold">Starter plan</h3>
        <p className="text-sm text-[var(--muted)]">For personal projects.</p>
      </CardHeader>
      <CardContent>
        <strong>$12</strong> / month
      </CardContent>
      <CardFooter>
        <Button>Choose plan</Button>
      </CardFooter>
    </Card>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"elevated" | "outlined" | "filled"',
        defaultValue: '"outlined"',
        description: "Controls the card surface treatment.",
      },
      {
        name: "interactive",
        type: "boolean",
        defaultValue: "false",
        description: "Adds hover and focus affordances.",
      },
      {
        name: "padding",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Controls internal card spacing.",
      },
      {
        name: "asChild",
        type: "boolean",
        defaultValue: "false",
        description: "Forwards props to the child element.",
      },
    ],
    keywords: ["container", "pricing", "surface", "profile"],
  },
  {
    id: "badge",
    name: "Badge",
    category: "Data display",
    description:
      "Compact label for status indicators, categories, and metadata.",
    status: "Stable",
    version: "1.1.0",
    importName: "Badge",
    code: `import { Badge } from "@covid-82/ag-ui-retro";

export function Example() {
  return (
    <div className="flex gap-2">
      <Badge tone="success">Active</Badge>
      <Badge tone="neutral">Draft</Badge>
      <Badge tone="warning">Pending</Badge>
    </div>
  );
}`,
    props: [
      {
        name: "tone",
        type: '"neutral" | "accent" | "success" | "warning" | "danger"',
        defaultValue: '"neutral"',
        description: "Controls the semantic badge color.",
      },
      {
        name: "className",
        type: "string",
        defaultValue: "—",
        description: "Optional Tailwind utility classes.",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        description: "Badge label content.",
      },
    ],
    keywords: ["status", "label", "tag", "chip"],
  },
  {
    id: "tabs",
    name: "Tabs",
    category: "Navigation",
    description:
      "Switch between peer views with active indicators and arrow-key navigation.",
    status: "Stable",
    version: "1.2.3",
    importName: "Tabs",
    code: `import { Tabs } from "@covid-82/ag-ui-retro";
import { useState } from "react";

export function Example() {
  const [tab, setTab] = useState("overview");

  return (
    <Tabs
      value={tab}
      onValueChange={setTab}
      items={[
        { value: "overview", label: "Overview", content: <p>Overview content</p> },
        { value: "activity", label: "Activity", content: <p>Recent activity</p> },
      ]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "TabItem[]",
        defaultValue: "[]",
        description: "List of tab triggers and panel contents.",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "—",
        description: "Controlled active tab value.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "—",
        description: "Callback fired when the active tab changes.",
      },
      {
        name: "ariaLabel",
        type: "string",
        defaultValue: '"Tabs"',
        description: "Accessible label for the tablist landmark.",
      },
    ],
    keywords: ["navigation", "segmented", "underline", "panel"],
  },
  {
    id: "mobile-nav",
    name: "Mobile navigation",
    category: "Navigation",
    description:
      "Bottom navigation bar for mobile apps with active state, badges, and comfortable touch targets.",
    status: "Beta",
    version: "0.7.0",
    importName: "MobileNav",
    code: `// Copy-paste pattern
import { MobileNav } from "@/components/ui/mobile-nav";
import { Home, Search, Heart, User } from "lucide-react";

export function Example() {
  return (
    <MobileNav defaultValue="home">
      <MobileNav.Item value="home" icon={<Home />} label="Home" />
      <MobileNav.Item value="search" icon={<Search />} label="Search" />
      <MobileNav.Item value="saved" icon={<Heart />} label="Saved" badge={3} />
      <MobileNav.Item value="profile" icon={<User />} label="Profile" />
    </MobileNav>
  );
}`,
    props: [
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "—",
        description: "Initially active navigation item.",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "—",
        description: "Controlled active item value.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "—",
        description: "Callback fired when the destination changes.",
      },
      {
        name: "showLabels",
        type: "boolean",
        defaultValue: "true",
        description: "Shows text labels beneath each icon.",
      },
    ],
    keywords: ["mobile", "bottom navigation", "app", "tab bar", "native"],
  },
  {
    id: "alert",
    name: "Alert & Toast",
    category: "Feedback",
    description:
      "Contextual inline messages and transient notifications for system feedback.",
    status: "Stable",
    version: "1.0.0",
    importName: "Alert",
    code: `import { Alert } from "@covid-82/ag-ui-retro";

export function Example() {
  return (
    <Alert tone="success" title="Changes saved">
      Your profile has been updated.
    </Alert>
  );
}`,
    props: [
      {
        name: "tone",
        type: '"info" | "success" | "warning" | "danger"',
        defaultValue: '"info"',
        description: "Controls semantic color and icon.",
      },
      {
        name: "title",
        type: "string",
        defaultValue: "—",
        description: "Optional heading for the alert message.",
      },
      {
        name: "onDismiss",
        type: "() => void",
        defaultValue: "—",
        description: "Shows a dismiss button and fires when clicked.",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        description: "Body content of the alert.",
      },
    ],
    keywords: ["notification", "message", "success", "error", "toast"],
  },
  {
    id: "table",
    name: "Data table",
    category: "Data display",
    description:
      "Responsive table layout for scanning, comparing, and acting on structured data.",
    status: "Beta",
    version: "0.8.2",
    importName: "DataTable",
    code: `// Copy-paste pattern
import { DataTable } from "@/components/ui/data-table";

const columns = [
  { key: "name", header: "Customer" },
  { key: "status", header: "Status" },
  { key: "amount", header: "Amount", align: "right" },
];

export function Example() {
  return <DataTable columns={columns} data={customers} />;
}`,
    props: [
      {
        name: "columns",
        type: "Column[]",
        defaultValue: "[]",
        description: "Column definitions and cell renderers.",
      },
      {
        name: "data",
        type: "T[]",
        defaultValue: "[]",
        description: "Array of row records to display.",
      },
      {
        name: "selectable",
        type: "boolean",
        defaultValue: "false",
        description: "Enables row selection checkboxes.",
      },
      {
        name: "onRowClick",
        type: "(row: T) => void",
        defaultValue: "—",
        description: "Callback fired when a row is clicked.",
      },
    ],
    keywords: ["data", "grid", "rows", "admin", "dashboard"],
  },
  {
    id: "select",
    name: "Select",
    category: "Forms",
    description:
      "Single-value dropdown selector with label, validation, and keyboard support.",
    status: "Stable",
    version: "1.0.0",
    importName: "Select",
    code: `// Copy-paste pattern
import { Select } from "@/components/ui/select";

export function Example() {
  return (
    <Select
      label="Country"
      placeholder="Choose a country"
      options={[
        { value: "us", label: "United States" },
        { value: "sg", label: "Singapore" },
      ]}
      onValueChange={(value) => console.log(value)}
    />
  );
}`,
    props: [
      {
        name: "options",
        type: "SelectOption[]",
        defaultValue: "[]",
        description: "List of selectable options.",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "—",
        description: "Controlled selected value.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "—",
        description: "Callback fired when selection changes.",
      },
      {
        name: "error",
        type: "string",
        defaultValue: "—",
        description: "Validation error message shown below the select.",
      },
    ],
    keywords: ["select", "dropdown", "option", "form", "combobox"],
  },
  {
    id: "slider",
    name: "Slider",
    category: "Forms",
    description:
      "Range input control for selecting numeric values with clear labels and readout.",
    status: "Stable",
    version: "1.0.0",
    importName: "Slider",
    code: `// Copy-paste pattern
import { Slider } from "@/components/ui/slider";

export function Example() {
  return (
    <Slider
      label="Volume"
      defaultValue={64}
      min={0}
      max={100}
      showValue
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "number[]",
        defaultValue: "—",
        description: "Controlled slider value.",
      },
      {
        name: "min / max",
        type: "number",
        defaultValue: "0 / 100",
        description: "Minimum and maximum bounds.",
      },
      {
        name: "step",
        type: "number",
        defaultValue: "1",
        description: "Increment between selectable values.",
      },
      {
        name: "onValueChange",
        type: "(value: number[]) => void",
        defaultValue: "—",
        description: "Callback fired when the value changes.",
      },
    ],
    keywords: ["slider", "range", "input", "volume", "filter"],
  },
  {
    id: "avatar",
    name: "Avatar",
    category: "Data display",
    description:
      "User representation supporting image, initials fallback, and presence indicator.",
    status: "Stable",
    version: "1.1.0",
    importName: "Avatar",
    code: `// Copy-paste pattern
import { Avatar } from "@/components/ui/avatar";

export function Example() {
  return (
    <Avatar.Group>
      <Avatar src="/users/alex.jpg" alt="Alex" status="online" />
      <Avatar fallback="BR" alt="Brianna" />
      <Avatar fallback="+5" />
    </Avatar.Group>
  );
}`,
    props: [
      {
        name: "src",
        type: "string",
        defaultValue: "—",
        description: "Avatar image URL.",
      },
      {
        name: "fallback",
        type: "string",
        defaultValue: "—",
        description: "Initials displayed when no image is available.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "xl"',
        defaultValue: '"md"',
        description: "Controls avatar dimensions.",
      },
      {
        name: "status",
        type: '"online" | "offline" | "busy"',
        defaultValue: "—",
        description: "Displays a presence status dot.",
      },
    ],
    keywords: ["avatar", "profile", "user", "image", "presence"],
  },
  {
    id: "progress",
    name: "Progress",
    category: "Feedback",
    description:
      "Linear and circular progress indicators for measurable tasks.",
    status: "Stable",
    version: "1.0.0",
    importName: "Progress",
    code: `// Copy-paste pattern
import { Progress } from "@/components/ui/progress";

export function Example() {
  return (
    <Progress
      label="Uploading files"
      value={64}
      max={100}
      showValue
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "number",
        defaultValue: "0",
        description: "Current progress value.",
      },
      {
        name: "max",
        type: "number",
        defaultValue: "100",
        description: "Maximum progress value.",
      },
      {
        name: "variant",
        type: '"linear" | "circular"',
        defaultValue: '"linear"',
        description: "Indicator shape.",
      },
      {
        name: "indeterminate",
        type: "boolean",
        defaultValue: "false",
        description: "Displays an indeterminate loading state.",
      },
    ],
    keywords: ["progress", "loading", "upload", "percentage", "spinner"],
  },
  {
    id: "skeleton",
    name: "Skeleton",
    category: "Feedback",
    description:
      "Loading placeholders that preserve layout stability while data fetches.",
    status: "Stable",
    version: "1.0.0",
    importName: "Skeleton",
    code: `// Copy-paste pattern
import { Skeleton } from "@/components/ui/skeleton";

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton variant="circular" width={40} height={40} />
      <div className="space-y-2">
        <Skeleton width={180} height={12} />
        <Skeleton width={120} height={12} />
      </div>
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"text" | "circular" | "rectangular"',
        defaultValue: '"text"',
        description: "Placeholder shape.",
      },
      {
        name: "width",
        type: "string | number",
        defaultValue: '"100%"',
        description: "Skeleton width.",
      },
      {
        name: "height",
        type: "string | number",
        defaultValue: "—",
        description: "Skeleton height.",
      },
      {
        name: "animation",
        type: '"pulse" | "wave" | "none"',
        defaultValue: '"pulse"',
        description: "Loading animation style.",
      },
    ],
    keywords: ["skeleton", "loading", "placeholder", "shimmer", "content"],
  },
  {
    id: "dialog",
    name: "Dialog",
    category: "Overlays",
    description:
      "Modal overlay with sibling aria-hidden backdrop and Escape-key dismissal.",
    status: "Stable",
    version: "1.2.0",
    importName: "Dialog",
    code: `import { Button, Dialog } from "@covid-82/ag-ui-retro";
import { useState } from "react";

export function Example() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Delete project</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Delete this project?"
        description="This action cannot be undone."
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="danger" onClick={() => setOpen(false)}>Delete</Button>
        </div>
      </Dialog>
    </>
  );
}`,
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "false",
        description: "Controls whether the dialog is visible.",
      },
      {
        name: "onClose",
        type: "() => void",
        defaultValue: "—",
        description: "Called on Escape press, backdrop click, or close button.",
      },
      {
        name: "title",
        type: "string",
        defaultValue: "—",
        description: "Accessible heading linked via aria-labelledby.",
      },
      {
        name: "description",
        type: "string",
        defaultValue: "—",
        description: "Optional description linked via aria-describedby.",
      },
    ],
    keywords: ["dialog", "modal", "popup", "confirmation", "overlay"],
  },
  {
    id: "dropdown",
    name: "Dropdown menu",
    category: "Navigation",
    description:
      "Contextual menu for grouping secondary actions without cluttering the screen.",
    status: "Stable",
    version: "1.1.0",
    importName: "DropdownMenu",
    code: `// Copy-paste pattern
import { DropdownMenu } from "@/components/ui/dropdown-menu";

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>Options</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Edit profile</DropdownMenu.Item>
        <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item destructive>Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}`,
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        description: "Controlled open state.",
      },
      {
        name: "align",
        type: '"start" | "center" | "end"',
        defaultValue: '"start"',
        description: "Alignment relative to the trigger.",
      },
      {
        name: "side",
        type: '"top" | "right" | "bottom" | "left"',
        defaultValue: '"bottom"',
        description: "Placement relative to the trigger.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        defaultValue: "—",
        description: "Callback fired when open state changes.",
      },
    ],
    keywords: ["dropdown", "menu", "actions", "context menu", "popover"],
  },
  {
    id: "accordion",
    name: "Accordion",
    category: "Navigation",
    description:
      "Vertically stacked collapsible sections for reducing visual density.",
    status: "Stable",
    version: "1.0.0",
    importName: "Accordion",
    code: `// Copy-paste pattern
import { Accordion } from "@/components/ui/accordion";

export function Example() {
  return (
    <Accordion type="single" collapsible defaultValue="item-1">
      <Accordion.Item value="item-1">
        <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
        <Accordion.Content>
          Yes. It follows the WAI-ARIA disclosure pattern.
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}`,
    props: [
      {
        name: "type",
        type: '"single" | "multiple"',
        defaultValue: '"single"',
        description: "Determines how many panels can stay open.",
      },
      {
        name: "collapsible",
        type: "boolean",
        defaultValue: "false",
        description: "Allows closing all open panels.",
      },
      {
        name: "defaultValue",
        type: "string | string[]",
        defaultValue: "—",
        description: "Initially expanded panel value.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "—",
        description: "Callback fired when the active panel changes.",
      },
    ],
    keywords: ["accordion", "collapse", "faq", "disclosure", "expand"],
  },
  {
    id: "pagination",
    name: "Pagination",
    category: "Navigation",
    description:
      "Page controls for large datasets with previous, next, and page numbers.",
    status: "Stable",
    version: "1.0.0",
    importName: "Pagination",
    code: `// Copy-paste pattern
import { Pagination } from "@/components/ui/pagination";

export function Example() {
  return (
    <Pagination
      page={2}
      totalPages={10}
      onPageChange={(page) => console.log(page)}
    />
  );
}`,
    props: [
      {
        name: "page",
        type: "number",
        defaultValue: "1",
        description: "Current active page.",
      },
      {
        name: "totalPages",
        type: "number",
        defaultValue: "1",
        description: "Total number of pages.",
      },
      {
        name: "siblingCount",
        type: "number",
        defaultValue: "1",
        description: "Pages displayed adjacent to the active page.",
      },
      {
        name: "onPageChange",
        type: "(page: number) => void",
        defaultValue: "—",
        description: "Callback fired when the page changes.",
      },
    ],
    keywords: ["pagination", "pages", "next", "previous", "navigation"],
  },
  {
    id: "tooltip",
    name: "Tooltip",
    category: "Overlays",
    description:
      "Brief contextual hint displayed on hover or keyboard focus.",
    status: "Stable",
    version: "1.0.0",
    importName: "Tooltip",
    code: `// Copy-paste pattern
import { Tooltip } from "@/components/ui/tooltip";
import { Button } from "@covid-82/ag-ui-retro";

export function Example() {
  return (
    <Tooltip content="Add to your library" side="top">
      <Button variant="outline">Hover me</Button>
    </Tooltip>
  );
}`,
    props: [
      {
        name: "content",
        type: "ReactNode",
        defaultValue: "—",
        description: "Tooltip content.",
      },
      {
        name: "side",
        type: '"top" | "right" | "bottom" | "left"',
        defaultValue: '"top"',
        description: "Tooltip placement relative to trigger.",
      },
      {
        name: "delayDuration",
        type: "number",
        defaultValue: "300",
        description: "Delay in milliseconds before appearing.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Disables tooltip display.",
      },
    ],
    keywords: ["tooltip", "hint", "hover", "popover", "help"],
  },
];

export const components: ComponentDefinition[] = [
  ...coreComponents,
  ...extraComponents,
  ...utilityComponents,
];

export const getComponent = (id: string) =>
  components.find((component) => component.id === id) ?? components[0];
