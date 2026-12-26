import { useMemo, useState } from "react";
import {
  Accessibility,
  ArrowRight,
  Check,
  ChevronRight,
  Code2,
  Eye,
  Keyboard,
  Menu,
  Monitor,
  RefreshCw,
  Search,
  Smartphone,
  X,
} from "lucide-react";
import { categories, components, getComponent } from "../data/catalog";
import { useEscapeKey } from "../hooks/useEscapeKey";
import { cn } from "../utils/cn";
import { CopyButton } from "../components/ui/Button";
import { CodeBlock } from "../components/ui/CodeBlock";
import { Badge } from "../components/ui/Surface";
import { ComponentPreview } from "../components/showcase/ComponentPreview";

interface ComponentsPageProps {
  id: string;
  navigate: (path: string) => void;
}

export function ComponentsPage({ id, navigate }: ComponentsPageProps) {
  const component = getComponent(id);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [refreshKey, setRefreshKey] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  useEscapeKey(sidebarOpen, () => setSidebarOpen(false));

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return components;
    return components.filter((item) =>
      [item.name, item.category, ...item.keywords]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  const currentIndex = components.findIndex((item) => item.id === component.id);
  const previous =
    components[(currentIndex - 1 + components.length) % components.length];
  const next = components[(currentIndex + 1) % components.length];

  function goTo(componentId: string) {
    navigate(`/components/${componentId}`);
    setSidebarOpen(false);
    setTab("preview");
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="p-4 pb-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter components..."
            className="h-9 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] pl-9 pr-8 text-xs outline-none transition placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
          />
          {query && (
            <button type="button"
              onClick={() => setQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--muted)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
      <nav
        className="flex-1 overflow-y-auto px-3 pb-8"
        aria-label="Component list"
      >
        <div className="mb-5 flex items-center justify-between px-2">
          <p className="text-xs font-semibold text-[var(--muted)]">
            Components
          </p>
          <span className="rounded-md bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-[9px] text-[var(--muted)]">
            {components.length}
          </span>
        </div>
        {categories.map((category) => {
          const items = filtered.filter((item) => item.category === category);
          if (!items.length) return null;
          return (
            <div key={category} className="mb-5">
              <p className="mb-1.5 px-2 text-[10px] font-semibold text-[var(--muted)]">
                {category}
              </p>
              <div className="space-y-0.5">
                {items.map((item) => {
                  const active = item.id === component.id;
                  return (
                    <button type="button"
                      key={item.id}
                      onClick={() => goTo(item.id)}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition",
                        active
                          ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                          : "text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]",
                      )}
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          active ? "bg-[var(--accent)]" : "bg-[var(--line)]",
                        )}
                      />
                      {item.name}
                      {item.status === "Beta" && (
                        <span className="ml-auto text-[8px] font-bold uppercase opacity-60">
                          Beta
                        </span>
                      )}
                      {active && item.status !== "Beta" && (
                        <ChevronRight className="ml-auto h-3 w-3" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <p className="px-3 py-8 text-center text-xs text-[var(--muted)]">
            No components found.
          </p>
        )}
      </nav>
      <div className="m-3 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-4">
        <p className="text-xs font-bold">Need a component?</p>
        <p className="mt-1.5 text-[10px] leading-relaxed text-[var(--muted)]">
          Request a new component or contribute to the library.
        </p>
        <button type="button"
          onClick={() => navigate("/docs")}
          className="mt-3 flex items-center gap-1 text-[10px] font-bold text-[var(--accent)]"
        >
          Read guidelines <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="sticky top-16 hidden h-[calc(100vh-64px)] border-r border-[var(--line)] bg-[var(--page)] lg:block">
        {sidebar}
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 top-16 z-40 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/25"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 h-[calc(100vh-64px)] w-[280px] border-r border-[var(--line)] bg-[var(--page)] shadow-2xl">
            {sidebar}
          </aside>
        </div>
      )}

      <main id="main-content" className="min-w-0 px-4 py-7 sm:px-6 lg:px-10 lg:py-10 xl:px-14">
        <div className="mx-auto max-w-[1020px]">
          <button type="button"
            onClick={() => setSidebarOpen(true)}
            className="mb-6 flex h-9 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-semibold lg:hidden"
          >
            <Menu className="h-4 w-4" /> Browse components
          </button>

          <div className="animate-enter">
            <div className="flex items-center gap-2 text-[11px] text-[var(--muted)]">
              <button type="button"
                onClick={() => goTo("button")}
                className="hover:text-[var(--ink)]"
              >
                Components
              </button>
              <ChevronRight className="h-3 w-3" />
              <span>{component.category}</span>
            </div>
            <div className="mt-4 flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="font-display text-3xl font-bold tracking-[-0.045em] sm:text-4xl">
                    {component.name}
                  </h1>
                  <Badge
                    dot={component.status === "Stable"}
                    className={
                      component.status === "Stable"
                        ? "border-[var(--success)]/20 bg-[var(--success-soft)] text-[var(--success)]"
                        : "bg-[var(--accent-soft)] text-[var(--accent)]"
                    }
                  >
                    {component.status}
                  </Badge>
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
                  {component.description}
                </p>
              </div>
              <CopyButton
                value={`import { ${component.importName} } from "${["alert", "badge", "button", "card", "dialog", "skip-link", "tabs", "visually-hidden"].includes(component.id) ? "@covid-82/ag-ui-retro" : `@/components/ui/${component.id}`}";`}
                label="Copy import"
                className="h-9 shrink-0 rounded-xl px-3"
              />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] text-[var(--muted)]">
              <span>v{component.version}</span>
              <span className="flex items-center gap-1.5">
                <Check className="h-3 w-3 text-[var(--success)]" /> TypeScript
              </span>
              <span className="flex items-center gap-1.5">
                <Check className="h-3 w-3 text-[var(--success)]" /> Keyboard
                accessible
              </span>
            </div>
          </div>

          <div className="mt-9 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm">
            <div className="flex min-h-12 flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] px-3 py-2 sm:px-4">
              <div className="flex items-center gap-1 rounded-lg bg-[var(--surface-subtle)] p-1">
                <button type="button"
                  onClick={() => setTab("preview")}
                  className={cn(
                    "flex h-7 items-center gap-1.5 rounded-md px-3 text-[11px] font-semibold transition",
                    tab === "preview"
                      ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm"
                      : "text-[var(--muted)]",
                  )}
                >
                  <Eye className="h-3.5 w-3.5" /> Preview
                </button>
                <button type="button"
                  onClick={() => setTab("code")}
                  className={cn(
                    "flex h-7 items-center gap-1.5 rounded-md px-3 text-[11px] font-semibold transition",
                    tab === "code"
                      ? "bg-[var(--surface)] text-[var(--ink)] shadow-sm"
                      : "text-[var(--muted)]",
                  )}
                >
                  <Code2 className="h-3.5 w-3.5" /> Code
                </button>
              </div>
              {tab === "preview" && (
                <div className="flex items-center gap-1">
                  <div className="mr-1 hidden items-center rounded-lg border border-[var(--line)] p-0.5 sm:flex">
                    <button type="button"
                      onClick={() => setDevice("desktop")}
                      className={cn(
                        "rounded-md p-1.5",
                        device === "desktop"
                          ? "bg-[var(--surface-subtle)] text-[var(--ink)]"
                          : "text-[var(--muted)]",
                      )}
                      aria-label="Desktop preview"
                    >
                      <Monitor className="h-3.5 w-3.5" />
                    </button>
                    <button type="button"
                      onClick={() => setDevice("mobile")}
                      className={cn(
                        "rounded-md p-1.5",
                        device === "mobile"
                          ? "bg-[var(--surface-subtle)] text-[var(--ink)]"
                          : "text-[var(--muted)]",
                      )}
                      aria-label="Mobile preview"
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <button type="button"
                    onClick={() => setRefreshKey((value) => value + 1)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
                    aria-label="Reset preview"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
            {tab === "preview" ? (
              <div className="dot-grid flex min-h-[400px] items-center justify-center bg-[var(--page)] p-4 sm:p-8">
                <div
                  className={cn(
                    "w-full transition-all duration-300",
                    device === "mobile" &&
                      "max-w-[375px] rounded-[28px] border-[6px] border-[var(--ink)] bg-[var(--surface)] shadow-xl",
                  )}
                >
                  <div
                    className={cn(
                      "overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)]",
                      device === "mobile" && "rounded-[22px] border-0",
                    )}
                  >
                    {device === "mobile" && (
                      <div className="flex h-6 items-center justify-center bg-[var(--surface)]">
                        <span className="h-1 w-12 rounded-full bg-[var(--line)]" />
                      </div>
                    )}
                    <div className="px-4 py-2 sm:px-7">
                      <ComponentPreview
                        key={`${component.id}-${refreshKey}`}
                        id={component.id}
                        detailed
                      />
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-[var(--code)] p-3 sm:p-5">
                <CodeBlock
                  code={component.code}
                  filename={`${component.importName.split(",")[0].trim()}Example.tsx`}
                />
              </div>
            )}
          </div>

          <section className="mt-12">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[var(--accent)]">
                  API reference
                </p>
                <h2 className="mt-2 font-display text-xl font-bold tracking-tight">
                  Props
                </h2>
              </div>
              <span className="font-mono text-[10px] text-[var(--muted)]">
                {component.props.length} properties
              </span>
            </div>
            <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left">
                  <thead>
                    <tr className="border-b border-[var(--line)] bg-[var(--surface-subtle)] text-[11px] font-medium text-[var(--muted)]">
                      <th className="px-5 py-3 font-semibold">Prop</th>
                      <th className="px-4 py-3 font-semibold">Type</th>
                      <th className="px-4 py-3 font-semibold">Default</th>
                      <th className="px-5 py-3 font-semibold">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {component.props.map((prop) => (
                      <tr
                        key={prop.name}
                        className="border-b border-[var(--line)] last:border-0"
                      >
                        <td className="px-5 py-4 font-mono text-[11px] font-medium text-[var(--accent)]">
                          {prop.name}
                        </td>
                        <td className="px-4 py-4">
                          <code className="rounded-md bg-[var(--surface-subtle)] px-2 py-1 font-mono text-[9px] text-[var(--muted)]">
                            {prop.type}
                          </code>
                        </td>
                        <td className="px-4 py-4 font-mono text-[10px] text-[var(--muted)]">
                          {prop.defaultValue}
                        </td>
                        <td className="px-5 py-4 text-[11px] leading-relaxed text-[var(--muted)]">
                          {prop.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section className="mt-12 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                <Keyboard className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-sm font-bold">Keyboard interaction</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                Use{" "}
                <kbd className="rounded border border-[var(--line)] bg-[var(--surface-subtle)] px-1 font-mono text-[9px]">
                  Tab
                </kbd>{" "}
                to focus and{" "}
                <kbd className="rounded border border-[var(--line)] bg-[var(--surface-subtle)] px-1 font-mono text-[9px]">
                  Enter
                </kbd>{" "}
                or{" "}
                <kbd className="rounded border border-[var(--line)] bg-[var(--surface-subtle)] px-1 font-mono text-[9px]">
                  Space
                </kbd>{" "}
                to activate.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--success-soft)] text-[var(--success)]">
                <Accessibility className="h-4 w-4" />
              </span>
              <h3 className="mt-4 text-sm font-bold">Accessibility</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                Clear labels, visible focus rings, and ARIA attributes keep
                controls accessible.
              </p>
            </div>
          </section>

          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-[var(--line)] pt-7">
            <button type="button"
              onClick={() => goTo(previous.id)}
              className="group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-left transition hover:border-[var(--muted)]"
            >
              <span className="text-[11px] font-medium text-[var(--muted)]">
                Previous
              </span>
              <span className="mt-1.5 flex items-center gap-2 text-xs font-bold">
                <ChevronRight className="h-3.5 w-3.5 rotate-180 transition group-hover:-translate-x-0.5" />{" "}
                {previous.name}
              </span>
            </button>
            <button type="button"
              onClick={() => goTo(next.id)}
              className="group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-right transition hover:border-[var(--muted)]"
            >
              <span className="text-[11px] font-medium text-[var(--muted)]">
                Next
              </span>
              <span className="mt-1.5 flex items-center justify-end gap-2 text-xs font-bold">
                {next.name}{" "}
                <ChevronRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
              </span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
