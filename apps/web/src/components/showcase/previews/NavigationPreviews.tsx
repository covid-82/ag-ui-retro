import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  File,
  Folder,
  Home,
  Inbox,
  LayoutDashboard,
  PanelLeft,
  Plus,
  Search,
  Settings,
  X,
} from "lucide-react";
import { cn } from "../../../utils/cn";
import { Frame, ActionButton } from "./shared";

export function BreadcrumbPreview({ detailed }: { detailed?: boolean }) {
  const items = ["Home", "Projects", "Website", "Settings"];
  return (
    <Frame detailed={detailed} className="items-center">
      <nav aria-label="Breadcrumb" className="flex items-center justify-center">
        <ol className="flex flex-wrap items-center justify-center gap-1.5 text-[11px]">
          {items.slice(0, detailed ? 4 : 3).map((item, index, array) => (
            <li key={item} className="flex items-center gap-1.5">
              <span
                className={cn(
                  index === array.length - 1
                    ? "font-semibold text-[var(--ink)]"
                    : "text-[var(--muted)] hover:text-[var(--ink)]",
                )}
              >
                {item}
              </span>
              {index < array.length - 1 && (
                <ChevronRight className="h-3 w-3 text-[var(--muted)]" />
              )}
            </li>
          ))}
        </ol>
      </nav>
      {detailed && (
        <div className="mx-auto mt-6 flex max-w-xs items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3 text-[10px] text-[var(--muted)]">
          <Home className="h-3.5 w-3.5" />
          <span>Home</span>
          <ChevronRight className="h-3 w-3" />
          <span>…</span>
          <ChevronRight className="h-3 w-3" />
          <span className="font-semibold text-[var(--ink)]">Settings</span>
        </div>
      )}
    </Frame>
  );
}

export function SidebarPreview({ detailed }: { detailed?: boolean }) {
  const [active, setActive] = useState("Dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const items = [
    { label: "Dashboard", icon: LayoutDashboard },
    { label: "Inbox", icon: Inbox },
    { label: "Projects", icon: Folder },
    { label: "Settings", icon: Settings },
  ];
  return (
    <Frame detailed={detailed} className="items-center">
      <div
        className={cn(
          "mx-auto flex overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm",
          detailed ? "h-[240px] max-w-[390px]" : "h-[150px] max-w-[280px]",
        )}
      >
        <div
          className={cn(
            "flex flex-col border-r border-[var(--line)] bg-[var(--page)] p-2 transition-all",
            collapsed ? "w-12" : detailed ? "w-36" : "w-24",
          )}
        >
          <div className="mb-3 flex items-center justify-between px-1.5 py-1">
            {!collapsed && (
              <span className="text-[10px] font-extrabold">AG UI</span>
            )}
            <button type="button"
              onClick={() => setCollapsed((current) => !current)}
              aria-label="Toggle sidebar"
              className="text-[var(--muted)]"
            >
              <PanelLeft className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="space-y-1">
            {items.slice(0, detailed ? 4 : 3).map((item) => {
              const Icon = item.icon;
              return (
                <button type="button"
                  key={item.label}
                  onClick={() => setActive(item.label)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-[9px] font-semibold",
                    active === item.label
                      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "text-[var(--muted)] hover:bg-[var(--surface-subtle)]",
                  )}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {!collapsed && item.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex-1 p-4">
          <p className="text-[9px] text-[var(--muted)]">Workspace</p>
          <p className="mt-1 text-xs font-bold">{active}</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="h-14 rounded-xl bg-[var(--surface-subtle)]" />
            <div className="h-14 rounded-xl bg-[var(--accent-soft)]" />
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function AppBarPreview({ detailed }: { detailed?: boolean }) {
  const [searching, setSearching] = useState(false);
  return (
    <Frame detailed={detailed} className="items-center">
      <div
        className={cn(
          "mx-auto overflow-hidden rounded-[24px] border border-[var(--line)] bg-[var(--surface)] shadow-sm",
          detailed ? "max-w-[290px]" : "max-w-[250px]",
        )}
      >
        <div className="flex h-14 items-center gap-3 border-b border-[var(--line)] px-3">
          <button type="button" className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[var(--surface-subtle)]">
            <ArrowLeft className="h-4 w-4" />
          </button>
          {searching ? (
            <input
              autoFocus
              placeholder="Search messages..."
              className="min-w-0 flex-1 bg-transparent text-xs outline-none"
            />
          ) : (
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold">Inbox</p>
              {detailed && (
                <p className="mt-0.5 text-[8px] text-[var(--muted)]">
                  12 new messages
                </p>
              )}
            </div>
          )}
          <button type="button"
            onClick={() => setSearching((current) => !current)}
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[var(--surface-subtle)]"
            aria-label="Toggle search"
          >
            {searching ? (
              <X className="h-4 w-4" />
            ) : (
              <Search className="h-4 w-4" />
            )}
          </button>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-[9px] font-bold text-violet-700">
            AN
          </span>
        </div>
        <div
          className={cn(
            "space-y-2 bg-[var(--page)] p-3",
            detailed ? "h-40" : "h-20",
          )}
        >
          {["Product updates", "Design feedback"].map((title) => (
            <div
              key={title}
              className="flex items-center gap-3 rounded-xl bg-[var(--surface)] p-2.5"
            >
              <span className="h-7 w-7 rounded-full bg-[var(--accent-soft)]" />
              <div className="flex-1">
                <p className="text-[9px] font-bold">{title}</p>
                <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-[var(--surface-subtle)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function StepperPreview({ detailed }: { detailed?: boolean }) {
  const [step, setStep] = useState(1);
  const steps = ["Account", "Profile", "Review"];
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="mx-auto max-w-md">
        <div className="flex items-start">
          {steps.map((label, index) => (
            <div key={label} className="flex flex-1 items-start last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <span
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border text-[10px] font-bold",
                    index < step
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]"
                      : index === step
                        ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]",
                  )}
                >
                  {index < step ? <Check className="h-3.5 w-3.5" /> : index + 1}
                </span>
                {(detailed || index === step) && (
                  <span className="text-[9px] font-semibold">{label}</span>
                )}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    "mx-2 mt-4 h-px flex-1",
                    index < step ? "bg-[var(--accent)]" : "bg-[var(--line)]",
                  )}
                />
              )}
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-center gap-2">
          <ActionButton
            onClick={() => setStep((current) => Math.max(0, current - 1))}
          >
            Back
          </ActionButton>
          <ActionButton
            onClick={() => setStep((current) => Math.min(3, current + 1))}
            className="bg-[var(--ink)] text-[var(--surface)]"
          >
            {step === 3 ? "Completed" : "Continue"}
            {step < 3 && <ArrowRight className="h-3.5 w-3.5" />}
          </ActionButton>
        </div>
      </div>
    </Frame>
  );
}

export function CommandMenuPreview({ detailed }: { detailed?: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const commands = [
    { label: "Go to dashboard", icon: LayoutDashboard, group: "Navigation" },
    { label: "Search projects", icon: Search, group: "Navigation" },
    { label: "Create new project", icon: Plus, group: "Actions" },
    { label: "Open settings", icon: Settings, group: "Actions" },
    { label: "View inbox", icon: Inbox, group: "Navigation" },
  ];
  const filtered = commands.filter((command) =>
    command.label.toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Frame detailed={detailed} className="items-center">
      <div className="relative flex justify-center">
        <ActionButton onClick={() => setOpen(true)} className="h-10 px-4">
          <Search className="h-3.5 w-3.5" />
          Type a command...
          <span className="ml-2 rounded border border-[var(--line)] px-1.5 py-0.5 font-mono text-[8px] text-[var(--muted)]">
            ⌘ K
          </span>
        </ActionButton>
        {open && (
          <div
            className="absolute left-1/2 top-12 z-30 w-[300px] -translate-x-1/2 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] shadow-2xl"
            onKeyDown={(event) => event.key === "Escape" && setOpen(false)}
          >
            <div className="flex h-11 items-center gap-2 border-b border-[var(--line)] px-3">
              <Search className="h-4 w-4 text-[var(--muted)]" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search commands..."
                className="min-w-0 flex-1 bg-transparent text-xs outline-none"
              />
              <button type="button" onClick={() => setOpen(false)}>
                <X className="h-3.5 w-3.5 text-[var(--muted)]" />
              </button>
            </div>
            <div
              className={cn(
                "overflow-y-auto p-1.5",
                detailed ? "max-h-48" : "max-h-32",
              )}
            >
              {filtered.map((command) => {
                const Icon = command.icon;
                return (
                  <button type="button"
                    key={command.label}
                    onClick={() => setOpen(false)}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[10px] hover:bg-[var(--surface-subtle)]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[var(--muted)]" />
                    {command.label}
                    <span className="ml-auto text-[8px] text-[var(--muted)]">
                      {command.group}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--surface-subtle)] px-3 py-2 text-[8px] text-[var(--muted)]">
              <span>↑↓ to navigate</span>
              <span>↵ to select · esc to close</span>
            </div>
          </div>
        )}
      </div>
    </Frame>
  );
}


export function TreeViewPreview({ detailed }: { detailed?: boolean }) {
  const [open, setOpen] = useState<string[]>(["src"]);
  const [checked, setChecked] = useState<string[]>(["app"]);
  const tree = [
    {
      id: "src",
      label: "src",
      icon: Folder,
      children: [
        {
          id: "app",
          label: "app",
          icon: Folder,
          children: [
            { id: "page.tsx", label: "page.tsx", icon: File },
            { id: "layout.tsx", label: "layout.tsx", icon: File },
          ],
        },
        { id: "components", label: "components", icon: Folder },
        { id: "lib", label: "lib", icon: Folder },
      ],
    },
    { id: "public", label: "public", icon: Folder },
    { id: "package.json", label: "package.json", icon: File },
  ];

  interface TreeItem {
    id: string;
    label: string;
    icon: typeof Folder;
    children?: TreeItem[];
  }

  function toggle(id: string) {
    setOpen((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }

  function renderNode(node: TreeItem, depth = 0) {
    const Icon = node.icon;
    const isOpen = open.includes(node.id);
    const hasChildren = Boolean(node.children && node.children.length > 0);
    const isChecked = checked.includes(node.id);
    return (
      <div key={node.id}>
        <div
          className="flex items-center gap-1.5 rounded-lg py-1.5 pr-2 transition hover:bg-[var(--surface-subtle)]"
          style={{ paddingLeft: depth * 14 }}
        >
          {hasChildren ? (
            <button
              type="button"
              onClick={() => toggle(node.id)}
              aria-label={`Toggle ${node.label}`}
              className="text-[var(--muted)]"
            >
              {isOpen ? (
                <ChevronDown className="h-3 w-3" />
              ) : (
                <ChevronRight className="h-3 w-3" />
              )}
            </button>
          ) : (
            <span className="w-3" />
          )}
          <button
            type="button"
            onClick={() =>
              setChecked((current) =>
                current.includes(node.id)
                  ? current.filter((item) => item !== node.id)
                  : [...current, node.id],
              )
            }
            aria-label={`Select ${node.label}`}
            className={cn(
              "flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded border",
              isChecked
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-contrast)]"
                : "border-[var(--line)] bg-[var(--surface)]",
            )}
          >
            {isChecked && <Check className="h-2.5 w-2.5" />}
          </button>
          <Icon className="h-3.5 w-3.5 shrink-0 text-[var(--muted)]" />
          <span className="truncate font-mono text-[11px]">{node.label}</span>
        </div>
        {hasChildren &&
          isOpen &&
          node.children?.map((child) => renderNode(child, depth + 1))}
      </div>
    );
  }

  return (
    <Frame detailed={detailed}>
      <div className="mx-auto max-w-sm rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3">
        {tree.map((node) => renderNode(node))}
      </div>
    </Frame>
  );
}
