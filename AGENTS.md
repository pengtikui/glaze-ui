# AGENTS.md — Glaze（釉）Design System AI Agent 使用指南

> 本文档面向 AI Coding Agents（Antigravity、Claude Code、Cursor、Codex、GitHub Copilot 等）。当你在任何项目中使用或开发 **Glaze UI** 组件、卡片、Blocks 与页面时，请严格遵循以下规范。

---

## 1. 快速索引（机器可读端点）

如果当前环境可以读取项目文件或通过 HTTP 访问 GitHub 仓库（`https://github.com/pengtikui/glaze-ui`）或自托管文档站，优先使用以下结构化入口：

| 资源 | 路径 / URL | 用途 |
| --- | --- | --- |
| Registry 索引 | `registry.json` / `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/registry.json` | 全部 284 个可安装条目清单（style、typeset、6 lib、84 UI、156 cards、17 blocks、19 pages） |
| 单条目 Registry | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/<slug>.json` | 包含源码、NPM 依赖与 `registryDependencies` 的 shadcn item JSON |
| LLM 站点索引 | `public/llms.txt` / `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms.txt` | 遵循 llmstxt.org 标准的文档与组件全目录 |
| LLM 完整上下文 | `public/llms-full.txt` / `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms-full.txt` | 单文件完整 API、设计规范、卡片/Blocks/页面索引 |
| 单组件 Markdown | `public/llms/components/<slug>.md` / `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/<slug>.md` | 单个组件的完整 Props API、Data Attributes、CSS Variables 与源码 |

---

## 2. 通过 shadcn CLI 安装

### 2.1 在目标项目配置 `components.json`

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "glaze",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "css": "src/styles/glaze.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "iconLibrary": "phosphor",
  "aliases": {
    "components": "@/components",
    "utils": "@/lib",
    "ui": "@/components/ui",
    "lib": "@/lib",
    "hooks": "@/hooks"
  },
  "registries": {
    "@glaze": "https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/{name}.json"
  }
}
```

### 2.2 常用安装命令

```bash
# 1. 初始化基础样式、色板 Token 与动效预设（首次必装）
npx shadcn@latest add @glaze/style

# 可选：Typeset 排版样式表（渲染后的 Markdown / CMS 富文本 / AI 输出），之后在 glaze.css 后 @import "./typeset.css"
npx shadcn@latest add @glaze/typeset

# 2. 按需安装基础 UI 组件（自动拉取依赖）
npx shadcn@latest add @glaze/button @glaze/dialog @glaze/calendar @glaze/data-table @glaze/resizable

# 3. 安装专用业务卡片（components/cards/）
npx shadcn@latest add @glaze/status-card @glaze/metric-card @glaze/data-table-card @glaze/split-compare-card

# 4. 安装复合业务 Blocks（components/blocks/）
npx shadcn@latest add @glaze/auth-login-block @glaze/data-management-block @glaze/calendar-booking-block

# 5. 安装完整业务页面（components/pages/）
npx shadcn@latest add @glaze/page-mail-desk
```

---

## 3. 核心设计硬规则（严禁违背）

AI Agent 生成任何 Glaze 页面或组件时，**必须**遵守以下视觉与交互红线：

1. **画布与卡片对比（无描边、无阴影）**：
   - 页面画布背景固定为 `bg-glaze-canvas`（`--glaze-canvas`：浅色 `#F2F4F8` / 暗色 `#0D0F13`）。
   - `<Tile>` 卡片（白卡 `--glaze-n0`、9 组柔彩或 4 组深色）**严禁**添加 `border` 或 `shadow-*`；明暗两种模式下层级都仅靠卡片与画布的底色反差建立。
   - 仅浮层（`Menu`、`Popover`、`Select`、`Dialog`、`Drawer`、`Toast`）使用轻微描边和阴影。
2. **圆角体系严格分层**：
   - **全圆胶囊 (`rounded-full`)** + 标准高度 `44px` (`h-11`)：所有单行控件（`Button`、`Input`、`Select`、`Combobox`、`Autocomplete`、`NumberField`、`Switch`、`Toggle`、`Tabs`、`SegmentedControl`、`Menubar`、`Toolbar`），默认柔灰底色 `bg-glaze-n25`（浅色 `#F6F7F9`）、无描边。
   - `rounded-inner` (`18px`)：`Textarea`、`Fieldset`、`Accordion`、`Collapsible`。
   - `rounded-overlay` (`20px`)：所有弹出浮层与 `Toast`。
   - `rounded-tile` (`28px`)：`Tile`、`Dialog`、`Drawer`。
3. **色彩系统（禁止凭空编造 Hex，禁止写死 Hex）**：
   - 类名一律使用 Token 工具类：`bg-glaze-canvas`、`bg-glaze-n25`、`text-glaze-n900`、`bg-glaze-sky-100`、`text-glaze-sky-700` 等；内联样式使用 `var(--glaze-*)`。**不要**写 `bg-[#F6F7F9]`、`text-[#1B1F27]`、`bg-white` 这类写死的颜色，否则暗色模式会失效。
   - 从 `@/lib/tokens` 导入 `HUE_PALETTES`、`TILE_THEMES`、`SEMANTIC_TOKENS`、`DATAVIZ_PALETTES`（值均为 `var(--glaze-*)` 引用，随主题自动切换；需要字面 Hex 时用 `HUE_HEX[mode]`）。
   - **9 组柔彩色相 (`Hue`)**：`'sky' | 'mint' | 'peach' | 'lilac' | 'rose' | 'lemon' | 'aqua' | 'periwinkle' | 'coral'`。
   - **14 种卡片色调 (`TileTone`)**：`'white' | Hue | 'sky-dark' | 'lilac-dark' | 'aqua-dark' | 'ink'`。
   - **5 种语义状态 (`Status`)**：`'normal' | 'warning' | 'error' | 'info' | 'disabled'`。
   - **行情涨跌色**：红涨绿跌（上涨 coral、下跌 mint）。涨跌、盈亏、买卖、资金流入流出一律读取 `@/lib/tokens` 的 `TREND_HUES` / `TREND_STATUS`，不要直接写 `mint` / `coral` 或 `'normal'` / `'error'`。
   - 仪表盘中避免满屏高饱和色块：推荐 **60% 纯白卡 + 30% 柔彩卡 + 10% 深色聚焦卡（最多 1-2 张）**。
4. **Base UI 1.9 规范（绝不使用 Radix API）**：
   - 底层是 `@base-ui/react` v1.9，**禁止使用 Radix 的 `asChild` 属性**。
   - Base UI 组合触发器使用 `render={<Button>...</Button>}`，或直接使用 Glaze 封装好的 `trigger={<Button>...</Button>}`。
   - 工具函数为 `import { cn } from 'cn'`（`shadcn-ui/cn`）。
   - 图标采用双体系分工：`14–20px` 紧凑控件（按钮、输入框、菜单、表格操作）统一从 `@phosphor-icons/react` 导入；`24–48px` 卡片徽标、功能入口与动态展示图标使用 `kubai-icons-react/duotone`（MIT）搭配 `<GlazeIcon />`（`@glaze/glaze-icon`）。禁止混用 `lucide-react` 除非项目明确要求。
5. **暗色模式（`.dark` 类驱动，纯 CSS 变量切换）**：
   - 在 `<html>` 上切换 `.dark` 即可，所有颜色都是 `glaze.css` 中的 CSS 变量；`<head>` 内联 `THEME_INIT_SCRIPT`（`@/lib/theme`）避免首屏闪烁，用 `useTheme()` 或 `<ThemeToggle />`（`@glaze/theme-toggle`）读写偏好（`light | dark | system`，localStorage 键 `glaze-theme`）。
   - **色阶在暗色下镜像**：中性色 `n0` 始终是卡片表面、`n900` 始终是正文；色相 `50/100/300` 变为低饱和深色底，`700/900` 变为浅色文字，`500` 不变。因此「`100` 底 + `700/900` 字」的配对在两种模式下都成立。
   - **反相填充**用语义 Token：主按钮/Tooltip/选中态用 `bg-glaze-inverse text-glaze-on-inverse`；轨道上的浮起胶囊用 `bg-glaze-raised`；轨道用 `bg-glaze-track`；遮罩用 `bg-glaze-scrim`。`bg-glaze-<hue>-700/900` 实底上的文字用 `text-glaze-on-inverse`，不要写 `text-white`。
   - **两种模式下都保持深色的表面**（深色 Tile、代码块、深色气泡、深色提示）加 `glaze-on-dark` 类，其内部色阶恢复为浅色值；底色用 `bg-glaze-ink` / `bg-glaze-sky-dark` / `bg-glaze-lilac-dark` / `bg-glaze-aqua-dark`。
   - **柔彩卡片上的白色玻璃层**用 `glass(0.6)`（`@/lib/tokens`）或 `glaze-glass-60` 工具类，不要写 `bg-white/60`；随卡片主题变化的前景色用 `theme.ink` / `theme.onInk`，判断白卡用 `theme.id === 'white'`；透明度用 `alpha(color, 25)`，不要拼接 `${hex}40`。
   - 浮层（`.glaze-popup`、Dialog、Drawer、Toast）在暗色下自动使用抬升一级的中性色阶，无需额外处理；局部容器加 `.light` / `.dark` 可锁定该区域主题。
6. **CSS 优先动效与性能红线**：
   - **禁止**在 `Dialog` / `Drawer` 遮罩上添加 `backdrop-blur`。
   - `PRESS_SCALE` (`scale(0.97)`) **仅限**独立紧凑操作（`Button`、`Toggle`、`Checkbox`、`Radio`、`ToolbarButton`），严禁用于 `Select`、`Tabs`、`SegmentedControl`、`Switch`、`Tile` 及任何浮层触发器。
   - 应用根部必须包裹 `<TooltipProvider>` 与 `<ToastProvider>`。
7. **富文本排版用 Typeset**：
   - 渲染后的 Markdown、CMS 富文本、AI 回答等不可控 HTML，外层加 `typeset`（`registry/glaze/styles/typeset.css`，`@glaze/typeset`），不要逐个给 `h2 / p / ul / table` 写工具类。
   - 预设只改变量：`typeset-docs`、`typeset-chat`、`typeset-reading`、`typeset-compact`；用 `--typeset-size` / `--typeset-leading` / `--typeset-flow` 微调。
   - 柔彩 / 深色 Tile 与聊天气泡内追加 `typeset-inherit`；嵌入的组件用 `not-typeset`（或 `data-not-typeset`）排除；宽表格包一层 `typeset-scroll`。
   - 规则全部位于 `@layer components` 且为零优先级，间距只用 `margin-block-start`（流式输出稳定）；不要在其中使用 `:last-child` / `:has()` 依赖的间距。

---

## 4. 四层目录与导入路径规范（Direct File Imports）

所有 Registry 条目均使用单文件直接导入，不依赖 barrel `index.ts`：

```tsx
// ✅ 正确：单文件直接导入（与 shadcn CLI 安装目录 1-to-1 对应）
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { DataTable } from '@/components/ui/data-table'
import { StatusCard } from '@/components/cards/status-card'
import { AuthLoginBlock } from '@/components/blocks/auth-login-block'
import { HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'
import { useTheme } from '@/lib/theme'
```

### 卡片尺寸速查（`TileSize`）

| 尺寸 | 占格（桌面 4 列） | 最小高度 | 适用场景 |
| --- | --- | --- | --- |
| `s` | 1 列 × 1 行 | `200px` | 单指标、状态、仪表盘、微趋势、社交粉丝、实时状态、二维码、音乐播客、社群邀请、个股报价、大盘指数与市场情绪（42 种） |
| `w` | 2 列 × 1 行 | `200px` | 面积/折线趋势、社交简介、粉丝矩阵、GitHub 提交热力图、App Store 下载、周刊订阅、投资组合总览、板块热力、汇率换算与银行卡（43 种） |
| `t` | 1 列 × 2 行 | `416px` | 排行榜、时间线、待办清单、精选链接树、全平台状态、成长里程碑、涨跌幅榜、买卖盘口与交易流水（23 种） |
| `l` | 2 列 × 2 行 | `416px` | 英雄大卡、环形图、日历、创作者主页聚合、设计平台作品集、全网涨粉趋势、K 线行情、资产配置、自选股与快捷下单（27 种） |
| `f` | 通栏 4 列 × 自适应 | auto | TanStack 数据表格、可调分栏对比、拓扑图、全平台社交主页、行情筛选表格与行情跑马灯（21 种） |

---

## 5. 本仓库开发与构建命令

在 `glaze-ui` 源码仓库中修改 `registry/glaze/` 下的任意组件、卡片、Block 或页面后，请务必重新生成 Registry 产物与 AI 文档：

```bash
# 重新生成 registry.json、public/r/*.json、src/docs/generated/*.json 与 public/llms*.txt
pnpm run build:registry

# TypeScript 类型检查
pnpm run typecheck

# 完整生产构建（自动先执行 build:registry），产物在 dist/client
pnpm run build

# 手动构建并部署到 Cloudflare Workers（推送到 main 时 Cloudflare Workers Builds 会自动构建部署，无需手动执行）
pnpm run deploy

# 启动文档站点本地开发服务器
pnpm dev
```

### 仓库目录结构

- `registry/glaze/styles/glaze.css` — 核心样式、明暗两套 CSS 变量与 Tailwind v4 主题映射
- `registry/glaze/styles/typeset.css` — Typeset 富文本排版样式表（文档站 Markdown 页面即渲染在 `typeset typeset-docs` 中）
- `registry/glaze/lib/{tokens,motion,theme,topology,social,social-icons}.ts` — 设计 Token、动效预设、明暗主题控制器、ELK 拓扑工具、86 平台社交预设与 70 个 Simple Icons 官方 SVG 路径
- `registry/glaze/assets/simple-icons/*.svg` — 本地保存的 70 个 Simple Icons 官方平台 SVG 源文件
- `registry/glaze/ui/*.tsx` — 84 个单文件基础组件、图表、AI Elements 与拓扑组件
- `registry/glaze/cards/*.tsx` — 156 个单文件专用业务卡片（路由 `/cards`、`/view/cards/:slug`）
- `registry/glaze/blocks/*.tsx` — 17 个复合通用业务 Blocks（路由 `/blocks`、`/view/blocks/:slug`）
- `registry/glaze/pages/*.tsx` — 19 个完整业务页面（路由 `/pages`、`/view/pages/:slug`）
- `scripts/build-registry.mjs` — Registry 编译器、TS AST API 提取器与 `llms*.txt` 生成器
- `public/r/*.json` — 静态托管的 shadcn Registry JSON 产物
- `public/llms.txt`, `public/llms-full.txt`, `public/llms/**` — AI Agent 可直接检索的 Markdown 文档
- `src/content/docs/*.md` — Astro Content Collections 维护的 Markdown 文档页面
- `src/pages/` & `src/docs/` — Astro 文档站（页面、Islands 与示例；全部预渲染，Islands 按需水合）
- `src/components/*.astro` & `src/scripts/` — 零 JS 的静态文档部件（代码块、安装命令）及其复制脚本
- `wrangler.jsonc` — Cloudflare Workers 部署配置；推送 `main` 后的自动部署由 Cloudflare Workers Builds（Git 集成，在控制台配置，见 README）完成，仓库内没有 CI 工作流
