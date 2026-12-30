---
title: Radii & Shadows
navLabel: Radii & Shadows
description: Corner radius tiers, continuous corners, pill controls, card hairline borders, and overlay shadows.
section: foundations
order: 4
interactiveWidget: foundations-radii
---

## Cards & Page Background

- Pages sit on `bg-glaze-canvas` and cards sit on `bg-glaze-n0`. Contrast between surfaces creates hierarchy.
- `<Tile>` renders a built-in hairline border slightly deeper than its background (`hairline` on white cards, a slightly deeper shade on tinted cards) and has no shadow.
- Never add `border-*` or `shadow-*` classes to `<Tile>`. For a white card without `<Tile>`, write `rounded-tile bg-glaze-n0`, plus `border border-glaze-hairline` when it needs the same edge.
- Only floating overlays (menus, selects, popovers, dialogs, drawers, toasts) and small raised controls use shadows.

## Radius Scale

Corners step down from outer containers to inner elements across 7 fixed tiers:

| Class | Variable | Value | Use |
| --- | --- | --- | --- |
| `rounded-tile` | `--radius-tile` | `24px` | `<Tile>`, Dialog, Drawer |
| `rounded-overlay` | `--radius-overlay` | `20px` | Menu, Select, Popover, Combobox, ContextMenu, Toast; the curve of a 40px pill |
| `rounded-inner` | `--radius-inner` | `14px` | Inner blocks, Textarea, FieldSet, Accordion, Collapsible; options inside a popup; cells that hold two lines |
| `rounded-control` | `--radius-control` | `10px` | List rows, slider tracks, swatches |
| `rounded-item` / `rounded-icon` | `--radius-item` / `--radius-icon` | `8px` | Sidebar links, small inline items, icon boxes |
| `rounded-thumb` | `--radius-thumb` | `6px` | `<Kbd>` keycaps |
| `rounded-full` | — | Pill / circle | All single-line controls, tags, Switch, avatars, progress bars |

### Continuous Corners

In browsers supporting CSS `corner-shape` (Chromium 139+), `rounded-tile`, `rounded-overlay`, `rounded-inner`, `rounded-control`, `rounded-item`, and `rounded-icon` upgrade to superellipse corners with optical radius compensation. Other browsers keep standard circular corners. `rounded-full` pills are excluded.

## Control Shapes & Heights

- **All single-line controls are pills (`rounded-full`)**: `Button`, `Toggle`, `Input`, `Select`, `Combobox`, `Autocomplete`, `DatePicker`, `NumberField`, plus the rails and items of `Tabs`, `SegmentedControl`, `ToggleGroup`, `Toolbar`, and `Menubar`.
- **Heights**: Standard single-line controls are `40px` (`h-10`); compact controls are `32px` (`h-8`). On touch screens, `glaze-hit-area` grows the tappable area of smaller controls to `44px` without changing their size; add `[--glaze-hit-size:32px]` where neighbors sit close.
- **Borderless inputs**: Inputs use `PILL_CONTROL` with `CONTROL_SOFT` (`bg-glaze-n25` on white cards) or `CONTROL_WHITE` (`bg-glaze-n0` on tinted/canvas backgrounds). They have no border by default and show a 2px accent focus ring (`ring-glaze-accent-500`) on focus.
- **Multiline inputs**: `Textarea` and similar boxes use `BOX_CONTROL` (`rounded-inner`) instead of `rounded-full`.

```tsx
import { PILL_CONTROL, BOX_CONTROL, CONTROL_SOFT } from '@/lib/motion'

<input className={cn('h-10 px-4 text-sm', PILL_CONTROL, CONTROL_SOFT)} />
<textarea className={cn('min-h-24 p-3.5 text-sm', BOX_CONTROL, CONTROL_SOFT)} />
```

## Shadows

Use only these 4 shadow classes—never custom `shadow-[...rgba(...)]`:

| Class | Variable | Use |
| --- | --- | --- |
| `shadow-glaze-subtle` | `--glaze-shadow-subtle` | Raised pills on tracks, small controls |
| `shadow-glaze-knob` | `--glaze-shadow-knob` | Switch and slider thumbs |
| `shadow-glaze-overlay` | `--glaze-shadow-overlay` | Menu, Select, Popover, Tooltip |
| `shadow-glaze-modal` | `--glaze-shadow-modal` | Dialog, AlertDialog, Drawer |

Pair overlay shadows with `border border-glaze-n100` (or use `POPUP_SURFACE` from `@/lib/motion`).

## Icon Boxes

Small icons in list rows or compact entries use a `100` fill with a `700` foreground and `rounded-icon` (`8px`). See [Icons](/en/docs/icons) for full icon rules.
