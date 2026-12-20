---
name: glaze-icons
description: 为 Glaze 绘制釉面风格的大图标（FeatureIcon 里用的图标）：24 网格，三层色调加釉面过渡和釉光，颜色取自 glaze.css 的 6 级深浅。新增或修改 Glaze 图标、加带徽标的变体、或重新导出图标时使用。
---

# Glaze Icons

这个目录是一套完整的图标生产工具：规范、几何库、图标源文件、自检、导出。你的工作是按规范写图标的数据，不要改几何库和渲染代码。

## 文件

- `SPEC.md`：规范。动手前通读。
- `kit.mjs`：几何与渲染。只调用，不修改。
- `manifest.json`：要有的图标清单（名字、分类，带徽标的另有 base 和 badge）。新增图标先在这里加一行。
- `icons/`：图标源文件，按分类分文件（`devices.mjs`、`food.mjs`……），`icons/index.mjs` 自动读取本目录下所有文件。
- `icons/badged.mjs` 与 `badges.mjs`：带徽标的变体，由原图标拼成，不单独画。
- `motions/`：悬停动效，文件名与 `icons/` 一一对应；`motion.mjs` 是动效的数据格式、算法和自检。
- `tools/layers.mjs`：列出图标的层号、色调和范围，写动效时对照。
- `categories.mjs`：34 个分类与默认颜色。
- `check.mjs`：自检，输出 `findings.md`、`sheet.png`，有动效的另出 `frames.png`。
- `gallery.mjs`：总览页。
- `export.mjs`：导出到 `registry/glaze/icons/*.tsx` 和 `src/docs/generated/glaze-icons.json`。
- `palette.mjs`：由 `tools/sync-tokens.mjs` 从 `glaze.css` 生成，不要手改。

## 流程

1. 通读 `SPEC.md`。
2. 在 `manifest.json` 里加上新图标的名字和分类。只是给已有图标加角标的，写进 `icons/badged.mjs`（动效沿用原图标），跳到第 7 步。
3. 为每个新图标定物体或画法和关键形状（规范第 1、1.1、2 节），并读一两个结构最接近的现有图标（规范第 8 节的列表）。
4. 在对应分类的文件里追加图标。
5. 自检，旁边带上两三个现有图标作对比：

   ```bash
   node glaze-icons/check.mjs --only 新图标A,新图标B --with milk,folder,star
   ```

   先清空 `findings.md`：按提示改几何，不要靠 `allow` 消掉。然后打开 `sheet.png`，逐条对照规范第 11 节的清单。看图是必需的一步：数值全对的图标仍可能像一张脸或认成别的东西。一批不要超过 12 个。
6. 给每个新图标写悬停动效（规范第 14 节）：`node glaze-icons/tools/layers.mjs 名字` 查层号，写进 `motions/` 下的同名文件，自检清空 `motion`、`reach`，再看 `frames.png`。
7. 运行 `node glaze-icons/check.mjs --cat 分类` 确认整类没有问题，`node glaze-icons/gallery.mjs --cat 分类` 看一遍总览，确认新图标和旧图标一样大、一样重；`node glaze-icons/tools/coverage.mjs` 确认清单都画了。
8. 在仓库根目录运行 `pnpm run build:registry`（会先跑 `export.mjs`），把生成的 `registry/glaze/icons/*.tsx`、`public/r/icon-*.json`、`src/docs/generated/glaze-icons.json` 一起提交。

## 约束

- 不在图标里画渐变、阴影、描边：质感由渲染器统一加。
- 不用规范之外的色调，不写十六进制颜色。
- 不照着其他图标库的路径描图，图形按规范自己拼。
- 发现规范没覆盖的情况（某类物体怎么都过不了自检，或过了却不好认），先告诉用户并建议怎么改规范，不要自行绕过。
- 遇到会被认错的画法，把它补进规范第 1 节的已知问题列表。

## 环境

Node 18 及以上，没有 npm 依赖。对照图和总览图需要本机有 Chrome，可用环境变量 `CHROME` 指定路径；没有 Chrome 时只生成 HTML。
