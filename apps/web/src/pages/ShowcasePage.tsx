import { useMemo, useState } from "react";
import {
  AmberBadge,
  CreamCard,
  LedCounter,
  NavPill,
  PinBadge,
  RetroBox,
  RetroDivider,
} from "@covid-82/ag-ui-retro";
import { ArrowRight, ArrowUpRight, Code2, Layers, Monitor } from "lucide-react";
import { categories, components } from "../data/catalog";
import { Button } from "../components/ui/Button";
import { ComponentPreview } from "../components/showcase/ComponentPreview";

interface ShowcasePageProps {
  navigate: (path: string) => void;
}

const PAGE_SIZE = 9;

export function ShowcasePage({ navigate }: ShowcasePageProps) {
  const [category, setCategory] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(
    () =>
      category === "All"
        ? components
        : components.filter((item) => item.category === category),
    [category],
  );
  const visibleComponents = filtered.slice(0, visibleCount);

  function selectCategory(next: string) {
    setCategory(next);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <main id="main-content" className="bg-[#f8fafc] p-4 dark:bg-[var(--page)] sm:p-6">
      <div className="grid gap-5 lg:grid-cols-[1.618fr_1fr]">
        <RetroBox
          title="Welcome to AG UI Retro"
          icon={<Monitor className="h-3.5 w-3.5" />}
          right={<AmberBadge>Web 2.0</AmberBadge>}
          bodyClassName="bg-[#fffdf0] dark:bg-[var(--surface)]"
        >
          <h1 className="font-display text-2xl font-extrabold leading-tight text-[#0369a1] dark:text-[#7dd3fc] sm:text-4xl">
            Glossy Web 2.0 React UI components.
          </h1>
          <p className="mt-3 max-w-xl text-xs leading-[1.618] text-[#334155] dark:text-[var(--muted)] sm:text-sm">
            {components.length} modular React and TypeScript components built with
            Aqua Gloss bevels, ridge window frames, cream dashed cards, amber
            tickers, and LED counters. Zero external font downloads.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button
              variant="primary"
              size="md"
              onClick={() => navigate("/components/button")}
              trailingIcon={<ArrowRight className="h-3.5 w-3.5" />}
            >
              Browse Components
            </Button>
            <Button
              variant="outline"
              size="md"
              onClick={() => navigate("/docs")}
              icon={<Code2 className="h-3.5 w-3.5" />}
            >
              Documentation
            </Button>
          </div>
        </RetroBox>

        <RetroBox
          title="Library Telemetry"
          icon={<Layers className="h-3.5 w-3.5" />}
          right={<PinBadge label="LIVE" />}
          bodyClassName="bg-white dark:bg-[var(--surface)]"
        >
          <div className="space-y-3">
            <CreamCard className="flex items-center justify-between dark:bg-[var(--surface-subtle)] dark:border-[var(--line)]">
              <span className="text-xs font-bold text-[#451a03] dark:text-[var(--ink)]">
                Total Components
              </span>
              <LedCounter value={components.length} digits={4} />
            </CreamCard>
            <CreamCard className="flex items-center justify-between dark:bg-[var(--surface-subtle)] dark:border-[var(--line)]">
              <span className="text-xs font-bold text-[#451a03] dark:text-[var(--ink)]">
                Categories
              </span>
              <LedCounter value={categories.length} digits={2} />
            </CreamCard>
            <div className="flex flex-wrap gap-1.5 pt-1">
              <AmberBadge>WCAG AA</AmberBadge>
              <AmberBadge>MIT</AmberBadge>
              <AmberBadge>React 18 / 19</AmberBadge>
              <AmberBadge>0 KB Fonts</AmberBadge>
            </div>
          </div>
        </RetroBox>
      </div>

      <RetroDivider />

      <section className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0369a1] dark:text-[#7dd3fc] sm:text-2xl">
              Component Explorer
            </h2>
            <p className="mt-1 text-xs text-[var(--muted)]">
              Filter by category or open any card to inspect props, states, and copyable code.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/components/button")}
            trailingIcon={<ArrowRight className="h-3.5 w-3.5" />}
          >
            View All ({components.length})
          </Button>
        </div>

        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {["All", ...categories].map((item) => (
            <NavPill
              key={item}
              active={category === item}
              onClick={() => selectCategory(item)}
            >
              {item}
            </NavPill>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleComponents.map((item) => (
            <RetroBox
              key={item.id}
              title={item.name}
              right={item.status === "Beta" ? <AmberBadge>BETA</AmberBadge> : undefined}
              bodyClassName="bg-[#fffdf0] p-3 dark:bg-[var(--surface)]"
            >
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[#475569] dark:text-[var(--muted)]">
                  {item.category} · v{item.version}
                </span>
                <Button
                  size="sm"
                  onClick={() => navigate(`/components/${item.id}`)}
                  aria-label={`Open ${item.name} component`}
                  trailingIcon={<ArrowUpRight className="h-3 w-3" />}
                >
                  Open
                </Button>
              </div>
              <div className="overflow-hidden rounded-[4px] border-[1.5px] border-dashed border-[#c9b458] bg-white px-3 dark:border-[var(--line)] dark:bg-[var(--surface-raised)]">
                <ComponentPreview id={item.id} />
              </div>
            </RetroBox>
          ))}
        </div>

        {visibleCount < filtered.length && (
          <div className="flex flex-col items-center gap-2 pt-4">
            <Button
              variant="primary"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            >
              Show More Components
            </Button>
            <p className="text-xs font-bold text-[var(--muted)]">
              Showing {visibleComponents.length} of {filtered.length} components
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
