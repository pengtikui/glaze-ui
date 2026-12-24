---
title: 让 AI 使用 Glaze
navLabel: AI Agent
description: 给 Codex、Claude Code 等工具用的文档地址、规则和 MCP 配置。
order: 4
interactiveWidget: ai-endpoints
---

## 安装 Agent Skill（推荐）

把 Glaze 的精简全量目录、选型路由和多色卡片配色配方直接装进本地，AI 无需每次联网拉取文档，也不会因找不到组件而重复造轮子：

```bash
npx skills add pengtikui/glaze-ui
```

安装后会自动包含 `SKILL.md` 及同步生成的 `references/{catalog-compact,selection-guide,color-recipes,foundations}.md`。

## 文档地址

| 文件 | URL（GitHub Raw） | 内容 |
| --- | --- | --- |
| `catalog-compact.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/catalog-compact.md` | **首选**：单文件涵盖全部 31 页面 / 70 区块 / 210 卡片 / 144 组件（自顶向下） |
| `color-recipes.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md` | 三档色彩模式、6 套 `BENTO_PALETTES` 多色配方、角色映射与空间排布约束 |
| `selection-guide.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/selection-guide.md` | 自顶向下查库协议、意图反查表、防手写清单、相近组件对照与键盘/减动效约定 |
| `foundations.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/foundations.md` | 视觉、暗色模式、动效与无障碍规范 |
| `catalog-index.json` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/catalog-index.json` | 轻量结构化索引（含层级、尺寸、关键词与 6 套配色方案） |
| `llms.txt` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms.txt` | 目录 |
| `llms-full.txt` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms-full.txt` | 规范、配色配方、选型和全部组件 API |
| `registry.json` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/registry.json` | 全部可安装条目 |
| `cards.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards.md` | 242 张卡片 |
| `blocks.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks.md` | 90 个区块 |
| `pages.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/pages.md` | 41 个页面（含色彩模式与配色配方标注） |

## 规则

把下面这段加进你项目的 `AGENTS.md`、`CLAUDE.md` 或 `.cursor/rules/glaze.mdc`：

```markdown
# Glaze Design System (Base UI 1.10 + Tailwind v4 + Recharts v3)
- Registry: "@glaze": "https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/{name}.json"
- Init: npx shadcn@latest add @glaze/style
- Add: npx shadcn@latest add @glaze/<slug>
- Docs: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/{catalog-compact.md,color-recipes.md,selection-guide.md,foundations.md,components/<slug>.md}
- Lookup Protocol (BEFORE coding any UI):
  1. Check `/llms/catalog-compact.md` (or local `glaze-ui` skill) top-down: **Pages (41) → Blocks (90) → Cards (242) → UI (144)**.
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

## AI 常写错的地方

| 错误 | 正确 |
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
| `bg-white/60`（柔彩卡片内） | `glaze-glass-60` 或 `glass(0.6)` |
| `bg-sky-500 text-white` | `bg-glaze-sky-500 text-glaze-on-accent` |
| `text-white`（深色卡片内） | `text-glaze-n0`，容器带 `glaze-on-dark` |
| `shadow-[0_1px_2px_rgba(…)]` | `shadow-glaze-subtle` |
| 手写 KPI / 审批 / 物流 / API 密钥 / JSON 卡片 | 先查 `/llms/catalog-compact.md`，直接安装对应 Block 或 Card |
| 给所有卡片随机分配 9 种柔彩（或表格大卡刷彩底） | 选 `BENTO_PALETTES` 配方：大/密集卡用 `white`，中小卡配柔彩，不相邻同色 |
