import type { ComponentDefinition } from "./types";

export const utilityComponents: ComponentDefinition[] = [
  {
    id: "tree-view",
    name: "Tree View",
    category: "Navigation",
    description:
      "Hierarchical navigation for file folders, product categories, or org charts.",
    status: "Beta",
    version: "1.0.0",
    importName: "TreeView",
    code: `// Copy-paste pattern
import { TreeView } from "@/components/ui/tree-view";

export function Example() {
  return (
    <TreeView
      items={[
        { id: "src", label: "src", children: [{ id: "app", label: "App.tsx" }] },
        { id: "pkg", label: "package.json" },
      ]}
      defaultExpanded={["src"]}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "TreeNode[]",
        defaultValue: "[]",
        description: "Nested tree node data structure.",
      },
      {
        name: "defaultExpanded",
        type: "string[]",
        defaultValue: "[]",
        description: "Node IDs expanded on initial render.",
      },
      {
        name: "selectable",
        type: "boolean",
        defaultValue: "true",
        description: "Enables checkbox selection per node.",
      },
    ],
    keywords: ["tree", "folder", "hierarchy", "file explorer", "navigation"],
  },
  {
    id: "diff-viewer",
    name: "Diff Viewer",
    category: "Data display",
    description:
      "Displays code or config changes in side-by-side or unified views.",
    status: "Beta",
    version: "1.0.0",
    importName: "DiffViewer",
    code: `// Copy-paste pattern
import { DiffViewer } from "@/components/ui/diff-viewer";

export function Example() {
  return (
    <DiffViewer
      filename="tokens.css"
      oldValue="accent: #2563eb;"
      newValue="accent: #1d4ed8;"
    />
  );
}`,
    props: [
      {
        name: "filename",
        type: "string",
        defaultValue: "—",
        description: "Filename shown in the diff header.",
      },
      {
        name: "oldValue",
        type: "string",
        defaultValue: '""',
        description: "Original text before changes.",
      },
      {
        name: "newValue",
        type: "string",
        defaultValue: '""',
        description: "Updated text after changes.",
      },
    ],
    keywords: ["diff", "code", "changes", "git", "comparison"],
  },
  {
    id: "kbd",
    name: "Kbd",
    category: "Utilities",
    description:
      "Semantic keyboard key badge for documenting shortcuts.",
    status: "Stable",
    version: "1.0.0",
    importName: "Kbd",
    code: `// Copy-paste pattern
import { Kbd } from "@/components/ui/kbd";

export function Example() {
  return (
    <div className="flex items-center gap-1">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
    </div>
  );
}`,
    props: [
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        description: "Key label to render.",
      },
    ],
    keywords: ["kbd", "keyboard", "shortcut", "hotkey", "key"],
  },
  {
    id: "visually-hidden",
    name: "Visually Hidden",
    category: "Utilities",
    description:
      "Hides content visually while keeping it accessible to screen readers.",
    status: "Stable",
    version: "1.0.0",
    importName: "VisuallyHidden",
    code: `import { VisuallyHidden } from "@covid-82/ag-ui-retro";
import { Trash2 } from "lucide-react";

export function Example() {
  return (
    <button type="button">
      <Trash2 size={16} aria-hidden="true" />
      <VisuallyHidden>Delete item</VisuallyHidden>
    </button>
  );
}`,
    props: [
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        description: "Screen-reader-only text content.",
      },
    ],
    keywords: ["sr-only", "screen reader", "a11y", "accessibility", "hidden"],
  },
  {
    id: "skip-link",
    name: "Skip Link",
    category: "Utilities",
    description:
      "Jump link to the main landmark that appears on initial Tab focus.",
    status: "Stable",
    version: "1.0.0",
    importName: "SkipLink",
    code: `import { SkipLink } from "@covid-82/ag-ui-retro";

export function Example() {
  return <SkipLink targetId="main-content" />;
}`,
    props: [
      {
        name: "targetId",
        type: "string",
        defaultValue: '"main-content"',
        description: "Target landmark element ID.",
      },
      {
        name: "label",
        type: "string",
        defaultValue: '"Skip to main content"',
        description: "Link text shown when focused.",
      },
    ],
    keywords: ["skip", "a11y", "keyboard", "navigation", "landmark"],
  },
];
