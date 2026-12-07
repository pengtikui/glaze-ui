# AGENTS.md — Glaze（釉）Design System AI Agent 使用指南

> 本文档面向 AI Coding Agents（Antigravity、Claude Code、Cursor、Codex、GitHub Copilot 等）。当你在任何项目中使用或开发 **Glaze UI** 组件、卡片、区块与页面时，请严格遵循以下规范。

---

## 1. 快速索引（机器可读端点）

如果当前环境可以读取项目文件或通过 HTTP 访问 GitHub 仓库（`https://github.com/pengtikui/glaze-ui`），优先使用以下结构化入口：

| 资源 | 路径 / URL | 用途 |
| --- | --- | --- |
| Registry 索引 | `registry.json` / `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/registry.json` | 全部 284 个可安装条目清单（style、typeset、6 lib、84 UI、156 cards、17 blocks、19 pages） |
| 单条目 Registry | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/<slug>.json` | 包含源码、NPM 依赖与 `registryDependencies` 的 shadcn item JSON |
| LLM 站点索引 | `public/llms.txt` / `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms.txt` | 遵循 llmstxt.org 标准的文档与组件全目录 |
| LLM 完整上下文 | `public/llms-full.txt` / `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms-full.txt` | 单文件完整 API、设计规范、卡片 / 区块 / 页面索引 |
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

# 3. 安装卡片（components/cards/）
npx shadcn@latest add @glaze/status-card @glaze/metric-card @glaze/data-table-card @glaze/split-compare-card

# 4. 安装区块（components/blocks/）
npx shadcn@latest add @glaze/auth-login-block @glaze/data-management-block @glaze/calendar-booking-block

# 5. 安装页面（components/pages/）
npx shadcn@latest add @glaze/page-mail-desk
```

---

## 3. 设计规则（必须遵守）

AI Agent 生成任何 Glaze 页面或组件时，**必须**遵守以下规则：

1. **页面背景与卡片（无描边、无阴影）**：
   - 页面背景固定为 `bg-glaze-canvas`（`--glaze-canvas`：浅色 `#F2F4F8` / 暗色 `#0D0F13`）。
   - `<Tile>` 卡片（白卡 `--glaze-n0`、9 组柔彩或 4 组深色）**不要**添加 `border` 或 `shadow-*`；明暗两种模式下都只靠卡片与页面背景的颜色差区分层级。
   - 仅浮层（`Menu`、`Popover`、`Select`、`Dialog`、`Drawer`、`Toast`）使用轻微描边和阴影。
2. **圆角体系严格分层**：
   - **全圆胶囊 (`rounded-full`)** + 标准高度 `44px` (`h-11`)：所有单行控件（`Button`、`Input`、`Select`、`Combobox`、`Autocomplete`、`NumberField`、`Switch`、`Toggle`、`Tabs`、`SegmentedControl`、`Menubar`、`Toolbar`），默认柔灰底色 `bg-glaze-n25`（浅色 `#F6F7F9`）、无描边。
   - `rounded-inner` (`18px`)：`Textarea`、`Fieldset`、`Accordion`、`Collapsible`。
   - `rounded-overlay` (`20px`)：所有弹出浮层与 `Toast`。
   - `rounded-tile` (`28px`)：`Tile`、`Dialog`、`Drawer`。
3. **色彩系统（禁止凭空编造 Hex，禁止写死 Hex）**：
   - 类名一律使用 Token 工具类：`bg-glaze-canvas`、`bg-glaze-n25`、`text-glaze-n900`、`bg-glaze-sky-100`、`text-glaze-sky-700` 等；内联样式使用 `var(--glaze-*)`。**不要**写 `bg-[#F6F7F9]`、`text-[#1B1F27]`、`bg-white` 这类写死的颜色，否则暗色模式会失效。
   - 从 `@/lib/tokens` 导入 `HUE_PALETTES`、`TILE_THEMES`、`SEMANTIC_TOKENS`、`DATAVIZ_PALETTES`（值均为 `var(--glaze-*)` 引用，随主题自动切换；需要字面 Hex 时用 `HUE_HEX[mode]`）。
   - **9 种柔彩色 (`Hue`)**：`'sky' | 'mint' | 'peach' | 'lilac' | 'rose' | 'lemon' | 'aqua' | 'periwinkle' | 'coral'`。
   - **14 种卡片色调 (`TileTone`)**：`'white' | Hue | 'sky-dark' | 'lilac-dark' | 'aqua-dark' | 'ink'`。
   - **5 种语义状态 (`Status`)**：`'normal' | 'warning' | 'error' | 'info' | 'disabled'`。
   - **行情涨跌色**：红涨绿跌（上涨 coral、下跌 mint）。涨跌、盈亏、买卖、资金流入流出一律读取 `@/lib/tokens` 的 `TREND_HUES` / `TREND_STATUS`，不要直接写 `mint` / `coral` 或 `'normal'` / `'error'`。
   - 仪表盘中避免满屏高饱和色块：推荐 **60% 白色卡 + 30% 柔彩卡 + 10% 深色卡（最多 1-2 张）**。
4. **Base UI 1.9 规范（绝不使用 Radix API）**：
   - 底层是 `@base-ui/react` v1.9，**禁止使用 Radix 的 `asChild` 属性**。
   - Base UI 组合触发器使用 `render={<Button>...</Button>}`，或直接使用 Glaze 封装好的 `trigger={<Button>...</Button>}`。
   - 工具函数为 `import { cn } from 'cn'`（`shadcn-ui/cn`）。
   - 图标采用双体系分工：`14–20px` 紧凑控件（按钮、输入框、菜单、表格操作）统一从 `@phosphor-icons/react` 导入；`24–48px` 卡片徽标、功能入口与动态展示图标使用 `kubai-icons-react/duotone`（MIT）搭配 `<GlazeIcon />`（`@glaze/glaze-icon`）。禁止混用 `lucide-react` 除非项目明确要求。
5. **暗色模式（`.dark` 类驱动，纯 CSS 变量切换）**：
   - 在 `<html>` 上切换 `.dark` 即可，所有颜色都是 `glaze.css` 中的 CSS 变量；`<head>` 内联 `THEME_INIT_SCRIPT`（`@/lib/theme`）避免首屏闪烁，用 `useTheme()` 或 `<ThemeToggle />`（`@glaze/theme-toggle`）读写偏好（`light | dark | system`，localStorage 键 `glaze-theme`）。
   - **暗色下深浅对调**：中性色 `n0` 始终是卡片表面、`n900` 始终是正文；各颜色的 `50/100/300` 变为低饱和深色底，`700/900` 变为浅色文字，`500` 不变。因此「`100` 底 + `700/900` 字」的配对在两种模式下都成立。
   - **反色填充**用语义 Token：主按钮/Tooltip/选中态用 `bg-glaze-inverse text-glaze-on-inverse`；轨道上的浮起胶囊用 `bg-glaze-raised`；轨道用 `bg-glaze-track`；遮罩用 `bg-glaze-scrim`。`bg-glaze-<hue>-700/900` 实底上的文字用 `text-glaze-on-inverse`，不要写 `text-white`。
   - **两种模式下都保持深色的表面**（深色 Tile、代码块、深色气泡、深色提示）加 `glaze-on-dark` 类，其内部色阶恢复为浅色值；底色用 `bg-glaze-ink` / `bg-glaze-sky-dark` / `bg-glaze-lilac-dark` / `bg-glaze-aqua-dark`。
   - **柔彩卡片上的白色玻璃层**用 `glass(0.6)`（`@/lib/tokens`）或 `glaze-glass-60` 工具类，不要写 `bg-white/60`；随卡片主题变化的前景色用 `theme.ink` / `theme.onInk`，判断白卡用 `theme.id === 'white'`；透明度用 `alpha(color, 25)`，不要拼接 `${hex}40`。
   - 浮层（`.glaze-popup`、Dialog、Drawer、Toast）在暗色下自动使用抬升一级的中性色阶，无需额外处理；局部容器加 `.light` / `.dark` 可锁定该区域主题。
6. **动效规则**：
   - **禁止**在 `Dialog` / `Drawer` 遮罩上添加 `backdrop-blur`。
   - `PRESS_SCALE` (`scale(0.97)`) **仅限**独立紧凑操作（`Button`、`Toggle`、`Checkbox`、`Radio`、`ToolbarButton`），不要用于 `Select`、`Tabs`、`SegmentedControl`、`Switch`、`Tile` 及任何浮层触发器。
   - 应用根部必须包裹 `<TooltipProvider>` 与 `<ToastProvider>`。
7. **富文本排版用 Typeset**：
   - 渲染后的 Markdown、CMS 富文本、AI 回答等不可控 HTML，外层加 `typeset`（`registry/glaze/styles/typeset.css`，`@glaze/typeset`），不要逐个给 `h2 / p / ul / table` 写工具类。
   - 预设只改变量：`typeset-docs`、`typeset-chat`、`typeset-reading`、`typeset-compact`；用 `--typeset-size` / `--typeset-leading` / `--typeset-flow` 微调。
   - 柔彩 / 深色 Tile 与聊天气泡内追加 `typeset-inherit`；嵌入的组件用 `not-typeset`（或 `data-not-typeset`）排除；宽表格包一层 `typeset-scroll`。
   - 规则全部位于 `@layer components` 且为零优先级，间距只用 `margin-block-start`（流式输出稳定）；不要在其中使用 `:last-child` / `:has()` 依赖的间距。

---

## 3.6 文案规范（界面与文档都适用）

一句话：**能用界面表达的不写字；必须写的，写用户平时会说的话。** 这一节约束 `registry/glaze/` 里的默认文案与示例数据、`src/` 里的文档站界面、`src/content/docs/*.md` 与 `scripts/catalog-meta.mjs` 的名称和简介。

### 少写

1. **不给界面配说明书。** 标题下面不要再加一句话解释「这块是什么 / 能做什么 / 怎么操作」。典型句式：「支持…」「可…」「通过…即可…」「拖拽…调整…」「用于…」。控件的形态（拖拽手柄、分段切换、占位符、空状态、禁用态）本身就是说明；觉得必须解释才能用，先改设计。
2. **副标题只放数据和状态，不放功能介绍。** `5 人 · 2 位管理员`、`2 秒前保存`、`共 15 天` 可以；`支持实时检索成员与按行调整角色` 不行。没有数据可放就不要副标题（对应的 `subtitle` / `description` prop 默认不传）。
3. **不夸实现。** 不写「纯 CSS」「GPU 合成」「高刷流畅」「企业级」「原生就绪」「开箱即用」「完整」「强大」这类自我评价。技术事实写进 API 表或代码，不写进简介。
4. **简介一句话说清是什么。** 组件 / 卡片 / 区块 / 页面的 `description` 不超过 30 个字，不罗列尺寸、毫秒数、色值和内部实现。
5. **示例说明只在代码里看不出要点时才写。** 写就写要用的 prop 或关键做法，一句话，不复述标题。
6. **规范用示意表达。** 色板、圆角、间距、栅格、动效直接给出可看、可点的示意和数值；不要再配一段文字把同样的信息说一遍。
7. **提示类反馈说结果。** Toast、空状态、校验信息只说发生了什么或下一步做什么，不解释组件自己的机制。

### 说人话

1. **用通用叫法，不自造术语，不直译英文。** 同一个东西全站只有一个叫法：

   | 不要写 | 写成 |
   | --- | --- |
   | 节奏（排版语境） | 字号、行高、间距 |
   | 瓷砖 / 格子 / 方砖 / 釉面卡片 | 卡片（代码名仍是 `Tile`） |
   | 设计原语 / 原语 | 基础组件 |
   | 画布（指页面底色时） | 页面背景（拓扑图的「画布」保留） |
   | 色相（指一组颜色时） | 颜色 / 色系 |
   | N 阶明度 / 色阶 | N 级深浅 |
   | 镜像色阶 | 暗色下深浅对调 |
   | 反相 / 反相填充 | 反色 |
   | 恒深表面 | 始终深色的区域 |
   | 聚焦卡 / 强调格 | 深色卡 |
   | 承载表面 | 背景 |
   | 墨色（指变量时） | 文字主色 |
   | 双色面性图标 | 双色图标 |
   | 发射台 / 发射 | 入口 / 发送 |
   | 3D 堆叠通知 | 通知 |
   | Block / Blocks（中文句子里） | 区块 |
   | 红线 / 严禁 / 硬规则（给人看的文档） | 规则 / 不要 |
   | 赋能、打造、一站式、沉浸式、丝滑、极致、焕新 | 删掉 |

2. **名称用名词，不堆定语。** `模态对话框` → `对话框`，`智能体人工审批宽卡` → `审批卡`，`深度推理折叠块` → `推理过程`。卡片名不带尺寸后缀（小卡 / 宽卡 / 横卡），尺寸由编号 `S / W / T / L / F` 表达。
3. **不夹不必要的英文。** `管理员 Admin` → `管理员`；专有名词（React、Tailwind、SSO、SLA）和代码标识符照常保留。
4. **示例数据写真实场景里会出现的内容。** 不拿 Glaze 自己当素材（不写「已生成符合 Glaze 规范的组件」「查看 39 个 Base UI 原语」），不出现组件库的实现细节。
5. **按钮写动作，两到四个字。** `立即登录` → `登录`，`确认预约时段` → `确认预约`。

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
| `l` | 2 列 × 2 行 | `416px` | 主指标、环形图、日历、创作者主页聚合、设计平台作品集、全网涨粉趋势、K 线行情、资产配置、自选股与快捷下单（27 种） |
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

### 提交规范

- commit 信息不要添加 `Co-Authored-By` 等署名行。

### 仓库目录结构

- `registry/glaze/styles/glaze.css` — 核心样式、明暗两套 CSS 变量与 Tailwind v4 主题映射
- `registry/glaze/styles/typeset.css` — Typeset 富文本排版样式表（文档站 Markdown 页面即渲染在 `typeset typeset-docs` 中）
- `registry/glaze/lib/{tokens,motion,theme,topology,social,social-icons}.ts` — 设计 Token、动效预设、明暗主题控制器、ELK 拓扑工具、86 平台社交预设与 70 个 Simple Icons 官方 SVG 路径
- `registry/glaze/assets/simple-icons/*.svg` — 本地保存的 70 个 Simple Icons 官方平台 SVG 源文件
- `registry/glaze/ui/*.tsx` — 84 个单文件基础组件、图表、AI Elements 与拓扑组件
- `registry/glaze/cards/*.tsx` — 156 张卡片（路由 `/cards`、`/view/cards/:slug`）
- `registry/glaze/blocks/*.tsx` — 17 个区块（路由 `/blocks`、`/view/blocks/:slug`）
- `registry/glaze/pages/*.tsx` — 19 个页面（路由 `/pages`、`/view/pages/:slug`）
- `scripts/build-registry.mjs` — Registry 编译器、TS AST API 提取器与 `llms*.txt` 生成器
- `public/r/*.json` — 静态托管的 shadcn Registry JSON 产物
- `public/llms.txt`, `public/llms-full.txt`, `public/llms/**` — AI Agent 可直接检索的 Markdown 文档
- `src/content/docs/*.md` — Astro Content Collections 维护的 Markdown 文档页面
- `src/pages/` & `src/docs/` — Astro 文档站（页面、Islands 与示例；全部预渲染，Islands 按需水合）
- `src/components/*.astro` & `src/scripts/` — 零 JS 的静态文档部件（代码块、安装命令）及其复制脚本
- `wrangler.jsonc` — Cloudflare Workers 部署配置；推送 `main` 后的自动部署由 Cloudflare Workers Builds（Git 集成，在控制台配置，见 README）完成，仓库内没有 CI 工作流
