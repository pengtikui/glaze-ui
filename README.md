# Glaze（釉）Design System · shadcn Registry & Docs

**Glaze** 是一套基于 `@base-ui/react`（v1.9）、`tailwindcss`（v4）、`recharts`（v3）、`@phosphor-icons/react` 与 `shadcn-ui/cn` 构建的无障碍设计系统，采用 **组件 / 卡片 / Blocks / 页面** 四层架构与 **shadcn Custom Registry** 分发体系：

- **284 项 shadcn Registry 产物**：包含基础样式与工具库（8 项）、**84 个单文件基础 UI / 图表 / AI / 拓扑组件**、**156 张专用业务卡片（`/cards`）**、**17 个复合通用业务 Blocks（`/blocks`）**以及 **19 个完整业务页面（`/pages`）**，均支持 `npx shadcn@latest add @glaze/<name>` 一键安装。
- **拖拽交互 Blocks 与页面**：基于 `@dnd-kit/react` 的任务看板、优先级排序清单、仪表盘组件编排与拖拽排班，以及项目看板、可编排数据看板两个完整页面，支持指针、触屏与键盘拖拽。
- **股票与金融套件**：16 张「金融与行情」卡片（个股报价、K 线、五档盘口、自选股、快捷下单、资产配置、板块热力、行情跑马灯等），股票交易台、市场行情总览、投资组合总览 3 个 Blocks，以及股票交易终端、个人财富管理看板两个完整页面；涨跌配色遵循 A 股习惯（红涨绿跌：上涨 coral、下跌 mint），统一由 `@/lib/tokens` 的 `TREND_HUES` / `TREND_STATUS` 控制，对调即可切换为绿涨红跌。
- **Typeset 富文本排版**：`@glaze/typeset` 一份样式表搞定渲染后的 Markdown、CMS 富文本与流式 AI 输出——`typeset` 容器 + `docs / chat / reading / compact` 预设，三个变量控制字号、行高与块间距，零优先级可被工具类覆盖，`not-typeset` 排除子树，`typeset-inherit` 适配柔彩与深色瓷砖。
- **完整暗色模式**：全部颜色为 CSS 变量，`<html>` 切换 `.dark` 即可零闪烁换肤；内置 `@glaze/theme`（`useTheme` + 首屏初始化脚本）与 `<ThemeToggle />`，支持浅色 / 深色 / 跟随系统。
- **Astro 文档站（预渲染 + Islands 按需水合，部署于 Cloudflare Workers）+ Markdown 内容维护 + Shiki 代码高亮**：内置三栏布局、全局 `⌘K` 搜索、Preview / Code 切换与 Base UI API 参考表。
- **独立无框架预览路由**：单卡片（`/view/cards/:slug`）、复合 Blocks（`/view/blocks/:slug`）与完整页面（`/view/pages/:slug`）均脱离文档站外框独立渲染，支持桌面/平板/手机响应式视口预览。
- **AI Agent 专属文档套件**：内置根目录 [`AGENTS.md`](./AGENTS.md)、[`CLAUDE.md`](./CLAUDE.md)，构建时自动生成 `public/llms.txt`、`public/llms-full.txt` 与 89 份 Markdown 索引。

---

## 通过 shadcn CLI 安装

```bash
# 1. 安装 Glaze 样式表、Tailwind v4 主题变量、色板 Token 与动效预设
npx shadcn@latest add @glaze/style

# 2. 安装基础组件与图表
npx shadcn@latest add @glaze/button @glaze/calendar @glaze/data-table @glaze/resizable

# 3. 安装专用业务卡片（components/cards/）
npx shadcn@latest add @glaze/status-card @glaze/date-range-card @glaze/split-compare-card

# 4. 安装复合业务 Blocks（components/blocks/）
npx shadcn@latest add @glaze/auth-login-block @glaze/data-management-block @glaze/calendar-booking-block

# 5. 安装完整业务页面（components/pages/）
npx shadcn@latest add @glaze/page-mail-desk
```

---

## 本地开发与构建

```bash
pnpm install
pnpm run build:registry   # 编译 registry.json、public/r/*.json、API 元数据与 llms*.txt
pnpm dev                  # 启动 Astro 文档站点（默认 http://localhost:4321）
pnpm run typecheck        # TypeScript 与 Astro 严格类型检查
pnpm run build            # 完整构建（自动先执行 build:registry），产物在 dist/client
pnpm preview              # 用 workerd 本地预览生产构建
pnpm run deploy           # 构建并 wrangler deploy 到 Cloudflare Workers
```

### 部署（Cloudflare Workers + Workers Builds）

文档站使用 `@astrojs/cloudflare` 适配器，全部页面在构建期预渲染，由 Cloudflare 边缘静态资源直接分发（Worker 名称与路由见 [`wrangler.jsonc`](./wrangler.jsonc)）。自动部署由 Cloudflare 自带的 **Workers Builds**（Git 集成）完成：推送到 `main` 后 Cloudflare 自行拉取代码、构建并部署，仓库内不需要 CI 配置，也不需要任何 API Token。

首次使用需在 Cloudflare 控制台 **Workers & Pages → `glaze-ui` → Settings → Builds** 中连接本仓库，并填写：

| 配置项 | 值 |
| --- | --- |
| Production branch | `main` |
| Build command | `pnpm run typecheck && pnpm run build` |
| Deploy command | `npx wrangler deploy` |
| Root directory | `/` |
| 构建环境变量 | `NODE_VERSION=24`、`PNPM_VERSION=12.21.0` |

控制台里的 Worker 名称必须与 `wrangler.jsonc` 的 `name` 一致，否则构建会失败。非 `main` 分支的推送会生成预览地址，不影响线上。也可以在本地用 `pnpm run deploy` 手动部署（需先 `wrangler login`）。

需要服务端能力的路由只需 `export const prerender = false`，适配器会自动把它打进 Worker，其余页面仍保持静态。

### 常用路由

- `/` — 首页
- `/docs`、`/docs/installation`、`/docs/foundations`、`/docs/ai-agent` — 核心文档与 AI Agent 指南
- `/docs/components`、`/docs/components/:slug` — 84 个基础组件与 Base UI 风格 API 文档
- `/cards` — 156 张专用业务卡片画廊（独立预览 `/view/cards/:slug`）
- `/blocks` — 17 个通用复合业务 Blocks（独立预览 `/view/blocks/:slug`）
- `/pages` — 19 个完整业务页面与响应式视口预览（独立预览 `/view/pages/:slug`）
