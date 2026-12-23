# Glaze（釉）

**Glaze** 是一套柔和、干净的 React 界面库，基于 `@base-ui/react`（v1.10）、`tailwindcss`（v4）和 `recharts`（v3），用 shadcn CLI 安装，源码直接进你的项目。

| | 数量 | 说明 |
| --- | --- | --- |
| 组件 | 142 | 按钮、表单、浮层、表格、图表、AI 对话、拓扑图 |
| 卡片 | 177 | 放进 4 列栅格的指标、图表、协作、控制、AI、运维、金融、社交、生活与商业卡片 |
| 区块 | 50 | 登录引导、数据分析、协作项目、AI、运维、商业、金融与社交界面区块 |
| 页面 | 19 | 能直接运行的整页：后台、邮件、日程、交易终端等 |
| 图标 | 1430 | Glaze 釉面图标（`glaze-icons/`），带悬停动效，配合 `<FeatureIcon />` 使用 |

另外还有：

- **暗色模式**：所有颜色都是 CSS 变量，在 `<html>` 上切换 `.dark` 即可；自带 `useTheme` 和 `<ThemeToggle />`。
- **Typeset**：给 Markdown、富文本和 AI 回答用的排版样式，外层加一个 `typeset` 类名就生效。
- **拖拽**：任务看板、甘特图、可编辑仪表盘和排班，单独的列表用 `<SortableList />`。支持鼠标、触屏和键盘。
- **金融**：19 张卡片、5 个区块、2 个页面。默认红涨绿跌，改 `@/lib/tokens` 里的 `TREND_HUES` / `TREND_STATUS` 可以对调。
- **给 AI 用的文档与 Skill**：提供可本地安装的 Agent Skill（`npx skills add pengtikui/glaze-ui`，位于 [`skills/glaze-ui/`](./skills/glaze-ui/SKILL.md)），以及构建时同步生成的 `catalog-compact.md`、`color-recipes.md`、`catalog-index.json`、`llms.txt`、`llms-full.txt` 和每个组件的 Markdown；可直接粘贴的 Agent 规则见文档站 `/docs/ai-agent`。仓库根目录的 [`AGENTS.md`](./AGENTS.md) 是给开发本仓库的 Agent 看的。
- **文档站**：Astro 预渲染，部署在 Cloudflare Workers；卡片、区块、页面都有不带文档站外框的预览地址（`/view/{cards,blocks,pages}/:slug`）。

---

## 通过 shadcn CLI 安装

```bash
# 1. 基础样式（首次必装）
npx shadcn@latest add @glaze/style

# 2. 组件
npx shadcn@latest add @glaze/button @glaze/calendar @glaze/data-table @glaze/resizable

# 3. 卡片（components/cards/）
npx shadcn@latest add @glaze/status-card @glaze/date-range-card @glaze/split-compare-card

# 4. 区块（components/blocks/）
npx shadcn@latest add @glaze/auth-login-block @glaze/data-management-block @glaze/calendar-booking-block

# 5. 页面（components/pages/）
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
- `/docs`、`/docs/installation`、`/docs/foundations/colors`、`/docs/ai-agent` — 文档
- `/docs/components`、`/docs/components/:slug` — 142 个组件
- `/cards` — 177 张卡片（单独预览 `/view/cards/:slug`）
- `/blocks` — 50 个区块（单独预览 `/view/blocks/:slug`）
- `/pages` — 19 个页面（单独预览 `/view/pages/:slug`）
- `/icons` — 1430 个釉面图标

---

## 协议

[MIT](./LICENSE)

---

## 致谢

`glaze-icons/` 的画法、生产工具、图标分类和悬停动效的播放方式参考了 [Kubai Icons](https://github.com/kubai087/kubai-icons)（MIT License，Copyright (c) 2026 Kubai087 and the Kubai Icons contributors）。Glaze 的图标按自己的规范重新绘制，许可证原文见 [`glaze-icons/NOTICE.md`](./glaze-icons/NOTICE.md)。
