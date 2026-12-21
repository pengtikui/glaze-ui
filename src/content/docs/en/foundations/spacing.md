---
title: Spacing
navLabel: Spacing
description: 4px base scale, control and form spacing, card padding, and page layout gaps.
section: foundations
order: 5
interactiveWidget: foundations-spacing
---

## Spacing Scale

All spacing values are multiples of `4px`, centered on 8 main steps:

| Value | Tailwind class | Use |
| --- | --- | --- |
| `4px` | `gap-1` / `p-1` | Icon next to text, segmented control rail padding |
| `8px` | `gap-2` / `p-2` | Between tags, adjacent buttons, title to caption |
| `12px` | `gap-3` / `p-3` | List rows, compact label-to-input groups |
| `16px` | `gap-4` / `p-4` | Grid gap, form fields, sections inside a card |
| `20px` | `gap-5` / `p-5` | Inner block padding, compact cards |
| `24px` | `gap-6` / `p-6` | Card padding, horizontal page margins |
| `32px` | `gap-8` / `p-8` | Between sections |
| `48px` | `gap-12` / `p-12` | Major page regions |

Compact inline pairs (such as an icon next to `12px` metadata) may use `6px` (`gap-1.5`) or `10px` (`gap-2.5`). Avoid off-scale values like `13px` or `18px`.

## Controls & Forms

- **Buttons**: Default `h-10 px-4`, compact `h-8 px-3`, icon-to-label gap `gap-2` (`gap-1.5` for compact).
- **Button groups**: `gap-2` within one group; `justify-between` or `gap-4` between primary and secondary groups.
- **Form fields**: `gap-1.5` between label and field, `gap-4` between fields, `gap-6` between form sections.
- **Menus & lists**: Menu items use `px-3 py-1.5` (`rounded-item`); card lists use `gap-3` between rows with `px-3.5 py-2.5` row padding.

## Card Padding & Height

- `<Tile>` defaults to `24px` (`p-6`) padding across all cards.
- Inner nested blocks use `p-4` or `p-5` (`rounded-inner`), smaller than the outer card padding.
- Separate card headers, bodies, and footers with `gap-4` or `gap-5`.
- **Size cards to their content**: When a card is shorter than its neighbor, add useful content or pick a smaller grid span—do not let `justify-between` push elements to opposite edges with empty space in the middle.

## Page Container

```tsx
<div className="min-h-screen bg-glaze-canvas text-glaze-n900">
  <main className="mx-auto flex max-w-312 flex-col gap-8 px-6 py-10">
    {/* Sections use gap-8 (32px); major regions use gap-12 (48px) */}
  </main>
</div>
```

- Standard content max width is `1200px` (`max-w-312 px-6` includes `24px` padding on each side).
- On mobile, tighten horizontal padding to `16px` (`px-4 sm:px-6`).
- Card grid gaps stay fixed at `16px`—see [Grid](/en/docs/foundations/grid).
