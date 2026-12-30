---
title: Using Glaze with AI
navLabel: AI Agent
description: The skill, rules file, checker, and documentation endpoints for Codex, Claude Code, and other coding agents.
order: 4
interactiveWidget: ai-endpoints
---

Everything an agent reads is English and comes out of the build: the skill, the rules file, one page per item, and the source and examples in the registry.

## Install the Agent Skill (Recommended)

```bash
npx skills add pengtikui/glaze-ui
```

Once installed, the catalog is searchable without a network request:

| File | Contents |
| --- | --- |
| `SKILL.md` | Lookup order, how data is passed, colors, rules |
| `scripts/search.mjs` | Keyword search over every item; knows shadcn/ui names (`sheet` → `drawer`) |
| `references/catalog-index.json` | Layer, category, summary, keywords, and docs URL of every item |
| `references/catalog-compact.md` | Every item, one line each |
| `references/selection-guide.md` | Choosing between similar components, shadcn/ui name mapping, keyboard behavior |
| `references/color-recipes.md` | Color modes, palettes, and placement rules |
| `references/foundations.md` | Typography, dark mode, motion, copy |
| `references/rules.md` | The rules a script checks |

## Add the Rules to a Project

```bash
npx shadcn@latest add @glaze/agent-rules
```

This adds two files:

- `GLAZE.md`: lookup order, rules, and docs URLs. Add one line to `AGENTS.md`, `CLAUDE.md`, or `.cursor/rules/glaze.mdc`: `Read GLAZE.md before writing UI.`
- `scripts/glaze-check.mjs`: a checker with no dependencies. Have the agent run `node scripts/glaze-check.mjs` after it writes UI; it lists each problem as `file:line`.

What `GLAZE.md` says:

<!-- generated:agent-rules -->
````markdown
# Glaze UI — rules for coding agents

This project builds its interface with Glaze: React components on Base UI 1.10 and Tailwind CSS v4, installed with the shadcn CLI as `@glaze/<name>`.

## Look before you build

Glaze has 62 pages, 90 blocks, 274 cards and 144 UI components. Check them in that order and install what fits instead of writing it by hand:

1. Read the catalog: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/catalog-compact.md (one line per item), or search https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/catalog-index.json by keyword.
2. Read the item's own page before using it: `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/{components|cards|blocks|pages}/<slug>.md` has the install command, a working example and every prop.
3. Install: `npx shadcn@latest add @glaze/<slug>` (pages are `@glaze/page-<slug>`). Import from the single file: `@/components/ui/<slug>`, `@/components/cards/<slug>`, `@/components/blocks/<slug>`, `@/components/pages/<file>`.
4. Coming from shadcn/ui names (`Card`, `Badge`, `Sheet`, `DropdownMenu` …)? The mapping is in https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/selection-guide.md.

## Rules

- Base UI, not Radix: no `asChild`; compose with `render={<Button />}`.
- Composite components are assembled from parts (`<Drawer>`, `<DrawerTrigger>`, `<DrawerContent>` …). There are no `title` / `footer` / `items` shortcut props and no style props (`width`, `xxxClassName`): pass `className`.
- Blocks and cards take their data through props. A block shows sample data until you pass yours; data it changes comes as `x` / `defaultX` / `onXChange`. A card shows what you pass: its page lists the required props and has a working example. Do not edit an installed file to feed it data.
- Pages are templates: install, then edit the file.
- Colors come from tokens: `bg-glaze-*`, `text-glaze-*`, `var(--glaze-*)`. No hex, no `bg-white`, no Tailwind palette colors. The page background is `bg-glaze-canvas`; a card is `<Tile>` and gets no extra border or shadow.
- One accent color per app: put `glaze-accent-<hue>` on `<html>`. Pick card tones from one `BENTO_PALETTES` entry; dense cards stay `tone="white"`.
- Type scale `text-2xs` … `text-6xl` only; sentences are `text-sm`; `font-bold` only from `text-3xl` up.
- UI icons: `@phosphor-icons/react` with the `Icon` suffix (`PlusIcon`). Feature icons (24px and up): Kubai inside `<FeatureIcon>`, imported one by one (`kubai-icons-react/icons/wallet`).
- The app root needs `<TooltipProvider>` and `<ToastProvider>`.
- UI copy: no sentence that explains the interface; subtitles hold data or state only; buttons are short verbs.

## Check your work

```bash
npx shadcn@latest add @glaze/check   # once
node scripts/glaze-check.mjs
```

| Rule | Do not write | Write | Why |
| --- | --- | --- | --- |
| `no-as-child` | `<DialogTrigger asChild><Button /></DialogTrigger>` | `<DialogTrigger render={<Button />} />` | Base UI has no `asChild`. Compose with the `render` prop. |
| `no-radix` | `import * as Dialog from '@radix-ui/react-dialog'` | `import { Dialog, DialogContent } from '@/components/ui/dialog'` | Glaze is built on Base UI. Do not import Radix primitives. |
| `cn-from-cn` | `import { cn } from '@/lib/utils'` | `import { cn } from 'cn'` | Import `cn` from the `cn` package. |
| `no-barrel-import` | `import { Button } from '@/components/ui'` | `import { Button } from '@/components/ui/button'` | Import each component from its own file. |
| `no-hardcoded-color` | `bg-white text-[#1B1F27]` | `bg-glaze-n0 text-glaze-n900` | Use `bg-glaze-*` / `text-glaze-*` utilities or `var(--glaze-*)` so the color follows light and dark mode. |
| `type-scale` | `text-[13px] leading-[18px]` | `text-sm leading-5` | Use the type scale (`text-2xs` … `text-6xl`), scale line heights (`leading-5`), and `tracking-tight` / `tracking-wide` only. Font weights are 400, `font-medium`, `font-semibold`, `font-bold`. |
| `font-weight-by-size` | `text-xs font-semibold` | `text-xs font-medium` | Weight follows size: no `font-semibold` or `font-bold` at `text-xs` and below, no `font-bold` below `text-3xl`. |
| `muted-text` | `text-sm text-glaze-n500` | `text-sm text-glaze-n600` | `text-glaze-n500` is the meta color: times, counts and units at `text-xs` or smaller, plus placeholders and decorative icons. Text at `text-sm` and above is `text-glaze-n600` (notes), `n700` (labels) or `n900`. |
| `mono-figures` | `font-glaze-mono text-sm tabular-nums` | `text-sm font-semibold tabular-nums` | Figures (amounts, percentages, counts, times) use the body font; tabular figures are on globally. `font-glaze-mono` is for code, commands, hashes and IDs, and needs no `tabular-nums`. |
| `accent-ring` | `focus-visible:ring-glaze-periwinkle-500` | `focus-visible:ring-glaze-accent-500` | Focus rings, selection rings and outlines read the accent (`ring-glaze-accent-500`). `periwinkle` is only what the accent defaults to. |
| `hue-default` | `function Meter({ hue = 'periwinkle' }) {}` | `function Meter({ hue = 'accent' }) {}` | A `hue` prop defaults to `'accent'`, so the component follows the app's accent color. |
| `radius-scale` | `rounded-lg rounded-[10px]` | `rounded-control` | Radii come from the scale: `rounded-tile` 24, `rounded-overlay` 20, `rounded-inner` 14, `rounded-control` 10, `rounded-item` / `rounded-icon` 8, `rounded-thumb` 6, `rounded-full`. Arbitrary values are only for corners under 6px. |
| `hit-area` | `inline-flex h-7 w-7 cursor-pointer` | `glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer` | A clickable control under 44px adds `glaze-hit-area`: touch gets a 44px target, the look stays. Tightly packed ones add `[--glaze-hit-size:32px]`. |
| `no-arbitrary-shadow` | `shadow-[0_1px_2px_rgba(0,0,0,0.08)]` | `shadow-glaze-subtle` | Use `shadow-glaze-subtle`, `shadow-glaze-knob`, `shadow-glaze-overlay` or `shadow-glaze-modal`. |
| `no-overlay-blur` | `bg-black/40 backdrop-blur-md` | `bg-glaze-scrim` | Dialog and drawer backdrops are a plain scrim: `bg-glaze-scrim`, no `backdrop-blur`. |
| `tile-chrome` | `<div className="rounded-xl border shadow-sm bg-white">` | `<Tile tone="white" size="s">` | `<Tile>` draws its own hairline border and has no shadow. Do not add `border` or `shadow-*`. |
| `phosphor-icon-names` | `import { Plus } from '@phosphor-icons/react'` | `import { PlusIcon } from '@phosphor-icons/react'` | Phosphor exports end in `Icon` (`PlusIcon`). The unsuffixed names are deprecated. |
| `kubai-deep-import` | `import { WalletIcon } from 'kubai-icons-react'` | `import WalletIcon from 'kubai-icons-react/icons/wallet'` | Import Kubai icons one by one: `import WalletIcon from 'kubai-icons-react/icons/wallet'`. |

Full rules: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/foundations.md · Colors: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md · All docs: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms.txt
````
<!-- /generated:agent-rules -->

## Rules the Script Checks

<!-- generated:checked-rules -->
| Rule | Do not write | Write | Why |
| --- | --- | --- | --- |
| `no-as-child` | `<DialogTrigger asChild><Button /></DialogTrigger>` | `<DialogTrigger render={<Button />} />` | Base UI has no `asChild`. Compose with the `render` prop. |
| `no-radix` | `import * as Dialog from '@radix-ui/react-dialog'` | `import { Dialog, DialogContent } from '@/components/ui/dialog'` | Glaze is built on Base UI. Do not import Radix primitives. |
| `cn-from-cn` | `import { cn } from '@/lib/utils'` | `import { cn } from 'cn'` | Import `cn` from the `cn` package. |
| `no-barrel-import` | `import { Button } from '@/components/ui'` | `import { Button } from '@/components/ui/button'` | Import each component from its own file. |
| `no-hardcoded-color` | `bg-white text-[#1B1F27]` | `bg-glaze-n0 text-glaze-n900` | Use `bg-glaze-*` / `text-glaze-*` utilities or `var(--glaze-*)` so the color follows light and dark mode. |
| `type-scale` | `text-[13px] leading-[18px]` | `text-sm leading-5` | Use the type scale (`text-2xs` … `text-6xl`), scale line heights (`leading-5`), and `tracking-tight` / `tracking-wide` only. Font weights are 400, `font-medium`, `font-semibold`, `font-bold`. |
| `font-weight-by-size` | `text-xs font-semibold` | `text-xs font-medium` | Weight follows size: no `font-semibold` or `font-bold` at `text-xs` and below, no `font-bold` below `text-3xl`. |
| `muted-text` | `text-sm text-glaze-n500` | `text-sm text-glaze-n600` | `text-glaze-n500` is the meta color: times, counts and units at `text-xs` or smaller, plus placeholders and decorative icons. Text at `text-sm` and above is `text-glaze-n600` (notes), `n700` (labels) or `n900`. |
| `mono-figures` | `font-glaze-mono text-sm tabular-nums` | `text-sm font-semibold tabular-nums` | Figures (amounts, percentages, counts, times) use the body font; tabular figures are on globally. `font-glaze-mono` is for code, commands, hashes and IDs, and needs no `tabular-nums`. |
| `accent-ring` | `focus-visible:ring-glaze-periwinkle-500` | `focus-visible:ring-glaze-accent-500` | Focus rings, selection rings and outlines read the accent (`ring-glaze-accent-500`). `periwinkle` is only what the accent defaults to. |
| `hue-default` | `function Meter({ hue = 'periwinkle' }) {}` | `function Meter({ hue = 'accent' }) {}` | A `hue` prop defaults to `'accent'`, so the component follows the app's accent color. |
| `radius-scale` | `rounded-lg rounded-[10px]` | `rounded-control` | Radii come from the scale: `rounded-tile` 24, `rounded-overlay` 20, `rounded-inner` 14, `rounded-control` 10, `rounded-item` / `rounded-icon` 8, `rounded-thumb` 6, `rounded-full`. Arbitrary values are only for corners under 6px. |
| `hit-area` | `inline-flex h-7 w-7 cursor-pointer` | `glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer` | A clickable control under 44px adds `glaze-hit-area`: touch gets a 44px target, the look stays. Tightly packed ones add `[--glaze-hit-size:32px]`. |
| `no-arbitrary-shadow` | `shadow-[0_1px_2px_rgba(0,0,0,0.08)]` | `shadow-glaze-subtle` | Use `shadow-glaze-subtle`, `shadow-glaze-knob`, `shadow-glaze-overlay` or `shadow-glaze-modal`. |
| `no-overlay-blur` | `bg-black/40 backdrop-blur-md` | `bg-glaze-scrim` | Dialog and drawer backdrops are a plain scrim: `bg-glaze-scrim`, no `backdrop-blur`. |
| `tile-chrome` | `<div className="rounded-xl border shadow-sm bg-white">` | `<Tile tone="white" size="s">` | `<Tile>` draws its own hairline border and has no shadow. Do not add `border` or `shadow-*`. |
| `phosphor-icon-names` | `import { Plus } from '@phosphor-icons/react'` | `import { PlusIcon } from '@phosphor-icons/react'` | Phosphor exports end in `Icon` (`PlusIcon`). The unsuffixed names are deprecated. |
| `kubai-deep-import` | `import { WalletIcon } from 'kubai-icons-react'` | `import WalletIcon from 'kubai-icons-react/icons/wallet'` | Import Kubai icons one by one: `import WalletIcon from 'kubai-icons-react/icons/wallet'`. |
<!-- /generated:checked-rules -->

## Endpoints

All URLs start with `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public`.

| URL | Contents |
| --- | --- |
| `/llms/catalog-compact.md` | Start here: every page, block, card, and component, one line each |
| `/llms/catalog-index.json` | The same catalog as JSON, with keywords and the docs URL of every item |
| `/llms/components/<slug>.md` | One component: install command, examples, the props each part adds |
| `/llms/cards/<slug>.md` | One card: install command, example, props |
| `/llms/blocks/<slug>.md` | One block: usage, props, data types, the cards and components it uses |
| `/llms/pages/<slug>.md` | One page: palette, the blocks and cards it uses |
| `/llms/rules.md` | The rules a script checks |
| `/llms/selection-guide.md` | Choosing between similar components, shadcn/ui name mapping, keyboard behavior |
| `/llms/color-recipes.md` | Color modes, palettes, and placement rules |
| `/llms/foundations.md` | Typography, dark mode, motion, copy |
| `/llms/icons.md` | Which icons to use where, and every Kubai icon name |
| `/llms.txt`, `/llms-full.txt` | The index, and the full docs in one file |
| `/r/registry.json` | Every installable item |
| `/r/<name>.json` | The source of one item |
| `/r/<component>-demo.json` | Every example of a component, one file each |

Three things differ from most component libraries:

- Props inherited from Base UI, an HTML element, or another library are not copied into Glaze's tables. Each part links to the upstream page.
- Cards and blocks take their data through props. A block shows sample data until you pass yours; data it changes itself comes as `x` / `defaultX` / `onXChange`.
- Pages are templates: install one, then edit the file.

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

With `@glaze` set up in `components.json`, the MCP server can search and install every item. Component examples are published as `<component>-demo`, where the server looks for examples.
