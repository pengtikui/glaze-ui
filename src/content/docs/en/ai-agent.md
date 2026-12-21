---
title: Using Glaze with AI
navLabel: AI Agent
description: Documentation endpoints, agent rules, and MCP setup for Cursor, Claude Code, and other coding agents.
order: 4
interactiveWidget: ai-endpoints
---

## Endpoints

| File | URL (GitHub Raw) | Contents |
| --- | --- | --- |
| `llms.txt` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms.txt` | Index |
| `llms-full.txt` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms-full.txt` | Foundations, selection guide, and full component APIs |
| `foundations.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/foundations.md` | Visual tokens, dark mode, motion, and accessibility |
| `selection-guide.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/selection-guide.md` | Component comparisons and keyboard / reduced-motion contracts |
| `registry.json` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/registry.json` | All installable registry items |
| `cards.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards.md` | 171 cards |
| `blocks.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks.md` | 49 blocks |
| `pages.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/pages.md` | 19 pages |

## Agent Rules

Add this block to your project's `AGENTS.md`, `CLAUDE.md`, or `.cursor/rules/glaze.mdc`:

```markdown
# Glaze Design System (Base UI 1.9 + Tailwind v4 + Recharts v3)
- Registry: "@glaze": "https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/{name}.json"
- Init: npx shadcn@latest add @glaze/style
- Add: npx shadcn@latest add @glaze/<slug>
- Docs: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/{llms.txt,llms-full.txt,llms/selection-guide.md,llms/components/<slug>.md}
- Visual:
  1. Canvas `bg-glaze-canvas`. <Tile> cards: built-in hairline border, NO shadow; do not add border or shadow classes.
  2. Single-line controls (Button, Input, Select, Tabs, SegmentedControl…): rounded-full, h-10, `bg-glaze-n25`, no border.
  3. Radii: Tile/Dialog/Drawer 24px, popups 16px, inset/multiline 14px, list rows 10px, menu items and icon boxes 8px.
  4. One accent: selection, focus, links, progress and the first chart series use `glaze-accent-*` / `hue="accent"`. Set the brand with `glaze-accent-<hue>` on `<html>` (or assign `--glaze-accent-50…900`). Cards ≈70% `white`, 20% `accent`, ≤2 deep; other hues only for status and categories.
  5. Type: `text-2xs`…`text-6xl` only; sentences `text-sm`, meta `text-xs`; `font-medium` labels, `font-semibold` titles, `font-bold` only for figures ≥ `text-3xl`; titles `text-glaze-n900`; mono only for code and IDs.
  6. Tokens from @/lib/tokens. NEVER hard-code hex / `bg-white`: use `bg-glaze-*` / `text-glaze-*` utilities or `var(--glaze-*)`.
  7. Dark mode: `.dark` on <html> (`@/lib/theme`, `<ThemeToggle />`). Filled-dark = `bg-glaze-inverse text-glaze-on-inverse`; on `500` fills = `text-glaze-on-accent`; always-dark surfaces add `glaze-on-dark` and use `text-glaze-n0` inside; glass on pastel tiles = `glass()` / `glaze-glass-NN`.
- Code:
  1. Base UI 1.9: use `render={<Button />}`. NEVER `asChild`.
  2. Direct imports: `@/components/ui/<slug>`, `@/components/cards/<slug>`, `@/components/blocks/<slug>`.
  3. Icons: controls, list rows and inline status use `@phosphor-icons/react` (14–20px; boxed: `<ItemIcon>`). Card hero icons, app entries, empty and result states use Glaze Icons in `<FeatureIcon>` (24px+): `npx shadcn@latest add @glaze/icon-<name>`, `import { WalletIcon } from '@/components/icons/wallet'`, `icon={WalletIcon}`; names in `/llms/icons.md`. Class merge: `import { cn } from 'cn'`.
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
