import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { categories, components } from "../data/catalog";
import { accentPresets } from "../theme/accents";
import { cn } from "../utils/cn";
import { Button } from "../components/ui/Button";
import {
  ComponentPreview,
  HeroComposition,
} from "../components/showcase/ComponentPreview";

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
    <main id="main-content">
      <section className="border-b border-[var(--line)]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[1.618fr_1fr] lg:gap-16 lg:px-8 lg:py-20">
          <div className="animate-enter max-w-2xl">
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-5xl lg:text-[54px]">
              Retro Web 2.0 UI components.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-[1.618] text-[var(--muted)] sm:text-lg">
              {components.length} modular React and TypeScript components styled
              with the Aqua Gloss &amp; cream-card tokens used on{" "}
              <a
                href="https://cv.adgzmn.biz.id"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[var(--accent)] underline"
              >
                cv.adgzmn.biz.id
              </a>
              .
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                size="md"
                onClick={() => navigate("/components/button")}
                trailingIcon={<ArrowRight className="h-4 w-4" />}
              >
                Browse components
              </Button>
              <Button
                size="md"
                variant="outline"
                onClick={() => navigate("/docs")}
                icon={<Code2 className="h-4 w-4" />}
              >
                Documentation
              </Button>
            </div>
            <p className="mt-8 text-xs text-[var(--muted)]">
              {components.length} components · {accentPresets.length} accent
              presets · Light &amp; dark mode · WCAG AA contrast
            </p>
          </div>
          <div className="animate-enter">
            <HeroComposition />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--ink)] sm:text-3xl">
              Components
            </h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Filter by category or open any card to inspect props, states, and
              source code.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/components/button")}
            trailingIcon={<ArrowRight className="h-3.5 w-3.5" />}
          >
            View all
          </Button>
        </div>

        <div className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-2">
          {["All", ...categories].map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => selectCategory(item)}
              aria-pressed={category === item}
              className={cn(
                "h-9 shrink-0 rounded-full border px-4 text-xs font-semibold transition",
                category === item
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--surface)]"
                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--muted)] hover:text-[var(--ink)]",
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleComponents.map((item, index) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow)]"
            >
              <div className="flex items-center justify-between px-5 pb-3 pt-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-display text-sm font-bold text-[var(--ink)]">
                      {item.name}
                    </h3>
                    {item.status === "Beta" && (
                      <span className="rounded-md bg-[var(--accent-soft)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                        Beta
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] text-[var(--muted)]">
                    {item.category} · v{item.version}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate(`/components/${item.id}`)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--muted)] transition group-hover:border-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-[var(--surface)]"
                  aria-label={`Open ${item.name} component`}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
              <div
                className={cn(
                  "mx-3 mb-3 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--page)] px-4",
                  index % 3 === 1 && "bg-[var(--surface-subtle)]",
                )}
              >
                <ComponentPreview id={item.id} />
              </div>
            </article>
          ))}
        </div>

        {visibleCount < filtered.length && (
          <div className="mt-9 flex flex-col items-center gap-2.5">
            <Button
              variant="outline"
              onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
            >
              Show more
            </Button>
            <p className="text-xs text-[var(--muted)]">
              Showing {visibleComponents.length} of {filtered.length} components
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
