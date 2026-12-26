export type ComponentId =
  | "button"
  | "text-field"
  | "selection"
  | "select"
  | "slider"
  | "card"
  | "badge"
  | "avatar"
  | "progress"
  | "skeleton"
  | "tabs"
  | "mobile-nav"
  | "dropdown"
  | "accordion"
  | "pagination"
  | "alert"
  | "dialog"
  | "tooltip"
  | "table"
  | "icon-button"
  | "link"
  | "toggle-group"
  | "textarea"
  | "combobox"
  | "multi-select"
  | "number-input"
  | "otp-input"
  | "file-upload"
  | "date-picker"
  | "time-picker"
  | "form"
  | "breadcrumb"
  | "sidebar"
  | "app-bar"
  | "stepper"
  | "command-menu"
  | "tree-view"
  | "chip"
  | "list"
  | "stat-card"
  | "timeline"
  | "calendar"
  | "rating"
  | "carousel"
  | "chart"
  | "diff-viewer"
  | "empty-state"
  | "spinner"
  | "banner"
  | "drawer"
  | "popover"
  | "context-menu"
  | "divider"
  | "scroll-area"
  | "stack"
  | "grid"
  | "app-shell"
  | "accent-switcher"
  | "kbd"
  | "visually-hidden"
  | "skip-link";

export const categories = [
  "Actions",
  "Forms",
  "Data display",
  "Feedback",
  "Navigation",
  "Overlays",
  "Layout",
  "Theme",
  "Utilities",
] as const;

export type ComponentCategory = (typeof categories)[number];

export interface PropDefinition {
  name: string;
  type: string;
  defaultValue: string;
  description: string;
}

export interface ComponentDefinition {
  id: ComponentId;
  name: string;
  category: ComponentCategory;
  description: string;
  status: "Stable" | "Beta";
  version: string;
  importName: string;
  code: string;
  props: PropDefinition[];
  keywords: string[];
}
