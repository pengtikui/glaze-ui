---
title: Colors
navLabel: Colors
description: Accent color, 9 pastel families, neutrals, status colors, and chart palettes.
section: foundations
order: 1
interactiveWidget: foundations-colors
---

## Basic Rules

- Always use token classes (`bg-glaze-*`, `text-glaze-*`, `border-glaze-*`) or `var(--glaze-*)`.
- Never hard-code `#Hex`, `bg-white`, `text-white`, or `bg-white/60`, or dark mode will break.
- Keep interactive UI controls on one `accent`; combine multi-tone Bento cards using the curated `BENTO_PALETTES` modes instead of ad-hoc rainbow fills.

## Accent Color

Focus rings, selected states, links, progress bars, and the first chart series read `accent`. Components with a `hue` prop default to `hue="accent"`.

`accent` defaults to `periwinkle`. Switch it in two ways:

1. Use a built-in preset: add `glaze-accent-<hue>` (any of the 9 pastel colors).
2. Use a custom brand color: override the 6 variables.

Apply app-wide accents on `<html>` so portalled menus and dialogs follow. Apply local accents on any container.

```html
<!-- Switch to a built-in color -->
<html class="glaze-accent-aqua">
```

```css
/* Custom brand color — define both light and dark */
:root {
  --glaze-accent-50: #eff6ff;
  --glaze-accent-100: #dbeafe;
  --glaze-accent-300: #93c5fd;
  --glaze-accent-500: #2563eb;
  --glaze-accent-700: #1d4ed8;
  --glaze-accent-900: #1e3a8a;
}

.dark {
  --glaze-accent-50: #131c2e;
  --glaze-accent-100: #1a2944;
  --glaze-accent-300: #2c4a7c;
  --glaze-accent-500: #3b82f6;
  --glaze-accent-700: #93c5fd;
  --glaze-accent-900: #dbeafe;
}
```

## 9 Pastel Colors & 6 Shades

The 9 colors are `sky`, `mint`, `peach`, `lilac`, `rose`, `lemon`, `aqua`, `periwinkle`, and `coral`. Each has 6 fixed shades:

| Shade | Use | Example |
| --- | --- | --- |
| `50` | Subtle tint, status banner background | `bg-glaze-mint-50` |
| `100` | Pastel card fill, tag fill, icon box | `bg-glaze-accent-100` |
| `300` | Borders, soft chart fills, accent on dark cards | `border-glaze-sky-300` |
| `500` | Primary chart series, switch tracks, dots, focus rings | `ring-glaze-accent-500` |
| `700` | Labels, links, icons on light tints | `text-glaze-accent-700` |
| `900` | Headings and body text on light tints | `text-glaze-accent-900` |

A `100` fill paired with `700` or `900` text keeps contrast in both light and dark mode. White text on a `500` fill only reaches about 3:1, so small text does not go there: a filled chip with text uses `bg-glaze-<hue>-700 text-glaze-on-inverse`; text that must sit on a `500` fill uses `text-glaze-on-accent-ink` (dark in both modes); icons and switch thumbs on a `500` fill use `text-glaze-on-accent` (white in both modes).

## Card Tones & Multi-Tone Bento Recipes

`<Tile>` supports 15 `tone` values: `white`, `accent`, 9 pastel colors, and 4 dark tones (`ink`, `sky-dark`, `lilac-dark`, `aqua-dark`).

Pick one of three color modes based on the product domain and reuse one of the 6 curated palettes exported as `BENTO_PALETTES` in `@/lib/tokens`:

| Mode | White Share | Palettes (`BENTO_PALETTES`) | Pastels + Deep Anchor | Best For |
| --- | --- | --- | --- | --- |
| **Restrained (`restrained`)** | ~70% | `monochrome-pro` | `accent` + `ink` (≤2 deep) | Finance terminals, enterprise admin, cloud ops, settings |
| **Harmonious (`harmonious`)** | ~55% | `mineral-cool`, `glaze-studio` | 2–3 analogous pastels + matching `*-dark` (1 deep) | AI studios, engineering workspaces, SaaS analytics, productivity |
| **Expressive (`expressive`)** | ~40–45% | `botanical`, `warm-editorial`, `pastel-bento` | 3 coordinated pastels + `ink` / `aqua-dark` (1 deep) | Personal life OS, smart home, creator hubs, Bento showcases |

Five rules keep multi-tone grids clean and legible:

- **Area-inverse saturation**: Keep dense or large cards (`L`, `T`, `F` tables, forms, long lists, complex charts) on `tone="white"`; apply pastel tones to smaller `S` / `W` highlight cards.
- **No adjacent same-tone touching**: Avoid placing identical pastel tones side by side or stacked vertically; one screen shows at most 3 pastel hues; expressive and harmonious pages take 1 deep tile, restrained pages up to 2, kept apart.
- **Blocks follow the page**: Cards inside a block use `white`, `accent` and at most one deep tile instead of fixed hues; any other hue only carries status (`mint` healthy, `peach` warning, `coral` failure).
- **White breathing floor**: Keep at least 40% `white` cards even in `expressive` mode.
- **Inner-card restraint**: Use `glaze-glass-60` or `glass(0.6)` for translucent white blocks inside pastel cards (never `bg-white/60`), avoid stacking unrelated saturated tags on colored tiles, and avoid decorative `coral` / `mint` on ops or finance pages where status and market trends take priority.

## Neutrals

13 neutral steps cover backgrounds, borders, and text. Light and dark values flip automatically while keeping the same roles:

| Group | Tokens | Use |
| --- | --- | --- |
| Background | `canvas` | Page background |
| Surfaces | `n0`, `n25`, `n50` | Cards, inner blocks & inputs, soft fills |
| Borders & disabled | `n100`, `n150`, `n300`, `n400` | Overlay borders, list dividers, disabled state, control borders |
| Text | `n900`, `n800`, `n700`, `n600`, `n500` | Headings & body, secondary body, labels, captions, meta text & placeholders |

Page titles use `text-glaze-n900`, not accent colors.

## Status & Market Trend Colors

5 statuses map to fixed colors through `SEMANTIC_TOKENS` and `<StatusPill>`:

| Status | Color | Typical use |
| --- | --- | --- |
| `normal` | `mint` | Healthy, success, online |
| `warning` | `peach` | Caution, near limit, pending |
| `error` | `coral` | Error, failed, outage |
| `info` | `sky` | In progress, informational |
| `disabled` | `n300` / `n700` | Disabled, off |

- Show status pills only where state needs attention, at most one per card.
- Price changes, profit/loss, buy/sell, and cash flow read `TREND_HUES` and `TREND_STATUS`. Defaults follow red-up / green-down (`coral` up, `mint` down); swap both entries in `lib/tokens.ts` for green-up / red-down.
- Write deltas (like `+18.4%`) as colored text without a pill background.

## Chart Colors

`DATAVIZ_PALETTES` provides 4 scales:

| Palette | Order | When to use |
| --- | --- | --- |
| `series` | Accent `500` → Accent `700` → Neutral `n400` → Accent `300`, then other colors from series 5 | Default for line, bar, and area charts |
| `categorical` | 8 distinct `500` colors | Unrelated categories (pie charts, grouped bars) |
| `sequential` | 5 steps from Accent `100` to `900` | Single-metric intensity, heatmaps |
| `diverging` | Coral `700→300` → Neutral `n50` → Aqua `300→700` | Positive/negative variance |

## Usage in Code

```tsx
import {
  HUE_PALETTES,
  TILE_THEMES,
  BENTO_PALETTES,
  pickBentoTone,
  SEMANTIC_TOKENS,
  TREND_HUES,
  DATAVIZ_PALETTES,
  alpha,
  glass,
  HUE_HEX,
} from '@/lib/tokens'

// Pick a curated palette and apply its accent class on the page root
const palette = BENTO_PALETTES['pastel-bento']

// <div className={palette.accentClass}>
//   <HeroMetricCard tone={palette.hero} />
//   <MetricCard tone={pickBentoTone(palette.id, 'highlight', 0)} />
//   <DataTableCard tone={pickBentoTone(palette.id, 'dense')} /> // always 'white'
// </div>
```

- Use `HUE_PALETTES`, `TILE_THEMES`, and related exports in styles—their values are `var(--glaze-*)` references that adapt with zero re-renders.
- Use `alpha(color, 25)` for translucency instead of `${hex}40`.
- When `<canvas>` or image exports need literal hex values, read `HUE_HEX[resolvedTheme]` or `NEUTRAL_HEX[resolvedTheme]`.
- See [Dark Mode](/en/docs/foundations/dark-mode) for surface inversion details.
