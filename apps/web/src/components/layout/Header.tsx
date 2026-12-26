import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Command,
  LayoutGrid,
  Menu,
  Moon,
  Palette,
  Search,
  ShieldCheck,
  Sun,
  X,
} from "lucide-react";
import { components } from "../../data/catalog";
import type { Route } from "../../hooks/useAppRoute";
import { accentPresets, type Accent } from "../../theme/accents";
import { cn } from "../../utils/cn";
import { useEscapeKey } from "../../hooks/useEscapeKey";
import { AccentSwitcher } from "../ui/AccentSwitcher";
import { Kbd } from "../ui/Surface";

interface HeaderProps {
  route: Route;
  navigate: (path: string) => void;
  dark: boolean;
  accent: Accent;
  setAccent: (accent: Accent) => void;
  toggleTheme: () => void;
}

const navItems = [
  { label: "Showcase", path: "/", page: "showcase", icon: LayoutGrid },
  {
    label: "Components",
    path: "/components/button",
    page: "components",
    icon: Boxes,
  },
  { label: "Docs", path: "/docs", page: "docs", icon: BookOpen },
  { label: "Audit", path: "/audit", page: "audit", icon: ShieldCheck },
] as const;

interface SearchItem {
  id: string;
  name: string;
  category: string;
  description: string;
  path: string;
  keywords: string[];
}

export function Logo({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      aria-label="AG UI Retro home"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#bae6fd] bg-[#0a0f0d] font-mono text-[11px] font-bold text-[#00ff66]">
        AG
      </span>
      <span className="font-display text-[17px] font-extrabold tracking-tight text-white">
        AG UI <span className="text-[#fde047]">Retro</span>
      </span>
      <span className="hidden rounded-[4px] border border-[#d97706] bg-[#fef3c7] px-1.5 py-0.5 text-[11px] font-bold text-[#451a03] sm:inline">
        v1.0
      </span>
    </button>
  );
}

function SearchCommand({
  open,
  onClose,
  navigate,
}: {
  open: boolean;
  onClose: () => void;
  navigate: (path: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const allItems = useMemo<SearchItem[]>(
    () => [
      {
        id: "__audit",
        name: "Coverage Audit",
        category: "Pages",
        description: "Component readiness matrix by application type.",
        path: "/audit",
        keywords: ["audit", "coverage", "matrix", "readiness"],
      },
      {
        id: "__docs",
        name: "Documentation",
        category: "Pages",
        description: "Installation guide, design tokens, and accessibility.",
        path: "/docs",
        keywords: ["docs", "installation", "tokens", "a11y"],
      },
      ...components.map((item) => ({
        id: item.id,
        name: item.name,
        category: item.category,
        description: item.description,
        path: `/components/${item.id}`,
        keywords: item.keywords,
      })),
    ],
    [],
  );

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return allItems;
    return allItems.filter((item) =>
      [item.name, item.category, item.description, ...item.keywords]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [allItems, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 10);
    return () => window.clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector<HTMLElement>(
      `[data-index="${activeIndex}"]`,
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  if (!open) return null;

  function goTo(path: string) {
    navigate(path);
    onClose();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev + 1) % results.length : 0,
      );
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0,
      );
      return;
    }
    if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      goTo(results[activeIndex].path);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center bg-black/35 px-4 pt-[12vh] backdrop-blur-sm"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search components and pages"
        className="animate-enter w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] shadow-2xl"
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        <div className="flex h-14 items-center gap-3 border-b border-[var(--line)] px-4">
          <Search className="h-5 w-5 text-[var(--muted)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search components, categories, or pages..."
            aria-label="Search components"
            className="h-full flex-1 bg-transparent text-sm text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)]"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div
          ref={listRef}
          role="listbox"
          aria-label="Search results"
          className="max-h-[380px] overflow-y-auto p-2"
        >
          <p className="px-3 pb-2 pt-2 text-[11px] font-semibold text-[var(--muted)]">
            {query ? `${results.length} results` : "All components & pages"}
          </p>
          {results.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={active}
                data-index={idx}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => goTo(item.path)}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition",
                  active
                    ? "bg-[var(--surface-subtle)]"
                    : "hover:bg-[var(--surface-subtle)]",
                )}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--accent)]">
                  <Boxes className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-[var(--ink)]">
                    {item.name}
                  </span>
                  <span className="block truncate text-xs text-[var(--muted)]">
                    {item.category} · {item.description}
                  </span>
                </span>
                <ArrowRight
                  className={cn(
                    "h-4 w-4 text-[var(--muted)] transition",
                    active ? "opacity-100" : "opacity-0 group-hover:opacity-100",
                  )}
                />
              </button>
            );
          })}
          {results.length === 0 && (
            <div className="px-4 py-12 text-center">
              <Search className="mx-auto h-6 w-6 text-[var(--muted)]" />
              <p className="mt-3 text-sm font-semibold">No results found</p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Try keywords like “button”, “audit”, or “form”.
              </p>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between border-t border-[var(--line)] bg-[var(--surface-subtle)] px-4 py-2.5 text-[10px] text-[var(--muted)]">
          <span className="flex items-center gap-1.5">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd> navigate · <Kbd>↵</Kbd> open
          </span>
          <span className="flex items-center gap-1">
            <Kbd>esc</Kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}

function AccentMenu({
  accent,
  setAccent,
}: {
  accent: Accent;
  setAccent: (accent: Accent) => void;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const current = accentPresets.find((preset) => preset.id === accent);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition hover:text-[var(--ink)]"
        aria-label="Change accent color"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <Palette className="h-4 w-4" />
      </button>
      {open && (
        <div
          role="dialog"
          aria-label="Choose accent color"
          className="animate-enter absolute right-0 top-11 z-[70] w-[280px] rounded-2xl border border-[var(--line)] bg-[var(--surface-raised)] p-4 shadow-2xl"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold">Accent color</p>
              <p className="mt-1 text-[10px] text-[var(--muted)]">
                Match AG UI to your brand palette.
              </p>
            </div>
            <span className="rounded-md bg-[var(--accent-soft)] px-2 py-1 text-[9px] font-bold text-[var(--accent)]">
              {current?.label}
            </span>
          </div>
          <AccentSwitcher
            value={accent}
            onValueChange={setAccent}
            showLabels
            className="mt-4"
          />
          <p className="mt-4 border-t border-[var(--line)] pt-3 text-[9px] leading-relaxed text-[var(--muted)]">
            Saved locally on this device and adapts to light and dark mode.
          </p>
        </div>
      )}
    </div>
  );
}

export function Header({
  route,
  navigate,
  dark,
  accent,
  setAccent,
  toggleTheme,
}: HeaderProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEscapeKey(mobileOpen, () => setMobileOpen(false));

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => setMobileOpen(false), [route]);

  function go(path: string) {
    navigate(path);
    setMobileOpen(false);
  }

  return (
    <>
      <header className="sticky top-0 z-50 h-16 border-b border-[var(--line)] bg-[color-mix(in_srgb,var(--page)_88%,transparent)] backdrop-blur-xl">
        <div className="mx-auto flex h-full max-w-[1440px] items-center gap-6 px-4 sm:px-6 lg:px-8">
          <Logo onClick={() => go("/")} />
          <nav
            className="ml-4 hidden items-center gap-1 md:flex"
            aria-label="Main navigation"
          >
            {navItems.map((item) => {
              const active = route.page === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => go(item.path)}
                  className={cn(
                    "relative h-16 px-3 text-sm font-bold transition",
                    active
                      ? "text-[#fef3c7]"
                      : "text-white/85 hover:text-white",
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3 bottom-0 h-1 rounded-t bg-[#fde047]" />
                  )}
                </button>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="hidden h-9 w-56 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 text-xs text-[var(--muted)] transition hover:border-[var(--muted)] lg:flex xl:w-64"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search components...</span>
              <span className="ml-auto flex items-center gap-0.5">
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-xl text-[var(--muted)] hover:bg-[var(--surface-subtle)] hover:text-[var(--ink)] lg:hidden"
              aria-label="Search components"
            >
              <Search className="h-4 w-4" />
            </button>
            <AccentMenu accent={accent} setAccent={setAccent} />
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition hover:text-[var(--ink)]"
              aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {dark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--line)] bg-[var(--surface)] md:hidden"
              aria-label="Open menu"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 top-16 z-40 md:hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/20"
            onClick={() => setMobileOpen(false)}
          />
          <nav
            className="animate-enter relative z-10 border-b border-[var(--line)] bg-[var(--surface)] p-4 shadow-xl"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = route.page === item.page;
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => go(item.path)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium",
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                      : "text-[var(--muted)]",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.label}
                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  )}
                </button>
              );
            })}
            <div className="mt-3 border-t border-[var(--line)] pt-4">
              <p className="mb-2.5 text-xs font-semibold text-[var(--muted)]">
                Accent color
              </p>
              <AccentSwitcher
                value={accent}
                onValueChange={setAccent}
                showLabels
              />
            </div>
          </nav>
        </div>
      )}
      <SearchCommand
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        navigate={navigate}
      />
    </>
  );
}

export function CommandHint() {
  return (
    <span className="inline-flex items-center gap-1 text-[var(--muted)]">
      <Command className="h-3 w-3" /> K
    </span>
  );
}
