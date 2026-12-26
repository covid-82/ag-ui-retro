import { useEffect, useState } from "react";
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  BookOpen,
  Check,
  ChevronRight,
  Code2,
  ExternalLink,
  FileCode2,
  Layers3,
  Menu,
  Package,
  Palette,
  Rocket,
  ShieldCheck,
  ThumbsDown,
  ThumbsUp,
  Type,
} from "lucide-react";
import { categories, components } from "../data/catalog";
import { useEscapeKey } from "../hooks/useEscapeKey";
import { cn } from "../utils/cn";
import { CodeBlock } from "../components/ui/CodeBlock";
import { Button, CopyButton } from "../components/ui/Button";

const docSections = [
  { id: "introduction", label: "Introduction", icon: BookOpen },
  { id: "installation", label: "Installation", icon: Package },
  { id: "tokens", label: "Design tokens", icon: Palette },
  { id: "typography", label: "Typography", icon: Type },
  { id: "accessibility", label: "Accessibility", icon: Accessibility },
];

const installCode = `# .npmrc
@covid-82:registry=https://npm.pkg.github.com

npm install @covid-82/ag-ui-retro`;
const setupCode = `// main.tsx
import "@covid-82/ag-ui-retro/tokens.css";
import "./index.css";

// Theme switching uses CSS tokens on <html> — no provider required:
// document.documentElement.dataset.accent = "blue";
// document.documentElement.classList.add("dark");`;
const usageCode = `import { Alert, Button, Card, CardContent } from "@covid-82/ag-ui-retro";
import { ArrowRight } from "lucide-react";

export default function App() {
  return (
    <Card className="max-w-sm">
      <CardContent className="space-y-4">
        <Alert tone="info" title="Tokens loaded">
          Colors adapt automatically in light and dark mode.
        </Alert>
        <Button variant="accent" trailingIcon={<ArrowRight size={16} />}>
          Continue
        </Button>
      </CardContent>
    </Card>
  );
}`;

interface DocsPageProps {
  navigate: (path: string) => void;
}

export function DocsPage({ navigate }: DocsPageProps) {
  const [activeSection, setActiveSection] = useState("introduction");
  const [mobileNav, setMobileNav] = useState(false);
  useEscapeKey(mobileNav, () => setMobileNav(false));
  const [feedback, setFeedback] = useState<"yes" | "no" | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: [0, 0.25, 0.5] },
    );
    docSections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  function scrollTo(id: string) {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveSection(id);
    setMobileNav(false);
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="border-b border-[var(--line)] p-5">
        <div className="flex items-center gap-2 text-[var(--accent)]">
          <BookOpen className="h-4 w-4" />
          <span className="text-xs font-bold">Documentation</span>
        </div>
        <p className="mt-2 text-[10px] leading-relaxed text-[var(--muted)]">
          Complete guide to building with AG UI.
        </p>
      </div>
      <nav className="flex-1 overflow-y-auto p-4">
        <p className="mb-2 px-2 text-xs font-semibold text-[var(--muted)]">
          Getting started
        </p>
        <div className="space-y-0.5">
          {docSections.slice(0, 2).map((section) => {
            const Icon = section.icon;
            return (
              <button type="button"
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition",
                  activeSection === section.id
                    ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]",
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {section.label}
              </button>
            );
          })}
        </div>
        <p className="mb-2 mt-6 px-2 text-xs font-semibold text-[var(--muted)]">
          Foundations
        </p>
        <div className="space-y-0.5">
          {docSections.slice(2).map((section) => {
            const Icon = section.icon;
            return (
              <button type="button"
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition",
                  activeSection === section.id
                    ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                    : "text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]",
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {section.label}
              </button>
            );
          })}
        </div>
        <p className="mb-2 mt-6 px-2 text-xs font-semibold text-[var(--muted)]">
          Components
        </p>
        <div className="space-y-0.5">
          {components.map((component) => (
            <button type="button"
              key={component.id}
              onClick={() => navigate(`/components/${component.id}`)}
              className="group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-[var(--muted)] transition hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
            >
              <span className="h-1 w-1 rounded-full bg-[var(--line)] group-hover:bg-[var(--accent)]" />
              {component.name}
              <ChevronRight className="ml-auto h-3 w-3 opacity-0 group-hover:opacity-100" />
            </button>
          ))}
        </div>
      </nav>
      <div className="m-4 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-4">
        <p className="text-[11px] font-bold">AG UI v1.0</p>
        <p className="mt-1 text-[9px] leading-relaxed text-[var(--muted)]">
          Stable release · 24 Jun 2026
        </p>
        <div className="mt-3 flex items-center gap-1.5 text-[9px] font-semibold text-[var(--success)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" /> All
          systems operational
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] lg:grid lg:grid-cols-[230px_minmax(0,1fr)] xl:grid-cols-[230px_minmax(0,1fr)_190px]">
      <aside className="sticky top-16 hidden h-[calc(100vh-64px)] border-r border-[var(--line)] lg:block">
        {sidebar}
      </aside>

      {mobileNav && (
        <div className="fixed inset-0 top-16 z-40 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/25"
            onClick={() => setMobileNav(false)}
          />
          <aside className="relative z-10 h-[calc(100vh-64px)] w-[280px] border-r border-[var(--line)] bg-[var(--page)] shadow-2xl">
            {sidebar}
          </aside>
        </div>
      )}

      <main id="main-content" className="min-w-0 px-4 py-8 sm:px-6 lg:px-12 lg:py-12">
        <div className="mx-auto max-w-[760px]">
          <button type="button"
            onClick={() => setMobileNav(true)}
            className="mb-7 flex h-9 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-xs font-semibold lg:hidden"
          >
            <Menu className="h-4 w-4" /> Documentation menu
          </button>

          <section id="introduction" className="scroll-mt-24">
            <div className="flex items-center gap-2 text-[11px] text-[var(--muted)]">
              <span>Docs</span>
              <ChevronRight className="h-3 w-3" />
              <span>Getting started</span>
            </div>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-[-0.04em] sm:text-5xl">
              Token-driven React UI documentation
            </h1>
            <p className="mt-5 text-base leading-[1.618] text-[var(--muted)]">
              Install the 9 core primitives from <code className="font-mono text-sm">@covid-82/ag-ui-retro</code>, or copy
              any of the 52 UI patterns directly into your project.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                onClick={() => scrollTo("installation")}
                trailingIcon={<ArrowRight className="h-4 w-4" />}
              >
                Get started
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/components/button")}
                icon={<Blocks className="h-4 w-4" />}
              >
                Browse components
              </Button>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {[
                {
                  icon: Rocket,
                  title: "Quick start",
                  text: "Install @covid-82/ag-ui-retro and import tokens.css",
                  target: "installation",
                },
                {
                  icon: Palette,
                  title: "Design tokens",
                  text: "CSS custom properties with dark mode pairs",
                  target: "tokens",
                },
                {
                  icon: ShieldCheck,
                  title: "Accessible",
                  text: "Keyboard, ARIA, and WCAG AA contrast",
                  target: "accessibility",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button type="button"
                    key={item.title}
                    onClick={() => scrollTo(item.target)}
                    className="group rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-left transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-sm"
                  >
                    <Icon className="h-4 w-4 text-[var(--accent)]" />
                    <p className="mt-4 text-xs font-bold">{item.title}</p>
                    <p className="mt-1 text-[10px] text-[var(--muted)]">
                      {item.text}
                    </p>
                    <ArrowUpRight className="ml-auto mt-3 h-3.5 w-3.5 text-[var(--muted)] transition group-hover:text-[var(--accent)]" />
                  </button>
                );
              })}
            </div>

            <div className="mt-9 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-6">
              <div className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Layers3 className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-base font-bold">
                    Design decisions
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                    <strong className="text-[var(--ink)]">No runtime provider</strong>{" "}
                    — theming runs on CSS custom properties.{" "}
                    <strong className="text-[var(--ink)]">Native HTML first</strong>{" "}
                    — ARIA is added only where needed.{" "}
                    <strong className="text-[var(--ink)]">Tailwind v4 friendly</strong>{" "}
                    — zero lock-in to a single framework.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <div className="my-14 h-px bg-[var(--line)]" />

          <section id="installation" className="scroll-mt-24">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <Package className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--accent)]">
                  Getting started
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">
                  Installation
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Works with React 18+ and TypeScript. Follow three steps to add AG
              UI primitives to your project.
            </p>

            <div className="mt-8 space-y-8">
              <div className="relative border-l border-[var(--line)] pl-7">
                <span className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] font-mono text-[10px] font-bold">
                  1
                </span>
                <h3 className="text-sm font-bold">Install package</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  Install <code className="font-mono">@covid-82/ag-ui-retro</code> in your React app.
                </p>
                <div className="mt-4">
                  <CodeBlock
                    code={installCode}
                    filename="Terminal"
                    language="bash"
                  />
                </div>
              </div>
              <div className="relative border-l border-[var(--line)] pl-7">
                <span className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] font-mono text-[10px] font-bold">
                  2
                </span>
                <h3 className="text-sm font-bold">Import tokens</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  Load{" "}
                  <code className="rounded bg-[var(--surface-subtle)] px-1.5 py-0.5 font-mono text-[10px]">
                    @covid-82/ag-ui-retro/tokens.css
                  </code>{" "}
                  once at your entry point. No React context provider is required.
                </p>
                <div className="mt-4">
                  <CodeBlock code={setupCode} filename="main.tsx" />
                </div>
              </div>
              <div className="relative pl-7">
                <span className="absolute -left-3 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] font-mono text-[10px] font-bold">
                  3
                </span>
                <h3 className="text-sm font-bold">Use your first component</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
                  Import the components you need with full TypeScript types out
                  of the box.
                </p>
                <div className="mt-4">
                  <CodeBlock code={usageCode} filename="App.tsx" />
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950/25">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <div>
                <p className="text-xs font-bold text-emerald-900 dark:text-emerald-300">
                  Ready to use
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-emerald-700 dark:text-emerald-500">
                  No extra runtime configuration. Bundlers tree-shake unused
                  exports automatically.
                </p>
              </div>
            </div>
          </section>

          <div className="my-14 h-px bg-[var(--line)]" />

          <section id="coverage" className="scroll-mt-24">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <Blocks className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--accent)]">
                  Complete foundation
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">
                  Component coverage
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              <strong>9 core primitives</strong> ship in{" "}
              <code className="font-mono text-xs">@covid-82/ag-ui-retro</code> on npm,
              while <strong>52 additional patterns</strong> across{" "}
              {categories.length} categories are provided as copy-and-adapt
              source code on the Components page.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {categories.map((category) => {
                const items = components.filter(
                  (component) => component.category === category,
                );
                return (
                  <div
                    key={category}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-xs font-bold">{category}</h3>
                      <span className="rounded-md bg-[var(--surface-subtle)] px-2 py-1 font-mono text-[9px] text-[var(--muted)]">
                        {items.length} components
                      </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {items.map((component) => (
                        <button type="button"
                          key={component.id}
                          onClick={() =>
                            navigate(`/components/${component.id}`)
                          }
                          className="rounded-md border border-[var(--line)] bg-[var(--page)] px-2 py-1 text-left text-[9px] font-medium text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                        >
                          {component.name}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--surface-subtle)] p-5">
              <div className="flex items-start gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--surface)] text-[var(--accent)]">
                  <Layers3 className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-xs font-bold">Domain-specific modules</h3>
                  <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted)]">
                    Not every app needs every complex widget. Maps, chat, media
                    players, rich text editors, code editors, kanban boards,
                    whiteboards, and QR scanners stay out of core because they
                    require dedicated dependencies or external APIs.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {[
                      "Maps",
                      "Chat",
                      "Media player",
                      "Rich text editor",
                      "Code editor",
                      "Kanban",
                      "Whiteboard",
                      "QR scanner",
                    ].map((module) => (
                      <span
                        key={module}
                        className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-2 py-1 text-[9px] font-medium text-[var(--muted)]"
                      >
                        {module}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="my-14 h-px bg-[var(--line)]" />

          <section id="tokens" className="scroll-mt-24">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <Palette className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--accent)]">
                  Foundations
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">
                  Design tokens
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Design tokens are the single source of truth for visual styling.
              Reference tokens instead of hardcoded hex values so light, dark,
              and accent themes stay consistent.
            </p>

            <div className="mt-7 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
              <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-4">
                <div>
                  <h3 className="text-xs font-bold">Color palette</h3>
                  <p className="mt-1 text-[10px] text-[var(--muted)]">
                    Semantic colors · Light theme
                  </p>
                </div>
                <CopyButton
                  value="--color-accent: #2563EB;"
                  label="Copy token"
                />
              </div>
              <div className="grid grid-cols-2 gap-px bg-[var(--line)] sm:grid-cols-4">
                {[
                  { name: "Ink", hex: "#171916", className: "bg-[#171916]" },
                  {
                    name: "Accent",
                    hex: "var(--accent)",
                    className: "bg-[var(--accent)]",
                  },
                  { name: "Canvas", hex: "#F7F8F5", className: "bg-[#F7F8F5]" },
                  {
                    name: "Success",
                    hex: "#18794E",
                    className: "bg-[#18794E]",
                  },
                ].map((color) => (
                  <div key={color.name} className="bg-[var(--surface)] p-4">
                    <div
                      className={cn(
                        "h-16 rounded-xl border border-black/5",
                        color.className,
                      )}
                    />
                    <p className="mt-3 text-[11px] font-bold">{color.name}</p>
                    <p className="mt-1 font-mono text-[9px] text-[var(--muted)]">
                      {color.hex}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <h3 className="text-xs font-bold">Spacing scale</h3>
                <p className="mt-1 text-[10px] text-[var(--muted)]">
                  Base unit · 4px
                </p>
                <div className="mt-5 space-y-3">
                  {[
                    { token: "space-2", width: "w-2", value: "8px" },
                    { token: "space-4", width: "w-4", value: "16px" },
                    { token: "space-6", width: "w-6", value: "24px" },
                    { token: "space-8", width: "w-8", value: "32px" },
                  ].map((space) => (
                    <div key={space.token} className="flex items-center gap-3">
                      <span className="w-16 font-mono text-[9px] text-[var(--muted)]">
                        {space.token}
                      </span>
                      <span
                        className={cn(
                          "h-2 rounded-full bg-[var(--accent)]",
                          space.width,
                        )}
                      />
                      <span className="ml-auto font-mono text-[9px] text-[var(--muted)]">
                        {space.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                <h3 className="text-xs font-bold">Radius scale</h3>
                <p className="mt-1 text-[10px] text-[var(--muted)]">
                  Soft, friendly, consistent
                </p>
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {[
                    { name: "sm", radius: "rounded-md", value: "6px" },
                    { name: "lg", radius: "rounded-xl", value: "12px" },
                    { name: "full", radius: "rounded-full", value: "999px" },
                  ].map((radius) => (
                    <div key={radius.name} className="text-center">
                      <div
                        className={cn(
                          "mx-auto h-12 w-12 border-2 border-[var(--accent)] bg-[var(--accent-soft)]",
                          radius.radius,
                        )}
                      />
                      <p className="mt-2 text-[10px] font-semibold">
                        {radius.name}
                      </p>
                      <p className="mt-0.5 font-mono text-[8px] text-[var(--muted)]">
                        {radius.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="my-14 h-px bg-[var(--line)]" />

          <section id="typography" className="scroll-mt-24">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <Type className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--accent)]">
                  Foundations
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">
                  Typography
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Plus Jakarta Sans handles display headings, DM Sans drives UI body
              copy, and JetBrains Mono is used for code snippets.
            </p>
            <div className="mt-7 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
              {[
                {
                  label: "Display / 48",
                  sample: "Build better products",
                  className:
                    "font-display text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl",
                  meta: "Jakarta · 800",
                },
                {
                  label: "Heading / 24",
                  sample: "Readable across screens",
                  className: "font-display text-2xl font-bold tracking-tight",
                  meta: "Jakarta · 700",
                },
                {
                  label: "Body / 16",
                  sample: "The quick brown fox jumps over the lazy dog.",
                  className: "text-base",
                  meta: "DM Sans · 400",
                },
                {
                  label: "Code / 13",
                  sample: "const ui = '@covid-82/ag-ui-retro';",
                  className: "font-mono text-[13px] text-[var(--accent)]",
                  meta: "JetBrains · 400",
                },
              ].map((type) => (
                <div
                  key={type.label}
                  className="border-b border-[var(--line)] p-5 last:border-0 sm:px-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-mono text-[9px] text-[var(--muted)]">
                      {type.label}
                    </p>
                    <p className="font-mono text-[9px] text-[var(--muted)]">
                      {type.meta}
                    </p>
                  </div>
                  <p className={cn("mt-4", type.className)}>{type.sample}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="my-14 h-px bg-[var(--line)]" />

          <section id="accessibility" className="scroll-mt-24">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--success-soft)] text-[var(--success)]">
                <Accessibility className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[var(--success)]">
                  Inclusive by default
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold tracking-tight">
                  Accessibility
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Accessibility is built into every primitive, covering keyboard
              navigation, focus visibility, screen readers, and color contrast.
            </p>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                {
                  icon: Check,
                  title: "Keyboard navigation",
                  text: "Logical tab order, visible focus rings, and Escape handling on overlays.",
                },
                {
                  icon: ShieldCheck,
                  title: "Color contrast",
                  text: "Minimum 4.5:1 contrast for text and paired foreground tokens in dark mode.",
                },
                {
                  icon: FileCode2,
                  title: "Semantic markup",
                  text: "Native HTML elements are preferred before adding ARIA attributes.",
                },
                {
                  icon: Accessibility,
                  title: "Reduced motion",
                  text: "Transitions respect prefers-reduced-motion user preferences.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5"
                  >
                    <Icon className="h-4 w-4 text-[var(--success)]" />
                    <h3 className="mt-4 text-xs font-bold">{item.title}</h3>
                    <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted)]">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="mt-6 rounded-2xl bg-[var(--ink)] p-6 text-[var(--surface)]">
              <p className="font-mono text-[10px] opacity-60">
                ACCESSIBILITY CHECKLIST
              </p>
              <h3 className="mt-3 font-display text-lg font-bold">
                Before shipping to production
              </h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  "Full keyboard navigation tested",
                  "Light and dark contrast verified",
                  "All form inputs have labels",
                  "Validation errors are announced",
                  "Focus rings remain visible",
                  "Reduced motion respected",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-[11px]"
                  >
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white/15">
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold">Was this page helpful?</p>
              <p className="mt-1 text-[10px] text-[var(--muted)]">
                Your feedback helps improve these docs.
              </p>
            </div>
            {feedback ? (
              <p className="flex items-center gap-2 text-xs font-semibold text-[var(--success)]">
                <Check className="h-4 w-4" /> Thanks for the feedback!
              </p>
            ) : (
              <div className="flex gap-2">
                <button type="button"
                  onClick={() => setFeedback("yes")}
                  className="flex h-8 items-center gap-1.5 rounded-lg border border-[var(--line)] px-3 text-[11px] font-semibold hover:bg-[var(--surface-subtle)]"
                >
                  <ThumbsUp className="h-3.5 w-3.5" /> Yes
                </button>
                <button type="button"
                  onClick={() => setFeedback("no")}
                  className="flex h-8 items-center gap-1.5 rounded-lg border border-[var(--line)] px-3 text-[11px] font-semibold hover:bg-[var(--surface-subtle)]"
                >
                  <ThumbsDown className="h-3.5 w-3.5" /> No
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <aside className="sticky top-16 hidden h-[calc(100vh-64px)] px-5 py-12 xl:block">
        <p className="text-xs font-semibold text-[var(--muted)]">
          On this page
        </p>
        <nav className="mt-4 space-y-1 border-l border-[var(--line)]">
          {docSections.map((section) => (
            <button type="button"
              key={section.id}
              onClick={() => scrollTo(section.id)}
              className={cn(
                "block w-full border-l py-1.5 pl-4 text-left text-[10px] transition",
                activeSection === section.id
                  ? "border-[var(--accent)] font-semibold text-[var(--accent)]"
                  : "border-transparent text-[var(--muted)] hover:text-[var(--ink)]",
              )}
            >
              {section.label}
            </button>
          ))}
        </nav>
        <div className="mt-8 rounded-xl border border-[var(--line)] bg-[var(--surface)] p-4">
          <Code2 className="h-4 w-4 text-[var(--accent)]" />
          <p className="mt-3 text-[10px] font-bold">Have a question?</p>
          <p className="mt-1.5 text-[9px] leading-relaxed text-[var(--muted)]">
            Inspect examples or contribute on GitHub.
          </p>
          <a
            href="https://github.com/covid-82/ag-ui-retro"
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center gap-1 text-[9px] font-bold text-[var(--accent)]"
          >
            Open GitHub <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      </aside>
    </div>
  );
}

// Documentation page and its section navigation are kept together for simple hash-based routing.
