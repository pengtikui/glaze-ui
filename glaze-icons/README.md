# Glaze Icons

Glaze 自己的釉面图标，以及生产它们的工具。`FeatureIcon` 里的大图标都来自这里；控件和列表里的小图标仍用 Phosphor。规范见 `SPEC.md`，让 AI 新增图标时把本目录作为 skill 交给它（入口是 `SKILL.md`）。

```bash
node glaze-icons/check.mjs                       # 自检整套，结果在 glaze-icons/check-out/
node glaze-icons/check.mjs --only bell --with folder,star   # 有动效的另出 frames.png
node glaze-icons/tools/layers.mjs bell             # 列出层号，写 motions/ 里的动效时对照
node glaze-icons/check.mjs --cat devices         # 只查一个分类
node glaze-icons/gallery.mjs                     # 总览页 check-out/gallery.html
node glaze-icons/tools/coverage.mjs              # manifest.json 里的图标是否都画了
node glaze-icons/export.mjs                      # 导出到 registry 和文档站（build:registry 会自动运行）
node glaze-icons/tools/sync-tokens.mjs           # glaze.css 改色后，重新生成 palette.mjs
```

## 在项目里使用

每个图标是一个 registry 条目：

```bash
npx shadcn@latest add @glaze/icon-wallet
```

```tsx
import { WalletIcon } from '@/components/icons/wallet'
import { FeatureIcon } from '@/components/ui/feature-icon'

<FeatureIcon icon={WalletIcon} hue="mint" />
<WalletIcon hue="lemon" size={32} />
```

## 目录

| 路径 | 内容 |
| --- | --- |
| `SPEC.md` | 画法规范 |
| `kit.mjs` | 几何函数与 SVG 渲染 |
| `manifest.json` | 图标清单与分类 |
| `icons/*.mjs` | 图标源文件，按分类分文件 |
| `icons/badged.mjs`、`badges.mjs` | 带徽标的变体 |
| `categories.mjs` | 分类与默认颜色 |
| `check.mjs`、`lib/` | 自检：测量与对照图 |
| `export.mjs` | 导出 |

没有任何 npm 依赖。

## 致谢

画法、工具和分类参考了 [Kubai Icons](https://github.com/kubai087/kubai-icons)（MIT License，© 2026 Kubai087 and the Kubai Icons contributors），见 `NOTICE.md`。扩充清单时对照了 Lucide（ISC）、Tabler Icons（MIT）和 Phosphor Icons（MIT）的图标名称与分类，图形没有使用它们的路径数据。
