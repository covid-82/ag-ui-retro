import { useState } from "react";
import {
  AmberBadge,
  CreamCard,
  CursorTrailToggle,
  GlossyButton,
  LedCounter,
  NavPill,
  PinBadge,
  RetroAccordion,
  RetroAlert,
  RetroAvatar,
  RetroAvatarGroup,
  RetroBadge88x31,
  RetroBarChart,
  RetroBottomNav,
  RetroBox,
  RetroBreadcrumb,
  RetroCheckbox,
  RetroChip,
  RetroCodeBlock,
  RetroDialog,
  RetroDivider,
  RetroDrawer,
  RetroDropdownMenu,
  RetroEmptyState,
  RetroFileUpload,
  RetroFooter,
  RetroHeader,
  RetroHero,
  RetroImage,
  RetroInput,
  RetroNumberInput,
  RetroPagination,
  RetroProgress,
  RetroRadio,
  RetroSearchInput,
  RetroSelect,
  RetroShell,
  RetroSidebar,
  RetroSkeleton,
  RetroSpinner,
  RetroStatCard,
  RetroStepper,
  RetroSwitch,
  RetroTable,
  RetroTabs,
  RetroTextarea,
  RetroTimeline,
  RetroToast,
  RetroTooltip,
  TickerBar,
} from "@covid-82/ag-ui-retro";

export function LivePreview({ id }: { id: string }) {
  const [count, setCount] = useState(509);
  const [tab, setTab] = useState("a");
  const [bottom, setBottom] = useState("home");
  const [page, setPage] = useState(1);
  const [qty, setQty] = useState(3);
  const [checked, setChecked] = useState(true);
  const [radio, setRadio] = useState("pro");
  const [sw, setSw] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [chips, setChips] = useState(["React", "Aqua Gloss", "WCAG"]);

  switch (id) {
    case "retro-shell":
      return (
        <RetroShell className="w-full max-w-sm">
          <div className="retro-gloss-bar px-3 py-1.5 text-xs font-bold">Window Shell</div>
          <div className="bg-[#f8fafc] p-3 text-xs text-[#334155]">
            4px double #bae6fd border with deep blue drop shadow.
          </div>
        </RetroShell>
      );
    case "retro-box":
      return (
        <RetroBox title="About Window" right={<AmberBadge>OPEN</AmberBadge>} className="w-full max-w-sm">
          <p className="text-xs text-[#334155]">Ridge frame, glossy blue titlebar, and window dots.</p>
        </RetroBox>
      );
    case "ticker-bar":
      return (
        <TickerBar
          className="w-full"
          items={["BREAKING: v1.0.0 LIVE", "PURE RETRO WEB 2.0", "ZERO EXTERNAL FONTS"]}
        />
      );
    case "led-counter":
      return (
        <div className="flex flex-wrap items-center gap-3">
          <LedCounter value={count} label="HITS" />
          <GlossyButton size="sm" onClick={() => setCount((n) => n + 1)}>
            +1 Hit
          </GlossyButton>
        </div>
      );
    case "cursor-trail":
      return <CursorTrailToggle defaultEnabled />;
    case "retro-divider":
      return (
        <div className="w-full max-w-sm text-center text-xs text-[#475569]">
          <p>Above divider</p>
          <RetroDivider />
          <p>Below divider</p>
        </div>
      );
    case "glossy-button":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <GlossyButton variant="primary">Primary Gloss</GlossyButton>
          <GlossyButton>Silver</GlossyButton>
          <GlossyButton variant="danger">Danger</GlossyButton>
        </div>
      );
    case "badges-chips":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <AmberBadge>ONLINE</AmberBadge>
          <PinBadge />
          {chips.map((c, i) => (
            <RetroChip
              key={c}
              tone={i === 0 ? "sky" : i === 1 ? "amber" : "emerald"}
              onRemove={() => setChips((list) => list.filter((x) => x !== c))}
            >
              {c}
            </RetroChip>
          ))}
        </div>
      );
    case "retro-inputs":
      return (
        <div className="w-full max-w-xs space-y-2">
          <RetroInput placeholder="you@example.com" />
          <RetroSelect defaultValue="pro">
            <option value="free">Starter Plan</option>
            <option value="pro">Pro Plan</option>
          </RetroSelect>
          <RetroTextarea rows={2} placeholder="Guestbook note..." />
        </div>
      );
    case "selection-controls":
      return (
        <div className="flex flex-col items-start gap-2.5">
          <RetroCheckbox label="Enable notifications" checked={checked} onChange={setChecked} />
          <div className="flex gap-4">
            <RetroRadio name="demo" value="free" label="Starter" checked={radio === "free"} onChange={setRadio} />
            <RetroRadio name="demo" value="pro" label="Pro" checked={radio === "pro"} onChange={setRadio} />
          </div>
          <RetroSwitch label="Auto-sync" checked={sw} onChange={setSw} />
        </div>
      );
    case "number-input":
      return <RetroNumberInput label="Seats" value={qty} onChange={setQty} min={1} max={12} />;
    case "file-upload":
      return <RetroFileUpload multiple className="w-full max-w-xs" />;
    case "cream-card":
      return (
        <CreamCard className="w-full max-w-xs">
          <AmberBadge>FEATURED</AmberBadge>
          <p className="mt-2 text-xs font-bold text-[#0f172a]">Warm Cream Surface</p>
          <p className="mt-1 text-[11px] text-[#475569]">1.5px dashed #c9b458 border.</p>
        </CreamCard>
      );
    case "stat-card":
      return (
        <div className="grid w-full max-w-sm grid-cols-1 gap-2.5 sm:grid-cols-2">
          <RetroStatCard label="MRR" value="$12,480" delta="+14%" tone="up" />
          <RetroStatCard label="Churn" value="1.2%" delta="-0.3%" tone="down" />
        </div>
      );
    case "retro-table":
      return (
        <RetroTable
          className="w-full"
          columns={[
            { key: "user", header: "User" },
            { key: "plan", header: "Plan" },
            { key: "mrr", header: "MRR", align: "right" },
          ]}
          data={[
            { id: 1, user: "Alex", plan: "Pro", mrr: "$49" },
            { id: 2, user: "Nina", plan: "Team", mrr: "$199" },
            { id: 3, user: "Sam", plan: "Starter", mrr: "$19" },
          ]}
        />
      );
    case "pagination":
      return <RetroPagination page={page} totalPages={4} onPageChange={setPage} />;
    case "bar-chart":
      return (
        <RetroBarChart
          className="w-full max-w-sm"
          data={[
            { label: "Mon", value: 38 },
            { label: "Tue", value: 64 },
            { label: "Wed", value: 52 },
            { label: "Thu", value: 91 },
            { label: "Fri", value: 74 },
          ]}
        />
      );
    case "timeline":
      return (
        <RetroTimeline
          className="w-full max-w-xs"
          items={[
            { time: "09:15", title: "Deploy triggered", detail: "Branch main" },
            { time: "09:16", title: "Build passed", detail: "Zero warnings" },
          ]}
        />
      );
    case "avatar":
      return (
        <div className="flex items-center gap-4">
          <RetroAvatar initials="AX" status="online" />
          <RetroAvatarGroup>
            <RetroAvatar initials="MK" status="online" />
            <RetroAvatar initials="DL" status="offline" />
            <RetroAvatar initials="+4" />
          </RetroAvatarGroup>
        </div>
      );
    case "retro-image":
      return (
        <RetroImage
          src="/og-image.svg"
          alt="AG UI Retro banner"
          aspect="16 / 9"
          caption="Lazy loaded · async decode · anti-CLS"
          className="w-full max-w-xs"
        />
      );
    case "code-block":
      return (
        <RetroCodeBlock
          title="Terminal"
          code="npm install @covid-82/ag-ui-retro"
          className="w-full max-w-sm"
        />
      );
    case "nav-pill":
      return (
        <div className="flex flex-wrap justify-center gap-1.5">
          <NavPill active>Home</NavPill>
          <NavPill>Dashboard</NavPill>
          <NavPill>Docs</NavPill>
        </div>
      );
    case "bottom-nav":
      return (
        <div className="retro-box w-full max-w-xs">
          <div className="bg-white p-3 text-center text-xs font-bold text-[#475569]">
            Active tab: {bottom}
          </div>
          <RetroBottomNav
            activeValue={bottom}
            onValueChange={setBottom}
            items={[
              { value: "home", label: "Home" },
              { value: "orders", label: "Orders" },
              { value: "profile", label: "Profile" },
            ]}
          />
        </div>
      );
    case "breadcrumb":
      return (
        <RetroBreadcrumb
          items={[{ label: "Home", onClick: () => {} }, { label: "Billing", onClick: () => {} }, { label: "Invoices" }]}
        />
      );
    case "stepper":
      return <RetroStepper steps={["Account", "Plan", "Launch"]} activeStep={1} />;
    case "retro-tabs":
      return (
        <RetroTabs
          className="w-full max-w-sm"
          value={tab}
          onValueChange={setTab}
          items={[
            { value: "a", label: "General", content: <p className="text-xs">Use ArrowLeft / ArrowRight keys.</p> },
            { value: "b", label: "Security", content: <p className="text-xs">Keyboard accessible tab panel.</p> },
          ]}
        />
      );
    case "accordion":
      return (
        <RetroAccordion
          className="w-full max-w-sm"
          items={[
            { id: "1", title: "Does it require dark mode?", content: "No. One cohesive Aqua Gloss theme." },
            { id: "2", title: "Works for SaaS dashboards?", content: "Yes — tables, charts, KPI cards, and forms." },
          ]}
        />
      );
    case "overlays-feedback":
      return (
        <div className="w-full max-w-sm space-y-2.5">
          <RetroAlert tone="info" title="Notice">
            All overlays support Escape key closing.
          </RetroAlert>
          <RetroProgress value={72} label="Upload progress" />
          <div className="flex flex-wrap items-center gap-2">
            <GlossyButton size="sm" variant="primary" onClick={() => setDialogOpen(true)}>
              Dialog
            </GlossyButton>
            <GlossyButton size="sm" onClick={() => setDrawerOpen(true)}>
              Drawer
            </GlossyButton>
            <GlossyButton size="sm" onClick={() => setToast(true)}>
              Toast
            </GlossyButton>
            <RetroSpinner label="Sync" />
          </div>
          <RetroDialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="Retro Window Dialog">
            <p className="text-xs text-[#334155]">Closes with Escape or backdrop click.</p>
          </RetroDialog>
          <RetroDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Mobile Filter Sheet">
            <p className="text-xs text-[#334155]">Slide panel for filters or mobile details.</p>
          </RetroDrawer>
          {toast && <RetroToast message="Saved successfully!" onClose={() => setToast(false)} />}
        </div>
      );
    case "retro-header":
      return (
        <div className="w-full overflow-hidden rounded-[6px] border border-[#94a3b8]">
          <RetroHeader
            brand={<span className="text-sm font-extrabold">RetroApp</span>}
            items={[
              { label: "Home", active: true },
              { label: "Components" },
              { label: "Docs" },
            ]}
            actions={
              <GlossyButton size="sm" variant="primary">
                Launch
              </GlossyButton>
            }
          />
        </div>
      );
    case "retro-hero":
      return (
        <RetroHero
          className="w-full"
          badge={<AmberBadge>v1.1.0</AmberBadge>}
          title="Aqua Gloss UI for React apps"
          description="One cohesive retro theme with native system fonts and keyboard accessibility."
          actions={
            <>
              <GlossyButton size="sm" variant="primary">
                Get Started
              </GlossyButton>
              <GlossyButton size="sm">View Docs</GlossyButton>
            </>
          }
          media={
            <div className="flex flex-col items-center gap-2 py-4">
              <LedCounter value={1024} digits={5} label="USERS" />
              <span className="text-[11px] font-bold text-[#475569]">Live preview slot</span>
            </div>
          }
        />
      );
    case "retro-footer":
      return (
        <div className="w-full space-y-3">
          <div className="overflow-hidden rounded-[6px] border border-[#94a3b8]">
            <RetroFooter
              brand="ag-ui-retro"
              description="Retro Web 2.0 React UI kit."
              columns={[
                { heading: "Product", links: [{ label: "Components", href: "#catalog" }, { label: "Docs", href: "#docs" }] },
                { heading: "Links", links: [{ label: "GitHub", href: "https://github.com/covid-82/ag-ui-retro", external: true }] },
              ]}
              copyright="© 2026 ag-ui-retro"
              right={<AmberBadge>ONLINE</AmberBadge>}
            />
          </div>
          <div className="overflow-hidden rounded-[6px] border border-[#94a3b8]">
            <RetroFooter
              variant="dark"
              copyright={
                <>
                  © 2026 <strong className="text-white">Adi Gusman</strong>. Made with love &amp; clean code
                </>
              }
              badges={
                <>
                  <RetroBadge88x31 prefix="W3C" topText="VALID" bottomText="HTML5" prefixBg="#e34f26" bg="#1e293b" bottomColor="#fbbf24" />
                  <RetroBadge88x31 prefix="CSS" topText="TAILWIND" bottomText="v4" prefixBg="#0284c7" bg="#0f172a" topColor="#7dd3fc" bottomColor="#f8fafc" />
                  <RetroBadge88x31 prefix="OK" topText="MODERN" bottomText="BROWSER" prefixBg="#16a34a" bg="#14532d" topColor="#dcfce7" bottomColor="#ffffff" />
                </>
              }
              tagline="Optimized for modern browsers • Fully responsive"
            />
          </div>
        </div>
      );
    case "retro-sidebar":
      return (
        <RetroSidebar
          header="SaaS Admin"
          groups={[
            { label: "Menu", items: [{ label: "Overview", active: true }, { label: "Orders" }, { label: "Reports" }] },
            { label: "Account", items: [{ label: "Settings" }, { label: "Billing" }] },
          ]}
        />
      );
    case "empty-skeleton-search":
      return (
        <div className="w-full max-w-sm space-y-3">
          <RetroSearchInput value={searchQ} onChange={setSearchQ} placeholder="Search projects..." />
          <div className="space-y-1.5">
            <RetroSkeleton className="h-4 w-3/4" />
            <RetroSkeleton className="h-4 w-1/2" />
          </div>
          <RetroEmptyState
            title="No matching rows"
            description={searchQ ? `Nothing matched "${searchQ}".` : "Adjust your filter or add a new item."}
            action={<GlossyButton size="sm" onClick={() => setSearchQ("")}>Reset</GlossyButton>}
          />
        </div>
      );
    case "dropdown-tooltip":
      return (
        <div className="flex flex-wrap items-center gap-3">
          <RetroDropdownMenu
            label="Actions"
            items={[
              { label: "Edit row", onSelect: () => {} },
              { label: "Duplicate", onSelect: () => {} },
              { label: "Delete", danger: true, onSelect: () => {} },
            ]}
          />
          <RetroTooltip content="Keyboard shortcut: Ctrl+S">
            <GlossyButton size="sm" variant="primary">
              Hover me
            </GlossyButton>
          </RetroTooltip>
        </div>
      );
    default:
      return null;
  }
}
