# AGENTS.md — Glaze UI 仓库开发指南

> 本文件写给在**本仓库**里改代码的 AI Agent（Claude Code、Codex、Cursor 等）。
> 给 Glaze 使用者看的 Agent 规则不在这里，见 `src/content/docs/{zh-CN,en}/ai-agent.md`（文档站 `/zh-CN/docs/ai-agent`、`/en/docs/ai-agent`）和构建生成的 `public/llms*.txt`、`skills/glaze-ui/`。

## 1. 这是什么

Glaze（釉）是一个以 shadcn Registry 形式分发的 React 界面库，同时带一个 Astro 文档站。仓库里有两部分：

- **Registry 源码** `registry/glaze/`：组件、卡片、区块、页面、Token、样式。用户通过 `npx shadcn add @glaze/<name>` 把这些文件拷进自己的项目，所以这里的每个文件都必须能**单独**拷出去用。
- **文档站** `src/`：Astro 7 + React 19 Islands，全部预渲染，部署在 Cloudflare Workers。简体中文与英文两套，路由都带语言前缀（`/zh-CN/...`、`/en/...`），见 §7。

**写界面的主要是 AI Agent，不是人。** Agent 读 `public/llms*`、Skill 和 Registry 里的源码来选组件、写代码，所以这三样东西和组件本身一样要紧：它们全部由构建生成、全部是英文，能用脚本检查的规则都写成了脚本（§4）。改组件时顺手问一句：Agent 只看文档和示例，能不能用对？

技术栈：`@base-ui/react` 1.10、Tailwind CSS v4、Recharts 3、`@tanstack/react-form` / `react-table`、`@xyflow/react` + `elkjs`、`@dnd-kit/react`、`embla-carousel-react`、`lightbox3`、`react-day-picker`、`emoji-picker-react`、`react-phone-number-input`、`etiket`（二维码与条形码）、`cobe`（地球）、`canvas-confetti`、`@shadcn/react`、`motion`、`@phosphor-icons/react`（界面图标）、`kubai-icons-react`（展示图标）。包管理器是 pnpm。

### 组件、卡片、区块、页面的关系

引用只能从上往下：页面 → 区块 → 卡片 → 组件 → `lib`（`layer-imports` 检查）。

| 层 | 是什么 | 可以引用 | 内容从哪来 | 用户拿到后 |
| --- | --- | --- | --- | --- |
| 页面 `pages/` | 一整屏，带导航和配色 | 区块、卡片、组件、`lib` | 写在文件里 | 直接改文件 |
| 区块 `blocks/` | 页面里的一段完整业务，如登录、审批、看板 | 卡片、组件、`lib` | 属性，默认值是示例数据 | 传属性，不改文件 |
| 卡片 `cards/` | 4 列栅格里的一张 `<Tile>`，只讲一件事 | 组件、`lib` | 全部由属性传入，没有示例默认值 | 传属性，不改文件 |
| 组件 `ui/` | 通用控件，不含业务 | 其他组件、`lib` | 属性和 `children` | 组合使用 |
| `lib/` | Token、换算、共用的状态逻辑 | 其他 `lib` | — | 随组件一起安装 |

- 卡片不引用卡片，区块不引用区块，页面不引用页面。两处都要用的部分：能独立使用的做成组件，纯逻辑放 `lib/`，只有几行的各写一份。
- `lib/date-picker-*.tsx` 引用了 `ui/calendar`，这是唯一的例外，不要再加。

新建之前先查有没有现成的：`node skills/glaze-ui/scripts/search.mjs "<英文关键词>"`。能给已有条目加一个属性或变体解决的，不新建。确实要新建，按内容选层：

| 要做的东西 | 放哪层 |
| --- | --- |
| 换个业务也能用，说得出通用名字（开关、时间线、图表） | 组件 |
| 一眼看完的一件事，占栅格里的一张卡 | 卡片 |
| 有自己的流程：多步、增删改、筛选加列表加详情 | 区块 |
| 一整屏，展示各层怎么搭在一起 | 页面 |

做区块和页面时，有合适的卡片、区块就直接用；没有合适的，用组件在文件里搭。同一段内容第二个页面也要用时，提成区块或卡片。

## 2. 命令

```bash
pnpm install
pnpm dev                  # 文档站 http://localhost:4321
pnpm run new <ui|card|block|page> <slug> …   # 新建条目：源码、元数据、示例、词典一次生成（见 §5）
pnpm run build:registry   # 重新生成 registry 产物、API 元数据、llms 文档、Skill 和懒加载表（见 §4）
pnpm run check            # build:registry + 规则检查 + 翻译覆盖 + 示例类型检查
pnpm run typecheck        # astro sync + astro check + tsc --noEmit
pnpm run build            # check + astro build，产物在 dist/client
pnpm run check:a11y       # 先 build 再跑：无障碍、键盘操作、深色对比度、320px 宽度（见 §6）
pnpm preview              # 用 workerd 本地预览生产构建
```

只查一部分时：

```bash
node scripts/check.mjs registry/glaze/cards/metric-card.tsx   # 规则检查：可跟文件或目录，--rule <id> 只跑一条，--list 列出全部规则
node scripts/check-examples.mjs components/drawer             # 发给 Agent 的示例能不能通过类型检查
node scripts/i18n/examples-en.mjs report <文件>               # 这个文件还缺哪些英文；todo <文件> 输出词典骨架
node scripts/build/upstream.mjs verify                        # 联网检查 API 表里的上游文档链接
```

- 改了 `registry/glaze/**`（含 `*.meta.json`）、`scripts/catalog/**`、`scripts/rules/**` 或 `src/docs/examples/**` 后，**必须**跑 `pnpm run check`，并把生成文件一起提交。
- 交付前跑 `pnpm run check && pnpm run typecheck`；动了构建脚本、路由或 Astro 配置时再跑 `pnpm run build`。新增条目，或者改了结构、交互、颜色、布局，还要跑 `pnpm run build && pnpm run check:a11y`；它会逐页扫描，时间较长，中途可以先用 `pnpm run check:a11y --smoke` 只测主要交互，`--tones` 只数区块和页面的卡片颜色。第一次运行前装浏览器：`pnpm exec playwright install chromium`。Cloudflare 的线上构建命令是 `pnpm run typecheck && pnpm run build`，任一失败都不会部署。
- 不要手动 `pnpm run deploy`。推送 `main` 后由 Cloudflare Workers Builds 自动部署（配置在 Cloudflare 控制台，仓库里没有 CI）。
- `scripts/sync-simple-icons.mjs` 会联网拉取 Simple Icons 并覆盖 `registry/glaze/assets/simple-icons/` 与 `lib/social-icons.ts`，只在需要增减社交平台图标时运行。

## 3. 目录结构

```
registry/glaze/
  styles/glaze.css        核心样式：明暗两套 CSS 变量、Tailwind v4 @theme 映射、glaze-* 工具类
  styles/typeset.css      Typeset 富文本排版
  lib/*.ts                tokens / motion / theme / topology / social / social-icons / finance /
                          color（取色换算）/ code-image（二维码与条形码的绘制和下载）/
                          scenes（示例照片，作者和来源随源码保留）
  lib/controllable.ts     受控与非受控状态、变更回调的 eventDetails、合并 ref
  lib/formatted-input.tsx 边输边分组的输入框，卡号、IBAN 共用
  lib/date-picker-*.tsx   日期、周、月、季度、年选择器共用的选中状态与弹层（root）、月份等单元格（grid）
  ui/*.tsx                144 个基础组件（每个文件一个 registry:ui 条目）
  cards/*.tsx             274 张卡片
  blocks/*.tsx            90 个区块
  pages/*.tsx             62 个页面（文件名是 <slug>-page.tsx，较早的几个是 <slug>-demo.tsx；对外名称看 .meta.json 的 slug）
  {ui,cards,blocks,pages}/*.meta.json
                          每个条目的元数据，和源码同名、放在一起：名称、分类、中英文简介、选型说明……
  tools/                  生成：glaze-check.mjs（`@glaze/check`）、GLAZE.md（`@glaze/agent-rules`）
  assets/simple-icons/    Simple Icons 原始 SVG（脚本生成）

scripts/
  build-registry.mjs      Registry 编译器：分析依赖、提取 Props、生成 §4 列出的全部产物
  build/upstream.mjs      继承来的 API 指向哪份上游文档（MDN、Base UI、Recharts……）
  build/examples.mjs      从 demos 和 card-previews 读出发给 Agent 的示例
  build/agent-docs.mjs    llms 单条文档、规则文档、检查脚本、Agent 规则、Skill 的模板
  build/loaders.mjs       生成文档站的四张懒加载表
  build/sync-docs.mjs     把条目数量和生成段落写回手写文件
  catalog/load.mjs        读取并校验所有 *.meta.json
  catalog/site.json       站点常量、四张分类表、registryLanguage
  catalog/order.json      组件（按分类）和区块的展示顺序；卡片按编号、页面按 index 排，不用登记
  catalog/selection-groups.json、runtime-contracts.json
                          选型对照、键盘与减动效约定
  catalog/shadcn-aliases.json
                          别的库里的叫法在 Glaze 里用什么（sheet → drawer）
  rules/rules.mjs         能用脚本检查的规则，写成数据；rules/engine.mjs 负责执行
  check.mjs               规则检查：rules.mjs 的文本规则，加上要解析 TypeScript 的几条
  check-examples.mjs      把发给 Agent 的示例逐个做类型检查
  check-accessibility.mjs 在构建产物上逐页检查无障碍和窄屏；accessibility/interactions.mjs 是主要交互的键盘测试
  new.mjs                 `pnpm run new` 脚手架
  i18n/api-zh.json        组件 Props 说明的中文（英文 JSDoc 原文 → 中文），只给 /zh-CN 页面的 API 表用
  i18n/examples-en.mjs    英文版本：Vite 插件（`<模块>.en`）、Registry 发布用的英文源码、覆盖检查 CLI
  i18n/examples-en/       中→英词典，每个源文件一份 JSON，按 ui / cards / blocks / pages / lib / demos / card-previews 分组
  sync-simple-icons.mjs   同步 Simple Icons（联网）
  icon-sets.mjs           图标页的数据：构建时从 npm 包读取四个图标库的名称、标签和图形，不提交进仓库
  kubai-modules.mjs       Vite 插件：把 Kubai 图标按样式和分类合成懒加载模块，给图标页用
  sync-lucide-categories.mjs  同步 Lucide 的分类表（联网），升级 lucide-react 后运行
  preload-islands.mjs     Astro 集成：构建后给每个页面加上 Island 依赖的 modulepreload

docs/                     给维护者看的说明：Registry 怎么发布、给 Agent 的内容在哪里

skills/glaze-ui/          生成：Agent Skill（SKILL.md、references/、scripts/search.mjs）

src/
  content/docs/{zh-CN,en}/*.md  文档页 Markdown（Astro Content Collections），中英文同名成对
  pages/[locale]/         带语言前缀的路由：/<locale>、/<locale>/docs、/<locale>/docs/components/[slug]、
                          /<locale>/{cards,blocks,pages,icons}、/<locale>/search-index.json
  pages/index.astro       按存储的偏好或浏览器语言跳到 /zh-CN 或 /en
  pages/404.astro         把旧的无前缀路径（/docs、/cards……）跳到带语言前缀的地址
  pages/view/、source/    不分语言：/view/{cards,blocks,pages}/[slug]（不带文档站外框的预览）、/source/[kind]/[slug].json
  docs/i18n/              index.ts（语言列表、localizePath 等）、ui.ts（文档站界面文案）
  docs/data/catalog.ts    读取 generated/*.json 的完整目录，体积大，只能在 .astro frontmatter / endpoint 里导入
  pages/icon-sets/        /icon-sets/<图标库>[-<样式>].json，图标页按需加载
  docs/data/site.ts       可在 Island 中使用的常量与类型；分类表那一段由构建写入
  docs/examples/          组件示例（demos/）、卡片预览（card-previews/）；四张懒加载表由构建生成
  docs/islands/           各页面的 React Island
  docs/components/        文档站自用 React 组件（MiniThumb、ApiReference……）
  components/*.astro      静态文档部件（顶栏 SiteHeader、页脚 SiteFooter、代码块……）
```

### 路径别名

`tsconfig.json` 与 `astro.config.mjs` 里有两份**相同**的别名表，改一处必须同步另一处：

| 别名 | 指向 |
| --- | --- |
| `@/components/ui/*`、`@/components/cards/*`、`@/components/blocks/*` | `registry/glaze/{ui,cards,blocks}/*` |
| `@/lib/*`、`@/styles/*` | `registry/glaze/{lib,styles}/*` |
| `@/registry/*` | `registry/*`（文档站引用页面用 `@/registry/glaze/pages/...`） |
| `@/*` | `src/*`（文档站代码） |

没有 barrel：`registry/glaze/{ui,cards,blocks}` 下没有 `index.ts`，一律按文件导入（`@/components/ui/button`）。

## 4. 生成文件与给 Agent 的产物

### 不要手改的文件

`pnpm run build:registry` 的输出全部提交进仓库，GitHub Raw 直接分发：

- `registry.json`、`public/r/*.json`（shadcn item，用户安装时读取）
- `src/docs/generated/{components,cards,blocks,pages}-api.json`（文档站 API 表与源码）
- `public/llms.txt`、`public/llms-full.txt`、`public/llms/**`
- `skills/glaze-ui/**`
- `registry/glaze/tools/glaze-check.mjs`、`registry/glaze/tools/GLAZE.md`
- `src/docs/examples/{demo-sources,card-preview-loaders,block-loaders,page-loaders}.ts`
- 手写文件里的生成段落：`src/content/docs/{zh-CN,en}/ai-agent.md` 里 `<!-- generated:… -->` 之间的内容，`src/docs/data/site.ts` 里 `// <generated:categories>` 之间的内容
- 手写文件里的条目数量（`README.md`、`package.json`、`docs/registry-publishing.md`、文档首页、本文件 §3 的目录结构）。位置登记在 `scripts/build/sync-docs.mjs` 的 `COUNT_SITES`，构建时写成当前的数

要改这些内容，改源头：组件源码、`*.meta.json`、`scripts/catalog/*.json`、`scripts/rules/rules.mjs`，或 `scripts/build-registry.mjs`、`scripts/build/agent-docs.mjs` 里的模板文字。

### 给 Agent 的产物

| 产物 | 内容 | 源头 |
| --- | --- | --- |
| `public/llms/catalog-compact.md`、`catalog-index.json` | 全部条目，每条一行；JSON 版带关键词、别名和单条文档地址 | `*.meta.json` |
| `public/llms/{components,cards,blocks,pages}/<slug>.md` | 一个条目一页：安装命令、示例、自己加的属性、继承属性的上游链接、数据类型 | 源码 + `*.meta.json` + 示例 |
| `public/r/<slug>-demo.json` | 组件的全部示例，每个示例一个文件 | `src/docs/examples/demos/<slug>.tsx` |
| `public/llms/rules.md`、`@glaze/check`、`@glaze/agent-rules` | 规则表、装进用户项目的检查脚本和规则文件 | `scripts/rules/rules.mjs` |
| `public/llms/selection-guide.md` | 相近组件怎么选、别的库的叫法对照、键盘约定 | `scripts/catalog/selection-groups.json`、`shadcn-aliases.json`、`runtime-contracts.json` |
| `skills/glaze-ui/` | Skill：流程、规则、目录和检索脚本 | 上面这些 |

约定：

- **全部是英文。** `registry.json`、`public/r/*.json`（`title`、`description` 和**源码内容**）、`public/llms*`、`skills/`、`registry/glaze/tools/`。源码里照常写中文默认文案和示例数据，发布时按 `scripts/i18n/examples-en/` 的词典换成英文，所以 `registry/glaze/` 下每个文件、每个示例和卡片预览的词典都必须齐全，漏一处构建报错。`scripts/catalog/site.json` 的 `registryLanguage` 改成 `zh-CN`，Registry 就发布中文原文（llms 文档仍是英文）。
- **继承来的 API 只给链接，不抄表。** `extends` 里的类型由 `scripts/build/upstream.mjs` 解析：HTML 元素指向 MDN，`@base-ui/react/*` 指向 Base UI 对应的页面，Glaze 自己的组件指向它的文档页，其他包查 `UPSTREAM_PACKAGES`。API 表只列 Glaze 自己加的属性。`extends` 了一个没登记的包，构建报错，在 `UPSTREAM_PACKAGES` 里加上它的文档地址，再跑一次 `node scripts/build/upstream.mjs verify`。
- **示例只写一处。** 组件示例是 `src/docs/examples/demos/<slug>.tsx` 里的 `code`，卡片示例是 `card-previews/<slug>.tsx` 的预览本身，区块的用法由构建按属性生成。它们原样发给 Agent，`pnpm run check` 会逐个做类型检查。
- **规则只写一处。** `scripts/rules/rules.mjs` 里的一条规则，同时用于本仓库的检查、用户项目的 `@glaze/check`、`llms/rules.md`、Skill 和文档站的 Agent 页。

### 构建器的隐含约定

- **依赖是从 import 语句自动分析的**（`analyzeFileDependencies`）。npm 依赖取包名；`@/components/{ui,cards,blocks}/<slug>` 与 `@/lib/<name>` 转成 `registryDependencies`；用到 `glaze-*` 类名、`var(--glaze-*)` 或 `rounded-tile` 等圆角类会自动依赖 `@glaze/style`。所以 registry 代码里**只能**用这些别名导入彼此，不要用相对路径、不要导入 `src/` 下的任何东西。新增 npm 依赖要同时加到 `package.json`。
- 新增 `lib/*.ts` 时，要在 `build-registry.mjs` 里手动加条目，并在 `analyzeFileDependencies` 里加别名映射；还要写进 `docs/registry-publishing.md` 的产物列表和 §3。
- 示例照片放在 `public/photos/`，用 `@/lib/scenes` 的 `SCENES` 引用。选与场景匹配、许可允许分发的照片，在 `scenes.ts` 里记录作者和原页。构建时会把 `/photos/*.webp` 转成 Registry 的完整地址。
- **Props 表来自文件中第一个导出的 interface**，属性上的 JSDoc 会成为说明列。把 `XxxProps` 放在文件靠前位置。JSDoc 用英文写，每个属性都要有；`/zh-CN` 页面显示的中文在 `scripts/i18n/api-zh.json` 里按英文原文对照，新增或改动组件 Props 说明后在那里补中文，`pnpm run i18n:check` 会列出缺的。
- `glaze.css` 中 `:root` 里的颜色变量必须在 `.dark` 里有对应值。

构建会直接报错、需要回头补齐的情况：

| 报错说的是 | 去哪里补 |
| --- | --- |
| 源码没有 `.meta.json`，或反过来 | 两个文件同名成对 |
| `.meta.json` 缺字段、缺英文、还留着 `TODO`，或中文简介超过 30 个字 | 那个 `.meta.json` |
| 条目没在 `order.json` 里，或列了两次 | `scripts/catalog/order.json` |
| 卡片的 `componentName` 和文件名对不上，编号重复 | 卡片的 `.meta.json` |
| 卡片的 `sizes` 和源码里的 `CardTileProps<…>`、`size` 默认值对不上 | 卡片的 `.meta.json` 或源码，改成一致 |
| 发布内容里还有中文 | 对应的词典，`node scripts/i18n/examples-en.mjs report <文件>` |
| 组件没有示例，或 `code` 读不出来 | `src/docs/examples/demos/<slug>.tsx` |
| `extends` 的包没有上游文档 | `scripts/build/upstream.mjs` 的 `UPSTREAM_PACKAGES` |
| 组件示例或卡片预览对应的条目已经不在 | 删掉，或跟着条目改名 |
| 给 Agent 的文档里写了不存在的条目 | 报错里的那段文字，多半在 `build-registry.mjs` 的模板里（§5「选型路由表」） |
| 别名表指向不存在的条目 | `scripts/catalog/shadcn-aliases.json` |
| 页面没有缩略图 | `src/docs/components/MiniThumb.tsx` 加 `case '<slug>':` |
| 手写的条目数量过期 | 改文字，或登记进 `COUNT_SITES` |
| `:root` 的颜色变量在 `.dark` 里没有值 | `registry/glaze/styles/glaze.css` |

## 5. 常见任务

先按 §1 确定放哪一层。新建条目一律从脚手架开始，它会把该有的文件都建好；`.meta.json` 里留的 `TODO` 不填完，构建不会通过。改已有条目看「修改已有条目」，删除和改名看「删除或改名」。

### 新增基础组件（`ui/`）

1. `pnpm run new ui <slug> --category <分类> [--after <相邻组件>]`。生成 `registry/glaze/ui/<slug>.tsx`、`<slug>.meta.json`、`src/docs/examples/demos/<slug>.tsx`、示例词典，并登记到 `order.json`。文件名即 registry 名。
2. 填 `<slug>.meta.json`：`title`、`cnTitle`、`category`、`kind`（`primitive` / `base-ui` / `chart` / `ai` / `topology`）、`description`（`{ zh, en }`）、`parts`、`dataAttributes`（`{ attr, zh, en }`）、`cssVars`；包了 Base UI 组件的加 `baseUiSlug` 和 `baseUiPackage`。有选型说明时加 `whenToUse`、`alternatives`、`keyboard`、`reducedMotion`，中英成对。说明里提到的组件名、hook 名和属性名必须真实存在，`pnpm run check` 会查（`guidance-refs`）。
3. 位置在 `scripts/catalog/order.json` 的 `ui.<分类>` 里，顺序就是文档站的展示顺序：同一分类内从基础到复杂、从常用到少用，同类组件相邻，新组件插在最接近的兄弟旁边，不追加到末尾。
4. 示例写进 `src/docs/examples/demos/<slug>.tsx`，默认导出一个 `ComponentDemoGroup`（每个组件一个文件；多个组件共用的示例数据放同目录的 `shared-*.tsx`）。`code` 的要求见下面的「示例」。
5. 英文：示例里的中文在 `scripts/i18n/examples-en/demos/<slug>.json`，组件自带的中文默认文案在 `scripts/i18n/examples-en/ui/<slug>.json`，Props 说明的中文在 `scripts/i18n/api-zh.json`。
6. 新分类加在 `scripts/catalog/site.json` 的 `componentCategories`，再运行脚手架。
7. 和已有组件容易混淆的，加进 `scripts/catalog/selection-groups.json` 对应的一组；有键盘操作的，看 `runtime-contracts.json` 要不要补。
8. 按「交付前」的清单收尾。

### 示例

`src/docs/examples/demos/<slug>.tsx` 里 `hero` 和 `examples[]` 的 `code` 会原样发给 Agent，Agent 照抄，所以：

- `code` 是一个**完整的模块**：`import`、用到的数据和类型、`export function Example() { … }`。不能引用只在 demo 文件里定义的变量，不能是一段 JSX 片段。
- `code` 只导入 `react`、Registry 已有的 npm 依赖、`@/components/{ui,cards,blocks}/<slug>` 和 `@/lib/<name>`。
- 构建要能静态读出 `code`：字符串字面量或模板字面量；`${…}` 里只能是同文件或 `./shared-*` 里的字符串常量。多个示例共用的数据，写成一个字符串常量再插进去。
- `render` 和 `code` 展示同一件事。数据可以比页面上渲染的短，三到六行够看出结构就行，但字段、类型和用到的属性必须是真的。
- `hero` 是 Agent 最先看到的用法，写最常见的那一种。
- 卡片预览（`card-previews/<slug>.tsx`）只导入 registry 代码和 npm 包，它本身就是这张卡片的示例。

### 新增卡片（`cards/`）

1. `pnpm run new card <名称> --size <默认尺寸>[,<其他尺寸>] --domain <领域>`。生成 `registry/glaze/cards/<kebab-name>-card.tsx`、`.meta.json`、`src/docs/examples/card-previews/<slug>.tsx` 和预览词典。组件导出 `XxxCard` 与 `XxxCardProps`，根元素是 `<Tile size=… tone=…>`。
2. `.meta.json`：`code`（编号，首字母即默认尺寸 `S/W/T/L/F`，脚手架取同尺寸的下一个）、`sizes`（这张卡支持的全部尺寸，含默认尺寸）、`componentName`（转成 kebab-case 必须等于文件名）、`name` 和 `slots`（`{ zh, en }`）、`domain`。
3. 预览默认导出一个 `CardPreview`，带好示例数据。卡片自带的中文默认文案在 `scripts/i18n/examples-en/cards/<slug>.json`，预览的在 `card-previews/<slug>.json`。
4. 新领域加在 `scripts/catalog/site.json` 的 `cardDomains`。
5. 按「交付前」的清单收尾。

| 尺寸 | 栅格（桌面 4 列） | 最小高度 |
| --- | --- | --- |
| `s` | 1 × 1 | 200px |
| `w` | 2 × 1 | 200px |
| `t` | 1 × 2 | 416px |
| `l` | 2 × 2 | 416px |
| `f` | 通栏 × 自适应 | auto |

- **只登记真正能用的尺寸**：内容不溢出、不截断关键信息、没有大片空白。`sizes`、`CardTileProps<'s' | 'w'>` 和 `size` 的默认值由构建核对，不一致会报错；调用方传了没登记的尺寸，类型检查会报错。
- `f` 放在 `<Grid>` 以外时占满父容器，没有最小高度，区块里常这样用。
- 图表要随卡片长高：外层写 `relative min-h-… flex-1`，图表写 `absolute inset-0 h-full`。直接给图表写 `h-full` 或 `flex-1`，卡片在网格以外没有确定高度，图表会塌成 0。

### 新增区块（`blocks/`）

1. `pnpm run new block <名称> --category <分类> [--after <相邻区块>]`。生成 `registry/glaze/blocks/<slug>-block.tsx`、`.meta.json`、词典，并登记到 `order.json` 的 `blocks`。模板已经按 §6「区块、卡片和页面的数据」写好一组受控属性，照着扩展。
2. `.meta.json`：`exportName`、`title`（`{ zh, en }`）、`category`、`tone`、`description`、`highlights`。
3. 新分类加在 `scripts/catalog/site.json` 的 `blockCategories`。
4. 按「交付前」的清单收尾。

### 新增页面（`pages/`）

1. `pnpm run new page <slug> --category <分类>`。生成 `registry/glaze/pages/<slug>-page.tsx`（registry 名是 `page-<slug>`，安装到 `components/pages/`）、`.meta.json` 和词典。
2. `.meta.json`：`slug`、`exportName`、`index`、`title`、`badge`、`tone`、`colorMode`、`palette`、`category`、`fullBleed`、`description`、`highlights`。`colorMode` 和 `palette` 写页面实际用的那一档（§6「强调色与用色」）。
3. `src/docs/components/MiniThumb.tsx` 加页面索引用的缩略图（`case '<slug>':`）。
4. 在 `scripts/i18n/examples-en/pages/<源文件名>.json` 里补齐页面自己的英文（引用的区块和卡片各有词典）；再打开 `/view/pages/<slug>?lang=en` 逐个标签页看一遍，英文比中文长，重点看截断和换行。
5. 新分类加在 `scripts/catalog/site.json` 的 `pageCategories`。
6. 按「交付前」的清单收尾。

### 修改已有条目

先找出所有用到它的地方，再动手。换成实际的 slug 和组件名：

```bash
grep -rnE "metric-card|MetricCard" registry/glaze src scripts README.md docs --exclude-dir=generated
```

同一次改动里一起改掉：

| 改了什么 | 要同步的地方 |
| --- | --- |
| 任何属性的名称、类型或含义 | 所有调用方（往上每一层都可能用到，还有文档站 `src/`）、JSDoc；组件的 Props 说明再补 `api-zh.json` |
| 组件的部件、`data-*` 属性、CSS 变量 | `.meta.json` 的 `parts`、`dataAttributes`、`cssVars` |
| 组件的用法或行为 | demos 里的 `render` 和 `code`；`.meta.json` 的 `whenToUse`、`alternatives`、`keyboard`、`reducedMotion`；`selection-groups.json`、`runtime-contracts.json` |
| 卡片的内容或属性 | 预览 `card-previews/<slug>.tsx`、`.meta.json` 的 `slots` |
| 卡片的默认尺寸 | `.meta.json` 的 `code` 换成新尺寸的下一个编号 |
| 卡片支持的尺寸 | `.meta.json` 的 `sizes` 和源码里的 `CardTileProps<…>` 一起改 |
| 区块的功能 | `.meta.json` 的 `description`、`highlights` |
| 页面的配色或布局 | `.meta.json` 的 `tone`、`colorMode`、`palette`、`highlights`，`MiniThumb.tsx` 里的缩略图 |
| 任何中文文案 | 对应的英文词典；不再用到的键一起删，`node scripts/i18n/examples-en.mjs report <文件>` 会列出 `unused key` |

改了下层，要打开用到它的上层看一眼：组件改了看卡片和区块，卡片改了看区块和页面。单独预览在 `/view/{cards,blocks,pages}/<slug>`，英文加 `?lang=en`。

### 删除或改名

不留旧名字和兼容导出（§6）。先用上面的 `grep` 找出引用，迁移完再删。改名就是把下面每一处都换成新名字：

1. 源码和同名的 `.meta.json`。改名时文件名、导出名、`data-slot` 和元数据里的名字一起改。
2. 示例 `demos/<slug>.tsx` 或预览 `card-previews/<slug>.tsx`。
3. 词典：`scripts/i18n/examples-en/` 下 `ui`、`cards`、`blocks`、`pages`、`demos`、`card-previews` 里的同名文件，漏了 `pnpm run check` 会报。
4. 登记：组件和区块在 `order.json`；页面在 `MiniThumb.tsx` 的 `case`，多余的 `case` 不会报错，要自己删。
5. 说明：其他组件的 `alternatives`、`selection-groups.json`、`runtime-contracts.json`、`shadcn-aliases.json`，`build-registry.mjs` 里的选型路由表和配色示例，`README.md`、`docs/`、`src/content/docs/{zh-CN,en}/` 里的安装命令，首页 `HomePageContent.tsx`。
6. 只有它在用的组件、`lib`、照片和 npm 依赖一起删。

删掉的卡片编号和页面 `index` 空着，不用重排。生成文件不用手动删，构建会清掉。已经安装过的用户不受影响，但旧名字不能再安装，所以提交信息加 `!`，如 `refactor(cards)!: rename …`。

### 选型路由表

`llms/selection-guide.md` 开头的两张表——按需求找条目（`Intent-to-Asset Routing`）和不要手写的界面（`Do Not Reinvent`）——是手写的，在 `scripts/build-registry.mjs` 里。它们只列每类需求最常用的几个，不求全：新条目比表里的更合适，或者补上了表里没有的需求，才加进去。表里的名字由构建检查。

### 交付前

1. `pnpm run check && pnpm run typecheck` 通过，生成文件和源码一起提交。
2. 在 `pnpm dev` 里看过实际效果：浅色和深色、中文和英文、桌面和 320px 宽。
3. 新增条目，或者改了结构、交互、颜色、布局：`pnpm run build && pnpm run check:a11y` 通过。
4. 区块和卡片不改文件就能换上真实数据；长文字、空列表、很大的数字不会撑破布局。
5. 只看 `public/llms/<层>/<slug>.md`，能不能用对？不能就补 JSDoc 或示例。

### 新增规则

先看这条规则能不能让脚本来查。能的话写进 `scripts/rules/rules.mjs`：`id`、`scope`（`registry` 只查本仓库，`app` 还会随 `@glaze/check` 发给用户项目）、`message`（英文，说清该怎么写）、`patterns` 或 `check`、一对 `bad` / `good` 示例。需要解析 TypeScript 的写在 `scripts/check.mjs` 的 `AST_RULES`。写进脚本的规则，本文件里一句话带过即可；脚本查不了的才在 §6 展开写。

别的库里有、Glaze 里叫法不同的组件，在 `scripts/catalog/shadcn-aliases.json` 里加一行，Agent 按旧名字也能搜到。

### 改 Token 或样式

- 颜色只在 `registry/glaze/styles/glaze.css` 定义，明暗两份都要改；`lib/tokens.ts` 里的值都是 `var(--glaze-*)` 引用，字面 Hex 只放在 `HUE_HEX`。
- 新增工具类时，如果类名不以 `glaze-` 开头，检查 `analyzeFileDependencies` 里检测 `@glaze/style` 的正则是否还能命中。

### 数量变化

条目数量由构建写回 `COUNT_SITES` 登记的位置，不用手改。新写了一处数量（比如文档里多了一句「N 张卡片」），把它登记进 `scripts/build/sync-docs.mjs` 的 `COUNT_SITES`；没登记又和实际数量对不上的，构建会报错。能不写数量就不写。

## 6. Registry 代码规则

这些规则约束 `registry/glaze/` 下的所有代码，也约束文档站示例。其中能用脚本查的已经写成规则（`node scripts/check.mjs --list` 列出全部），`pnpm run check` 不过不要提交。

### 结构

- 单文件、可独立拷贝；只依赖 §4 列出的别名和 npm 包。
- 注释和 JSDoc 用英文（源码会原样装进用户项目，也会进 llms 文档）。界面默认文案和示例数据照常写中文，发布到 Registry 和英文页时按词典换成英文（§4、§7）。
- 底层是 Base UI 1.10，**不要用 Radix API**：没有 `asChild`，组合触发器用 `render={<Button />}`。
- `cn` 从 `'cn'` 导入。
- 图标分两类，不混用（完整说明见 `src/content/docs/zh-CN/icons.md`）：
  - **界面图标**（按钮、输入框、菜单、列表行、跟在文字旁的状态，14–20px）：Registry 与文档站源码一律用 `@phosphor-icons/react`，导入名带 `Icon` 后缀（`PlusIcon`，不写 `Plus`），需要底色时套 `<ItemIcon>`（图标大小由它定，不写 `size`）。`lucide-react` 与 `@remixicon/react` 只出现在图标页和演示它们的示例里。
  - **展示图标**（卡片主图标、功能入口、应用图标、空状态、结果页，24px 以上）：用 Kubai 配 `<FeatureIcon>`，逐个导入 `import WalletIcon from 'kubai-icons-react/icons/wallet'`，图标写在 `children` 里：`<FeatureIcon hue="peach"><WalletIcon /></FeatureIcon>`。三种样式按导入路径区分：立体 `/icons/*`（默认）、双色 `/duotone/icons/*`、线性 `/line/icons/*`，一个页面只用一种。不要从包的入口整体导入，开发时会一次加载三千多个模块。
- 涨跌、盈亏、买卖、资金流向一律读 `TREND_HUES` / `TREND_STATUS`（红涨绿跌），不要直接写 `coral` / `mint` 或 `'error'` / `'normal'`。

### 组件接口

对照 shadcn 的做法：扩展靠 `className`、透传 props 和部件组合，不靠一个个加自定义 prop。

- **每个渲染 DOM 的导出组件**都接受 `className`，用 `cn(基础类, className)` 合并到它的根元素（`className` 放最后），其余 props 用 `...props` 透传到同一个元素。类型写成 `extends React.ComponentProps<'div'>` 或 `React.ComponentProps<typeof Base.Xxx>`；React 19 里 `ref` 是普通 prop，不需要 `forwardRef`。与原生属性同名但含义不同的 prop 用 `Omit` 去掉。
  例外照 shadcn：`AccordionContent`、`CollapsibleContent` 这类带高度动画的内容区，`className` 落在内层内容元素上，方便直接改内边距。
- **每个部件的根元素带 `data-slot="<组件>-<部件>"`**（如 `drawer-content`、`select-trigger`），父级可以用 `[&_[data-slot=drawer-footer]]:…` 定位。
- **每个属性都有一行英文 JSDoc**（`ui/`、`cards/`、`blocks/` 里所有导出的 `*Props`）：这个值是什么；回调什么时候触发、收到什么。不复述类型和默认值，不写句号。它就是 API 表和 llms 文档里的说明，Agent 靠它决定传什么。
- **继承来的属性不重新声明。** `extends React.ComponentProps<typeof Base.Xxx>` 之后只写 Glaze 自己加的属性，继承的那部分由文档链接到上游（§4）。
- **复合组件只提供组合式 API**，命名照 shadcn：根组件用本名（`Drawer`、`Select`、`Tooltip`），部件叫 `XxxTrigger`、`XxxContent`、`XxxHeader`、`XxxTitle`、`XxxDescription`、`XxxBody`、`XxxFooter`、`XxxClose`、`XxxItem`、`XxxGroup`、`XxxLabel`、`XxxSeparator`……。不要再包一层 `title` / `footer` / `trigger` / `items` / `options` 之类的快捷 props。Glaze 特有、没有 shadcn 对应物的组件（图表、AI、拓扑、`SegmentedControl`、`StatusPill` 等）可以以数据驱动的 props 为主，但同样要导出可组合的部件。
- **不留兼容代码**：改接口时直接改，同时迁移所有调用方；不保留旧 prop 名、别名、`@deprecated` 导出或兼容分支。
- **不加样式类 prop**：不要 `xxxClassName`、`classNames={{…}}`、`width`、`maxWidth`、`color`、`bodyStyle`。`variant`、`size`、`tone`、`hue`、`surface` 这类设计语义的变体保留。
- **基础类要能被覆盖**：用户可能改的属性（宽高、内外边距、圆角、底色）不要写成带变体前缀的基础类，`data-[side=right]:w-105` 的优先级高于用户的 `w-160`，`className` 盖不住。按变体分支时在 JS 里选类名，或者写进 `glaze.css` 的 `@layer components`（见 `.glaze-drawer-popup`）。
- **状态 props 直接用 Base UI 的**：`open` / `defaultOpen` / `onOpenChange`、`value` / `defaultValue` / `onValueChange` 等通过 `...props` 透传到 Root，不要再包一层只转发其中几个。

没有 Base UI 对应物的组件也照它的行为写，公共函数在 `@/lib/controllable`：

- **命名**：选中或当前的值叫 `value` / `defaultValue` / `onValueChange`，每一项用 `value` 标识（不用 `id` / `selectedId` / `activeStep`）；另一维状态用名词加 `defaultXxx` / `onXxxChange`（`expanded`、`revealed`、`editing`）；拖动结束或保存时的回调叫 `onValueCommitted`；布尔 prop 不加 `is` 前缀（`prop-names` 检查）。受控与非受控都要支持，用 `useControllableState`。
- **内部事件可以拦截**：组件自己要用的 `onClick`、`onKeyDown` 等不要解构出来手动转发，也不要写在 `{...props}` 前面让用户的覆盖掉，写成 `{...mergeProps<'button'>({ onClick: … }, props)}`（`@base-ui/react/merge-props`）。用户的处理函数先执行，调用 `event.preventBaseUIHandler()` 可以跳过组件的默认行为。`event.defaultPrevented` 只用来判断从里面别的组件冒泡上来的事件。
- **`ref` 和 `style` 要合并**：`mergeProps` 不合并 `ref`，内部也要用元素时写 `useMergedRefs(innerRef, ref)`；内联样式写 `style={{ 内部样式, ...style }}`。
- **变更回调的第二个参数是 `eventDetails`**：用 `createChangeEventDetails(reason, event)` 创建，`reason` 用 Base UI 已有的名字（`item-press`、`trigger-press`、`keyboard`、`drag`、`none`……），并导出 `XxxChangeEventDetails` 类型。先调用回调，`eventDetails.isCanceled` 时保持原状态。只是通知、没有状态可取消的回调（`onCopied`、`onComplete`）不需要。由 `change-details` 检查：沿用底层库回调签名的组件登记在 `scripts/check.mjs` 的 `CHANGE_DETAILS_IGNORE`，只通知的回调登记在 `NOTIFY_ONLY`。
- **表单控件支持 `name`**：值能随原生表单提交；没有原生输入框时渲染隐藏的 `<input>`。
- **按钮和文字都做成部件**：不要用 `onStop`、`submitLabel`、`title` 这类 prop 控制组件里写死的按钮和文字。省略 `children` 时可以给一套默认部件。
- **随状态变的文字写在 `children` 里**：传内容，是静止时显示的；传函数，按状态返回内容，返回 `undefined` 用默认（`CopyButton`、`HoldButton`、`SwipeToConfirmLabel`）。不要每个状态加一个 `copiedLabel`、`pendingText`，也不要每个状态拆一个部件：漏写一个，那个状态就什么都不显示。`xxxLabel` / `xxxText` 属性由 `text-props` 检查；没有部件可放的无障碍名称（`ToastProvider` 的 `closeLabel`）登记在 `scripts/check.mjs` 的 `TEXT_PROPS_ALLOWED`。
- 换根元素用 `render`（`useRender`），不要加 `href`、`as`。
- 图表、拓扑图、`Calendar`、`Resizable`、`DataTable`、`Form` 等沿用底层库的 API，不硬套上面几条。

### 区块、卡片和页面的数据

Agent 装好一个区块后，要能不改文件就换上真实数据、拿到用户的改动。

- **区块的示例数据是属性的默认值。** 区块渲染的列表、对象都从属性来，默认值是文件里的示例常量（`const DEFAULT_ORDERS: OrderRow[] = […]`），不传任何属性也能渲染。属性按数据起名、用复数（`orders`、`messages`、`plans`），条目类型导出并给字段写 JSDoc。按钮和字段的文案、表头、状态词表、区块自己的筛选项不算数据，留在源码里。
- **卡片的内容全部从属性来**，核心内容是必填属性，示例数据写在预览里（`card-previews/<slug>.tsx`），不写进卡片源码。
- **区块自己会改的数据做成一组三个属性**：`x` / `defaultX` / `onXChange(next, eventDetails)`，用 `useControllableState(xProp, defaultX, onXChange)` 保存。`x` 不给默认值，示例常量是 `defaultX` 的默认值；每个区块导出一个 `<BlockName>ChangeEventDetails`。setter 不接受 `(prev) => …`，从当前值算出下一个值再传。拖动这类连续操作先存在私有状态里，松手时提交一次。
- **只读的数据只要一个属性**，叫 `x`，不叫 `defaultX`。`defaultX` 只表示「初始值，之后由区块自己管」。
- **离开区块的动作有回调**：提交、发送、支付、确认、导出、查看全部……各有一个 `onXxx`，第一个参数是相关的值。回调里取消了变更（`eventDetails.cancel()`），后面的提示和回调都不再执行。
- **界面自己的状态不暴露**：弹窗开关、搜索词、当前标签、分页、还没提交的表单内容。表单类区块用 `defaultX` 给初始值，保存时通过 `onSave` 之类的回调交出去。
- **视图切换只通知**：用户换了时间范围、账户、筛选项，父级通常要据此取新数据再传进来，这类回调（`onRangeChange(range)`、`onAccountChange(id)`）没有对应的受控属性，也不带 `eventDetails`。
- **页面是模板**，不做成属性驱动：用户安装后直接改文件。页面给区块传初始数据用 `defaultX`。

三个属性齐不齐、回调的第二个参数、列表有没有误叫成 `defaultX`，由 `block-data-props` 检查。

### 颜色与暗色模式

- **不写死颜色**：不要 `bg-[#…]`、`text-white`、`bg-white`、`bg-white/60`、`${hex}40`。用 `bg-glaze-*` / `text-glaze-*` 工具类、`var(--glaze-*)`，以及 `@/lib/tokens` 的 `HUE_PALETTES`、`TILE_THEMES`、`SEMANTIC_TOKENS`、`DATAVIZ_PALETTES`、`glass()`、`alpha()`。
- 暗色由 `<html>` 上的 `.dark` 驱动。暗色下深浅对调：`n0` 始终是卡片表面，`n900` 始终是正文；`100` 底配 `700/900` 字在两种模式下都成立。
- 反色填充（主按钮、Tooltip、选中态）用 `bg-glaze-inverse text-glaze-on-inverse`；Tabs、SegmentedControl 这类装选项的轨道 `bg-glaze-rail`（半透明，放在页面背景、白卡和彩色卡上都看得见；次级按钮和 Toggle 也用它，悬停时 `bg-glaze-rail-hover`；`<Tile>` 和 `glaze-on-dark` 里已经配好，其他中等深浅或深色的底上，在容器上加 `[--glaze-rail:var(--glaze-n50)] [--glaze-rail-hover:var(--glaze-n100)]` 换成实心底色），进度条、滑块的槽 `bg-glaze-track`，轨道上的浮起胶囊 `bg-glaze-raised`，遮罩 `bg-glaze-scrim`。柔彩 `<Tile>` 里的反色填充自动换成这张卡的深色，不用另写。`bg-glaze-<hue>-700/900` 上的字用 `text-glaze-on-inverse`。`500` 档底色上不放小字（白字只有 3:1 左右）：带字的色块（数字角标、选中的标记）用 `bg-glaze-<hue>-700 text-glaze-on-inverse`，确实要用 `500` 底时配 `text-glaze-on-accent-ink`（两种模式都是深色；图表里按底色取字色用 `inkOn(fill)`）；`500` 底上的图标、开关滑块用 `text-glaze-on-accent` / `bg-glaze-on-accent`（两种模式都是白色）。
- 阴影只用 `shadow-glaze-subtle`（小控件、浮起胶囊）、`shadow-glaze-knob`（滑块圆点）、`shadow-glaze-overlay` / `shadow-glaze-modal`（浮层），不写 `shadow-[…rgba(…)]`。
- 始终深色的区域（深色卡片、代码块、深色气泡、图片上的遮罩角标）加 `glaze-on-dark`，底色用 `bg-glaze-ink` / `bg-glaze-{sky,lilac,aqua}-dark`；区域内白字白底写 `text-glaze-n0`、`bg-glaze-n0/15`，深色卡片里写 `theme.ink`、`alpha(theme.ink, 15)`。
- 柔彩卡片上的白色玻璃层用 `glass(0.6)` 或 `glaze-glass-60`；随卡片主题变化的前景色用 `theme.ink` / `theme.onInk`，判断白卡用 `theme.id === 'white'`。

### 强调色与用色

- **强调色只有一个，读 `accent`**：焦点环、选中态、链接、进度、图表第一个系列一律写 `glaze-accent-*`（`bg-glaze-accent-100`、`text-glaze-accent-700`、`ring-glaze-accent-500`、`HUE_PALETTES.accent`），带 `hue` 参数的组件默认 `hue = 'accent'`（`hue-default` 检查）。不要在这些位置写死 `periwinkle` 或别的颜色；焦点环和选中描边由 `accent-ring` 检查，选中底色、链接、进度这几处脚本查不了，写的时候自己对一遍。
- `accent` 默认指向 periwinkle。换色在容器上加 `glaze-accent-<色>`（9 种之一），或者自己给 `--glaze-accent-50…900` 赋值；应用级写在 `<html>` 上，浮层才能跟着变。
- `Hue` = 9 种柔彩色（`PastelHue`）+ `accent`；`TileTone` 15 种，`Status` 5 种，类型都在 `lib/tokens.ts`，不要另造。
- **卡片配色按三档模式选 `BENTO_PALETTES`**：页面根元素定一个 `glaze-accent-<色>` 作为控件强调色，卡片底色从 `lib/tokens.ts` 的 `BENTO_PALETTES` 选档——`restrained`（`monochrome-pro`：约 70% 白卡、20% `accent`、≤2 深色，适合金融/运维/后台）、`harmonious`（`mineral-cool` / `glaze-studio`：约 55% 白卡、2–3 种邻近柔彩 + 1 张同色系深色，适合协作/AI/分析）、`expressive`（`botanical` / `warm-editorial` / `pastel-bento`：约 40–45% 白卡、3 种协调柔彩 + 1 张深色，适合个人 OS/智能家居/创作者/展示页）。一屏（一个标签页）里的柔彩不超过 3 种，状态色也算在内，深色卡不超过 2 张（`check:a11y` 检查）。
- **区块不写死色系**：区块里的卡片用白卡、`accent` 和至多一张深色卡，放进哪个页面就跟哪个页面的强调色；其他颜色只表示状态（`mint` 正常、`peach` 警告、`coral` 故障）。
- **多色排布四约束**：大/密集卡（`L`/`T`/`F` 表格、表单、长列表、多系列图）用 `tone="white"`；柔彩落在 `S`/`W` 重点卡；相邻不重复同柔彩、不紧贴两张深色卡；金融/运维页不把 `coral`/`mint` 当纯装饰底色。
- 图表系列默认取 `DATAVIZ_PALETTES.series`（强调色、强调色深、中性灰、强调色浅，第五个系列起才换色系）；只有互不相关的类别才显式传 `DATAVIZ_PALETTES.categorical`。
- 状态标签（`StatusPill`、`HueTag`）只放在状态需要被注意到的地方，一张卡最多一个；涨跌幅写成带颜色的文字，不套底色。

### 排版

- 字号只用这一套：`text-2xs` 11（角标、键帽、坐标轴）、`text-xs` 12（说明、标签内文字）、`text-sm` 14（正文、控件、表格）、`text-base` 16（小标题）、`text-lg` 18、`text-xl` 20（卡片标题）、`text-2xl` 24、`text-3xl` 30（中号数字）、`text-4xl` 36（页面标题）、`text-5xl` 48 / `text-6xl` 60（大号数字）。不写 `text-[13px]` 这类任意值。
- 成句的文字（描述、列表行的第二行、提示）用 `text-sm`；`text-xs` 只给元信息（时间、计数、单位、标签）。
- 字重：正文 400，标签和控件 `font-medium`，标题 `font-semibold`，只有 `text-3xl` 及以上的数字用 `font-bold`。14px 及以下不用 `font-bold`，12px 及以下不用 `font-semibold`。
- 行高用字号自带的（11/16、12/18、14/22，中文不挤）；要改就写 `leading-5` 这类刻度值，并且写在字号类后面（`cn` 会丢掉字号类前面的 `leading-*`）。字距只有 `tracking-tight`（20px 以上的标题和数字）和 `tracking-wide`（全大写小标签）。
- 文字颜色四档：`n900` 正文和标题，`n700` 标签，`n600` 说明，`n500` 元信息（12px 及以下的时间、计数、单位）；`n500` 也用于占位符和装饰图标，不用在 14px 及以上的文字上。页面标题也是 `n900`，不单独上色。始终深色的区域里弱化的文字用 `n300` / `n400`。
- 数字用正文字体（已全局开启等宽数字），`font-glaze-mono` 只用于代码、命令、哈希、ID。
- 字号、行高、字距、字重和 `n500` 文字这几条有脚本检查（`type-scale`、`font-weight-by-size`、`muted-text`、`mono-figures`）。`text-7xl` 及以上只用于海报式页面的大标题。

### 形状与层级

- 页面背景 `bg-glaze-canvas`。`<Tile>` 自带一圈比底色稍深的细边框（白卡 `hairline`，彩色卡取同色系稍深一点），不要再加 `border` 或 `shadow-*`；只有浮层（Menu、Popover、Select、Dialog、Drawer、Toast）有轻描边和阴影。不用 `<Tile>` 的白色卡片容器写 `rounded-tile border border-glaze-hairline bg-glaze-n0`。
- 圆角分层：`rounded-tile`（24px）用于 Tile、Dialog、Drawer；`rounded-overlay`（20px）用于浮层与 Toast；`rounded-inner`（14px）用于内嵌块、Textarea、FieldSet、Accordion，以及浮层里的选项和两行高的格子（季度）；`rounded-control`（10px）用于列表行和滑块轨道；`rounded-item` / `rounded-icon`（8px）用于行内的小项、图标底色；`rounded-thumb`（6px）用于键帽。不写 `rounded-lg` 这类 Tailwind 默认档位和 6px 以上的任意值（`radius-scale` 检查）；热力图方格、图例色块这类不到 6px 的小圆角可以写任意值。
- **单行控件是胶囊形**：Button、Toggle、Input、Select、Combobox、DatePicker、NumberField（`PILL_CONTROL`）和 Tabs、SegmentedControl、ToggleGroup、Toolbar、Menubar 的轨道与里面的项都用 `rounded-full`；标签、Switch、头像、进度条同样是 `rounded-full`。
- 单行控件高度 40px（`h-10`），小号 32px（`h-8`）；输入类控件用 `CONTROL_SOFT` / `CONTROL_WHITE`，默认无描边，聚焦时显示强调色焦点环。
- 小于 44px 的可点控件加 `glaze-hit-area`，触屏上点击区扩到 44px、外观不变；标签删除按钮、复选框这类挨得近的加 `[--glaze-hit-size:32px]`，避免盖住旁边的控件。由 `hit-area` 检查；紧挨着排成一排、扩大就会盖住邻居的细条（时间轴分段这类）写 `[--glaze-hit-size:0px]` 表示不扩。
- **卡片按内容定高**：同一行里卡片高度差得多时，给矮的那张补内容或者换栅格，不要让 `justify-between` 把内容撑到上下两端、中间空一截。

### 动效

- Dialog / Drawer 遮罩不加 `backdrop-blur`。
- `PRESS_SCALE`（`scale(0.97)`）只用于独立的紧凑操作：Button、Toggle、Checkbox、Radio、ToolbarButton。Select、Tabs、SegmentedControl、Switch、Tile 和任何浮层触发器都不用。
- 需要 Tooltip / Toast 的示例假定根部已有 `<TooltipProvider>` 与 `<ToastProvider>`（文档站由 `GlazeProviders` 提供）。

- 系统开启「减少动态效果」时不播放装饰动画：CSS 动画在 `glaze.css` 的 `prefers-reduced-motion` 里关掉，JS 动画用 `motion/react` 的 `useReducedMotion`，内容和最终状态不变。

### 无障碍

`pnpm run check:a11y` 用 axe 按 WCAG 2.2 AA 扫描每个页面，另测深色对比度和主要交互的键盘操作。写的时候注意：

- **能点的用 `<button>` 或 `<a>`**，不给 `div` 加 `onClick`。整行、整卡可点时，在里面放一个真正的按钮，用 `after:absolute after:inset-0` 把点击区铺满，行里的其他按钮加 `relative`。
- **每个控件都有名称**：只有图标的按钮、旁边没有文字标签的 `SelectTrigger`、`Checkbox`、`Switch` 写 `aria-label`；表单里用 `FormLabel` 的 `htmlFor` 对上输入框的 `id`（`React.useId()`）。控件上已经有可见文字时，`aria-label` 要原样包含这段文字。`aria-label` 的中文同样要进词典。
- **标题按层级**：页面一个 `<h1>`，区块标题 `<h2>`，区块内的小节 `<h3>`。卡片标题一般不用标题标签。
- **焦点看得见**：自己写的可点元素加 `glaze-focus`，或 `focus-visible:ring-2 focus-visible:ring-glaze-accent-500`。
- **拖拽要有替代操作**：能用键盘完成，或者在菜单里提供「移到…」。
- 自己实现的选项组照 WAI-ARIA 的约定支持方向键、Home、End；优先用现成的 `Tabs`、`RadioGroup`、`ToggleGroup`。
- 新做的交互如果 axe 查不出来（拖拽、长按、方向键），在 `scripts/accessibility/interactions.mjs` 里补一条。

### 窄屏与从右到左

- 320px 宽时页面不能横向滚动（`check:a11y` 检查）。并排的内容加 `flex-wrap`，会变长的文字加 `min-w-0` 配 `truncate` 或 `wrap-anywhere`，栅格从 `grid-cols-1` 开始逐级加列；宽表格在自己的容器里滚动。
- 同一张卡片会放进不同宽度的格子，排布要随卡片宽度变化时优先用容器查询（`@container`、`@min-[…]:`）；`sm:` / `md:` 看的是屏幕宽度，只用来调内边距、间距这类小处。在 `<Tile>` 上写 `@container`，里面用 `@sm:`（384px）区分一列宽和两列宽：两列宽的卡片在平板上内容只有 430px 左右，写 `@md:` 会提前变成竖排。`<Tile>` 自己的排布类查不到自己的宽度，要写在里面多包的一层上。
- 左右间距和位置写逻辑方向：`ms-*` / `me-*` / `ps-*` / `pe-*`、`start-*` / `end-*`、`text-start` / `text-end`、`border-s` / `border-e`。只有居中（`left-1/2`）和方向本身有含义的地方（时间轴、数值刻度、方向键）才写 `left` / `right`。
- 表示前进、后退的箭头加 `rtl:-scale-x-100`。带正负号的数字、代码和编号用 `<bdi dir="ltr">` 包住。
- 直接使用 Base UI 的 `Portal` 时传 `dir={useDirection()}`（`portal-direction` 检查）。

### Typeset

- `typeset.css` 的规则全部放在 `@layer components` 且零优先级，间距只用 `margin-block-start`（流式输出时不跳动）；不要写依赖 `:last-child` / `:has()` 的间距。
- 预设只改变量（`typeset-docs`、`typeset-chat`、`typeset-reading`、`typeset-compact`）。

## 7. 文档站约定

- `src/docs/data/catalog.ts` 会导入全部生成的 JSON，有好几 MB，只在 `.astro` frontmatter 或 endpoint 里导入；Island 拿裁剪后的 props，或懒加载 `/<locale>/search-index.json`、`/source/*`。Island 里要用的常量放 `site.ts`。
- 示例、卡片、区块、页面都按需懒加载，每项一个分块（`demo-sources.ts`、`card-preview-loaders.ts`、`block-loaders.ts`、`page-loaders.ts`，四张表由构建按目录生成），不要在 Island 里把整个目录一次性导入。文档站代码按文件导入组件（`@/components/ui/button`）。卡片页和区块页只预渲染前几项，其余滚动到附近才加载和渲染（`src/docs/lib/lazy-previews.tsx`）。
- 顶栏是静态 HTML（`src/components/SiteHeader.astro`），链接不依赖脚本；只有搜索、语言、主题（`HeaderActionsIsland`）和窄屏的导航抽屉（`MobileNavIsland`，从页面里的侧边栏读取链接）是 Island。新增顶栏内容时，不需要交互的写进 `.astro`。
- Island 默认用 `client:visible` 或 `client:idle`，只有首屏就要操作的才用 `client:load`。构建时 `scripts/preload-islands.mjs` 会把每页 Island 的整条依赖写成 `<link rel="modulepreload">`，分块规则在 `astro.config.mjs` 的 `clientCodeSplitting`：顶栏 Island 和它用到的一切合成 `shell`，文档站自己的公共部件（`src/docs/{components,lib,i18n,data}` 里被多种页面用到的）合成 `app`，每个页面都只多加载这两个文件，其余按页面拆开。改了这两处、新增大依赖，或者让 `src/docs/components` 里的公共部件引入了图表之类的大库之后，看一眼 `dist/client/<页面>/index.html` 里的预加载列表有没有变长、有没有混进不该有的大文件。
- 文档页里不带 Island 的静态部件（`CodeBlock.astro`、`CliCommand.astro`、`CopyMarkdownButton.astro`、`MarkdownBody.astro`）不各自带 `<script>`，交互统一由 `DocsLayout.astro` 里的一段脚本处理（`src/scripts/`），每个部件单独写脚本会各生成一个文件。
- 页面默认预渲染；确实需要服务端能力的路由才加 `export const prerender = false`。
- 文档站界面本身也是用 Glaze 搭的，同样遵守 §6 与 §8。

### 多语言

- 语言是 `zh-CN`（默认）与 `en`，定义在 `src/docs/i18n/index.ts`。所有文档页都在 `src/pages/[locale]/` 下用 `getStaticPaths` 生成两份；`/view/*`、`/source/*`、`/r/*`、`/llms*` 不分语言。
- 站内链接一律加语言前缀：`.astro` 里用 `localizePath(path, locale)`，React 里用 router 的 `<Link to="/docs/...">`（自动加前缀）或 `useLocale()` + `localizePath`。不要写裸的 `href="/docs/..."`，旧路径只靠 404 页跳转兜底。
- 文案不要写死在组件里。跨页面复用的界面文案放 `src/docs/i18n/ui.ts`（`getUi(locale)`）；只在一个页面用的大段文案，在该文件里放一份 `XXX_COPY: Record<Locale, …>`，英文版的类型取自中文版，缺字段 typecheck 会报错。
- Island 通过 `GlazeProviders` 的 `locale` 拿到语言，内部组件用 `useLocale()`；`.astro` 页面把 `locale` 作为 prop 传给 Layout 和 Island。
- 目录数据的英文字段（`descriptionEn`、`slotsEn`、`highlightsEn`……）由 `build:registry` 从各条目的 `.meta.json` 合并进生成的 JSON，展示时用 `pickLocale(locale, zh, en)`。这些英文字段同时是 Registry 与 llms 的唯一来源，新增条目必须写全。
- 组件页的 API 表只列 Glaze 自己加的属性，继承的部分显示成指向上游文档的链接（`ApiReference.tsx`）。源码面板和属性默认值显示的是发布到 Registry 的版本，也就是英文。
- `registry/glaze/lib` 里的中文说明（`NEUTRALS.use`、`MOTION_TOKENS` 等）属于发布给用户的源码，不加英文字段；文档站需要英文时在页面里按 key 映射（见 `FoundationsContent.tsx` 的 `TOKENS_EN`）。
- 新增文档页时，`src/content/docs/zh-CN/` 与 `en/` 同名各写一份，Markdown 里的站内链接带上对应的 `/zh-CN` 或 `/en` 前缀。
- 示例数据（组件示例、卡片预览，卡片、区块与页面源码里的默认数据和文案，以及 `ui/` 组件和 `lib/{social,tokens,topology}.ts` 自带的中文文案）不复制源码：英文页导入 `<模块>.en`（如 `@/docs/examples/card-preview-loaders.en`），`scripts/i18n/examples-en.mjs` 里的 Vite 插件读原文件，按 `scripts/i18n/examples-en/<分组>/<文件名>.json` 把中文片段换成英文，并把它导入的卡片、区块、页面、示例、`ui/` 组件和上述 `lib` 文件也换成 `.en` 版本。中文源码照常写，不用为英文改结构。
  - 词典的键是源码里的原样子串，最长优先、全文件替换，所以示例的渲染和 `code` 字符串一起被翻译。值留空算未翻译，确实要去掉的片段写一个空格。语序不同时用包含插值的长键（`"已选 ${count} 项": "${count} selected"`）；`'zh-CN'` 之类的非中文片段也可以作键。
  - 改了示例、卡片、区块或页面里的中文后，跑 `node scripts/i18n/examples-en.mjs report <文件>` 看缺哪些、替换后有没有语法错误，`todo <文件>` 输出带空值的词典骨架；`pnpm run i18n:check` 全部归零再提交。`registry/glaze/` 下的文件、组件示例和卡片预览缺译，`build:registry` 直接报错（它们要以英文发布，§4）；文档站自己的文案缺译不报错，英文页会显示中文原文。
  - 英文页的卡片 / 区块索引用 `CardsIndexIslandEn` / `BlocksIndexIslandEn`，每页只引用一种语言的预览；`/view/{cards,blocks,pages}/*` 带 `?lang=en` 时加载英文版本，并把 `<html lang>` 和标题换成英文（`src/docs/islands/standalone-locale.ts`），英文页里指向它们的链接都要带上这个参数。`toast.tsx` 与 `tooltip.tsx` 在文档站不做英文模块（它们的 Provider 在 `GlazeProviders` 里，必须共用一份），但词典照样要有，发布到 Registry 时要用；新增的 `ui/` 文件如果要和文档站代码共用 React Context，也要加进 `examples-en.mjs` 的 `twinExclude`。
- 英文文案同样遵守 §8：写用户平时会说的话，按钮写动作，不夸实现。

## 8. 文案规范

一句话：**能用界面表达的不写字；必须写的，写用户平时会说的话。** 适用于 `registry/glaze/` 的默认文案与示例数据、`src/` 的文档站界面、`src/content/docs/{zh-CN,en}/*.md`、各条目 `.meta.json` 与 `scripts/catalog/*.json` 里的名称与简介。

### 少写

1. **不给界面配说明书。** 标题下不再加一句「这块是什么 / 能做什么 / 怎么操作」。典型句式：「支持…」「可…」「通过…即可…」「拖拽…调整…」「用于…」。控件形态本身就是说明；觉得必须解释才能用，先改设计。
2. **副标题只放数据和状态。** `5 人 · 2 位管理员`、`2 秒前保存` 可以；`支持实时检索成员` 不行。没有数据就不要副标题（`subtitle` / `description` 默认不传）。
3. **不夸实现。** 不写「纯 CSS」「GPU 合成」「企业级」「开箱即用」「完整」「强大」之类。技术事实写进 API 表或代码。
4. **简介一句话说清是什么**，不超过 30 个字（`.meta.json` 的中文简介超了构建会报错），不罗列尺寸、毫秒数、色值和内部实现。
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
- 改了接口或名字，用户升级后要改代码的，类型后面加 `!`。
- 生成文件与源码改动放在同一个提交里。
- commit 信息不要添加 `Co-Authored-By` 等署名行。
