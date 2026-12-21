---
title: Foundations
navLabel: Foundations
description: Color, typography, radii, spacing, grid, and motion tokens.
order: 3
interactiveWidget: foundations
---

## Using Tokens in Code

```tsx
import {
  HUE_PALETTES,
  TILE_THEMES,
  SEMANTIC_TOKENS,
  DATAVIZ_PALETTES,
} from '@/lib/tokens'
import { DURATION, EASE_STANDARD, PRESS_CLASS } from '@/lib/motion'
```

Always use token classes (`bg-glaze-n25`, `text-glaze-n900`, `bg-glaze-sky-100`, …) rather than hard-coded hex values or `bg-white`, so dark mode adapts cleanly.

## Typography

The default font stack uses **IBM Plex Sans + Noto Sans SC**, with **IBM Plex Mono** for code (all SIL OFL). If web fonts are not loaded, it falls back to native system fonts:

| Role | Variable | Font Family | Weights |
| --- | --- | --- | --- |
| Headings & KPIs | `--font-display` | IBM Plex Sans + Noto Sans SC | `600` (headings) / `700` (large numbers) |
| Body & Controls | `--font-sans` | IBM Plex Sans + Noto Sans SC | `400` / `500` / `600` |
| Code & Monospace | `--font-mono` | IBM Plex Mono + Noto Sans SC | `400` / `500` / `600` (with italics) |

### Typographic Rules

- **Clarity**: On 1x displays (`< 1.5dppx`), keep system subpixel rendering and let CJK fall back to hinted system fonts while keeping `IBM Plex Sans` for Latin and numerals. On HiDPI (`>= 1.5dppx`), load `Noto Sans SC`; enable `antialiased` at `>= 2dppx` and on dark surfaces (`.dark`, `.glaze-on-dark`).
- **Mixed-script polish**: Globally enables `font-optical-sizing: auto`, `font-variant-numeric: tabular-nums`, `text-autospace: normal`, and `font-synthesis-style: none`.
- **Weights**: `700` for large KPIs; `600` for page titles, card titles, section headings, emphasis, and table headers; `500` for labels and controls; `400` for body copy. Avoid `800`.
- **Tracking & sizing**: Negative letter-spacing for large numbers (`-0.02em` / `-0.03em`) and display headings (`-0.015em`). Use integer pixel sizes; smallest `12px` captions use at least `text-glaze-n600`.

### Customizing Fonts

Override theme variables after importing `glaze.css` without touching component code:

```css
/* Standard override (Google Fonts / @fontsource / self-hosted @font-face) */
@theme {
  --font-display: "Your Brand Display", "Noto Sans SC", -apple-system, "PingFang SC", sans-serif;
  --font-sans: "Your Brand Sans", "Noto Sans SC", -apple-system, "PingFang SC", sans-serif;
  --font-mono: "Your Brand Mono", ui-monospace, "PingFang SC", monospace;
}
```

When injecting fonts via CSS variables (such as Next.js `next/font` or Astro Fonts API), use `@theme inline`:

```css
@theme inline {
  --font-display: var(--font-geist), "Noto Sans SC", -apple-system, "PingFang SC", sans-serif;
  --font-sans: var(--font-geist), "Noto Sans SC", -apple-system, "PingFang SC", sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "SF Mono", monospace;
}
```

To use native system fonts only, either omit web fonts or override explicitly:

```css
@theme {
  --font-display: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-sans: var(--font-display);
  --font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
}
```

To customize only long-form prose containers, override `--typeset-font-heading`, `--typeset-font-body`, and `--typeset-font-mono` (see [Typeset](/en/docs/typeset)).

## Dark Mode

Toggle `.dark` on `<html>` to switch themes—every color is backed by CSS variables. Click the theme toggle in the top-right corner to see the swatches above adapt live.

In dark mode, light and dark stops invert automatically: `50 / 100 / 300` become dark surfaces, `700 / 900` become light foregrounds, and `500` stays anchored. Pairs like `100` background + `900` text work in both modes. Special cases use dedicated classes:

| Case | Usage |
| --- | --- |
| Primary buttons, tooltips, active items | `bg-glaze-inverse` + `text-glaze-on-inverse` |
| Tracks & raised pills | `bg-glaze-track` + `bg-glaze-raised` |
| Backdrops | `bg-glaze-scrim` |
| Text on `500` fills, switch thumbs | `text-glaze-on-accent` (white in both modes) |
| Always-dark regions (dark cards, code blocks) | Add `glaze-on-dark` on container; use `text-glaze-n0` inside |
| Translucent white layer on pastel cards | `glass(0.6)` or `glaze-glass-60` |
| Lock a region to light or dark | Add `.light` or `.dark` on container |

```tsx
// Inline script in <head> to avoid initial theme flash
import { THEME_INIT_SCRIPT } from '@/lib/theme'
<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />

// Theme switcher
import { ThemeToggle } from '@/components/ui/theme-toggle'
<ThemeToggle />
<ThemeToggle variant="segmented" showLabels />
```
