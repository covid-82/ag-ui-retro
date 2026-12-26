import { useCallback, useEffect, useState } from "react";
import {
  AmberBadge,
  CreamCard,
  GlossyButton,
  LedCounter,
  NavPill,
  RetroAlert,
  RetroBox,
  RetroDialog,
  RetroInput,
  RetroSelect,
  RetroShell,
  RetroTabs,
  RetroTextarea,
  SkipLink,
  TickerBar,
} from "@covid-82/ag-ui-retro";

type Page = "home" | "components" | "docs";

function parsePage(pathname: string): Page {
  if (pathname.startsWith("/components")) return "components";
  if (pathname.startsWith("/docs")) return "docs";
  return "home";
}

export default function App() {
  const [page, setPage] = useState<Page>(() => parsePage(window.location.pathname));
  const [hits, setHits] = useState(42819);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [tab, setTab] = useState("overview");
  const [note, setNote] = useState("");
  const [saved, setSaved] = useState(false);

  const navigate = useCallback((next: Page) => {
    const path = next === "home" ? "/" : `/${next}`;
    if (window.location.pathname !== path) {
      window.history.pushState(null, "", path);
    }
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const onPop = () => setPage(parsePage(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <div className="mx-auto max-w-[1040px]">
      <SkipLink targetId="main-content" />

      <RetroShell>
        <header className="retro-gloss-bar flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("home")}
              className="flex cursor-pointer items-center gap-2 text-left text-base font-bold text-white"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] border border-[#bae6fd] bg-[#0a0f0d] font-mono text-xs text-[#00ff66]">
                AG
              </span>
              <span>ag-ui-retro</span>
            </button>
            <AmberBadge>v1.0.0</AmberBadge>
          </div>

          <nav aria-label="Main navigation" className="flex flex-wrap gap-1.5">
            <NavPill active={page === "home"} onClick={() => navigate("home")}>
              Home
            </NavPill>
            <NavPill active={page === "components"} onClick={() => navigate("components")}>
              Components
            </NavPill>
            <NavPill active={page === "docs"} onClick={() => navigate("docs")}>
              Docs
            </NavPill>
          </nav>
        </header>

        <TickerBar
          items={[
            "Retro Web 2.0 / Aqua Gloss React UI",
            "Used in production on cv.adgzmn.biz.id",
            "Zero external font downloads (Verdana / Trebuchet MS / Courier New)",
            "Part of the ag-ui family (@covid-82/ag-ui-retro)",
          ]}
        />

        <main id="main-content" className="space-y-5 bg-[#eef5fb] p-4 sm:p-6">
          {page === "home" && (
            <>
              <div className="grid gap-5 lg:grid-cols-[1.618fr_1fr]">
                <RetroBox title="Welcome to ag-ui-retro" right={<AmberBadge>MIT</AmberBadge>}>
                  <h1 className="text-2xl font-bold leading-tight text-[#0f172a] sm:text-3xl">
                    Retro Web 2.0 React components built for real products.
                  </h1>
                  <p className="mt-3 text-xs leading-[1.618] text-[#334155] sm:text-sm">
                    Glossy bevel buttons, ridge window frames, cream dashed cards, amber marquee
                    tickers, and green LED counters — extracted from the UI used on{" "}
                    <a
                      href="https://cv.adgzmn.biz.id"
                      target="_blank"
                      rel="noreferrer"
                      className="font-bold text-[#0369a1] underline"
                    >
                      cv.adgzmn.biz.id
                    </a>
                    .
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <GlossyButton variant="primary" size="md" onClick={() => navigate("components")}>
                      Browse 13 Components
                    </GlossyButton>
                    <GlossyButton size="md" onClick={() => navigate("docs")}>
                      Install Guide
                    </GlossyButton>
                  </div>
                </RetroBox>

                <RetroBox title="Quick Stats" right={<span className="text-[11px]">LIVE</span>}>
                  <div className="space-y-3">
                    <CreamCard className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#451a03]">Visitor Hits</span>
                      <LedCounter value={hits} />
                    </CreamCard>
                    <div className="flex flex-wrap gap-2">
                      <GlossyButton size="sm" onClick={() => setHits((n) => n + 1)}>
                        +1 Hit
                      </GlossyButton>
                      <GlossyButton size="sm" variant="primary" onClick={() => setDialogOpen(true)}>
                        Open Window
                      </GlossyButton>
                    </div>
                    <RetroAlert tone="info" title="Part of ag-ui family">
                      Need the clean modern edition? Check{" "}
                      <a
                        href="https://agui.adgzmn.biz.id"
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold underline"
                      >
                        agui.adgzmn.biz.id
                      </a>
                      .
                    </RetroAlert>
                  </div>
                </RetroBox>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <CreamCard>
                  <AmberBadge>STYLE</AmberBadge>
                  <h2 className="mt-2 text-sm font-bold text-[#0f172a]">Aqua Gloss Bevels</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Authentic multi-stop CSS gradients, 4px double chrome frames, and ridge window
                    borders — no flat AI templates.
                  </p>
                </CreamCard>
                <CreamCard>
                  <AmberBadge>A11Y</AmberBadge>
                  <h2 className="mt-2 text-sm font-bold text-[#0f172a]">Modern Accessibility</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Arrow-key tabs, Escape-dismissible dialogs, SkipLink, and
                    prefers-reduced-motion built in.
                  </p>
                </CreamCard>
                <CreamCard>
                  <AmberBadge>SPEED</AmberBadge>
                  <h2 className="mt-2 text-sm font-bold text-[#0f172a]">Zero Font Downloads</h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                    Uses native system fonts (Verdana, Trebuchet MS, Courier New) for instant first
                    paint.
                  </p>
                </CreamCard>
              </div>
            </>
          )}

          {page === "components" && (
            <div className="space-y-5">
              <RetroBox title="Buttons & Badges" right={<AmberBadge>INTERACTIVE</AmberBadge>}>
                <div className="flex flex-wrap items-center gap-2.5">
                  <GlossyButton>Default Silver</GlossyButton>
                  <GlossyButton variant="primary">Primary Gloss</GlossyButton>
                  <GlossyButton variant="danger">Delete Item</GlossyButton>
                  <GlossyButton disabled>Disabled</GlossyButton>
                  <AmberBadge>BETA</AmberBadge>
                  <AmberBadge>ONLINE</AmberBadge>
                  <LedCounter value={hits} label="HITS" />
                </div>
              </RetroBox>

              <div className="grid gap-5 lg:grid-cols-[1.618fr_1fr]">
                <RetroBox title="Tabs & Alerts">
                  <RetroTabs
                    value={tab}
                    onValueChange={setTab}
                    ariaLabel="Demo retro tabs"
                    items={[
                      {
                        value: "overview",
                        label: "Overview",
                        content: (
                          <div className="space-y-2.5">
                            <RetroAlert tone="info" title="Info">
                              Press Left/Right arrow keys while focused on a tab.
                            </RetroAlert>
                            <RetroAlert tone="success" title="Success">
                              All accessibility checks pass via vitest-axe.
                            </RetroAlert>
                          </div>
                        ),
                      },
                      {
                        value: "alerts",
                        label: "More Alerts",
                        content: (
                          <div className="space-y-2.5">
                            <RetroAlert tone="warning" title="Warning">
                              Amber tokens match the classic marquee bar.
                            </RetroAlert>
                            <RetroAlert tone="danger" title="Error">
                              Something went wrong. Please retry.
                            </RetroAlert>
                          </div>
                        ),
                      },
                    ]}
                  />
                </RetroBox>

                <RetroBox title="Inset Form Controls">
                  <form
                    className="space-y-3"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSaved(true);
                    }}
                  >
                    <label className="block text-xs font-bold text-[#0f172a]">
                      Preset
                      <RetroSelect className="mt-1" defaultValue="blue">
                        <option value="blue">Aqua Blue (Classic)</option>
                        <option value="amber">Amber Gold</option>
                      </RetroSelect>
                    </label>
                    <label className="block text-xs font-bold text-[#0f172a]">
                      Guestbook note
                      <RetroInput
                        className="mt-1"
                        placeholder="Cool retro UI!"
                        value={note}
                        onChange={(e) => {
                          setNote(e.target.value);
                          setSaved(false);
                        }}
                      />
                    </label>
                    <label className="block text-xs font-bold text-[#0f172a]">
                      Message
                      <RetroTextarea className="mt-1" rows={2} placeholder="Write a message..." />
                    </label>
                    <GlossyButton type="submit" variant="primary">
                      Save Entry
                    </GlossyButton>
                    {saved && (
                      <RetroAlert tone="success">
                        Saved: {note || "Empty guestbook note"}
                      </RetroAlert>
                    )}
                  </form>
                </RetroBox>
              </div>
            </div>
          )}

          {page === "docs" && (
            <div className="space-y-5">
              <RetroBox title="1. Install @covid-82/ag-ui-retro">
                <p className="mb-2 text-xs text-[#334155]">
                  Published on GitHub Packages. Add the scope registry to <code>.npmrc</code>:
                </p>
                <pre className="retro-led overflow-x-auto rounded-[4px] p-3 text-xs leading-relaxed">
{`@covid-82:registry=https://npm.pkg.github.com

npm install @covid-82/ag-ui-retro`}
                </pre>
              </RetroBox>

              <RetroBox title="2. Import Tokens & Use Components">
                <pre className="retro-led overflow-x-auto rounded-[4px] p-3 text-xs leading-relaxed">
{`import "@covid-82/ag-ui-retro/tokens.css";
import { GlossyButton, RetroBox, RetroShell } from "@covid-82/ag-ui-retro";

export function App() {
  return (
    <RetroShell className="max-w-xl mx-auto">
      <RetroBox title="Hello Web 2.0">
        <GlossyButton variant="primary">Click Me</GlossyButton>
      </RetroBox>
    </RetroShell>
  );
}`}
                </pre>
              </RetroBox>

              <RetroBox title="3. Where This UI Came From">
                <p className="text-xs leading-relaxed text-[#334155]">
                  This package extracts the real production interface from my personal portfolio at{" "}
                  <a
                    href="https://cv.adgzmn.biz.id"
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[#0369a1] underline"
                  >
                    cv.adgzmn.biz.id
                  </a>
                  . It is the nostalgic sibling of{" "}
                  <a
                    href="https://github.com/covid-82/ag-ui"
                    target="_blank"
                    rel="noreferrer"
                    className="font-bold text-[#0369a1] underline"
                  >
                    @covid-82/ag-ui
                  </a>
                  .
                </p>
              </RetroBox>
            </div>
          )}
        </main>

        <footer className="retro-gloss-bar flex flex-col gap-2 px-4 py-3 text-[11px] sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 ag-ui-retro · MIT License · Used on cv.adgzmn.biz.id</span>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://github.com/covid-82/ag-ui-retro"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[#fef3c7]"
            >
              GitHub
            </a>
            <a
              href="https://github.com/covid-82/ag-ui"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[#fef3c7]"
            >
              ag-ui
            </a>
            <a
              href="https://cv.adgzmn.biz.id"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[#fef3c7]"
            >
              cv.adgzmn.biz.id
            </a>
          </div>
        </footer>
      </RetroShell>

      <RetroDialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Retro Window Dialog">
        <p className="text-xs leading-relaxed text-[#334155]">
          This modal uses a sibling <code>aria-hidden</code> backdrop and closes when you press{" "}
          <strong>Escape</strong> or click outside.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <GlossyButton onClick={() => setDialogOpen(false)}>Cancel</GlossyButton>
          <GlossyButton variant="primary" onClick={() => setDialogOpen(false)}>
            Got it
          </GlossyButton>
        </div>
      </RetroDialog>
    </div>
  );
}
