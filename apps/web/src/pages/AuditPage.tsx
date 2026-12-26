import { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  CircleDashed,
  Layers3,
  Search,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { categories, components } from "../data/catalog";
import { useTheme } from "../hooks/useTheme";
import { AccentSwitcher } from "../components/ui/AccentSwitcher";
import { Button } from "../components/ui/Button";
import { cn } from "../utils/cn";

interface AuditPageProps {
  navigate: (path: string) => void;
}

const appNeeds = [
  {
    app: "E-commerce",
    needs: [
      "Product card & gallery",
      "Price & currency format",
      "Quantity stepper",
      "Variant selector",
      "Cart & checkout steps",
      "Order status timeline",
      "Empty cart state",
    ],
  },
  {
    app: "SaaS Dashboard",
    needs: [
      "Data table with sorting",
      "Pagination",
      "Filter & search",
      "Chart container",
      "Stat cards",
      "Multi-select filter",
      "App shell & sidebar",
    ],
  },
  {
    app: "Auth & Account",
    needs: [
      "Password field with reveal",
      "OTP verification",
      "Form validation errors",
      "Remember me checkbox",
      "Success confirmation",
      "Skip to content link",
    ],
  },
  {
    app: "Onboarding",
    needs: [
      "Multi-step progress",
      "File upload dropzone",
      "Profile form layout",
      "Permission requests",
      "Completion banner",
    ],
  },
  {
    app: "Developer Tool",
    needs: [
      "Code block viewer",
      "Diff viewer",
      "Command menu (⌘K)",
      "Tree view explorer",
      "Context menu",
      "Keyboard shortcut hints (Kbd)",
    ],
  },
  {
    app: "Mobile App Shell",
    needs: [
      "Bottom navigation",
      "Side drawer",
      "App bar",
      "Touch target sizing",
      "Responsive layout grid",
      "Offline / empty state",
    ],
  },
];

const gaps = [
  {
    area: "Kanban & Drag-and-Drop",
    reason: "Requires custom pointer drag-and-drop and keyboard reordering.",
    suggestion: "Pair @dnd-kit with AG UI Card and surface tokens.",
    severity: "low" as const,
  },
  {
    area: "Rich Text Editor",
    reason: "WYSIWYG editing needs a dedicated document engine like Lexical or Tiptap.",
    suggestion: "Use Textarea for plain input or wrap an external editor with AG UI tokens.",
    severity: "medium" as const,
  },
  {
    area: "Virtualized Long List",
    reason: "Datasets with thousands of rows need windowing to keep frame rates stable.",
    suggestion: "Combine Table or List markup with @tanstack/react-virtual.",
    severity: "low" as const,
  },
  {
    area: "Real-Time Map & Geo",
    reason: "Interactive maps require a specialized SDK (Mapbox or Leaflet).",
    suggestion: "Use Card and Drawer containers for location details.",
    severity: "medium" as const,
  },
];

export function AuditPage({ navigate }: AuditPageProps) {
  const { accent, setAccent } = useTheme();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return appNeeds;
    return appNeeds.filter((item) =>
      [item.app, ...item.needs].join(" ").toLowerCase().includes(q),
    );
  }, [query]);

  const packagedCount = 9;
  const patternCount = components.length - packagedCount;

  return (
    <main id="main-content">
      <section className="relative overflow-hidden border-b border-[var(--line)]">
        <div className="relative mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <h1 className="max-w-3xl font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.04em] sm:text-4xl lg:text-5xl">
            Production coverage audit
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-[1.618] text-[var(--muted)] sm:text-base">
            Mapping {components.length} components against real product
            requirements, including gaps intentionally left to specialized
            libraries.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="text-xs font-medium text-[var(--muted)]">
                Total catalog
              </p>
              <p className="mt-2 font-display text-3xl font-extrabold">
                {components.length}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                {categories.length} structured categories
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="text-xs font-medium text-[var(--muted)]">
                Packaged (@covid-82/ag-ui-retro)
              </p>
              <p className="mt-2 font-display text-3xl font-extrabold text-[var(--success)]">
                {packagedCount}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Installable via npm
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
              <p className="text-xs font-medium text-[var(--muted)]">
                Copy-paste patterns
              </p>
              <p className="mt-2 font-display text-3xl font-extrabold text-[var(--accent)]">
                {patternCount}
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Source previews to adapt locally
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold">Test accent themes live</p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                All components and audit views read global CSS tokens.
              </p>
            </div>
            <AccentSwitcher
              value={accent}
              onValueChange={setAccent}
              showLabels
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-[var(--accent)]">
              <ShieldCheck className="h-4 w-4" />
              <span className="text-xs font-semibold">
                Requirements matrix
              </span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight">
              Coverage by application type
            </h2>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter app types..."
              aria-label="Filter app types"
              className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] pl-9 pr-3 text-xs outline-none focus:border-[var(--accent)]"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((group) => (
            <div
              key={group.app}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
            >
              <h3 className="font-display text-sm font-bold">{group.app}</h3>
              <ul className="mt-4 space-y-2">
                {group.needs.map((need) => (
                  <li
                    key={need}
                    className="flex items-start gap-2 text-xs text-[var(--muted)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--success)]" />
                    <span>{need}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14">
          <h2 className="font-display text-xl font-bold tracking-tight">
            Intentional gaps (out of core scope)
          </h2>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
            <table className="w-full min-w-[600px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--line)] bg-[var(--surface-subtle)] text-[11px] font-semibold text-[var(--muted)]">
                  <th className="px-4 py-3">Area</th>
                  <th className="px-4 py-3">Reason</th>
                  <th className="px-4 py-3">Recommendation</th>
                  <th className="px-4 py-3">Priority</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {gaps.map((gap) => (
                  <tr key={gap.area}>
                    <td className="px-4 py-3.5 font-semibold">{gap.area}</td>
                    <td className="px-4 py-3.5 text-[var(--muted)]">
                      {gap.reason}
                    </td>
                    <td className="px-4 py-3.5 text-[var(--muted)]">
                      {gap.suggestion}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-bold uppercase",
                          gap.severity === "medium"
                            ? "bg-amber-500/15 text-[var(--warning)]"
                            : "bg-[var(--surface-subtle)] text-[var(--muted)]",
                        )}
                      >
                        {gap.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <CircleDashed className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
            <div>
              <p className="text-xs font-bold">Need another component?</p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Review the architecture and token conventions before adding a
                new primitive.
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/docs")}
            trailingIcon={<ArrowRight className="h-3.5 w-3.5" />}
          >
            Open docs
          </Button>
        </div>
      </section>

      <section className="border-t border-[var(--line)] bg-[var(--surface)]">
        <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <Layers3 className="h-4 w-4" />
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Full inventory ({components.length})
            </h2>
          </div>
          <div className="mt-8 space-y-4">
            {categories.map((category) => {
              const items = components.filter((c) => c.category === category);
              return (
                <div
                  key={category}
                  className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--page)]"
                >
                  <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-3">
                    <span className="text-xs font-bold">{category}</span>
                    <span className="rounded-md bg-[var(--surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                      {items.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 p-4">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => navigate(`/components/${item.id}`)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        {item.name}
                        {item.status === "Beta" && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[var(--warning)]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-8 text-[var(--ink)] sm:flex-row sm:items-center sm:p-10">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <Smartphone className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold">
                Explore all components live
              </h3>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-[var(--muted)]">
                {components.length} components with interactive previews, prop
                tables, and usage snippets.
              </p>
            </div>
          </div>
          <Button
            className="shrink-0"
            variant="accent"
            onClick={() => navigate("/components/button")}
            trailingIcon={<ArrowRight className="h-4 w-4" />}
          >
            Open component
          </Button>
        </div>
      </section>
    </main>
  );
}
