---
title: Dark Mode
navLabel: Dark Mode
description: Class-driven theme switching, shade inversion, dedicated surface tokens, and always-dark regions.
section: foundations
order: 2
interactiveWidget: foundations-dark-mode
---

## How Switching Works

Every color is a CSS variable in `glaze.css`. Toggle `.dark` on `<html>` to switch themes without re-rendering React trees.

During a switch, `applyTheme()` disables CSS transitions for one frame so controls flip together instead of cross-fading out of sync.

## Setup

Inline the init script in `<head>` to apply the stored preference before first paint and avoid a flash.

```tsx
// Inline in <head> to prevent first-paint flash
import { THEME_INIT_SCRIPT } from '@/lib/theme'
<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
```

Use `<ThemeToggle />` or `useTheme()` to read and update the preference (`light`, `dark`, or `system`). It is persisted under `localStorage['glaze-theme']` and synced across tabs.

```tsx
import { useTheme } from '@/lib/theme'
import { ThemeToggle } from '@/components/ui/theme-toggle'

// Icon toggle or Light / Dark / System segmented control
<ThemeToggle />
<ThemeToggle variant="segmented" showLabels />

// Custom control
const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()
```

## Automatic Inversion

You do not need `dark:bg-*` or `dark:text-*` overrides. The same tokens invert automatically:

- **Neutrals**: `canvas` stays the deepest background (`#0D0F13`), `n0` is always the card surface (`#171A20`), and `n900` is always primary text (`#EDEFF3`).
- **Pastel colors**: `50 / 100 / 300` become low-chroma dark surfaces, `700 / 900` become light text, and `500` stays unchanged.

Pairs like `bg-glaze-accent-100 text-glaze-accent-900` and `bg-glaze-mint-50 text-glaze-mint-700` work in both modes as written.

## Dedicated Surface Classes

Inverse buttons, text on saturated fills, tracks, and backdrops use dedicated classes:

| Case | Class / Helper | Light | Dark |
| --- | --- | --- | --- |
| Primary buttons, tooltips, checked items | `bg-glaze-inverse text-glaze-on-inverse` | Dark fill, white text | Light fill, dark text |
| Primary button hover | `hover:bg-glaze-inverse-hover` | Slightly lighter dark | Pure white |
| Icons on `500` fills, switch thumbs | `text-glaze-on-accent` / `bg-glaze-on-accent` | White | White |
| Text on `500` fills | `text-glaze-on-accent-ink` | `#1B1F27` | `#1B1F27` |
| Progress and slider tracks | `bg-glaze-track` | `#E5E7ED` | `#292E37` |
| Rail of Tabs and segmented controls, secondary buttons | `bg-glaze-rail` | 6% of the text color | 10% of the text color |
| Active pills on a rail | `bg-glaze-raised` | `#FFFFFF` | `#3E4450` |
| Edge of white cards | `border-glaze-hairline` | `#E5E8ED` | `#242830` |
| Dialog and drawer backdrops | `bg-glaze-scrim` | 38% dark slate | 62% black |
| Translucent white layer on pastel cards | `glaze-glass-60` or `glass(0.6)` | 60% white | Scales down to ~7% |

- Text on solid `700` or `900` fills uses `text-glaze-on-inverse`, not `text-white`.
- `glaze-glass-*` multiplies opacity by `--glaze-glass-k` (`1` in light, `0.12` in dark) so inner blocks stay subtle on dark tinted cards.

## Always-Dark Regions

Dark cards, code blocks, dark chat bubbles, and image badges stay dark with light text in both modes.

Add `glaze-on-dark` to the container to reset inner variables back to the light scale:

- Set the background with `bg-glaze-ink`, `bg-glaze-sky-dark`, `bg-glaze-lilac-dark`, or `bg-glaze-aqua-dark`.
- Use `text-glaze-n0` and `bg-glaze-n0/15` inside (never `text-white`).
- Inside a dark `<Tile>`, use `theme.ink` and `alpha(theme.ink, 15)`.

```tsx
<div className="glaze-on-dark rounded-tile bg-glaze-ink p-6 text-glaze-n0">
  <span className="text-sm font-medium">Live Logs</span>
  <div className="mt-3 rounded-inner bg-glaze-n0/12 p-3 font-glaze-mono text-xs">
    200 OK · 38ms
  </div>
</div>
```

## Elevated Overlays

In dark mode, floating overlays lift one step above cards. `.glaze-popup`, Dialog, Drawer, Toast, and `.glaze-elevated` automatically remap `n0`–`n400` to `--glaze-e0`–`--glaze-e400` (cards `#171A20`, overlays `#1F2229`).

Add `glaze-elevated` to custom floating surfaces. In light mode it matches the base neutral scale.

## Pinning a Subtree

Add `.light` or `.dark` on any container to lock that region to one theme:

```tsx
<section className="dark rounded-tile bg-glaze-canvas p-6 text-glaze-n900">
  {/* Always renders in dark mode */}
</section>
```
