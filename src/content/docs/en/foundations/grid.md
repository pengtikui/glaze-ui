---
title: Grid
navLabel: Grid
description: 4-column dense grid, responsive breakpoints, 5 card sizes, and layout rules.
section: foundations
order: 6
interactiveWidget: foundations-grid
---

## 4-Column Dense Grid

`<Grid>` (`.glaze-grid`) is the base card layout: 4 columns on desktop, `16px` row and column gap, and `grid-auto-flow: row dense`.

- At `1200px` content width, one column is `288px` and two columns are `592px` (including the `16px` gap).
- With `row dense`, smaller cards placed later automatically fill gaps left by taller cards.

## Responsive Breakpoints

| Viewport | Width | Columns | Card behavior |
| --- | --- | --- | --- |
| Desktop | `>= 1024px` | `4` | Full `S / W / T / L / F` spans |
| Tablet | `640px – 1023px` | `2` | `W`, `L`, and `F` span full width; `S` and `T` span half |
| Mobile | `< 640px` | `1` | Single-column stack; column and row spans clear; min row height `160px` |

Force a fixed column count in previews or narrow containers by adding `glaze-grid-cols-2` or `glaze-grid-cols-1` to `<Grid>`.

## 5 Card Sizes

`<Tile size="…">` provides 5 sizes matching the `S / W / T / L / F` prefixes in the cards catalog:

| Size | Class | Desktop span | Min height | Typical content |
| --- | --- | --- | --- | --- |
| `s` | `glaze-size-s` | `1 × 1` | `200px` | Single metric, status, quick toggle |
| `w` | `glaze-size-w` | `2 × 1` | `200px` | Mini trend chart, multi-metric summary, progress |
| `t` | `glaze-size-t` | `1 × 2` | `416px` | Rankings, activity feeds, timelines, vertical lists |
| `l` | `glaze-size-l` | `2 × 2` | `416px` | Large charts, calendars, maps, multi-part summaries |
| `f` | `glaze-size-f` | `4 × auto` | `auto` | Data tables, filter toolbars, topology graphs, wide charts |

The `416px` minimum height of `t` and `l` equals two `200px` rows plus the `16px` gap, aligning cleanly with two stacked `s` or `w` cards beside them.

Each card accepts only the sizes its layout works at; any other value is a type error. Outside a `<Grid>`, `f` fills its parent and has no minimum height.

## Layout Rules

- **Place anchor cards first**: Start each screen with 1–2 `l` or `w` cards, then fill remaining columns with `s` or `t`.
- **Match row heights naturally**: Rows grow with content (`grid-auto-rows: auto`). When a short card sits beside a tall one, add content or change its span instead of stretching empty space with `justify-between`.
- **Use `f` for wide data**: Tables with more than 4 columns or wide canvases belong in full-width `f` cards, not squeezed into `l`.
- **Hover lift**: Pass `interactive` or `href` only when the entire card is clickable. Static display cards do not lift on hover.

## Usage in Code

```tsx
import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function OverviewGrid() {
  return (
    <Grid>
      <Tile size="l" tone="accent">Main chart</Tile>
      <Tile size="t" tone="white">Activity list</Tile>
      <Tile size="s" tone="ink">Online nodes</Tile>
      <Tile size="s" tone="white">Avg latency</Tile>
      <Tile size="f" tone="white">Detail table</Tile>
    </Grid>
  )
}
```
