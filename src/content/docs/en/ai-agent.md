---
title: Using Glaze with AI
navLabel: AI Agent
description: Documentation endpoints, agent rules, and MCP setup for Codex, Claude Code, and other coding agents.
order: 4
interactiveWidget: ai-endpoints
---

## Install the Agent Skill (Recommended)

Install the official Glaze Agent Skill so your coding agent has the compact full catalog, top-down routing protocol, and multi-tone Bento color recipes locally — no external URL fetches required:

```bash
npx skills add pengtikui/glaze-ui
```

This bundles `SKILL.md` together with auto-synced `references/{catalog-compact,selection-guide,color-recipes,foundations}.md`.

## Endpoints

| File | URL (GitHub Raw) | Contents |
| --- | --- | --- |
| `catalog-compact.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/catalog-compact.md` | **Start here**: single-file index of all 31 Pages, 70 Blocks, 210 Cards, and 144 UI Components |
| `color-recipes.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md` | 3 Color Modes, 6 curated `BENTO_PALETTES`, role mapping, and spatial rules |
| `selection-guide.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/selection-guide.md` | Top-down lookup protocol, intent routing, anti-reinvention list, component comparisons, and keyboard contracts |
| `foundations.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/foundations.md` | Visual tokens, dark mode, motion, and accessibility |
| `catalog-index.json` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/catalog-index.json` | Lightweight structured index with layers, sizes, keywords, and curated palettes |
| `llms.txt` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms.txt` | Index |
| `llms-full.txt` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms-full.txt` | Foundations, color recipes, selection guide, and full component APIs |
| `registry.json` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/registry.json` | All installable registry items |
| `cards.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards.md` | 210 cards |
| `blocks.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks.md` | 70 blocks |
| `pages.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/pages.md` | 31 pages (annotated with color mode & palette) |

## Agent Rules

Add this block to your project's `AGENTS.md`, `CLAUDE.md`, or `.cursor/rules/glaze.mdc`:

```markdown
# Glaze Design System (Base UI 1.10 + Tailwind v4 + Recharts v3)
- Registry: "@glaze": "https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/{name}.json"
- Init: npx shadcn@latest add @glaze/style
- Add: npx shadcn@latest add @glaze/<slug>
- Docs: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/{catalog-compact.md,color-recipes.md,selection-guide.md,foundations.md,components/<slug>.md}
- Lookup Protocol (BEFORE coding any UI):
  1. Check `/llms/catalog-compact.md` (or local `glaze-ui` skill) top-down: **Pages (31) → Blocks (70) → Cards (210) → UI (144)**.
  2. Never hand-roll an existing Block or Card (KPI metrics, rings, gauges, weather, power flow, API keys, order tracking, approvals, polls, Gantt charts, AI chat/reasoning/tool calls/diffs, hold-to-confirm, JSON viewer, etc.) — install with `npx shadcn@latest add @glaze/<slug>`.
  3. Same for specialized UI: week/month/quarter/year pickers, color and emoji pickers, phone/card/IBAN inputs, QR codes and barcodes, sortable lists, floating panels, swipe-to-confirm.
- Visual:
  1. Canvas `bg-glaze-canvas`. <Tile> cards: built-in hairline border, NO shadow; do not add border or shadow classes.
  2. Single-line controls (Button, Input, Select, Tabs, SegmentedControl…): rounded-full, h-10, `bg-glaze-n25`, no border.
  3. Radii: Tile/Dialog/Drawer 24px, popups 16px, inset/multiline 14px, list rows 10px, menu items and icon boxes 8px.
  4. Accent & Multi-Tone Bento Cards (`BENTO_PALETTES` + `pickBentoTone` from `@/lib/tokens`, see `/llms/color-recipes.md`):
     - UI controls/focus/links/first chart series always read one `accent` (`glaze-accent-<hue>` on `<html>` or page root).
     - Pick 1 of 3 card color modes + curated palette: `restrained` (`monochrome-pro`: ~70% white, `accent`, ≤2 deep — finance/admin/ops), `harmonious` (`mineral-cool` / `glaze-studio`: ~55% white, 2–3 analogous pastels + matching `*-dark` — AI/workspace/analytics), or `expressive` (`botanical` / `warm-editorial` / `pastel-bento`: ~35–45% white, 4–5 coordinated pastels + 1–2 deep — personal OS/smart home/creator/showcase).
     - Keep dense/large cards (`L`/`F` tables, forms, long lists, complex charts) on `tone="white"`; put pastels on `S`/`W` highlights; never place identical pastel tones or two deep cards adjacent; keep ≥35% white cards.
  5. Type: `text-2xs`…`text-6xl` only; sentences `text-sm`, meta `text-xs`; `font-medium` labels, `font-semibold` titles, `font-bold` only for figures ≥ `text-3xl`; titles `text-glaze-n900`; mono only for code and IDs.
  6. Tokens from @/lib/tokens. NEVER hard-code hex / `bg-white`: use `bg-glaze-*` / `text-glaze-*` utilities or `var(--glaze-*)`.
  7. Dark mode: `.dark` on <html> (`@/lib/theme`, `<ThemeToggle />`). Filled-dark = `bg-glaze-inverse text-glaze-on-inverse`; on `500` fills = `text-glaze-on-accent`; always-dark surfaces add `glaze-on-dark` and use `text-glaze-n0` inside; glass on pastel tiles = `glass()` / `glaze-glass-NN`.
- Code:
  1. Base UI 1.10: use `render={<Button />}`. NEVER `asChild`.
  2. Direct imports: `@/components/ui/<slug>`, `@/components/cards/<slug>`, `@/components/blocks/<slug>`.
  3. Icons: two roles. UI icons (buttons, inputs, menus, list rows, inline status; 14–20px, single color) use `@phosphor-icons/react`, boxed with `<ItemIcon>` when tinted; a project already on `lucide-react` (`strokeWidth={1.75}`) or `@remixicon/react` may keep it, but use one UI library per app. Feature icons (card hero, app entry, empty and result states; 24px+) use Kubai inside `<FeatureIcon>`: `import WalletIcon from 'kubai-icons-react/icons/wallet'`, `<FeatureIcon><WalletIcon /></FeatureIcon>` (the wrapper sets color and size); names in `/llms/icons.md`. The import path picks the style: `/icons/*` is layered (default), `/duotone/icons/*` duotone, `/line/icons/*` line (`variant`, `strokeWidth`); keep one style per page. Never put Kubai icons in controls or rows. Class merge: `import { cn } from 'cn'`.
  4. No `backdrop-blur` on backdrops. Root providers: `<TooltipProvider>` + `<ToastProvider>`.
  5. Composition API like shadcn: `<Drawer>` + `DrawerTrigger` / `DrawerContent` / `DrawerHeader` …; no `title` / `footer` / `items` / `options` shortcut props. Customize with `className` on the part (merged last); there are no style props like `maxWidth` or `xxxClassName`.
  6. Selection & A11y: check `/llms/selection-guide.md` before picking between similar controls (Select vs Combobox vs Menu, Dialog vs AlertDialog vs Drawer, etc.). Charts respect `prefers-reduced-motion` via `useChartAnimate`. A nonempty `a11ySummary` enables keyboard reading in `ChartContainer`. Arrow keys step through points, Home and End jump to the first and last, and Esc clears the active point. For list items and Kanban tasks, Space or Enter picks up or drops, arrow keys move the item, Esc cancels, and Tab drops the item and moves focus to the next control.
```

## shadcn MCP

```json
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}
```

## Common AI Mistakes

| Avoid | Use Instead |
| --- | --- |
| `<DialogTrigger asChild><Button /></DialogTrigger>` | `<DialogTrigger render={<Button />} />` |
| `className="rounded-xl border shadow-sm bg-white"` | `<Tile tone="white" size="s">` |
| `<Drawer width={640} title="…">` | `<DrawerContent className="w-160">` |
| `import { Plus } from 'lucide-react'` | `import { Plus } from '@phosphor-icons/react'` |
| `import { cn } from '@/lib/utils'` | `import { cn } from 'cn'` |
| `import { Button } from '@/components/ui'` | `import { Button } from '@/components/ui/button'` |
| `bg-black/40 backdrop-blur-md` | `bg-glaze-scrim` |
| `bg-white text-[#1B1F27]` | `bg-glaze-n0 text-glaze-n900` |
| `bg-[#1B1F27] text-white` | `bg-glaze-inverse text-glaze-on-inverse` |
| `bg-white/60` (on pastel cards) | `glaze-glass-60` or `glass(0.6)` |
| `bg-sky-500 text-white` | `bg-glaze-sky-500 text-glaze-on-accent` |
| `text-white` (on dark cards) | `text-glaze-n0` with `glaze-on-dark` on container |
| `shadow-[0_1px_2px_rgba(…)]` | `shadow-glaze-subtle` |
| Hand-rolling KPI / approval / tracking / API key / JSON cards | Check `/llms/catalog-compact.md` first and install the matching Block or Card |
| Random rainbow pastel cards or colored backgrounds on dense tables | Pick a `BENTO_PALETTES` recipe: `white` for dense/large tiles, coordinated pastels on `S`/`W`, no adjacent identical tones |
