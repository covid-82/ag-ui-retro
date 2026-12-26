import type { ComponentDefinition, PropDefinition } from "./types";

type PropTuple = [
  name: string,
  type: string,
  defaultValue: string,
  description: string,
];

type ExtraDefinition = Omit<
  ComponentDefinition,
  "status" | "version" | "props"
> & {
  status?: ComponentDefinition["status"];
  version?: string;
  props: PropTuple[];
};

const snippet = (imports: string, file: string, body: string) =>
  `// Copy-paste pattern\nimport { ${imports} } from "@/components/ui/${file}";\n\nexport function Example() {\n  return (\n${body}\n  );\n}`;

const props = (items: PropTuple[]): PropDefinition[] =>
  items.map(([name, type, defaultValue, description]) => ({
    name,
    type,
    defaultValue,
    description,
  }));

const define = (definition: ExtraDefinition): ComponentDefinition => ({
  status: "Stable",
  version: "1.0.0",
  ...definition,
  props: props(definition.props),
});

export const extraComponents: ComponentDefinition[] = [
  define({
    id: "icon-button",
    name: "Icon button",
    category: "Actions",
    description:
      "Compact icon-only button with a required accessible label for familiar actions.",
    importName: "IconButton",
    code: snippet(
      "IconButton",
      "icon-button",
      `    <IconButton icon="plus" label="Add item" variant="outline" />`,
    ),
    props: [
      ["icon", "ReactNode", "—", "Icon representing the action."],
      ["label", "string", "—", "Accessible label for screen readers."],
      [
        "variant",
        '"primary" | "outline" | "ghost"',
        '"ghost"',
        "Visual button style.",
      ],
      ["size", '"sm" | "md" | "lg"', '"md"', "Touch target size."],
    ],
    keywords: ["icon", "button", "action", "toolbar", "compact"],
  }),
  define({
    id: "link",
    name: "Link",
    category: "Actions",
    description:
      "Consistent text navigation for internal, external, and inline links.",
    importName: "Link",
    code: snippet(
      "Link",
      "link",
      `    <Link href="/docs" variant="inline">Read the documentation</Link>`,
    ),
    props: [
      ["href", "string", "—", "Destination URL."],
      [
        "variant",
        '"inline" | "standalone" | "subtle"',
        '"inline"',
        "Visual style and emphasis.",
      ],
      [
        "external",
        "boolean",
        "false",
        "Opens the link safely in a new tab.",
      ],
      ["asChild", "boolean", "false", "Forwards link props to a router link."],
    ],
    keywords: ["link", "anchor", "navigation", "external", "inline"],
  }),
  define({
    id: "toggle-group",
    name: "Toggle group",
    category: "Actions",
    description:
      "Grouped toggle buttons for selecting one or multiple related options.",
    importName: "ToggleGroup",
    code: snippet(
      "ToggleGroup",
      "toggle-group",
      `    <ToggleGroup type="multiple" defaultValue={["bold"]}>
      <ToggleGroup.Item value="bold">Bold</ToggleGroup.Item>
      <ToggleGroup.Item value="italic">Italic</ToggleGroup.Item>
    </ToggleGroup>`,
    ),
    props: [
      ["type", '"single" | "multiple"', '"single"', "Selection mode."],
      ["value", "string[]", "[]", "Controlled active items."],
      [
        "onValueChange",
        "(value: string[]) => void",
        "—",
        "Callback fired when selection changes.",
      ],
      ["disabled", "boolean", "false", "Disables the entire group."],
    ],
    keywords: ["toggle", "toolbar", "formatting", "selection", "group"],
  }),
  define({
    id: "textarea",
    name: "Textarea",
    category: "Forms",
    description:
      "Multi-line text input for messages, descriptions, and long-form content.",
    importName: "Textarea",
    code: snippet(
      "Textarea",
      "textarea",
      `    <Textarea
      label="Bio"
      placeholder="Tell us about yourself"
      maxLength={200}
      showCount
    />`,
    ),
    props: [
      ["label", "string", "—", "Label associated with the textarea."],
      ["maxLength", "number", "—", "Maximum character count."],
      ["showCount", "boolean", "false", "Displays a character counter."],
      ["autoResize", "boolean", "false", "Expands height to fit content."],
    ],
    keywords: ["textarea", "multiline", "message", "description", "form"],
  }),
  define({
    id: "combobox",
    name: "Combobox",
    category: "Forms",
    description:
      "Searchable input with a filtered dropdown list for large option sets.",
    importName: "Combobox",
    code: snippet(
      "Combobox",
      "combobox",
      `    <Combobox
      label="Assignee"
      options={users}
      placeholder="Search people..."
    />`,
    ),
    props: [
      ["options", "ComboboxOption[]", "[]", "Searchable list of options."],
      ["value", "string", "—", "Current selected value."],
      [
        "onValueChange",
        "(value: string) => void",
        "—",
        "Callback fired when an option is selected.",
      ],
      [
        "emptyMessage",
        "string",
        '"No results"',
        "Message shown when no options match.",
      ],
    ],
    keywords: ["combobox", "autocomplete", "search", "select", "filter"],
  }),
  define({
    id: "multi-select",
    name: "Multi-select",
    category: "Forms",
    description:
      "Select multiple values with removable chips, search, and clear actions.",
    importName: "MultiSelect",
    code: snippet(
      "MultiSelect",
      "multi-select",
      `    <MultiSelect
      label="Skills"
      options={skills}
      defaultValue={["react", "design"]}
    />`,
    ),
    props: [
      ["options", "MultiSelectOption[]", "[]", "Available options list."],
      ["value", "string[]", "[]", "Controlled selected values."],
      ["max", "number", "—", "Maximum number of selections."],
      [
        "onValueChange",
        "(value: string[]) => void",
        "—",
        "Callback fired when selections change.",
      ],
    ],
    keywords: ["multi select", "tags", "chips", "filter", "form"],
  }),
  define({
    id: "number-input",
    name: "Number input",
    category: "Forms",
    description:
      "Numeric input with stepper buttons, min/max bounds, and keyboard support.",
    importName: "NumberInput",
    code: snippet(
      "NumberInput",
      "number-input",
      `    <NumberInput label="Quantity" defaultValue={2} min={1} max={10} />`,
    ),
    props: [
      ["value", "number", "—", "Current numeric value."],
      ["min / max", "number", "—", "Minimum and maximum bounds."],
      ["step", "number", "1", "Increment per stepper click."],
      [
        "onValueChange",
        "(value: number) => void",
        "—",
        "Callback fired when value changes.",
      ],
    ],
    keywords: ["number", "quantity", "stepper", "counter", "input"],
  }),
  define({
    id: "otp-input",
    name: "OTP input",
    category: "Forms",
    description:
      "Per-character verification code input with auto-advance and paste support.",
    importName: "OtpInput",
    code: snippet(
      "OtpInput",
      "otp-input",
      `    <OtpInput length={6} onComplete={(code) => verify(code)} />`,
    ),
    props: [
      ["length", "number", "6", "Number of code digits."],
      ["value", "string", '""', "Current code value."],
      [
        "onComplete",
        "(value: string) => void",
        "—",
        "Callback fired when all digits are entered.",
      ],
      ["mask", "boolean", "false", "Masks entered code characters."],
    ],
    keywords: ["otp", "pin", "verification", "code", "authentication"],
  }),
  define({
    id: "file-upload",
    name: "File upload",
    category: "Forms",
    description:
      "Click or drag-and-drop file selection with validation and file list preview.",
    importName: "FileUpload",
    code: snippet(
      "FileUpload",
      "file-upload",
      `    <FileUpload
      label="Attachment"
      accept="image/*,.pdf"
      maxSize={5 * 1024 * 1024}
      multiple
    />`,
    ),
    props: [
      ["accept", "string", "—", "Allowed MIME types or file extensions."],
      ["multiple", "boolean", "false", "Allows selecting multiple files."],
      ["maxSize", "number", "—", "Maximum file size in bytes."],
      [
        "onFilesChange",
        "(files: File[]) => void",
        "—",
        "Callback fired when the file list changes.",
      ],
    ],
    keywords: ["upload", "file", "dropzone", "attachment", "drag drop"],
  }),
  define({
    id: "date-picker",
    name: "Date picker",
    category: "Forms",
    description:
      "Date selection via input and calendar popover with customizable formatting.",
    status: "Beta",
    importName: "DatePicker",
    code: snippet(
      "DatePicker",
      "date-picker",
      `    <DatePicker
      label="Start date"
      value={date}
      onValueChange={setDate}
    />`,
    ),
    props: [
      ["value", "Date", "—", "Selected date."],
      [
        "onValueChange",
        "(date: Date) => void",
        "—",
        "Callback fired when the date changes.",
      ],
      ["min / max", "Date", "—", "Selectable date bounds."],
      ["format", "string", '"DD MMM YYYY"', "Displayed date format."],
    ],
    keywords: ["date", "calendar", "picker", "schedule", "form"],
  }),
  define({
    id: "time-picker",
    name: "Time picker",
    category: "Forms",
    description:
      "Time selection with configurable intervals and 12/24-hour clock format.",
    importName: "TimePicker",
    code: snippet(
      "TimePicker",
      "time-picker",
      `    <TimePicker label="Meeting time" defaultValue="09:30" step={15} />`,
    ),
    props: [
      ["value", "string", "—", "Time value in HH:mm format."],
      ["step", "number", "15", "Minute interval between options."],
      ["hourCycle", "12 | 24", "24", "Clock display format."],
      [
        "onValueChange",
        "(value: string) => void",
        "—",
        "Callback fired when time changes.",
      ],
    ],
    keywords: ["time", "clock", "schedule", "picker", "appointment"],
  }),
  define({
    id: "form",
    name: "Form",
    category: "Forms",
    description:
      "Form layout and validation wrapper linking labels, controls, hints, and errors.",
    importName: "Form, FormField",
    code: snippet(
      "Form, FormField",
      "form",
      `    <Form onSubmit={handleSubmit}>
      <FormField name="email" label="Email" required>
        <input type="email" />
      </FormField>
    </Form>`,
    ),
    props: [
      [
        "onSubmit",
        "(values: T) => void",
        "—",
        "Callback fired when a valid form submits.",
      ],
      ["schema", "Schema", "—", "Optional validation schema."],
      ["defaultValues", "T", "—", "Initial field values."],
      [
        "layout",
        '"vertical" | "horizontal"',
        '"vertical"',
        "Label and control orientation.",
      ],
    ],
    keywords: ["form", "validation", "field", "submit", "schema"],
  }),
  define({
    id: "breadcrumb",
    name: "Breadcrumb",
    category: "Navigation",
    description:
      "Location trail helping users understand and navigate page hierarchy.",
    importName: "Breadcrumb",
    code: snippet(
      "Breadcrumb",
      "breadcrumb",
      `    <Breadcrumb>
      <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="/projects">Projects</Breadcrumb.Item>
      <Breadcrumb.Item current>Website</Breadcrumb.Item>
    </Breadcrumb>`,
    ),
    props: [
      ["separator", "ReactNode", "Chevron", "Separator between items."],
      ["maxItems", "number", "—", "Maximum items before collapsing."],
      ["itemsBeforeCollapse", "number", "1", "Leading items kept visible."],
      ["itemsAfterCollapse", "number", "1", "Trailing items kept visible."],
    ],
    keywords: ["breadcrumb", "hierarchy", "navigation", "path", "trail"],
  }),
  define({
    id: "sidebar",
    name: "Sidebar",
    category: "Navigation",
    description:
      "Vertical app navigation with grouped links, active states, and collapse mode.",
    importName: "Sidebar",
    code: snippet(
      "Sidebar",
      "sidebar",
      `    <Sidebar collapsible="icon">
      <Sidebar.Header>AG UI</Sidebar.Header>
      <Sidebar.Item icon={<Home />} active>Dashboard</Sidebar.Item>
      <Sidebar.Item icon={<Settings />}>Settings</Sidebar.Item>
    </Sidebar>`,
    ),
    props: [
      [
        "collapsible",
        '"icon" | "offcanvas" | "none"',
        '"none"',
        "Collapse behavior.",
      ],
      ["defaultCollapsed", "boolean", "false", "Initial collapsed state."],
      ["side", '"left" | "right"', '"left"', "Sidebar edge placement."],
      ["width", "string", '"260px"', "Expanded sidebar width."],
    ],
    keywords: ["sidebar", "navigation", "dashboard", "menu", "app shell"],
  }),
  define({
    id: "app-bar",
    name: "App bar",
    category: "Navigation",
    description:
      "Top application bar for page titles, back navigation, search, and actions.",
    importName: "AppBar",
    code: snippet(
      "AppBar",
      "app-bar",
      `    <AppBar title="Inbox" subtitle="12 new messages">
      <AppBar.Action icon={<Search />} label="Search" />
    </AppBar>`,
    ),
    props: [
      ["title", "ReactNode", "—", "Page or app title."],
      [
        "position",
        '"static" | "sticky" | "fixed"',
        '"sticky"',
        "Positioning behavior.",
      ],
      [
        "leading",
        "ReactNode",
        "—",
        "Leading slot such as a back button.",
      ],
      ["trailing", "ReactNode", "—", "Trailing action slot."],
    ],
    keywords: ["app bar", "header", "navbar", "topbar", "mobile"],
  }),
  define({
    id: "stepper",
    name: "Stepper",
    category: "Navigation",
    description:
      "Progress indicator for multi-step flows such as onboarding, checkout, and setup.",
    importName: "Stepper",
    code: snippet(
      "Stepper",
      "stepper",
      `    <Stepper activeStep={1}>
      <Stepper.Step label="Account" />
      <Stepper.Step label="Profile" />
      <Stepper.Step label="Review" />
    </Stepper>`,
    ),
    props: [
      ["activeStep", "number", "0", "Zero-based active step index."],
      [
        "orientation",
        '"horizontal" | "vertical"',
        '"horizontal"',
        "Step layout direction.",
      ],
      [
        "onStepClick",
        "(step: number) => void",
        "—",
        "Callback fired when a step is clicked.",
      ],
      ["linear", "boolean", "true", "Requires sequential progression."],
    ],
    keywords: ["stepper", "wizard", "steps", "onboarding", "checkout"],
  }),
  define({
    id: "command-menu",
    name: "Command menu",
    category: "Navigation",
    description:
      "Keyboard-driven command palette for jumping to pages and running actions.",
    importName: "CommandMenu",
    code: snippet(
      "CommandMenu",
      "command-menu",
      `    <CommandMenu>
      <CommandMenu.Group heading="Navigation">
        <CommandMenu.Item>Go to dashboard</CommandMenu.Item>
      </CommandMenu.Group>
    </CommandMenu>`,
    ),
    props: [
      ["open", "boolean", "—", "Controlled open state."],
      [
        "onOpenChange",
        "(open: boolean) => void",
        "—",
        "Callback fired when open state changes.",
      ],
      [
        "placeholder",
        "string",
        '"Type a command..."',
        "Search input placeholder.",
      ],
      [
        "shortcut",
        "string",
        '"mod+k"',
        "Keyboard shortcut to open the palette.",
      ],
    ],
    keywords: ["command", "palette", "search", "shortcut", "keyboard"],
  }),
  define({
    id: "chip",
    name: "Chip",
    category: "Data display",
    description:
      "Compact token for filters, categories, and selected items with optional remove.",
    importName: "Chip",
    code: snippet(
      "Chip",
      "chip",
      `    <Chip variant="accent" removable onRemove={() => removeFilter()}>
      Design system
    </Chip>`,
    ),
    props: [
      [
        "variant",
        '"neutral" | "accent" | "outline"',
        '"neutral"',
        "Visual chip style.",
      ],
      ["removable", "boolean", "false", "Shows a remove button."],
      ["selected", "boolean", "false", "Marks the chip as selected."],
      ["onRemove", "() => void", "—", "Callback fired when removed."],
    ],
    keywords: ["chip", "tag", "filter", "token", "removable"],
  }),
  define({
    id: "list",
    name: "List",
    category: "Data display",
    description:
      "Structured list layout for navigation, settings, contacts, and grouped items.",
    importName: "List",
    code: snippet(
      "List",
      "list",
      `    <List>
      <List.Item title="Notifications" description="Manage alerts" />
      <List.Item title="Privacy" description="Control your data" />
    </List>`,
    ),
    props: [
      ["divided", "boolean", "true", "Renders dividers between items."],
      ["interactive", "boolean", "false", "Adds hover and focus states."],
      [
        "density",
        '"compact" | "comfortable" | "spacious"',
        '"comfortable"',
        "Item vertical density.",
      ],
      ["asChild", "boolean", "false", "Forwards props to the child element."],
    ],
    keywords: ["list", "menu", "items", "settings", "collection"],
  }),
  define({
    id: "stat-card",
    name: "Stat card",
    category: "Data display",
    description:
      "Metric card displaying a primary value, delta, trend indicator, and period.",
    importName: "StatCard",
    code: snippet(
      "StatCard",
      "stat-card",
      `    <StatCard
      label="Monthly revenue"
      value="$24,500"
      change={12.5}
      trend="up"
    />`,
    ),
    props: [
      ["label", "string", "—", "Metric label."],
      ["value", "ReactNode", "—", "Primary metric value."],
      ["change", "number", "—", "Percentage change."],
      ["trend", '"up" | "down" | "neutral"', '"neutral"', "Trend direction."],
    ],
    keywords: ["stat", "metric", "analytics", "kpi", "dashboard"],
  }),
  define({
    id: "timeline",
    name: "Timeline",
    category: "Data display",
    description:
      "Chronological event sequence for activity feeds, history, and order tracking.",
    importName: "Timeline",
    code: snippet(
      "Timeline",
      "timeline",
      `    <Timeline>
      <Timeline.Item title="Order placed" time="09:30" />
      <Timeline.Item title="Payment confirmed" time="09:32" />
    </Timeline>`,
    ),
    props: [
      [
        "orientation",
        '"vertical" | "horizontal"',
        '"vertical"',
        "Timeline direction.",
      ],
      ["align", '"left" | "alternate"', '"left"', "Item content alignment."],
      ["pending", "boolean", "false", "Shows an in-progress trailing item."],
      ["reverse", "boolean", "false", "Reverses event order."],
    ],
    keywords: ["timeline", "activity", "history", "events", "tracking"],
  }),
  define({
    id: "calendar",
    name: "Calendar",
    category: "Data display",
    description:
      "Monthly calendar grid for schedules, events, and date availability.",
    status: "Beta",
    importName: "Calendar",
    code: snippet(
      "Calendar",
      "calendar",
      `    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      events={events}
    />`,
    ),
    props: [
      [
        "mode",
        '"single" | "range" | "multiple"',
        '"single"',
        "Date selection mode.",
      ],
      ["selected", "Date | DateRange", "—", "Currently selected date(s)."],
      [
        "events",
        "CalendarEvent[]",
        "[]",
        "Events rendered on the calendar.",
      ],
      ["weekStartsOn", "0 | 1", "1", "First day of the week."],
    ],
    keywords: ["calendar", "schedule", "event", "date", "month"],
  }),
  define({
    id: "rating",
    name: "Rating",
    category: "Data display",
    description:
      "Star rating control supporting read-only, interactive, and half-star values.",
    importName: "Rating",
    code: snippet(
      "Rating",
      "rating",
      `    <Rating defaultValue={4} max={5} label="Product rating" />`,
    ),
    props: [
      ["value", "number", "—", "Current rating value."],
      ["max", "number", "5", "Total number of rating symbols."],
      ["allowHalf", "boolean", "false", "Enables half-step selection."],
      ["readOnly", "boolean", "false", "Disables interaction."],
    ],
    keywords: ["rating", "stars", "review", "score", "feedback"],
  }),
  define({
    id: "carousel",
    name: "Carousel",
    category: "Data display",
    description:
      "Horizontal content strip with controls, indicators, swipe, and optional looping.",
    importName: "Carousel",
    code: snippet(
      "Carousel",
      "carousel",
      `    <Carousel loop>
      <Carousel.Item>First slide</Carousel.Item>
      <Carousel.Item>Second slide</Carousel.Item>
    </Carousel>`,
    ),
    props: [
      ["loop", "boolean", "false", "Wraps back to the first slide."],
      ["autoPlay", "boolean", "false", "Automatically advances slides."],
      [
        "orientation",
        '"horizontal" | "vertical"',
        '"horizontal"',
        "Slide transition direction.",
      ],
      ["showIndicators", "boolean", "true", "Displays slide dot indicators."],
    ],
    keywords: ["carousel", "slider", "gallery", "slides", "swipe"],
  }),
  define({
    id: "chart",
    name: "Chart",
    category: "Data display",
    description:
      "Responsive line, bar, area, and donut data visualizations with tooltips.",
    status: "Beta",
    importName: "Chart",
    code: snippet(
      "Chart",
      "chart",
      `    <Chart
      type="area"
      data={analytics}
      xKey="month"
      series={[{ key: "revenue", label: "Revenue" }]}
    />`,
    ),
    props: [
      [
        "type",
        '"line" | "bar" | "area" | "donut"',
        '"line"',
        "Chart visualization type.",
      ],
      [
        "data",
        "Record<string, unknown>[]",
        "[]",
        "Dataset to visualize.",
      ],
      ["series", "ChartSeries[]", "[]", "Data series configuration."],
      ["showLegend", "boolean", "true", "Shows the chart legend."],
    ],
    keywords: ["chart", "graph", "analytics", "line", "bar", "donut"],
  }),
  define({
    id: "empty-state",
    name: "Empty state",
    category: "Feedback",
    description:
      "Helpful fallback message when a list, search result, or view has no data.",
    importName: "EmptyState",
    code: snippet(
      "EmptyState",
      "empty-state",
      `    <EmptyState
      title="No projects yet"
      description="Create your first project to get started."
      action={<Button>Create project</Button>}
    />`,
    ),
    props: [
      ["title", "string", "—", "Empty state heading."],
      ["description", "string", "—", "Explanation and next step."],
      ["icon", "ReactNode", "—", "Supporting icon or graphic."],
      ["action", "ReactNode", "—", "Primary CTA to populate content."],
    ],
    keywords: [
      "empty",
      "no results",
      "zero state",
      "placeholder",
      "onboarding",
    ],
  }),
  define({
    id: "spinner",
    name: "Spinner",
    category: "Feedback",
    description:
      "Loading indicator for short operations with size variants and accessible label.",
    importName: "Spinner",
    code: snippet(
      "Spinner",
      "spinner",
      `    <Spinner size="md" label="Loading projects" />`,
    ),
    props: [
      ["size", '"sm" | "md" | "lg"', '"md"', "Spinner size."],
      ["label", "string", '"Loading"', "Screen reader status label."],
      [
        "color",
        '"current" | "accent" | "muted"',
        '"current"',
        "Indicator color token.",
      ],
      ["thickness", "number", "2", "Stroke thickness in pixels."],
    ],
    keywords: ["spinner", "loading", "loader", "pending", "progress"],
  }),
  define({
    id: "banner",
    name: "Banner",
    category: "Feedback",
    description:
      "Page-level notice for persistent status updates or maintenance announcements.",
    importName: "Banner",
    code: snippet(
      "Banner",
      "banner",
      `    <Banner variant="info" dismissible>
      Scheduled maintenance on Sunday at 02:00 UTC.
    </Banner>`,
    ),
    props: [
      [
        "variant",
        '"info" | "success" | "warning" | "danger"',
        '"info"',
        "Semantic banner color.",
      ],
      ["dismissible", "boolean", "false", "Shows a dismiss button."],
      ["action", "ReactNode", "—", "Optional inline action."],
      ["sticky", "boolean", "false", "Pins banner to the top viewport edge."],
    ],
    keywords: ["banner", "announcement", "notice", "alert", "page"],
  }),
  define({
    id: "drawer",
    name: "Drawer",
    category: "Overlays",
    description:
      "Edge panel overlay for navigation, filters, details, and mobile bottom sheets.",
    importName: "Drawer",
    code: snippet(
      "Drawer",
      "drawer",
      `    <Drawer side="right">
      <Drawer.Trigger>Open filters</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>Filters</Drawer.Title>
      </Drawer.Content>
    </Drawer>`,
    ),
    props: [
      [
        "side",
        '"top" | "right" | "bottom" | "left"',
        '"right"',
        "Edge from which the drawer enters.",
      ],
      ["open", "boolean", "—", "Controlled open state."],
      [
        "onOpenChange",
        "(open: boolean) => void",
        "—",
        "Callback fired when open state changes.",
      ],
      [
        "size",
        '"sm" | "md" | "lg" | "full"',
        '"md"',
        "Drawer width or height.",
      ],
    ],
    keywords: ["drawer", "sheet", "bottom sheet", "sidebar", "panel"],
  }),
  define({
    id: "popover",
    name: "Popover",
    category: "Overlays",
    description:
      "Floating surface triggered by interaction for compact details or quick forms.",
    importName: "Popover",
    code: snippet(
      "Popover",
      "popover",
      `    <Popover>
      <Popover.Trigger>View profile</Popover.Trigger>
      <Popover.Content>Profile details</Popover.Content>
    </Popover>`,
    ),
    props: [
      ["open", "boolean", "—", "Controlled open state."],
      [
        "onOpenChange",
        "(open: boolean) => void",
        "—",
        "Callback fired when open state changes.",
      ],
      [
        "side",
        '"top" | "right" | "bottom" | "left"',
        '"bottom"',
        "Placement side relative to trigger.",
      ],
      [
        "align",
        '"start" | "center" | "end"',
        '"center"',
        "Alignment along the trigger.",
      ],
    ],
    keywords: ["popover", "floating", "quick action", "profile", "overlay"],
  }),
  define({
    id: "context-menu",
    name: "Context menu",
    category: "Overlays",
    description:
      "Right-click menu providing contextual actions on items or workspace areas.",
    importName: "ContextMenu",
    code: snippet(
      "ContextMenu",
      "context-menu",
      `    <ContextMenu>
      <ContextMenu.Trigger>Right-click this card</ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item>Duplicate</ContextMenu.Item>
        <ContextMenu.Item destructive>Delete</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu>`,
    ),
    props: [
      [
        "onOpenChange",
        "(open: boolean) => void",
        "—",
        "Callback fired when open state changes.",
      ],
      ["modal", "boolean", "true", "Blocks background interaction while open."],
      ["alignOffset", "number", "0", "Alignment offset in pixels."],
      ["collisionPadding", "number", "8", "Viewport edge padding in pixels."],
    ],
    keywords: ["context menu", "right click", "actions", "menu", "desktop"],
  }),
  define({
    id: "divider",
    name: "Divider",
    category: "Layout",
    description:
      "Horizontal or vertical rule separating related sections of content.",
    importName: "Divider",
    code: snippet(
      "Divider",
      "divider",
      `    <Divider label="or continue with" />`,
    ),
    props: [
      [
        "orientation",
        '"horizontal" | "vertical"',
        '"horizontal"',
        "Divider direction.",
      ],
      ["label", "ReactNode", "—", "Optional centered label."],
      ["variant", '"solid" | "dashed"', '"solid"', "Line style."],
      [
        "decorative",
        "boolean",
        "true",
        "Hides divider from screen readers.",
      ],
    ],
    keywords: ["divider", "separator", "line", "layout", "spacing"],
  }),
  define({
    id: "scroll-area",
    name: "Scroll area",
    category: "Layout",
    description:
      "Consistent scrollable container with styled scrollbars across browsers.",
    importName: "ScrollArea",
    code: snippet(
      "ScrollArea",
      "scroll-area",
      `    <ScrollArea maxHeight={320} className="rounded-xl border">
      <LongContent />
    </ScrollArea>`,
    ),
    props: [
      [
        "orientation",
        '"vertical" | "horizontal" | "both"',
        '"vertical"',
        "Scroll direction.",
      ],
      ["maxHeight", "string | number", "—", "Maximum container height."],
      ["scrollbarSize", '"sm" | "md"', '"sm"', "Custom scrollbar thickness."],
      [
        "type",
        '"auto" | "always" | "hover"',
        '"hover"',
        "Scrollbar visibility behavior.",
      ],
    ],
    keywords: ["scroll", "scrollbar", "overflow", "layout", "panel"],
  }),
  define({
    id: "stack",
    name: "Stack",
    category: "Layout",
    description:
      "Flex layout primitive arranging children vertically or horizontally with consistent gaps.",
    importName: "Stack",
    code: snippet(
      "Stack",
      "stack",
      `    <Stack direction="row" gap="md" align="center">
      <Avatar fallback="AX" />
      <span>Alex Morgan</span>
    </Stack>`,
    ),
    props: [
      ["direction", '"row" | "column"', '"column"', "Axis direction."],
      [
        "gap",
        '"xs" | "sm" | "md" | "lg" | "xl"',
        '"md"',
        "Spacing between children.",
      ],
      ["align", 'CSSProperties["alignItems"]', "—", "Cross-axis alignment."],
      [
        "justify",
        'CSSProperties["justifyContent"]',
        "—",
        "Main-axis alignment.",
      ],
    ],
    keywords: ["stack", "flex", "layout", "spacing", "primitive"],
  }),
  define({
    id: "grid",
    name: "Grid",
    category: "Layout",
    description:
      "Responsive CSS Grid wrapper for arranging content into columns and rows.",
    importName: "Grid",
    code: snippet(
      "Grid",
      "grid",
      `    <Grid columns={{ base: 1, md: 2, lg: 3 }} gap="lg">
      <Card>Analytics</Card>
      <Card>Customers</Card>
      <Card>Revenue</Card>
    </Grid>`,
    ),
    props: [
      [
        "columns",
        "number | ResponsiveValue",
        "1",
        "Column count per breakpoint.",
      ],
      ["gap", "string | number", '"md"', "Gap between grid items."],
      ["minItemWidth", "string", "—", "Minimum track width for auto-fit."],
      [
        "align",
        '"start" | "center" | "end" | "stretch"',
        '"stretch"',
        "Vertical item alignment.",
      ],
    ],
    keywords: ["grid", "layout", "columns", "responsive", "primitive"],
  }),
  define({
    id: "app-shell",
    name: "App shell",
    category: "Layout",
    description:
      "Full application frame combining sidebar, header, main content, and mobile nav.",
    status: "Beta",
    importName: "AppShell",
    code: snippet(
      "AppShell",
      "app-shell",
      `    <AppShell
      sidebar={<Sidebar />}
      header={<AppBar title="Dashboard" />}
      mobileNav={<MobileNav />}
    >
      <PageContent />
    </AppShell>`,
    ),
    props: [
      ["sidebar", "ReactNode", "—", "Desktop sidebar navigation."],
      ["header", "ReactNode", "—", "Top app bar or header."],
      ["mobileNav", "ReactNode", "—", "Mobile bottom navigation."],
      ["maxWidth", "string", '"1440px"', "Maximum main content width."],
    ],
    keywords: ["app shell", "layout", "dashboard", "sidebar", "application"],
  }),
  define({
    id: "accent-switcher",
    name: "Accent switcher",
    category: "Theme",
    description:
      "Global accent color picker with accessible presets, persistence, and dark mode support.",
    importName: "AccentSwitcher",
    code: snippet(
      "AccentSwitcher",
      "accent-switcher",
      `    <AccentSwitcher
      defaultValue="blue"
      showLabels
      onValueChange={(accent) => console.log(accent)}
    />`,
    ),
    props: [
      [
        "value",
        '"blue" | "violet" | "emerald" | "rose" | "orange"',
        "—",
        "Controlled accent value.",
      ],
      [
        "defaultValue",
        "Accent",
        '"blue"',
        "Initial uncontrolled accent.",
      ],
      [
        "onValueChange",
        "(accent: Accent) => void",
        "—",
        "Callback fired when the accent changes.",
      ],
      [
        "showLabels",
        "boolean",
        "false",
        "Displays preset names below swatches.",
      ],
    ],
    keywords: [
      "theme",
      "accent",
      "color",
      "personalization",
      "dark mode",
      "branding",
    ],
  }),
];
