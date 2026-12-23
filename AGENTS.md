# AGENTS.md — Glaze UI 仓库开发指南

> 本文件写给在**本仓库**里改代码的 AI Agent（Claude Code、Codex、Cursor 等）。
> 给 Glaze 使用者看的 Agent 规则不在这里，见 `src/content/docs/{zh-CN,en}/ai-agent.md`（文档站 `/zh-CN/docs/ai-agent`、`/en/docs/ai-agent`）和构建生成的 `public/llms*.txt`。

## 1. 这是什么

Glaze（釉）是一个以 shadcn Registry 形式分发的 React 界面库，同时带一个 Astro 文档站。仓库里有两部分：

- **Registry 源码** `registry/glaze/`：组件、卡片、区块、页面、Token、样式。用户通过 `npx shadcn add @glaze/<name>` 把这些文件拷进自己的项目，所以这里的每个文件都必须能**单独**拷出去用。
- **文档站** `src/`：Astro 7 + React 19 Islands，全部预渲染，部署在 Cloudflare Workers。简体中文与英文两套，路由都带语言前缀（`/zh-CN/...`、`/en/...`），见 §7。

技术栈：`@base-ui/react` 1.10、Tailwind CSS v4、Recharts 3、`@tanstack/react-form` / `react-table`、`@xyflow/react` + `elkjs`、`@dnd-kit/react`、`embla-carousel-react`、`lightbox3`、`react-day-picker`、`emoji-picker-react`、`react-phone-number-input`、`etiket`（二维码与条形码）、`cobe`（地球）、`canvas-confetti`、`@shadcn/react`、`motion`、`@phosphor-icons/react`，以及仓库自带的 Glaze Icons（`glaze-icons/`）。包管理器是 pnpm。

## 2. 命令

```bash
pnpm install
pnpm dev                  # 文档站 http://localhost:4321
pnpm run build:registry   # 重新生成 registry 产物、API 元数据与 llms 文档（见 §4）
pnpm run typecheck        # astro sync + astro check + tsc --noEmit
pnpm run i18n:check       # 英文页示例数据的词典覆盖检查（见 §7 多语言）
pnpm run build            # build:registry + astro build，产物在 dist/client
pnpm preview              # 用 workerd 本地预览生产构建
```

- 改了 `registry/glaze/**` 或 `scripts/catalog-meta.mjs` 后，**必须**跑 `pnpm run build:registry`，并把生成文件一起提交。
- 交付前至少跑 `pnpm run typecheck`；动了构建脚本、路由或 Astro 配置时再跑 `pnpm run build`。Cloudflare 的线上构建命令是 `pnpm run typecheck && pnpm run build`，任一失败都不会部署。
- 不要手动 `pnpm run deploy`。推送 `main` 后由 Cloudflare Workers Builds 自动部署（配置在 Cloudflare 控制台，仓库里没有 CI）。
- `scripts/sync-simple-icons.mjs` 会联网拉取 Simple Icons 并覆盖 `registry/glaze/assets/simple-icons/` 与 `lib/social-icons.ts`，只在需要增减社交平台图标时运行。

## 3. 目录结构

```
registry/glaze/
  styles/glaze.css        核心样式：明暗两套 CSS 变量、Tailwind v4 @theme 映射、glaze-* 工具类
  styles/typeset.css      Typeset 富文本排版
  lib/*.ts                tokens / motion / theme / topology / social / social-icons / finance /
                          color（取色换算）/ code-image（二维码与条形码的绘制和下载）
  lib/formatted-input.tsx 边输边分组的输入框，卡号、IBAN 共用
  lib/date-picker-*.tsx   日期、周、月、季度、年选择器共用的选中状态与弹层（root）、月份等单元格（grid）
  lib/glaze-icon.tsx      釉面图标的运行时（GlazeIcon、createGlazeIcon）
  icons/*.tsx             1430 个釉面图标组件（glaze-icons/export.mjs 生成，每个文件一个 icon-<名字> 条目）
  ui/*.tsx                142 个基础组件（每个文件一个 registry:ui 条目）
  cards/*.tsx             177 张卡片
  blocks/*.tsx            50 个区块
  pages/*.tsx             19 个页面
  {ui,cards,blocks}/index.ts   仅供文档站使用的 barrel，不会发布
  assets/simple-icons/    Simple Icons 原始 SVG（脚本生成）

glaze-icons/              釉面图标的规范与生产工具（SPEC.md、SKILL.md、kit.mjs、check.mjs、export.mjs），
                          图标源文件在 glaze-icons/icons/*.mjs，无 npm 依赖

scripts/
  catalog-meta.mjs        所有条目的元数据：名称、分类、简介、Base UI 映射、卡片编号……
  build-registry.mjs      Registry 编译器 + TS AST 提取 Props + llms 文档生成器
  sync-simple-icons.mjs   同步 Simple Icons（联网）
  i18n/catalog-en.mjs     catalog-meta 的英文版：组件简介与 data 属性、卡片名与槽位、区块与页面的简介和要点
  i18n/guidance-en.mjs    component-guidance 的英文版：何时选用、替代方案、键盘与减动效说明
  i18n/api-zh.json        组件 Props 说明的中文（英文 JSDoc 原文 → 中文），只给 /zh-CN 页面的 API 表用
  i18n/examples-en.mjs    英文页示例数据：Vite 插件（`<模块>.en`）+ 覆盖检查 CLI
  i18n/examples-en/       示例、卡片预览、卡片、区块的中→英词典，每个源文件一份 JSON

src/
  content/docs/{zh-CN,en}/*.md  文档页 Markdown（Astro Content Collections），中英文同名成对
  pages/[locale]/         带语言前缀的路由：/<locale>、/<locale>/docs、/<locale>/docs/components/[slug]、
                          /<locale>/{cards,blocks,pages,icons}、/<locale>/search-index.json
  pages/index.astro       按存储的偏好或浏览器语言跳到 /zh-CN 或 /en
  pages/404.astro         把旧的无前缀路径（/docs、/cards……）跳到带语言前缀的地址
  pages/view/、source/    不分语言：/view/{cards,blocks,pages}/[slug]（不带文档站外框的预览）、/source/[kind]/[slug].json
  docs/i18n/              index.ts（语言列表、localizePath 等）、ui.ts（文档站界面文案）
  docs/data/catalog.ts    读取 generated/*.json 的完整目录，体积大，只能在 .astro frontmatter / endpoint 里导入
  docs/data/site.ts       可在 Island 中使用的常量与类型（含分类表）
  docs/examples/          组件示例、卡片 / 区块预览、懒加载表
  docs/islands/           各页面的 React Island
  docs/components/        文档站自用 React 组件（MiniThumb、ApiReference……）
  components/*.astro      零 JS 的静态文档部件
```

### 路径别名

`tsconfig.json` 与 `astro.config.mjs` 里有两份**相同**的别名表，改一处必须同步另一处：

| 别名 | 指向 |
| --- | --- |
| `@/components/ui/*`、`@/components/cards/*`、`@/components/blocks/*` | `registry/glaze/{ui,cards,blocks}/*` |
| `@/components/icons/*` | `registry/glaze/icons/*` |
| `@/lib/*`、`@/styles/*` | `registry/glaze/{lib,styles}/*` |
| `@/registry/*` | `registry/*`（文档站引用页面用 `@/registry/glaze/pages/...`） |
| `@/*` | `src/*`（文档站代码） |

## 4. 生成文件（不要手改）

`pnpm run build:registry` 的输出全部提交进仓库，GitHub Raw 直接分发：

- `registry.json`、`public/r/*.json`（shadcn item，用户安装时读取）
- `src/docs/generated/{components,cards,blocks,pages}-api.json`（文档站 API 表与源码）
- `public/llms.txt`、`public/llms-full.txt`、`public/llms/**`
- `registry/glaze/icons/*.tsx`、`src/docs/generated/glaze-icons.json`（由 `glaze-icons/export.mjs` 从 `glaze-icons/icons/` 生成）

要改这些内容，改源头：组件源码、`scripts/catalog-meta.mjs`，或 `scripts/build-registry.mjs` 里的模板文字。

构建器的几个隐含约定：

- **依赖是从 import 语句自动分析的**（`analyzeFileDependencies`）。npm 依赖取包名；`@/components/{ui,cards,blocks}/<slug>` 与 `@/lib/<name>` 转成 `registryDependencies`，`@/components/icons/<名字>` 转成 `icon-<名字>`；用到 `glaze-*` 类名、`var(--glaze-*)` 或 `rounded-tile` 等圆角类会自动依赖 `@glaze/style`。所以 registry 代码里**只能**用这些别名导入彼此，不要用相对路径、不要从 `index.ts` barrel 导入、不要导入 `src/` 下的任何东西。新增 npm 依赖要同时加到 `package.json`。
- 新增 `lib/*.ts` 时，要在 `build-registry.mjs` 里手动加条目，并在 `analyzeFileDependencies` 里加别名映射。
- **Props 表来自文件中第一个导出的 interface**，属性上的 JSDoc 会成为说明列。把 `XxxProps` 放在文件靠前位置。JSDoc 用英文写；`/zh-CN` 页面显示的中文在 `scripts/i18n/api-zh.json` 里按英文原文对照，新增或改动组件 Props 说明后在那里补中文，`pnpm run i18n:check` 会列出缺的。
- **给 AI 读的内容全部是英文**：`registry.json`、`public/r/*.json` 的 `title` / `description`，以及 `public/llms*`。这些文字取自 `scripts/i18n/*.mjs` 的英文字段和源码里的英文 JSDoc，缺英文或混进中文时 `build:registry` 直接报错（代码块里引用的中文界面文案不算）。
- `glaze.css` 中 `:root` 里的颜色变量必须在 `.dark` 里有对应值，缺了构建直接报错。

## 5. 常见任务

### 新增或修改基础组件（`ui/`）

1. `registry/glaze/ui/<slug>.tsx`，文件名即 registry 名。
2. `scripts/catalog-meta.mjs` → `COMPONENTS_CATALOG` 加条目（`slug`、`title`、`cnTitle`、`category`、`description`、`baseUiSlug`、`parts`、`dataAttributes`、`cssVars`）；`scripts/i18n/catalog-en.mjs` → `COMPONENTS_EN` 加英文简介和 data 属性说明。有选型说明时，`component-guidance.mjs` 与 `i18n/guidance-en.mjs` 一起加。
3. `registry/glaze/ui/index.ts` 加 `export *`。
4. 示例写进 `src/docs/examples/demos/<category>.tsx` 对应的 `*_DEMOS` 映射（新开一个示例文件时，同步 `demo-sources.ts` 与 `component-demos.tsx`）；新增的中文（标题、说明、示例数据）在 `scripts/i18n/examples-en/demos/<category>.json` 里补英文，组件自带的中文默认文案在 `scripts/i18n/examples-en/ui/<slug>.json` 里补英文，`pnpm run i18n:check` 归零。
5. `pnpm run build:registry && pnpm run typecheck`。

### 新增卡片（`cards/`）

1. `registry/glaze/cards/<kebab-name>-card.tsx`，导出 `XxxCard` 与 `XxxCardProps`，根元素是 `<Tile size=… tone=…>`。
2. `CARDS_CATALOG_RAW` 加一行 `[编号, 组件名, 中文名, 内容槽位, 领域]`。编号首字母即尺寸（`S/W/T/L/F`），在同尺寸里顺延；slug 由组件名转 kebab-case 得到，必须与文件名一致，否则构建报错。`CARDS_EN` 以组件名为键加 `enName` 与 `slots`。
3. `cards/index.ts` 加导出；`src/docs/examples/card-previews.tsx` → `CARD_PREVIEW_RENDERERS` 加预览（带好示例数据）。
4. 新领域要同时加到 `catalog-meta.mjs` 与 `src/docs/data/site.ts` 两处的 `CARD_DOMAIN_CATEGORIES`。

| 尺寸 | 栅格（桌面 4 列） | 最小高度 |
| --- | --- | --- |
| `s` | 1 × 1 | 200px |
| `w` | 2 × 1 | 200px |
| `t` | 1 × 2 | 416px |
| `l` | 2 × 2 | 416px |
| `f` | 通栏 × 自适应 | auto |

### 新增区块（`blocks/`）

1. `registry/glaze/blocks/<slug>-block.tsx`。
2. `BLOCKS_CATALOG` 加条目（`slug`、`exportName`、`title`、`enTitle`、`category`、`tone`、`description`、`highlights`）；`BLOCKS_EN` 加英文 `description` 与 `highlights`。
3. `blocks/index.ts`、`src/docs/examples/block-previews.tsx`（`BLOCK_PREVIEW_RENDERERS`）、`src/docs/examples/block-loaders.ts`（`BLOCK_LOADERS`）各加一项。
4. 新分类同步 `catalog-meta.mjs` 与 `site.ts` 的 `BLOCK_CATEGORIES`。

### 新增页面（`pages/`）

1. `registry/glaze/pages/<name>-page.tsx`（registry 名是 `page-<slug>`，安装到 `components/pages/`）。
2. `PAGES_CATALOG` 加条目（`slug`、`registryName`、`file`、`exportName`、`index`、`title`、`tone`、`category`、`fullBleed`、`description`……）。
3. `src/docs/examples/page-loaders.ts` → `PAGE_LOADERS`；`src/docs/components/MiniThumb.tsx` 加页面索引用的缩略图。

### 新增或修改图标

1. 按 `glaze-icons/SKILL.md` 的流程：在 `glaze-icons/manifest.json` 加名字，在 `glaze-icons/icons/<分类>.mjs` 里用 `kit.mjs` 的几何函数写图标，在 `glaze-icons/motions/<同名文件>.mjs` 里写悬停动效，`node glaze-icons/check.mjs --only <名字>` 自检到 0 问题并看过对照图和动效帧。
2. 带角标的变体（`file-plus`、`bell-off`）不单独画，写进 `glaze-icons/icons/badged.mjs`。
3. `pnpm run build:registry`（先跑 `glaze-icons/export.mjs`），把 `registry/glaze/icons/*.tsx`、`public/r/icon-*.json`、`src/docs/generated/glaze-icons.json` 一起提交。不要手改 `registry/glaze/icons/` 里的文件。
4. 改了 `glaze.css` 的颜色后运行 `node glaze-icons/tools/sync-tokens.mjs`；改了图标色调的算法，要同时改 `kit.mjs` 的 `BODY_MIX` / `GLAZE` 和 `glaze.css` 里的 `.glaze-icon`。

### 改 Token 或样式

- 颜色只在 `registry/glaze/styles/glaze.css` 定义，明暗两份都要改；`lib/tokens.ts` 里的值都是 `var(--glaze-*)` 引用，字面 Hex 只放在 `HUE_HEX`。
- 新增工具类时，如果类名不以 `glaze-` 开头，检查 `analyzeFileDependencies` 里检测 `@glaze/style` 的正则是否还能命中。

### 数量变化

增删条目后，下列位置写死了数量，需要一起更新：`README.md`、`package.json` 的 `description`、`docs/*.md`、`src/content/docs/{zh-CN,en}/*.md`、`src/docs/i18n/ui.ts`，以及 `catalog-meta.mjs` / `build-registry.mjs` 里的注释。提交前用 `grep -rn --include='*.md' --exclude-dir=node_modules --exclude-dir=public '156 \|84 \|17 个\|19 个' .` 之类的命令查一遍。

## 6. Registry 代码规则

这些规则约束 `registry/glaze/` 下的所有代码，也约束文档站示例。

### 结构

- 单文件、可独立拷贝；只依赖 §4 列出的别名和 npm 包。
- 注释和 JSDoc 用英文（源码会原样装进用户项目，也会进 llms 文档）。界面默认文案和示例数据照常写中文，英文页由 §7 的英文版本处理。
- 底层是 Base UI 1.10，**不要用 Radix API**：没有 `asChild`，组合触发器用 `render={<Button />}`。
- `cn` 从 `'cn'` 导入。
- 图标按作用分两档：控件、列表行、跟在文字旁的状态用 `@phosphor-icons/react`（14–20px，需要底色时套 `<ItemIcon>`）；卡片主图标、功能入口、应用图标、空状态和结果页用 Glaze 釉面图标配 `<FeatureIcon>`（24px 以上）：`import { WalletIcon } from '@/components/icons/wallet'`，传组件 `icon={WalletIcon}`。缺图时给 `FeatureIcon` 传 Phosphor 元素兜底，或按 `glaze-icons/SKILL.md` 新画一个。不要引入 `lucide-react`。
- 涨跌、盈亏、买卖、资金流向一律读 `TREND_HUES` / `TREND_STATUS`（红涨绿跌），不要直接写 `coral` / `mint` 或 `'error'` / `'normal'`。

### 组件接口

对照 shadcn 的做法：扩展靠 `className`、透传 props 和部件组合，不靠一个个加自定义 prop。

- **每个渲染 DOM 的导出组件**都接受 `className`，用 `cn(基础类, className)` 合并到它的根元素（`className` 放最后），其余 props 用 `...props` 透传到同一个元素。类型写成 `extends React.ComponentProps<'div'>` 或 `React.ComponentProps<typeof Base.Xxx>`；React 19 里 `ref` 是普通 prop，不需要 `forwardRef`。与原生属性同名但含义不同的 prop 用 `Omit` 去掉。
  例外照 shadcn：`AccordionContent`、`CollapsibleContent` 这类带高度动画的内容区，`className` 落在内层内容元素上，方便直接改内边距。
- **每个部件的根元素带 `data-slot="<组件>-<部件>"`**（如 `drawer-content`、`select-trigger`），父级可以用 `[&_[data-slot=drawer-footer]]:…` 定位。
- **复合组件只提供组合式 API**，命名照 shadcn：根组件用本名（`Drawer`、`Select`、`Tooltip`），部件叫 `XxxTrigger`、`XxxContent`、`XxxHeader`、`XxxTitle`、`XxxDescription`、`XxxBody`、`XxxFooter`、`XxxClose`、`XxxItem`、`XxxGroup`、`XxxLabel`、`XxxSeparator`……。不要再包一层 `title` / `footer` / `trigger` / `items` / `options` 之类的快捷 props。Glaze 特有、没有 shadcn 对应物的组件（图表、AI、拓扑、`SegmentedControl`、`StatusPill` 等）可以以数据驱动的 props 为主，但同样要导出可组合的部件。
- **不留兼容代码**：改接口时直接改，同时迁移所有调用方；不保留旧 prop 名、别名、`@deprecated` 导出或兼容分支。
- **不加样式类 prop**：不要 `xxxClassName`、`classNames={{…}}`、`width`、`maxWidth`、`color`、`bodyStyle`。`variant`、`size`、`tone`、`hue`、`surface` 这类设计语义的变体保留。
- **基础类要能被覆盖**：用户可能改的属性（宽高、内外边距、圆角、底色）不要写成带变体前缀的基础类，`data-[side=right]:w-105` 的优先级高于用户的 `w-160`，`className` 盖不住。按变体分支时在 JS 里选类名，或者写进 `glaze.css` 的 `@layer components`（见 `.glaze-drawer-popup`）。
- **状态 props 直接用 Base UI 的**：`open` / `defaultOpen` / `onOpenChange`、`value` / `defaultValue` / `onValueChange` 等通过 `...props` 透传到 Root，不要再包一层只转发其中几个。

### 颜色与暗色模式

- **不写死颜色**：不要 `bg-[#…]`、`text-white`、`bg-white`、`bg-white/60`、`${hex}40`。用 `bg-glaze-*` / `text-glaze-*` 工具类、`var(--glaze-*)`，以及 `@/lib/tokens` 的 `HUE_PALETTES`、`TILE_THEMES`、`SEMANTIC_TOKENS`、`DATAVIZ_PALETTES`、`glass()`、`alpha()`。
- 暗色由 `<html>` 上的 `.dark` 驱动。暗色下深浅对调：`n0` 始终是卡片表面，`n900` 始终是正文；`100` 底配 `700/900` 字在两种模式下都成立。
- 反色填充（主按钮、Tooltip、选中态）用 `bg-glaze-inverse text-glaze-on-inverse`；轨道 `bg-glaze-track`，轨道上的浮起胶囊 `bg-glaze-raised`，遮罩 `bg-glaze-scrim`。`bg-glaze-<hue>-700/900` 上的字用 `text-glaze-on-inverse`；`500` 色填充上的字、开关滑块用 `text-glaze-on-accent` / `bg-glaze-on-accent`（两种模式都是白色）。
- 阴影只用 `shadow-glaze-subtle`（小控件、浮起胶囊）、`shadow-glaze-knob`（滑块圆点）、`shadow-glaze-overlay` / `shadow-glaze-modal`（浮层），不写 `shadow-[…rgba(…)]`。
- 始终深色的区域（深色卡片、代码块、深色气泡、图片上的遮罩角标）加 `glaze-on-dark`，底色用 `bg-glaze-ink` / `bg-glaze-{sky,lilac,aqua}-dark`；区域内白字白底写 `text-glaze-n0`、`bg-glaze-n0/15`，深色卡片里写 `theme.ink`、`alpha(theme.ink, 15)`。
- 柔彩卡片上的白色玻璃层用 `glass(0.6)` 或 `glaze-glass-60`；随卡片主题变化的前景色用 `theme.ink` / `theme.onInk`，判断白卡用 `theme.id === 'white'`。

### 强调色与用色

- **强调色只有一个，读 `accent`**：焦点环、选中态、链接、进度、图表第一个系列一律写 `glaze-accent-*`（`bg-glaze-accent-100`、`text-glaze-accent-700`、`ring-glaze-accent-500`、`HUE_PALETTES.accent`），带 `hue` 参数的组件默认 `hue = 'accent'`。不要在这些位置写死 `periwinkle` 或别的颜色。
- `accent` 默认指向 periwinkle。换色在容器上加 `glaze-accent-<色>`（9 种之一），或者自己给 `--glaze-accent-50…900` 赋值；应用级写在 `<html>` 上，浮层才能跟着变。
- `Hue` = 9 种柔彩色（`PastelHue`）+ `accent`；`TileTone` 15 种，`Status` 5 种，类型都在 `lib/tokens.ts`，不要另造。
- **卡片配色按三档模式选 `BENTO_PALETTES`**：页面根元素定一个 `glaze-accent-<色>` 作为控件强调色，卡片底色从 `lib/tokens.ts` 的 `BENTO_PALETTES` 选档——`restrained`（`monochrome-pro`：约 70% 白卡、20% `accent`、≤2 深色，适合金融/运维/后台）、`harmonious`（`mineral-cool` / `glaze-studio`：约 55% 白卡、2–3 种邻近柔彩 + 1 张同色系深色，适合协作/AI/分析）、`expressive`（`botanical` / `warm-editorial` / `pastel-bento`：约 35–45% 白卡、4–5 种协调柔彩 + 1–2 张深色，适合个人 OS/智能家居/创作者/展示页）。
- **多色排布四约束**：大/密集卡（`L`/`T`/`F` 表格、表单、长列表、多系列图）用 `tone="white"`；柔彩落在 `S`/`W` 重点卡；相邻不重复同柔彩、不紧贴两张深色卡；金融/运维页不把 `coral`/`mint` 当纯装饰底色。
- 图表系列默认取 `DATAVIZ_PALETTES.series`（强调色、强调色深、中性灰、强调色浅，第五个系列起才换色系）；只有互不相关的类别才显式传 `DATAVIZ_PALETTES.categorical`。
- 状态标签（`StatusPill`、`HueTag`）只放在状态需要被注意到的地方，一张卡最多一个；涨跌幅写成带颜色的文字，不套底色。

### 排版

- 字号只用这一套：`text-2xs` 11（角标、键帽、坐标轴）、`text-xs` 12（说明、标签内文字）、`text-sm` 14（正文、控件、表格）、`text-base` 16（小标题）、`text-lg` 18、`text-xl` 20（卡片标题）、`text-2xl` 24、`text-3xl` 30（中号数字）、`text-4xl` 36（页面标题）、`text-5xl` 48 / `text-6xl` 60（大号数字）。不写 `text-[13px]` 这类任意值。
- 成句的文字（描述、列表行的第二行、提示）用 `text-sm`；`text-xs` 只给元信息（时间、计数、单位、标签）。
- 字重：正文 400，标签和控件 `font-medium`，标题 `font-semibold`，只有 `text-3xl` 及以上的数字用 `font-bold`。14px 及以下不用 `font-bold`，12px 及以下不用 `font-semibold`。
- 行高用字号自带的；要改就写 `leading-5` 这类刻度值，并且写在字号类后面（`cn` 会丢掉字号类前面的 `leading-*`）。字距只有 `tracking-tight`（20px 以上的标题和数字）和 `tracking-wide`（全大写小标签）。
- 文字颜色三档：`n900` 正文和标题，`n700` 标签，`n600` 说明；`n500` 只用于占位符和装饰图标。页面标题也是 `n900`，不单独上色。
- 数字用正文字体（已全局开启等宽数字），`font-glaze-mono` 只用于代码、命令、哈希、ID。

### 形状与层级

- 页面背景 `bg-glaze-canvas`。`<Tile>` 自带一圈比底色稍深的细边框（白卡 `n50`，彩色卡取同色系稍深一点），不要再加 `border` 或 `shadow-*`；只有浮层（Menu、Popover、Select、Dialog、Drawer、Toast）有轻描边和阴影。不用 `<Tile>` 的白色卡片容器写 `rounded-tile bg-glaze-n0`。
- 圆角分层：`rounded-tile`（24px）用于 Tile、Dialog、Drawer；`rounded-overlay`（16px）用于浮层与 Toast；`rounded-inner`（14px）用于内嵌块、Textarea、FieldSet、Accordion；`rounded-control`（10px）用于列表行和滑块轨道；`rounded-item` / `rounded-icon`（8px）用于菜单项、图标底色；`rounded-thumb`（6px）用于键帽。
- **单行控件是胶囊形**：Button、Toggle、Input、Select、Combobox、DatePicker、NumberField（`PILL_CONTROL`）和 Tabs、SegmentedControl、ToggleGroup、Toolbar、Menubar 的轨道与里面的项都用 `rounded-full`；标签、Switch、头像、进度条同样是 `rounded-full`。
- 单行控件高度 40px（`h-10`），小号 32px（`h-8`）；输入类控件用 `CONTROL_SOFT` / `CONTROL_WHITE`，默认无描边，聚焦时显示强调色焦点环。
- 小于 44px 的可点控件加 `glaze-hit-area`，触屏上点击区扩到 44px、外观不变；标签删除按钮、复选框这类挨得近的加 `[--glaze-hit-size:32px]`，避免盖住旁边的控件。
- **卡片按内容定高**：同一行里卡片高度差得多时，给矮的那张补内容或者换栅格，不要让 `justify-between` 把内容撑到上下两端、中间空一截。

### 动效

- Dialog / Drawer 遮罩不加 `backdrop-blur`。
- `PRESS_SCALE`（`scale(0.97)`）只用于独立的紧凑操作：Button、Toggle、Checkbox、Radio、ToolbarButton。Select、Tabs、SegmentedControl、Switch、Tile 和任何浮层触发器都不用。
- 需要 Tooltip / Toast 的示例假定根部已有 `<TooltipProvider>` 与 `<ToastProvider>`（文档站由 `GlazeProviders` 提供）。

### Typeset

- `typeset.css` 的规则全部放在 `@layer components` 且零优先级，间距只用 `margin-block-start`（流式输出时不跳动）；不要写依赖 `:last-child` / `:has()` 的间距。
- 预设只改变量（`typeset-docs`、`typeset-chat`、`typeset-reading`、`typeset-compact`）。

## 7. 文档站约定

- `src/docs/data/catalog.ts` 体积约 1.6 MB，只在 `.astro` frontmatter 或 endpoint 里导入；Island 拿裁剪后的 props，或懒加载 `/<locale>/search-index.json`、`/source/*`。Island 里要用的常量放 `site.ts`。
- 示例、卡片、区块、页面都按需懒加载（`demo-sources.ts`、`block-loaders.ts`、`page-loaders.ts`），不要在 Island 里把整个目录一次性导入。
- 页面默认预渲染；确实需要服务端能力的路由才加 `export const prerender = false`。
- 文档站界面本身也是用 Glaze 搭的，同样遵守 §6 与 §8。

### 多语言

- 语言是 `zh-CN`（默认）与 `en`，定义在 `src/docs/i18n/index.ts`。所有文档页都在 `src/pages/[locale]/` 下用 `getStaticPaths` 生成两份；`/view/*`、`/source/*`、`/r/*`、`/llms*` 不分语言。
- 站内链接一律加语言前缀：`.astro` 里用 `localizePath(path, locale)`，React 里用 router 的 `<Link to="/docs/...">`（自动加前缀）或 `useLocale()` + `localizePath`。不要写裸的 `href="/docs/..."`，旧路径只靠 404 页跳转兜底。
- 文案不要写死在组件里。跨页面复用的界面文案放 `src/docs/i18n/ui.ts`（`getUi(locale)`）；只在一个页面用的大段文案，在该文件里放一份 `XXX_COPY: Record<Locale, …>`，英文版的类型取自中文版，缺字段 typecheck 会报错。
- Island 通过 `GlazeProviders` 的 `locale` 拿到语言，内部组件用 `useLocale()`；`.astro` 页面把 `locale` 作为 prop 传给 Layout 和 Island。
- 目录数据的英文字段（`descriptionEn`、`slotsEn`、`highlightsEn`……）由 `build:registry` 从 `scripts/i18n/*.mjs` 合并进生成的 JSON，展示时用 `pickLocale(locale, zh, en)`。这些英文字段同时是 Registry 与 llms 的唯一来源，新增条目必须写全。
- `registry/glaze/lib` 里的中文说明（`NEUTRALS.use`、`MOTION_TOKENS` 等）属于发布给用户的源码，不加英文字段；文档站需要英文时在页面里按 key 映射（见 `FoundationsContent.tsx` 的 `TOKENS_EN`）。
- 新增文档页时，`src/content/docs/zh-CN/` 与 `en/` 同名各写一份，Markdown 里的站内链接带上对应的 `/zh-CN` 或 `/en` 前缀。
- 示例数据（组件示例、卡片预览、卡片与区块源码里的默认数据和文案，以及 `ui/` 组件和 `lib/{social,tokens,topology}.ts` 自带的中文文案）不复制源码：英文页导入 `<模块>.en`（如 `@/docs/examples/card-previews.en`），`scripts/i18n/examples-en.mjs` 里的 Vite 插件读原文件，按 `scripts/i18n/examples-en/<分组>/<文件名>.json` 把中文片段换成英文，并把它导入的卡片、区块、示例、`ui/` 组件和上述 `lib` 文件也换成 `.en` 版本。中文源码照常写，不用为英文改结构。
  - 词典的键是源码里的原样子串，最长优先、全文件替换，所以示例的渲染和 `code` 字符串一起被翻译。语序不同时用包含插值的长键（`"已选 ${count} 项": "${count} selected"`）；`'zh-CN'` 之类的非中文片段也可以作键。
  - 改了示例、卡片或区块里的中文后，跑 `node scripts/i18n/examples-en.mjs report <文件>` 看缺哪些、替换后有没有语法错误，`todo <文件>` 输出带空值的词典骨架；`pnpm run i18n:check` 全部归零再提交。缺译不会让构建失败，英文页会显示中文原文。
  - 英文页的卡片 / 区块索引用 `CardsIndexIslandEn` / `BlocksIndexIslandEn`，每页只打包一套预览；`/view/{cards,blocks}/*` 带 `?lang=en` 时加载英文版本。`toast.tsx` 与 `tooltip.tsx` 不做英文版本（它们的 Provider 在 `GlazeProviders` 里，必须共用一份）；新增的 `ui/` 文件如果要和文档站代码共用 React Context，也要加进 `examples-en.mjs` 的 `exclude`。
- 英文文案同样遵守 §8：写用户平时会说的话，按钮写动作，不夸实现。

## 8. 文案规范

一句话：**能用界面表达的不写字；必须写的，写用户平时会说的话。** 适用于 `registry/glaze/` 的默认文案与示例数据、`src/` 的文档站界面、`src/content/docs/{zh-CN,en}/*.md`、`scripts/catalog-meta.mjs` 与 `scripts/i18n/*.mjs` 里的名称与简介。

### 少写

1. **不给界面配说明书。** 标题下不再加一句「这块是什么 / 能做什么 / 怎么操作」。典型句式：「支持…」「可…」「通过…即可…」「拖拽…调整…」「用于…」。控件形态本身就是说明；觉得必须解释才能用，先改设计。
2. **副标题只放数据和状态。** `5 人 · 2 位管理员`、`2 秒前保存` 可以；`支持实时检索成员` 不行。没有数据就不要副标题（`subtitle` / `description` 默认不传）。
3. **不夸实现。** 不写「纯 CSS」「GPU 合成」「企业级」「开箱即用」「完整」「强大」之类。技术事实写进 API 表或代码。
4. **简介一句话说清是什么**，不超过 30 个字，不罗列尺寸、毫秒数、色值和内部实现。
5. **示例说明只在代码里看不出要点时才写**，写就写要用的 prop 或关键做法，一句话。
6. **规范用示意表达**：色板、圆角、间距、动效直接给可看、可点的示意和数值，不再配一段文字复述。
7. **提示类反馈说结果**：Toast、空状态、校验信息只说发生了什么或下一步做什么。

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

2. **名称用名词，不堆定语。** `模态对话框` → `对话框`，`智能体人工审批宽卡` → `审批卡`。卡片名不带尺寸后缀（小卡 / 宽卡），尺寸由编号 `S / W / T / L / F` 表达。
3. **不夹不必要的英文。** `管理员 Admin` → `管理员`；专有名词和代码标识符照常保留。
4. **示例数据写真实场景里会出现的内容。** 不拿 Glaze 自己当素材，不出现组件库的实现细节。
5. **按钮写动作，两到四个字。** `立即登录` → `登录`。

## 9. 提交

- 信息格式沿用历史：`type(scope): 英文祈使句`，如 `feat(cards): add …`、`fix(radial-chart): …`、`docs(agents): …`。
- 生成文件与源码改动放在同一个提交里。
- commit 信息不要添加 `Co-Authored-By` 等署名行。
