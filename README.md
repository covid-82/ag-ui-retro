# ag-ui-retro

Retro Web 2.0 / Aqua Gloss React UI component library for websites, SaaS dashboards, and mobile apps. Part of the [ag-ui](https://github.com/covid-82/ag-ui) family.

- Showcase & docs: https://retro.adgzmn.biz.id
- Sibling library (modern/clean): https://github.com/covid-82/ag-ui
- Package: `@covid-82/ag-ui-retro` (`v1.0.0`, GitHub Packages)
- License: MIT

![ag-ui-retro showcase preview](docs/screenshots/preview.gif)

| Showcase home | RetroTable | RetroStatCard |
| --- | --- | --- |
| ![ag-ui-retro home showcase](docs/screenshots/home.png) | ![ag-ui-retro RetroTable preview](docs/screenshots/table.png) | ![ag-ui-retro RetroStatCard preview](docs/screenshots/stat-card.png) |

## Design principles

- **One cohesive theme:** Aqua Gloss / Web 2.0 (ocean blue dot-grid canvas, double-bordered window shell, glossy metallic bevel buttons, ridge window frames, warm cream dashed cards, amber news ticker, green LED counters). No dark mode or theme switcher bloat.
- **Zero external font downloads:** Native system stack (`Verdana`, `Trebuchet MS`, `Courier New`).
- **Built for real apps:** Includes SaaS dashboard components (`RetroStatCard`, `RetroTable`, `RetroPagination`, `RetroBarChart`, `RetroTimeline`, `RetroAvatar`, `RetroFileUpload`, `RetroNumberInput`) and mobile navigation (`RetroBottomNav`, `RetroDrawer`, `RetroAccordion`, `RetroStepper`).
- **Accessible by default:** Keyboard-navigable tabs, Escape-dismissible dialogs/drawers, `SkipLink`, `VisuallyHidden`, `prefers-reduced-motion`, and automated `vitest-axe` tests.

## Install

Published on GitHub Packages. Add the `@covid-82` scope registry to `.npmrc`:

```ini
# .npmrc
@covid-82:registry=https://npm.pkg.github.com
```

```bash
npm install @covid-82/ag-ui-retro
```

## Quick start

```tsx
import "@covid-82/ag-ui-retro/tokens.css";
import {
  AmberBadge,
  CursorTrailToggle,
  GlossyButton,
  LedCounter,
  RetroBox,
  RetroShell,
  TickerBar,
} from "@covid-82/ag-ui-retro";

export function App() {
  return (
    <RetroShell className="mx-auto max-w-[1040px]">
      <TickerBar items={["v1.0.0 base release", "Zero external fonts", "Keyboard accessible"]} />
      <div className="space-y-4 p-4">
        <RetroBox title="Dashboard" right={<AmberBadge>ONLINE</AmberBadge>}>
          <div className="flex flex-wrap items-center gap-3">
            <LedCounter value={509} label="VISITORS" />
            <CursorTrailToggle defaultEnabled />
            <GlossyButton variant="primary">Launch</GlossyButton>
          </div>
        </RetroBox>
      </div>
    </RetroShell>
  );
}
```

## Component groups

- **Blocks:** `RetroHeader`, `RetroHero`, `RetroFooter` (`classic` & `dark` variants), `RetroBadge88x31`, `RetroSidebar`
- **Chrome:** `RetroShell`, `RetroBox`, `TickerBar`, `LedCounter`, `CursorTrailToggle`, `RetroDivider`
- **Actions & Badges:** `GlossyButton`, `GlossyIconButton`, `AmberBadge`, `PinBadge`, `RetroChip`
- **Forms:** `RetroInput`, `RetroTextarea`, `RetroSelect`, `RetroCheckbox`, `RetroRadio`, `RetroSwitch`, `RetroNumberInput`, `RetroFileUpload`, `RetroSearchInput`
- **SaaS & Data:** `CreamCard`, `RetroStatCard`, `RetroTable`, `RetroPagination`, `RetroBarChart`, `RetroTimeline`, `RetroAvatar`, `RetroAvatarGroup`, `RetroImage`, `RetroCodeBlock`, `RetroEmptyState`, `RetroSkeleton`
- **Mobile & Navigation:** `NavPill`, `RetroBottomNav`, `RetroBreadcrumb`, `RetroStepper`, `RetroTabs`, `RetroAccordion`
- **Overlays, Feedback & A11y:** `RetroDialog`, `RetroDrawer`, `RetroDropdownMenu`, `RetroTooltip`, `RetroAlert`, `RetroToast`, `RetroProgress`, `RetroSpinner`, `SkipLink`, `VisuallyHidden`

## Local development

```bash
npm install
npm run lint
npm run build:ui
npm run typecheck
npm test
npm run build:web
```

## License

[MIT](./LICENSE) — adgzmn
