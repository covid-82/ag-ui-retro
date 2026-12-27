export type RetroCategory =
  | "Blocks"
  | "Chrome"
  | "Actions"
  | "Forms"
  | "SaaS & Data"
  | "Mobile & Nav"
  | "Overlays & Feedback";

export interface PropRow {
  id: string;
  name: string;
  type: string;
  defaultVal: string;
  desc: string;
}

export interface RetroCatalogItem {
  id: string;
  name: string;
  category: RetroCategory;
  summary: string;
  exports: string;
  code: string;
  props: PropRow[];
}

export const categories: RetroCategory[] = [
  "Blocks",
  "Chrome",
  "Actions",
  "Forms",
  "SaaS & Data",
  "Mobile & Nav",
  "Overlays & Feedback",
];

const p = (rows: [string, string, string, string][]): PropRow[] =>
  rows.map(([name, type, defaultVal, desc]) => ({
    id: name,
    name,
    type,
    defaultVal,
    desc,
  }));

export const catalog: RetroCatalogItem[] = [
  {
    id: "retro-shell",
    name: "RetroShell",
    category: "Chrome",
    summary: "Double-bordered outer application window (4px double #bae6fd) with deep ocean drop shadow.",
    exports: "RetroShell",
    code: `import { RetroShell } from "@covid-82/ag-ui-retro";\n\n<RetroShell className="mx-auto max-w-[1040px]">\n  <div className="p-4">App content</div>\n</RetroShell>`,
    props: p([
      ["className", "string", "—", "Additional layout utility classes."],
      ["children", "ReactNode", "—", "Application header, ticker, nav, and pages."],
    ]),
  },
  {
    id: "retro-box",
    name: "RetroBox",
    category: "Chrome",
    summary: "Ridge-framed panel with glossy blue titlebar, optional icon, right slot, and yellow/green window dots.",
    exports: "RetroBox",
    code: `import { AmberBadge, RetroBox } from "@covid-82/ag-ui-retro";\n\n<RetroBox title="System Status" right={<AmberBadge>ONLINE</AmberBadge>}>\n  Window body content.\n</RetroBox>`,
    props: p([
      ["title", "ReactNode", "—", "Title displayed in the glossy header bar."],
      ["icon", "ReactNode", "—", "Optional icon left of the title."],
      ["right", "ReactNode", "—", "Optional badge or action slot."],
      ["showWindowDots", "boolean", "true", "Shows the yellow and green window dots."],
    ]),
  },
  {
    id: "ticker-bar",
    name: "TickerBar",
    category: "Chrome",
    summary: "Amber glossy marquee ticker with NEWS badge, smooth scroll, hover pause, and Pause/Play button.",
    exports: "TickerBar",
    code: `import { TickerBar } from "@covid-82/ag-ui-retro";\n\n<TickerBar items={["v1.0.0 live", "Zero external font downloads", "Keyboard accessible"]} />`,
    props: p([
      ["items", "string[]", "—", "Messages scrolled inside the ticker."],
      ["badge", "string", '"NEWS"', "Leading red badge label."],
      ["pausable", "boolean", "true", "Renders the Pause/Play bevel button."],
    ]),
  },
  {
    id: "led-counter",
    name: "LedCounter",
    category: "Chrome",
    summary: "Dark inset digital hit counter (#00ff66 monospace) with accessible status output.",
    exports: "LedCounter",
    code: `import { LedCounter } from "@covid-82/ag-ui-retro";\n\n<LedCounter value={42819} digits={6} label="VISITORS" />`,
    props: p([
      ["value", "number | string", "—", "Numeric value displayed on the LED panel."],
      ["digits", "number", "6", "Zero-padded digit length."],
      ["label", "string", "—", "Optional label shown beside the counter."],
    ]),
  },
  {
    id: "cursor-trail",
    name: "CursorTrailToggle",
    category: "Chrome",
    summary: "Glossy ON/OFF toggle that renders a classic pointer trail on desktop while respecting reduced motion.",
    exports: "CursorTrailToggle",
    code: `import { CursorTrailToggle } from "@covid-82/ag-ui-retro";\n\n<CursorTrailToggle defaultEnabled />`,
    props: p([["defaultEnabled", "boolean", "true", "Initial cursor effect state."]]),
  },
  {
    id: "retro-divider",
    name: "RetroDivider",
    category: "Chrome",
    summary: "Classic double-etched horizontal rule for separating window sections.",
    exports: "RetroDivider",
    code: `import { RetroDivider } from "@covid-82/ag-ui-retro";\n\n<RetroDivider />`,
    props: p([["className", "string", "—", "Optional spacing classes."]]),
  },
  {
    id: "glossy-button",
    name: "GlossyButton",
    category: "Actions",
    summary: "3D metallic bevel button: silver default (amber gloss hover), blue primary, and red danger.",
    exports: "GlossyButton, GlossyIconButton",
    code: `import { GlossyButton } from "@covid-82/ag-ui-retro";\n\n<div className="flex gap-2">\n  <GlossyButton variant="primary">Launch</GlossyButton>\n  <GlossyButton>Silver</GlossyButton>\n  <GlossyButton variant="danger">Delete</GlossyButton>\n</div>`,
    props: p([
      ["variant", '"default" | "primary" | "danger"', '"default"', "Glossy button finish."],
      ["size", '"sm" | "md" | "lg"', '"md"', "Button size and padding."],
      ["type", '"button" | "submit" | "reset"', '"button"', "Defaults to button for form safety."],
    ]),
  },
  {
    id: "badges-chips",
    name: "Badges & Chips",
    category: "Actions",
    summary: "AmberBadge, PinBadge, and removable RetroChip tokens in sky, amber, indigo, emerald, and slate.",
    exports: "AmberBadge, PinBadge, RetroChip",
    code: `import { AmberBadge, PinBadge, RetroChip } from "@covid-82/ag-ui-retro";\n\n<div className="flex flex-wrap gap-2">\n  <AmberBadge>ONLINE</AmberBadge>\n  <PinBadge />\n  <RetroChip tone="sky">React</RetroChip>\n</div>`,
    props: p([
      ["tone", '"sky" | "amber" | "indigo" | "emerald" | "slate"', '"sky"', "RetroChip color palette."],
      ["onRemove", "() => void", "—", "Shows the remove button on RetroChip."],
      ["label", "string", '"PIN"', "Text label for PinBadge."],
    ]),
  },
  {
    id: "retro-inputs",
    name: "Input, Textarea & Select",
    category: "Forms",
    summary: "Inset bevel form controls styled for login screens, SaaS CRUD modals, and guestbooks.",
    exports: "RetroInput, RetroTextarea, RetroSelect",
    code: `import { RetroInput, RetroSelect, RetroTextarea } from "@covid-82/ag-ui-retro";\n\n<RetroInput placeholder="Email address" />\n<RetroSelect defaultValue="pro"><option value="pro">Pro</option></RetroSelect>\n<RetroTextarea rows={3} placeholder="Write a message..." />`,
    props: p([
      ["className", "string", "—", "Extra Tailwind classes."],
      ["...props", "HTML attributes", "—", "Standard input/textarea/select props."],
    ]),
  },
  {
    id: "selection-controls",
    name: "Checkbox, Radio & Switch",
    category: "Forms",
    summary: "Accessible retro selection controls with native inputs and an inset beveled toggle switch.",
    exports: "RetroCheckbox, RetroRadio, RetroSwitch",
    code: `import { RetroCheckbox, RetroRadio, RetroSwitch } from "@covid-82/ag-ui-retro";\n\n<RetroCheckbox label="Remember me" checked />\n<RetroRadio name="plan" value="pro" label="Pro Plan" checked />\n<RetroSwitch label="Alerts" checked onChange={setAlerts} />`,
    props: p([
      ["label", "ReactNode", "—", "Clickable accessible label."],
      ["checked", "boolean", "—", "Controlled checked state."],
      ["onChange", "function", "—", "Change handler callback."],
    ]),
  },
  {
    id: "number-input",
    name: "RetroNumberInput",
    category: "Forms",
    summary: "Numeric stepper with glossy minus/plus buttons and inset monospace readout.",
    exports: "RetroNumberInput",
    code: `import { RetroNumberInput } from "@covid-82/ag-ui-retro";\n\n<RetroNumberInput label="Qty" value={qty} onChange={setQty} min={1} max={20} />`,
    props: p([
      ["value", "number", "—", "Current numeric value."],
      ["onChange", "(value: number) => void", "—", "Fired on decrement or increment."],
      ["min / max", "number", "0 / 999", "Allowed value bounds."],
    ]),
  },
  {
    id: "file-upload",
    name: "RetroFileUpload",
    category: "Forms",
    summary: "Cream dashed dropzone with glossy file picker button and selected filenames list.",
    exports: "RetroFileUpload",
    code: `import { RetroFileUpload } from "@covid-82/ag-ui-retro";\n\n<RetroFileUpload accept="image/*,.pdf" multiple onFilesChange={handleFiles} />`,
    props: p([
      ["accept", "string", "—", "Accepted MIME types or extensions."],
      ["multiple", "boolean", "false", "Allows selecting multiple files."],
      ["onFilesChange", "(files: File[]) => void", "—", "Callback with selected File objects."],
    ]),
  },
  {
    id: "cream-card",
    name: "CreamCard",
    category: "SaaS & Data",
    summary: "Warm #fffdf0 card with 1.5px dashed #c9b458 border that turns ocean blue on hover.",
    exports: "CreamCard",
    code: `import { CreamCard } from "@covid-82/ag-ui-retro";\n\n<CreamCard>\n  <h3>Featured Module</h3>\n  <p>Warm tactile surface for highlights.</p>\n</CreamCard>`,
    props: p([
      ["className", "string", "—", "Optional layout utility classes."],
      ["children", "ReactNode", "—", "Card content."],
    ]),
  },
  {
    id: "stat-card",
    name: "RetroStatCard",
    category: "SaaS & Data",
    summary: "KPI summary card with monospace readout and semantic delta chip for SaaS dashboards.",
    exports: "RetroStatCard",
    code: `import { RetroStatCard } from "@covid-82/ag-ui-retro";\n\n<RetroStatCard label="MRR" value="$12,480" delta="+14%" tone="up" />`,
    props: p([
      ["label", "string", "—", "Metric label."],
      ["value", "ReactNode", "—", "Primary metric value."],
      ["delta", "string", "—", "Trend badge text."],
      ["tone", '"up" | "down" | "neutral"', '"neutral"', "Badge semantic tone."],
    ]),
  },
  {
    id: "retro-table",
    name: "RetroTable",
    category: "SaaS & Data",
    summary: "Responsive data table with glossy blue header, zebra rows, and sky-blue row hover.",
    exports: "RetroTable",
    code: `import { RetroTable } from "@covid-82/ag-ui-retro";\n\n<RetroTable\n  columns={[{ key: "name", header: "User" }, { key: "role", header: "Role" }]}\n  data={[{ id: 1, name: "Alex", role: "Admin" }]}\n/>`,
    props: p([
      ["columns", "RetroTableColumn<T>[]", "—", "Column definitions and custom renderers."],
      ["data", "T[]", "—", "Array of records with unique id."],
    ]),
  },
  {
    id: "pagination",
    name: "RetroPagination",
    category: "SaaS & Data",
    summary: "Bevel pagination buttons with active blue gloss indicator and disabled edge states.",
    exports: "RetroPagination",
    code: `import { RetroPagination } from "@covid-82/ag-ui-retro";\n\n<RetroPagination page={page} totalPages={5} onPageChange={setPage} />`,
    props: p([
      ["page", "number", "—", "Current 1-based page."],
      ["totalPages", "number", "—", "Total page count."],
      ["onPageChange", "(page: number) => void", "—", "Fired when page button is clicked."],
    ]),
  },
  {
    id: "bar-chart",
    name: "RetroBarChart",
    category: "SaaS & Data",
    summary: "Pure CSS glossy bar chart inside an inset cream frame — zero chart library overhead.",
    exports: "RetroBarChart",
    code: `import { RetroBarChart } from "@covid-82/ag-ui-retro";\n\n<RetroBarChart data={[{ label: "Mon", value: 42 }, { label: "Tue", value: 78 }]} />`,
    props: p([["data", "{ label: string; value: number }[]", "—", "Bar items and numeric values."]]),
  },
  {
    id: "timeline",
    name: "RetroTimeline",
    category: "SaaS & Data",
    summary: "Dashed amber vertical timeline for order tracking, deployment logs, and activity feeds.",
    exports: "RetroTimeline",
    code: `import { RetroTimeline } from "@covid-82/ag-ui-retro";\n\n<RetroTimeline items={[{ time: "09:12", title: "Build passed" }]} />`,
    props: p([["items", "{ time; title; detail? }[]", "—", "Ordered event entries."]]),
  },
  {
    id: "avatar",
    name: "RetroAvatar",
    category: "SaaS & Data",
    summary: "Square beveled user avatar with lazy image loading, initials fallback, and LED presence dot.",
    exports: "RetroAvatar, RetroAvatarGroup",
    code: `import { RetroAvatar, RetroAvatarGroup } from "@covid-82/ag-ui-retro";\n\n<RetroAvatarGroup>\n  <RetroAvatar initials="AX" status="online" />\n  <RetroAvatar initials="MK" status="offline" />\n</RetroAvatarGroup>`,
    props: p([
      ["initials", "string", "—", "Fallback text when no image src is given."],
      ["src", "string", "—", "Optional avatar image URL."],
      ["status", '"online" | "offline"', "—", "LED status indicator dot."],
    ]),
  },
  {
    id: "retro-image",
    name: "RetroImage",
    category: "SaaS & Data",
    summary: "Performance-ready image wrapper with lazy loading, async decoding, aspect-ratio anti-CLS, and fallback state.",
    exports: "RetroImage",
    code: `import { RetroImage } from "@covid-82/ag-ui-retro";\n\n<RetroImage src="/og-image.svg" alt="Preview" aspect="16 / 9" caption="Optimized lazy image" />`,
    props: p([
      ["src", "string", "—", "Image source URL."],
      ["alt", "string", "—", "Required alternative text."],
      ["aspect", "string", '"16 / 9"', "CSS aspect-ratio to prevent CLS."],
      ["caption", "string", "—", "Optional caption below the frame."],
    ]),
  },
  {
    id: "code-block",
    name: "RetroCodeBlock",
    category: "SaaS & Data",
    summary: "Dark phosphor terminal code block (#0a0f0d / #00ff66) with glossy Copy button.",
    exports: "RetroCodeBlock",
    code: `import { RetroCodeBlock } from "@covid-82/ag-ui-retro";\n\n<RetroCodeBlock title="Terminal" code="npm install @covid-82/ag-ui-retro" />`,
    props: p([
      ["code", "string", "—", "Code snippet string."],
      ["title", "string", '"CODE"', "Glossy bar header title."],
    ]),
  },
  {
    id: "nav-pill",
    name: "NavPill",
    category: "Mobile & Nav",
    summary: "Bevel pill navigation button used in wrap-center horizontal nav bars without hamburger drawers.",
    exports: "NavPill",
    code: `import { NavPill } from "@covid-82/ag-ui-retro";\n\n<div className="flex flex-wrap gap-2">\n  <NavPill active>Home</NavPill>\n  <NavPill>Docs</NavPill>\n</div>`,
    props: p([["active", "boolean", "false", "Applies blue gloss active state and aria-current=page."]]),
  },
  {
    id: "bottom-nav",
    name: "RetroBottomNav",
    category: "Mobile & Nav",
    summary: "Touch-friendly bottom tab bar for mobile web apps with glossy beveled tabs.",
    exports: "RetroBottomNav",
    code: `import { RetroBottomNav } from "@covid-82/ag-ui-retro";\n\n<RetroBottomNav items={[{ value: "home", label: "Home" }]} activeValue="home" onValueChange={setTab} />`,
    props: p([
      ["items", "{ value; label; icon? }[]", "—", "Navigation items."],
      ["activeValue", "string", "—", "Active tab value."],
      ["onValueChange", "(value: string) => void", "—", "Tab switch handler."],
    ]),
  },
  {
    id: "breadcrumb",
    name: "RetroBreadcrumb",
    category: "Mobile & Nav",
    summary: "Accessible breadcrumb trail for nested dashboard and docs routes.",
    exports: "RetroBreadcrumb",
    code: `import { RetroBreadcrumb } from "@covid-82/ag-ui-retro";\n\n<RetroBreadcrumb items={[{ label: "Home", onClick: goHome }, { label: "Buttons" }]} />`,
    props: p([["items", "{ label; onClick? }[]", "—", "Breadcrumb link items."]]),
  },
  {
    id: "stepper",
    name: "RetroStepper",
    category: "Mobile & Nav",
    summary: "Multi-step onboarding and checkout indicator with glossy active step badges.",
    exports: "RetroStepper",
    code: `import { RetroStepper } from "@covid-82/ag-ui-retro";\n\n<RetroStepper steps={["Account", "Billing", "Launch"]} activeStep={1} />`,
    props: p([
      ["steps", "string[]", "—", "Step labels."],
      ["activeStep", "number", "—", "Zero-based active step index."],
    ]),
  },
  {
    id: "retro-tabs",
    name: "RetroTabs",
    category: "Mobile & Nav",
    summary: "Keyboard-navigable Web 2.0 tab bar (ArrowLeft/ArrowRight/Home/End) paired with a RetroBox panel.",
    exports: "RetroTabs",
    code: `import { RetroTabs } from "@covid-82/ag-ui-retro";\n\n<RetroTabs value={tab} onValueChange={setTab} items={[{ value: "a", label: "Info", content: <p>Hello</p> }]} />`,
    props: p([
      ["items", "RetroTabItem[]", "—", "Tab definitions and panel content."],
      ["value", "string", "—", "Active tab value."],
      ["onValueChange", "(value: string) => void", "—", "Fired on tab selection."],
    ]),
  },
  {
    id: "accordion",
    name: "RetroAccordion",
    category: "Mobile & Nav",
    summary: "Expandable window bars for FAQs, filter panels, and compact mobile settings.",
    exports: "RetroAccordion",
    code: `import { RetroAccordion } from "@covid-82/ag-ui-retro";\n\n<RetroAccordion items={[{ id: "1", title: "How to install?", content: "Use GitHub Packages." }]} />`,
    props: p([["items", "{ id; title; content }[]", "—", "Collapsible accordion items."]]),
  },
  {
    id: "overlays-feedback",
    name: "Dialog, Drawer, Alert & Progress",
    category: "Overlays & Feedback",
    summary: "Escape-dismissible modal window, slide drawer, semantic notice box, striped progress bar, spinner, and toast.",
    exports: "RetroDialog, RetroDrawer, RetroAlert, RetroProgress, RetroSpinner, RetroToast",
    code: `import { RetroAlert, RetroProgress, RetroSpinner } from "@covid-82/ag-ui-retro";\n\n<RetroAlert tone="success" title="Saved">Settings updated.</RetroAlert>\n<RetroProgress value={72} label="Build progress" />\n<RetroSpinner label="Syncing..." />`,
    props: p([
      ["open / onClose", "boolean / () => void", "—", "Controls RetroDialog and RetroDrawer visibility."],
      ["tone", '"info" | "success" | "warning" | "danger"', '"info"', "Semantic color for RetroAlert."],
      ["value / max", "number", "0 / 100", "Completion values for RetroProgress."],
    ]),
  },
  {
    id: "retro-header",
    name: "RetroHeader",
    category: "Blocks",
    summary: "Glossy top header with brand slot, pill navigation bar, actions, and responsive mobile menu.",
    exports: "RetroHeader",
    code: `import { GlossyButton, RetroHeader } from "@covid-82/ag-ui-retro";\n\n<RetroHeader\n  brand={<span className="font-extrabold">MyApp</span>}\n  items={[{ label: "Home", active: true }, { label: "Docs" }]}\n  actions={<GlossyButton size="sm" variant="primary">Sign In</GlossyButton>}\n/>`,
    props: p([
      ["brand", "ReactNode", "—", "Logo or site name shown on the left."],
      ["items", "RetroNavItem[]", "[]", "Primary navigation links or buttons."],
      ["actions", "ReactNode", "—", "Optional action buttons on the right."],
    ]),
  },
  {
    id: "retro-hero",
    name: "RetroHero",
    category: "Blocks",
    summary: "Aqua Gloss landing hero with Golden Ratio split for headline, copy, CTAs, and preview media.",
    exports: "RetroHero",
    code: `import { AmberBadge, GlossyButton, RetroHero } from "@covid-82/ag-ui-retro";\n\n<RetroHero\n  badge={<AmberBadge>v1.1.0</AmberBadge>}\n  title="Classic Web 2.0 UI for React"\n  description="Zero external fonts, keyboard friendly."\n  actions={<GlossyButton variant="primary">Get Started</GlossyButton>}\n/>`,
    props: p([
      ["badge", "ReactNode", "—", "Optional eyebrow or version badge."],
      ["title", "ReactNode", "—", "Primary H1 headline."],
      ["description", "ReactNode", "—", "Supporting lead text."],
      ["actions", "ReactNode", "—", "Primary and secondary CTA buttons."],
      ["media", "ReactNode", "—", "Optional screenshot or preview panel."],
    ]),
  },
  {
    id: "retro-footer",
    name: "RetroFooter & 88×31 Badges",
    category: "Blocks",
    summary: "Classic multi-column footer or dark Web 2.0 double-border footer with 88×31 micro badges.",
    exports: "RetroFooter, RetroBadge88x31",
    code: `import { RetroBadge88x31, RetroFooter } from "@covid-82/ag-ui-retro";\n\n<RetroFooter\n  variant="dark"\n  copyright="© 2026 MySite"\n  badges={<RetroBadge88x31 prefix="W3C" topText="VALID" bottomText="HTML5" />}\n  tagline="Optimized for modern browsers • Fully responsive"\n/>`,
    props: p([
      ["variant", '"classic" | "dark"', '"classic"', "Switches between multi-column and dark badge footer."],
      ["badges", "ReactNode", "—", "88×31 micro badge slot shown in dark variant."],
      ["tagline", "ReactNode", "—", "Bottom tagline shown in dark variant."],
      ["copyright", "ReactNode", "—", "Copyright notice."],
    ]),
  },
  {
    id: "retro-sidebar",
    name: "RetroSidebar",
    category: "Blocks",
    summary: "Grouped desktop sidebar drawer for SaaS admin panels with active states and optional footer.",
    exports: "RetroSidebar",
    code: `import { RetroSidebar } from "@covid-82/ag-ui-retro";\n\n<RetroSidebar\n  header="Admin Panel"\n  groups={[{ label: "Menu", items: [{ label: "Overview", active: true }] }]}\n/>`,
    props: p([
      ["header", "ReactNode", "—", "Top glossy bar header content."],
      ["groups", "RetroSidebarGroup[]", "—", "Labeled groups of navigation items."],
      ["footer", "ReactNode", "—", "Optional bottom profile or action slot."],
    ]),
  },
  {
    id: "empty-skeleton-search",
    name: "EmptyState, Skeleton & Search",
    category: "SaaS & Data",
    summary: "Dashed empty state panel, pulsing loading skeleton, and search input with clear button.",
    exports: "RetroEmptyState, RetroSkeleton, RetroSearchInput",
    code: `import { RetroEmptyState, RetroSearchInput, RetroSkeleton } from "@covid-82/ag-ui-retro";\n\n<RetroSearchInput value={q} onChange={setQ} />\n<RetroSkeleton className="h-5" />\n<RetroEmptyState title="No items" description="Try another filter." />`,
    props: p([
      ["title / description", "string", "—", "Copy shown inside RetroEmptyState."],
      ["value / onChange", "string / (v: string) => void", "—", "Controlled value for RetroSearchInput."],
      ["label", "string", '"Loading"', "Accessible status label for RetroSkeleton."],
    ]),
  },
  {
    id: "dropdown-tooltip",
    name: "DropdownMenu & Tooltip",
    category: "Overlays & Feedback",
    summary: "Escape-dismissible action menu for toolbars/tables and accessible hover/focus tooltip.",
    exports: "RetroDropdownMenu, RetroTooltip",
    code: `import { GlossyButton, RetroDropdownMenu, RetroTooltip } from "@covid-82/ag-ui-retro";\n\n<RetroDropdownMenu label="Actions" items={[{ label: "Edit", onSelect: () => {} }]} />\n<RetroTooltip content="Save draft"><GlossyButton size="sm">Save</GlossyButton></RetroTooltip>`,
    props: p([
      ["items", "RetroDropdownItem[]", "—", "Menu actions with optional danger tone."],
      ["align", '"left" | "right"', '"right"', "Dropdown alignment relative to trigger."],
      ["content", "string", "—", "Tooltip text displayed on hover or focus."],
    ]),
  },
];
