import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AmberBadge,
  CreamCard,
  CursorTrailToggle,
  GlossyButton,
  LedCounter,
  NavPill,
  PinBadge,
  RetroAlert,
  RetroBox,
  RetroBreadcrumb,
  RetroCodeBlock,
  RetroDivider,
  RetroImage,
  RetroShell,
  RetroTable,
  SkipLink,
  TickerBar,
} from "@covid-82/ag-ui-retro";
import { LivePreview } from "./components/Previews";
import { catalog, categories, type RetroCategory } from "./data/catalog";

type Route =
  | { page: "home" }
  | { page: "docs" }
  | { page: "component"; id: string };

function parsePath(pathname: string): Route {
  const clean = pathname.replace(/\/+$/, "") || "/";
  if (clean === "/docs") return { page: "docs" };
  if (clean.startsWith("/components/")) {
    return { page: "component", id: clean.slice("/components/".length) };
  }
  return { page: "home" };
}

function readInitialHits(): number {
  const base = 509;
  try {
    const saved = Number(window.localStorage.getItem("ag_retro_hits") || base);
    const next = Number.isFinite(saved) && saved >= base ? saved + 1 : base + 1;
    if (!window.sessionStorage.getItem("ag_retro_hit_counted")) {
      window.sessionStorage.setItem("ag_retro_hit_counted", "1");
      window.localStorage.setItem("ag_retro_hits", String(next));
      return next;
    }
    return Number.isFinite(saved) && saved >= base ? saved : base;
  } catch {
    return base;
  }
}

export default function App() {
  const [route, setRoute] = useState<Route>(() => parsePath(window.location.pathname));
  const [activeCategory, setActiveCategory] = useState<"All" | RetroCategory>("All");
  const [hits] = useState<number>(readInitialHits);

  const navigate = useCallback((path: string) => {
    const next = path.startsWith("/") ? path : `/${path}`;
    if (window.location.pathname !== next) {
      window.history.pushState(null, "", next);
    }
    setRoute(parsePath(next));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const onPop = () => setRoute(parsePath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? catalog
        : catalog.filter((item) => item.category === activeCategory),
    [activeCategory],
  );

  const currentItem =
    route.page === "component"
      ? (catalog.find((c) => c.id === route.id) ?? catalog[0])
      : null;

  const currentIndex = currentItem
    ? catalog.findIndex((c) => c.id === currentItem.id)
    : -1;
  const prevItem =
    currentIndex >= 0
      ? catalog[(currentIndex - 1 + catalog.length) % catalog.length]
      : null;
  const nextItem =
    currentIndex >= 0 ? catalog[(currentIndex + 1) % catalog.length] : null;

  return (
    <div className="mx-auto max-w-[1040px]">
      <SkipLink targetId="main-content" />

      <RetroShell>
        {/* Retro Web 2.0 Glossy Header Banner */}
        <header className="retro-gloss-bar px-4 py-4 text-center sm:px-6 sm:py-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1.5 text-[#e0f2fe]">
              <span>●</span>
              <span>AQUA GLOSS · WEB 2.0</span>
            </span>
            <div className="flex items-center gap-2">
              <AmberBadge>v1.0.0</AmberBadge>
              <a
                href="https://github.com/covid-82/ag-ui-retro"
                target="_blank"
                rel="noreferrer"
                className="retro-btn inline-flex items-center rounded-[4px] px-2.5 py-1 text-[11px] font-bold text-[#0f172a]"
              >
                GitHub
              </a>
            </div>
          </div>

          <div className="mt-4 flex flex-col items-center">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] border-2 border-[#bae6fd] bg-gradient-to-b from-[#0ea5e9] to-[#075985] font-mono text-lg font-extrabold text-white shadow-lg">
              AG
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              AG UI Retro
            </h1>
            <p className="mt-1 text-xs font-bold text-[#e0f2fe] sm:text-sm">
              Retro Web 2.0 React components for websites, SaaS dashboards &amp; mobile apps
            </p>
          </div>

          <div className="mx-auto mt-4 flex max-w-md flex-wrap items-center justify-center gap-3">
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#bae6fd]">
                Visitors
              </span>
              <LedCounter value={hits} digits={6} />
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#bae6fd]">
                Cursor FX
              </span>
              <CursorTrailToggle defaultEnabled />
            </div>
          </div>
        </header>

        {/* Running Amber NEWS Ticker */}
        <TickerBar
          items={[
            "AG UI RETRO v1.0.0 BASE RELEASE",
            "40+ EXPORTS FOR WEBSITES, SAAS DASHBOARDS & MOBILE APPS",
            "ZERO EXTERNAL FONT DOWNLOADS",
            "SINGLE COHESIVE AQUA GLOSS DESIGN SYSTEM",
          ]}
        />

        {/* Classic Wrap-Center NavPill Bar (No Hamburger Menu!) */}
        <nav
          aria-label="Main navigation"
          className="flex flex-wrap items-center justify-center gap-2 border-b-2 border-[#cbd5e1] bg-[#f8fafc] px-3 py-2.5"
        >
          <NavPill active={route.page === "home"} onClick={() => navigate("/")}>
            Home
          </NavPill>
          <NavPill
            active={route.page === "component"}
            onClick={() => navigate("/components/glossy-button")}
          >
            Components
          </NavPill>
          <NavPill active={route.page === "docs"} onClick={() => navigate("/docs")}>
            Docs
          </NavPill>
          <a
            href="https://agui.adgzmn.biz.id"
            target="_blank"
            rel="noreferrer"
            className="retro-nav-pill inline-flex items-center rounded-[4px] px-3 py-1.5 text-xs font-bold"
          >
            AG UI (Modern) ↗
          </a>
        </nav>

        <main id="main-content" className="bg-white p-4 sm:p-6">
          {route.page === "home" && (
            <div>
              <div className="mb-4">
                <h2 className="text-xl font-extrabold text-[#0369a1] sm:text-2xl">
                  Welcome to AG UI Retro!
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#334155] sm:text-sm">
                  One pure Retro Web 2.0 / Aqua Gloss library — no dark mode, no theme switcher,
                  no flat modern leftovers. Every preview below renders directly from{" "}
                  <code className="font-bold text-[#0369a1]">@covid-82/ag-ui-retro</code>.
                </p>
              </div>

              <RetroDivider />

              <div className="mb-4 flex flex-wrap items-center gap-1.5">
                <NavPill
                  active={activeCategory === "All"}
                  onClick={() => setActiveCategory("All")}
                >
                  All ({catalog.length})
                </NavPill>
                {categories.map((cat) => (
                  <NavPill
                    key={cat}
                    active={activeCategory === cat}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </NavPill>
                ))}
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {filtered.map((item) => (
                  <RetroBox
                    key={item.id}
                    title={item.name}
                    right={
                      item.category === "Chrome" ? (
                        <PinBadge label="CORE" />
                      ) : (
                        <AmberBadge>{item.category}</AmberBadge>
                      )
                    }
                    bodyClassName="flex flex-col gap-3 bg-[#fffdf0]"
                  >
                    <p className="text-xs leading-relaxed text-[#475569]">{item.summary}</p>
                    <div className="flex min-h-[120px] items-center justify-center rounded-[4px] border-[1.5px] border-dashed border-[#c9b458] bg-white p-3">
                      <LivePreview id={item.id} />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <code className="truncate font-mono text-[11px] font-bold text-[#0369a1]">
                        {item.exports}
                      </code>
                      <GlossyButton
                        size="sm"
                        variant="primary"
                        onClick={() => navigate(`/components/${item.id}`)}
                      >
                        Docs &amp; Code
                      </GlossyButton>
                    </div>
                  </RetroBox>
                ))}
              </div>
            </div>
          )}

          {route.page === "component" && currentItem && (
            <div className="space-y-5">
              <RetroBreadcrumb
                items={[
                  { label: "Home", onClick: () => navigate("/") },
                  { label: currentItem.category },
                  { label: currentItem.name },
                ]}
              />

              <RetroBox
                title={currentItem.name}
                right={<AmberBadge>{currentItem.category}</AmberBadge>}
                bodyClassName="space-y-4 bg-[#fffdf0]"
              >
                <p className="text-xs leading-relaxed text-[#334155] sm:text-sm">
                  {currentItem.summary}
                </p>
                <div className="flex min-h-[180px] items-center justify-center rounded-[4px] border-[1.5px] border-dashed border-[#c9b458] bg-white p-5">
                  <LivePreview id={currentItem.id} />
                </div>
              </RetroBox>

              <RetroCodeBlock title="USAGE" code={currentItem.code} />

              <RetroTable
                columns={[
                  { key: "name", header: "Prop" },
                  { key: "type", header: "Type" },
                  { key: "defaultVal", header: "Default" },
                  { key: "desc", header: "Description" },
                ]}
                data={currentItem.props}
              />

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                {prevItem && (
                  <GlossyButton onClick={() => navigate(`/components/${prevItem.id}`)}>
                    ← {prevItem.name}
                  </GlossyButton>
                )}
                {nextItem && (
                  <GlossyButton
                    variant="primary"
                    onClick={() => navigate(`/components/${nextItem.id}`)}
                  >
                    {nextItem.name} →
                  </GlossyButton>
                )}
              </div>
            </div>
          )}

          {route.page === "docs" && (
            <div className="space-y-5">
              <RetroBox title="1. Installation (GitHub Packages)">
                <p className="mb-3 text-xs leading-relaxed text-[#334155]">
                  Add the <code>@covid-82</code> scope registry to your <code>.npmrc</code>, then
                  install the package:
                </p>
                <RetroCodeBlock
                  title="Terminal"
                  code={`# .npmrc\n@covid-82:registry=https://npm.pkg.github.com\n\nnpm install @covid-82/ag-ui-retro`}
                />
              </RetroBox>

              <RetroBox title="2. Load Tokens & Wrap App">
                <RetroCodeBlock
                  title="App.tsx"
                  code={`import "@covid-82/ag-ui-retro/tokens.css";\nimport { GlossyButton, RetroBox, RetroShell, TickerBar } from "@covid-82/ag-ui-retro";\n\nexport function App() {\n  return (\n    <RetroShell className="mx-auto max-w-[1040px]">\n      <TickerBar items={["System ready", "v1.0.0 live"]} />\n      <div className="p-4">\n        <RetroBox title="Dashboard">\n          <GlossyButton variant="primary">Get Started</GlossyButton>\n        </RetroBox>\n      </div>\n    </RetroShell>\n  );\n}`}
                />
              </RetroBox>

              <RetroBox title="3. Image Optimization & Core Web Vitals">
                <div className="grid gap-4 sm:grid-cols-2">
                  <CreamCard className="space-y-2">
                    <AmberBadge>SPEED</AmberBadge>
                    <p className="text-xs leading-relaxed text-[#334155]">
                      <strong>RetroImage</strong> sets <code>loading="lazy"</code>,{" "}
                      <code>decoding="async"</code>, explicit <code>aspect-ratio</code> (prevents
                      CLS), and a clean fallback state.
                    </p>
                    <RetroAlert tone="success">
                      System fonts (Verdana, Trebuchet MS, Courier New) = 0 KB font downloads.
                    </RetroAlert>
                  </CreamCard>
                  <RetroImage
                    src="/og-image.svg"
                    alt="AG UI Retro optimized preview"
                    aspect="16 / 9"
                    caption="Aspect-ratio locked to eliminate layout shift"
                  />
                </div>
              </RetroBox>
            </div>
          )}
        </main>

        <footer className="retro-gloss-bar flex flex-col gap-2 border-t-2 border-[#075985] px-4 py-3 text-center text-[11px] font-bold sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <span>© 2026 AG UI Retro · v1.0.0 · MIT License</span>
          <div className="flex flex-wrap justify-center gap-4 uppercase tracking-wide">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="cursor-pointer underline hover:text-[#fde047]"
            >
              HOME
            </button>
            <button
              type="button"
              onClick={() => navigate("/docs")}
              className="cursor-pointer underline hover:text-[#fde047]"
            >
              DOCS
            </button>
            <a
              href="https://github.com/covid-82/ag-ui-retro"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[#fde047]"
            >
              GITHUB
            </a>
            <a
              href="https://agui.adgzmn.biz.id"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[#fde047]"
            >
              AG-UI
            </a>
          </div>
        </footer>
      </RetroShell>
    </div>
  );
}
