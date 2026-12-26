# ag-ui-retro

Retro Web 2.0 / Aqua Gloss React UI component library and CSS token system. Part of the [ag-ui](https://github.com/covid-82/ag-ui) family.

- Showcase & docs: https://retro.adgzmn.biz.id
- Sibling library (modern/clean): https://github.com/covid-82/ag-ui
- Package: `@covid-82/ag-ui-retro` (GitHub Packages)
- License: MIT

## Why this exists

Not every interface needs another flat card grid. `ag-ui-retro` packages classic glossy bevel buttons, ridge window frames, cream dashed cards, amber news tickers, and green LED counters with modern keyboard navigation, ARIA semantics, and `prefers-reduced-motion` support.

It uses native system fonts (`Verdana`, `Trebuchet MS`, `Courier New`), so there are zero external font requests.

## Install

Published on GitHub Packages. Add the `@covid-82` scope registry to `.npmrc`:

```ini
# .npmrc
@covid-82:registry=https://npm.pkg.github.com
```

```bash
npm install @covid-82/ag-ui-retro
```

You can also download the `.tgz` tarball from [GitHub Releases](https://github.com/covid-82/ag-ui-retro/releases).

## Quick start

```tsx
import "@covid-82/ag-ui-retro/tokens.css";
import {
  AmberBadge,
  CreamCard,
  GlossyButton,
  LedCounter,
  RetroBox,
  RetroShell,
  TickerBar,
} from "@covid-82/ag-ui-retro";

export function Example() {
  return (
    <RetroShell className="mx-auto max-w-2xl">
      <TickerBar items={["v1.1.0 live", "Zero external font downloads", "Keyboard accessible"]} />
      <div className="space-y-4 p-4">
        <RetroBox title="System Status" right={<AmberBadge>ONLINE</AmberBadge>}>
          <CreamCard className="flex items-center justify-between gap-4">
            <LedCounter value={42819} label="Visitors" />
            <GlossyButton variant="primary">Launch</GlossyButton>
          </CreamCard>
        </RetroBox>
      </div>
    </RetroShell>
  );
}
```

## Components in `@covid-82/ag-ui-retro`

- `RetroShell` — Double-bordered outer window (`4px double #bae6fd`)
- `RetroBox` — Ridge-framed panel with glossy blue titlebar and window dots
- `GlossyButton` — 3D bevel button (`default` silver → amber hover, `primary` blue gloss, `danger`)
- `NavPill` — Glossy pill navigation item with active bevel state
- `AmberBadge` & `PinBadge` — High-contrast amber/yellow status chips
- `CreamCard` — Warm `#fffdf0` card with dashed `#c9b458` border
- `TickerBar` — Amber marquee bar with `NEWS` badge and Pause/Play control
- `LedCounter` — Dark inset digital counter (`#00ff66` monospace)
- `RetroDivider` — Classic double-etched horizontal divider
- `RetroTabs` — Web 2.0 tab bar with arrow-key and Home/End navigation
- `RetroDialog` — Modal window with glossy titlebar, sibling backdrop, and `Escape` close
- `RetroAlert` — Notice box with semantic tones (`info`, `success`, `warning`, `danger`)
- `RetroInput`, `RetroTextarea`, `RetroSelect` — Inset bevel form controls
- `SkipLink` & `VisuallyHidden` — Built-in accessibility helpers

## Local development

```bash
npm install
npm run dev
```

Checks:

```bash
npm run lint
npm run build:ui
npm run typecheck
npm test
npm run build:web
```

## Releases

Pushing a version tag (`v*`) runs `.github/workflows/release.yml`, which builds `packages/retro`, runs typecheck and tests, publishes `@covid-82/ag-ui-retro` to GitHub Packages, and attaches the `.tgz` tarball to a GitHub Release.

## License

[MIT](./LICENSE) — adgzmn
