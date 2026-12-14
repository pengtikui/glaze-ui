---
title: 设计规范
navLabel: 设计规范
description: 颜色、字体、圆角、间距、栅格与动效。
order: 3
interactiveWidget: foundations
---

## 在代码里使用

```tsx
import {
  HUE_PALETTES,
  TILE_THEMES,
  SEMANTIC_TOKENS,
  DATAVIZ_PALETTES,
  FONT_ROUNDNESS_PRESETS,
  FONT_FEATURE_PRESETS,
} from '@/lib/tokens'
import { DURATION, EASE_STANDARD, PRESS_CLASS } from '@/lib/motion'
```

写界面时用 Token 类（`bg-glaze-n25`、`text-glaze-n900`、`bg-glaze-sky-100`…），不要写死 Hex 或 `bg-white`，否则暗色模式不生效。

## 字体自定义

西文与数字默认使用 [Allo](https://allo.joshpuckett.me/)（`ROND 50`、`font-optical-sizing: auto`），中文回退思源黑体，代码使用 JetBrains Mono。修改 `ROND` 需要引入完整可变字体 `import 'allo-font'`（见 [安装](/docs/installation)）。

### 全局变量

在引入 `glaze.css` 之后覆盖 `:root` 变量：

```css
:root {
  /* 0 利落 · 50 柔和（默认）· 100 圆润 */
  --glaze-font-roundness: 25;

  /* 可选：标题与大数字（.font-glaze-display / .typeset 标题）单独圆角 */
  --glaze-font-display-roundness: 75;

  /* 可选：OpenType 特性 */
  --glaze-font-features: "ss02" 1;
}
```

### 预设与局部覆盖

用工具类挂在 `<html>` 做全局预设，或挂在单个 `<Tile>` / 区块上做局部覆盖：

| 类名 | 效果 |
| --- | --- |
| `font-glaze-sharp` | `ROND 0`（利落） |
| `font-glaze-friendly` | `ROND 50`（默认柔和） |
| `font-glaze-round` | `ROND 100`（圆润） |
| `font-glaze-round-<0..100>` | 任意整数圆角，如 `font-glaze-round-25` |

### 常用 OpenType 特性

| 特性 | 效果 |
| --- | --- |
| `"ss01" 1` | 单层 `a`（搭配高圆角更协调） |
| `"ss02" 1` | 区分 `I`、`l`、`1`、`0` |
| `"ss03" 1` | 开口 `4`、`6`、`9` |
| `"ss05" 1` | 低圆角下保持圆形标点 |

### 运行时切换

需要按主题或用户设置动态修改时，直接写根节点 CSS 变量即可：

```ts
document.documentElement.style.setProperty('--glaze-font-roundness', '80')
```

视觉尺寸轴（`opsz` 9–32）默认随字号自动调整；如需全部锁定为正文比例，设置 `font-optical-sizing: none`。

## 暗色模式

在 `<html>` 上切换 `.dark` 类即可，所有颜色都是 CSS 变量。点右上角的切换按钮，上面的色板会跟着变。

暗色下深浅自动对调：`50 / 100 / 300` 变成深色底，`700 / 900` 变成浅色字，`500` 不变。所以「`100` 底 + `900` 字」这样的搭配两种模式都能用。少数情况需要专门的类：

| 场景 | 用法 |
| --- | --- |
| 主按钮、Tooltip、选中态 | `bg-glaze-inverse` + `text-glaze-on-inverse` |
| 轨道与上面的滑块 | `bg-glaze-track` + `bg-glaze-raised` |
| 遮罩 | `bg-glaze-scrim` |
| `500` 色填充上的字、开关滑块 | `text-glaze-on-accent`（两种模式都是白色） |
| 始终深色的区域（深色卡片、代码块） | 容器加 `glaze-on-dark`，里面的白字写 `text-glaze-n0` |
| 柔彩卡片上的半透明白层 | `glass(0.6)` 或 `glaze-glass-60` |
| 只让某一块固定浅色或深色 | 容器加 `.light` / `.dark` |

```tsx
// <head> 里内联初始化脚本，避免首屏闪烁
import { THEME_INIT_SCRIPT } from '@/lib/theme'
<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />

// 切换按钮
import { ThemeToggle } from '@/components/ui/theme-toggle'
<ThemeToggle />
<ThemeToggle variant="segmented" showLabels />
```
