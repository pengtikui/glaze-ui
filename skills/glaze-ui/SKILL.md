---
name: glaze-ui
description: Build interfaces with the Glaze UI React design system (Base UI 1.10, Tailwind CSS v4, Recharts v3, shadcn Registry). Use whenever creating or modifying pages, dashboards, Bento grids, cards, blocks, charts, AI interfaces, topology graphs, or forms in a project using Glaze (`@glaze/*`), choosing between Glaze components, or designing multi-tone pastel Bento card layouts.
---

# Glaze UI Agent Skill

Glaze is a React 19 design system built on **Base UI 1.10**, **Tailwind CSS v4**, and **Recharts v3**, distributed via the shadcn CLI (`@glaze/<slug>`).

## 1. Mandatory Top-Down Lookup Workflow (NEVER Reinvent Existing Assets)

Before writing custom markup or styling a `<Tile>` from scratch, **read `references/catalog-compact.md` first** and search in this exact top-down order:

1. **Pages (41)** — Full-screen reference layouts, navigation shells, and curated palette examples.
2. **Blocks (90)** — Complete business workflows (Auth, KPI overview, CRUD table + drawer, Pricing, Billing, RBAC, Audit log, Approvals, Kanban, Gantt chart, AI workbench, Stock trading, Checkout, Order fulfillment, Incident ops, Creator hub, etc.).
3. **Cards (242)** — Specialized Bento tiles across `S` (1×1), `W` (2×1), `T` (1×2), `L` (2×2), and `F` (full-width). Never rebuild KPI cards, sparkline metrics, rings, gauges, weather, power flow, order tracking, API keys, approval cards, polls, countdowns, event tickets, membership codes, or AI cards by hand.
4. **UI Components (144)** — Atomic primitives, forms, overlays, navigation, 18 charts, 17 AI elements, and 6 topology primitives. Never rebuild carousels, image lightboxes, @-mention or slash menus, time inputs, week / month / quarter / year pickers, color pickers, emoji pickers, phone / card / IBAN inputs, QR codes, barcodes, sortable lists, floating panels, scrub sliders, swipe-to-confirm controls, globes, confetti, one-question-at-a-time forms, or +N overflow rows by hand. Only compose `<Tile>` + UI components when no Block or Card covers the requirement.

When choosing between similar controls or checking anti-reinvention mappings, read `references/selection-guide.md`.

### Install & Import

```bash
# Base theme & CSS variables (once per project)
npx shadcn@latest add @glaze/style

# Install any Page, Block, Card, or UI component
npx shadcn@latest add @glaze/<slug>
```

Direct single-file imports only (no barrel imports):
- `@/components/ui/<slug>`
- `@/components/cards/<slug>`
- `@/components/blocks/<slug>`
- `@/components/pages/<file>`
- `@/lib/tokens`, `@/lib/motion`, `@/lib/theme`

---

## 2. Multi-Tone Bento Card Color System

Glaze supports **15 `TileTone` values** (`white`, `accent`, 9 pastel hues, and 4 deep tones). Do **not** guess random rainbow combinations — pick a **Color Mode** and one of the **6 curated `BENTO_PALETTES`** from `@/lib/tokens` (full details in `references/color-recipes.md`):

| Mode | White Share | Palette IDs (`BENTO_PALETTES`) | Accent + Pastels + Hero | Best For |
| --- | --- | --- | --- | --- |
| **Restrained** | ~70% | `monochrome-pro` | `accent` + `ink` | Finance terminals, enterprise admin, cloud ops, settings |
| **Harmonious** | ~55% | `mineral-cool` (`sky`, `aqua`, `periwinkle` + `sky-dark`)<br>`glaze-studio` (`lilac`, `periwinkle`, `sky`, `peach` + `lilac-dark`) | 2–3 analogous hues + matching deep | AI studios, engineering workspaces, DevOps, SaaS analytics |
| **Expressive** | ~35–45% | `botanical` (`mint`, `aqua`, `lemon`, `peach` + `aqua-dark`)<br>`warm-editorial` (`peach`, `lemon`, `rose`, `coral` + `ink`)<br>`pastel-bento` (`sky`, `peach`, `mint`, `lilac`, `lemon` + `ink`) | 4–5 coordinated pastels + deep | Personal life OS, smart home, creator hubs, Bento showcases |

### Four Hard Spatial & Composition Rules

1. **Area-inverse saturation**: Put pastel tones on smaller highlight cards (`S` 1×1, `W` 2×1). Keep dense/large cards (`L` 2×2, `T` 1×2 lists, `F` full-width tables, forms, multi-series charts) on `tone="white"`.
2. **No adjacent same-tone touching**: In the 4-column `<Grid>`, avoid placing identical pastel tones side by side or stacked vertically. Limit deep tiles (`ink`, `*-dark`) to 1–2 per page and never place two deep tiles adjacent.
3. **White breathing floor**: Keep at least 35% `white` cards even in `expressive` mode.
4. **Inner-card restraint**: Inside pastel or deep `<Tile>` cards, use `glaze-glass-60` / `glass(0.6)` for inset blocks and inherit foregrounds via `useTileTheme()`. Avoid stacking unrelated saturated `HueTag` clusters or `DATAVIZ_PALETTES.categorical` inside colored cards. In finance/ops screens, avoid using `coral`/`mint` decoratively so status and market trends stay clear.

```tsx
import { BENTO_PALETTES, pickBentoTone } from '@/lib/tokens'

const palette = BENTO_PALETTES['pastel-bento']
// Put palette.accentClass on page root; use palette.hero for 1–2 anchors,
// 'white' for dense cards, and palette.tones / pickBentoTone() for S/W highlights.
```

---

## 3. Critical Code & Visual Guardrails

Read `references/foundations.md` for complete typography, motion, dark-mode, and Typeset rules. Never violate these:

- **Base UI 1.10 (NO Radix API)**: Use `render={<Button />}`. **NEVER** pass `asChild`.
- **Composition API**: Use shadcn-style parts (`<Drawer>`, `<DrawerTrigger>`, `<DrawerContent>`, `<DrawerHeader>`…). Do not invent shortcut props (`title`, `footer`, `items`, `width`, `maxWidth`, `xxxClassName`). Customize via `className` (merged last with `import { cn } from 'cn'`).
- **No hand-rolled card borders/shadows**: Page canvas is `bg-glaze-canvas`. `<Tile>` already draws its own hairline border and has **no box-shadow** — never add `border-*` or `shadow-*` to `<Tile>`.
- **No hard-coded colors**: Never write `#Hex`, `bg-white`, `text-white`, or `bg-white/60`. Use `bg-glaze-*` / `text-glaze-*`, `bg-glaze-inverse text-glaze-on-inverse`, `text-glaze-on-accent` (on `500` fills), `glaze-on-dark` + `text-glaze-n0` (always-dark surfaces), and `glaze-glass-60` / `glass(0.6)` (glass on pastel tiles).
- **Icons**: Two roles, never mixed. *UI icons* (controls, list rows, inline status; 14–20px, single color) use `@phosphor-icons/react`, boxed with `<ItemIcon>` when they need a tint. A project already on `lucide-react` or `@remixicon/react` may keep it for its own code, but stay on one UI library per app. *Feature icons* (card hero, app entry, empty and result states; 24px+) use Kubai inside `<FeatureIcon>`: `import WalletIcon from 'kubai-icons-react/icons/wallet'`, then `<FeatureIcon><WalletIcon /></FeatureIcon>` (the wrapper sets color and size). The import path picks the style: `/icons/*` is layered (default), `/duotone/icons/*` duotone, `/line/icons/*` line; keep one style per page. Names: `/llms/icons.md`.
- **Motion & Overlays**: Never add `backdrop-blur` to modal/drawer backdrops. Wrap the app root in `<TooltipProvider>` + `<ToastProvider>`.
- **Rendered Markdown / AI prose**: Wrap in `<div className="typeset typeset-docs">` (`@glaze/typeset`) instead of styling `h2`/`p`/`ul`/`table` manually.

## 4. Bundled References

- `references/catalog-compact.md` — Complete single-file index of all 31 Pages, 70 Blocks, 210 Cards, and 144 UI Components.
- `references/selection-guide.md` — Top-down intent routing, anti-reinvention checklist, component comparison matrices, and keyboard/reduced-motion contracts.
- `references/color-recipes.md` — Detailed 3-mode color system, 6 `BENTO_PALETTES`, semantic affinity hints, spatial rules, and live benchmark pages.
- `references/foundations.md` — Full visual, typography, dark-mode, Base UI 1.10, Typeset, copy, motion, and accessibility specification.
