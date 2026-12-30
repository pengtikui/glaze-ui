---
title: 让 AI 使用 Glaze
navLabel: AI Agent
description: 给 Codex、Claude Code 等工具用的 Skill、规则文件、检查脚本和文档地址。
order: 4
interactiveWidget: ai-endpoints
---

给 AI 读的内容全部是英文，由构建生成：Skill、规则文件、每个条目的文档页，以及 Registry 里的源码和示例。

## 安装 Agent Skill（推荐）

```bash
npx skills add pengtikui/glaze-ui
```

装到本地后不用联网就能查目录：

| 文件 | 内容 |
| --- | --- |
| `SKILL.md` | 查找顺序、数据怎么传、配色、规则 |
| `scripts/search.mjs` | 按关键词搜索全部条目，认识 shadcn/ui 的名字（`sheet` → `drawer`） |
| `references/catalog-index.json` | 每个条目的层级、分类、简介、关键词和文档地址 |
| `references/catalog-compact.md` | 全部条目，每条一行 |
| `references/selection-guide.md` | 相近组件怎么选、shadcn/ui 名称对照、键盘操作 |
| `references/color-recipes.md` | 配色模式、配色方案和排布规则 |
| `references/foundations.md` | 排版、暗色模式、动效、文案等规范 |
| `references/rules.md` | 脚本能检查的规则 |

## 把规则放进项目

```bash
npx shadcn@latest add @glaze/agent-rules
```

会在项目里加两个文件：

- `GLAZE.md`：查找顺序、要遵守的规则、文档地址。在 `AGENTS.md`、`CLAUDE.md` 或 `.cursor/rules/glaze.mdc` 里加一行 `Read GLAZE.md before writing UI.` 即可。
- `scripts/glaze-check.mjs`：检查脚本，没有依赖。让 Agent 写完界面后运行 `node scripts/glaze-check.mjs`，它会按 `文件:行号` 列出问题。

`GLAZE.md` 的内容：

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

## 脚本检查的规则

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

## 文档地址

地址前缀是 `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public`。

| 地址 | 内容 |
| --- | --- |
| `/llms/catalog-compact.md` | 从这里开始：全部页面、区块、卡片和组件，每条一行 |
| `/llms/catalog-index.json` | 同一份目录的 JSON，带关键词和每个条目的文档地址 |
| `/llms/components/<slug>.md` | 一个组件：安装命令、示例、每个部件自己的属性 |
| `/llms/cards/<slug>.md` | 一张卡片：安装命令、示例、属性 |
| `/llms/blocks/<slug>.md` | 一个区块：用法、属性、数据类型、用到的卡片和组件 |
| `/llms/pages/<slug>.md` | 一个页面：配色、用到的区块和卡片 |
| `/llms/rules.md` | 脚本能检查的规则 |
| `/llms/selection-guide.md` | 相近组件怎么选、shadcn/ui 名称对照、键盘操作 |
| `/llms/color-recipes.md` | 配色模式、配色方案和排布规则 |
| `/llms/foundations.md` | 排版、暗色模式、动效、文案等规范 |
| `/llms/icons.md` | 图标怎么选，以及全部 Kubai 图标名 |
| `/llms.txt`、`/llms-full.txt` | 目录，以及合并成一个文件的完整文档 |
| `/r/registry.json` | 全部可安装的条目 |
| `/r/<name>.json` | 一个条目的源码 |
| `/r/<组件>-demo.json` | 一个组件的全部示例，每个示例一个文件 |

文档里有三点和常见的组件库不一样：

- 从 Base UI、HTML 元素或其他库继承来的属性不抄进 Glaze 的表格，每个部件直接给出上游文档的链接。
- 卡片和区块的数据都从 props 传入。区块不传时显示示例数据，它自己会改的数据是 `x` / `defaultX` / `onXChange` 三个属性。
- 页面是模板：装好后直接改文件。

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

在 `components.json` 里配好 `@glaze` 之后，MCP 可以搜索和安装全部条目。组件的示例以 `<组件>-demo` 的名字发布，MCP 查示例时能找到。
