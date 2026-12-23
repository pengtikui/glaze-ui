# Glaze UI — AI Agent 集成与使用手册

本文档说明如何让 **Cursor、Claude Code、Antigravity、Windsurf、Codex** 等 AI Coding Agents 高质量地发现、安装并编写符合 Glaze 设计规范的界面代码。

---

## 1. 为 AI Agent 提供上下文的 4 种方式

### 方式 A：安装官方 Agent Skill（推荐）

把 Glaze 的全量紧凑目录、自顶向下选型路由和多色卡片配色配方直接装进本地，无需依赖 Agent 联网拉取：

```bash
npx skills add pengtikui/glaze-ui
```

### 方式 B：直接引用 `llms/` 索引文件

Glaze 遵循 [llmstxt.org](https://llmstxt.org/) 规范自动生成实时同步的纯文本 / Markdown / JSON 索引，可直接通过 GitHub Raw 访问：

- **首选全量紧凑目录**：`https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/catalog-compact.md`（单文件按 Pages → Blocks → Cards → UI 收齐全部 388 个条目）
- **多色卡片配方规范**：`https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md`（三档色彩模式、6 套 `BENTO_PALETTES`、角色映射与空间排布约束）
- **结构化 JSON 索引**：`https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/catalog-index.json`（含层级、尺寸、关键词与 6 套配色方案）
- **轻量目录索引**：`https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms.txt`
- **单文件完整参考**：`https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms-full.txt`
- **按需单组件文档**：`https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/<slug>.md`（例如 `dialog.md`，包含完整 TS Props 表格与源码）

### 方式 C：在项目的 `AGENTS.md` / `CLAUDE.md` / `.cursor/rules/glaze.mdc` 中加入规则

将以下规则片段粘贴到你的 Agent 规则文件中（本仓库根目录的 `AGENTS.md` 是给开发 Glaze 本身的 Agent 用的，不要复制到你的项目）：

```markdown
You are building UI with the Glaze Design System (Base UI 1.10 + Tailwind v4 + Recharts v3 + Phosphor Icons).
- Install components via shadcn CLI: `npx shadcn@latest add @glaze/<name>` (first run `npx shadcn@latest add @glaze/style`).
- Canvas background is `bg-glaze-canvas` (`#F7F8FB` light / `#0D0F13` dark). Cards (`<Tile>`) draw their own hairline border and have NO box-shadow; do not add `border-*` or `shadow-*` to them.
- Single-line controls (Button, Input, Select, Combobox, Switch, Tabs, SegmentedControl) are `rounded-full` with `h-10` (40px) and soft `bg-glaze-n25` surface.
- Check `public/llms/catalog-compact.md` (or the local `glaze-ui` skill) top-down BEFORE coding: **Pages (19) → Blocks (50) → Cards (177) → UI (144)**. Never hand-roll an existing Block or Card.
- Accent & Multi-Tone Bento Cards (`BENTO_PALETTES` + `pickBentoTone` in `@/lib/tokens`, see `public/llms/color-recipes.md`):
  - Interactive UI controls/focus/links/first chart series always read one `accent` (`glaze-accent-<hue>` on `<html>` or page root).
  - Pick 1 of 3 modes + curated palette: `restrained` (`monochrome-pro`: ~70% white, `accent`, ≤2 deep), `harmonious` (`mineral-cool` / `glaze-studio`: ~55% white, 2–3 analogous pastels + matching `*-dark`), or `expressive` (`botanical` / `warm-editorial` / `pastel-bento`: ~35–45% white, 4–5 coordinated pastels + 1–2 deep).
  - Keep dense/large cards (`L`/`T`/`F` tables, forms, long lists, complex charts) on `tone="white"`; put pastels on `S`/`W` highlights; avoid adjacent identical pastel tones or adjacent deep cards.
- Type scale `text-2xs`…`text-6xl` only; sentences `text-sm`; `font-medium` labels, `font-semibold` titles, `font-bold` only on figures ≥ `text-3xl`.
- Dark mode is class-driven (`.dark` on `<html>`; `@/lib/theme` + `<ThemeToggle />`). NEVER hard-code hex or `bg-white`: use `bg-glaze-*` / `text-glaze-*` token utilities. Filled-dark controls use `bg-glaze-inverse text-glaze-on-inverse`; text and knobs on saturated `500` fills use `text-glaze-on-accent`; always-dark surfaces add `glaze-on-dark` and use `text-glaze-n0` inside; shadows use `shadow-glaze-subtle` / `shadow-glaze-knob` / `shadow-glaze-overlay`; glass on pastel tiles uses `glass()` / `glaze-glass-NN`.
- Base UI v1.10 uses `render={<Button />}` (NEVER Radix `asChild`).
- Import directly per file: `@/components/ui/button`, `@/components/cards/status-card`, `@/components/blocks/auth-login-block`, `@/lib/tokens`.
- Wrap app root with `<TooltipProvider>` and `<ToastProvider>`.
- Never add `backdrop-blur` to Dialog/Drawer backdrops; never apply press scaling to popup triggers or Tiles.
```

### 方式 D：配合 shadcn MCP Server 自动检索 Registry

只要在目标项目的 `components.json` 中注册了 `@glaze` 命名空间：

```json
{
  "registries": {
    "@glaze": "https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/{name}.json"
  }
}
```

配置了官方 `shadcn` MCP Server 的 AI Agent 即可自动调用 `search_items_in_registries`、`view_items_in_registries` 与 `get_add_command_for_items`，直接搜索 `@glaze` 中的 144 个组件、177 张卡片、50 个区块与 19 个页面并一键安装。

### 方式 E：文档页一键「复制为 Markdown」

在文档站任意组件页面顶部点击 **「复制 Markdown」** 或 **「查看 Registry JSON」**，即可直接粘贴给任意对话框式 LLM，获得 100% 准确的最新 Props API 与安装命令。

---

## 2. 常见 AI 生成错误与修正对照表

| 常见错误（不要这样做） | 正确做法（Glaze 标准） |
| --- | --- |
| `<DialogTrigger asChild><Button>打开</Button></DialogTrigger>` | `<DialogTrigger render={<Button>打开</Button>} />` |
| 给卡片加 `border border-gray-200 shadow-sm rounded-xl` | 使用 `<Tile tone="white" size="s">`（24px 圆角、自带细边框、无阴影） |
| `import { Plus } from 'lucide-react'` | `import { Plus } from '@phosphor-icons/react'` |
| `import { cn } from '@/lib/utils'` | `import { cn } from 'cn'`（Glaze 使用 `shadcn-ui/cn`） |
| `import { Button, Input } from '@/components/ui'` | `import { Button } from '@/components/ui/button'` 分文件导入 |
| 在 `Dialog` 遮罩加 `backdrop-blur-md` | 保持纯色半透明 `bg-glaze-scrim`，零模糊开销 |
| 在 4 列栅格中手工写 `grid-cols-4` 与 `col-span-2` | 使用 `<Grid>` + `<Tile size="s" \| "w" \| "t" \| "l" \| "f">` |
| 忘记注册通知上下文直接调用 `useToast()` | 在应用根部包裹 `<ToastProvider>` 与 `<TooltipProvider>` |

---

## 3. 典型页面生成工作流（推荐给 Agent 的 4 步法）

1. **选色彩模式与配方**：按业务场景在 `BENTO_PALETTES` 中选定一套配方（金融/后台用 `monochrome-pro`，协作/AI 用 `glaze-studio` / `mineral-cool`，个人/家居/展示用 `pastel-bento` / `botanical` / `warm-editorial`），把大卡/密集卡固定为 `white`，中小重点卡按配方配柔彩。
2. **自顶向下查目录**：先读 `public/llms/catalog-compact.md`（或本地 Skill），按 **Pages → Blocks → Cards → UI** 顺序匹配现成模块，避免重复手写。
3. **CLI 安装依赖**：通过 `npx shadcn@latest add @glaze/<slug>` 一次性拉齐所需区块、卡片与基础组件。
4. **组合交互**：使用 `Dialog` / `Drawer` / `Select` / `Toast`（`useToast()`）为页面补充创建、筛选与反馈闭环。
