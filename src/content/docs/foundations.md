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
} from '@/lib/tokens'
import { DURATION, EASE_STANDARD, PRESS_CLASS } from '@/lib/motion'
```

写界面时用 Token 类（`bg-glaze-n25`、`text-glaze-n900`、`bg-glaze-sky-100`…），不要写死 Hex 或 `bg-white`，否则暗色模式不生效。

## 字体

不内置字体文件，默认使用各操作系统的原生字体栈：

| 系统 | 正文与标题 | 代码 |
| --- | --- | --- |
| macOS / iOS | SF Pro + 苹方（PingFang SC / TC）/ Hiragino Sans / Apple SD Gothic Neo | SF Mono / Menlo + 苹方 |
| Windows | Segoe UI Variable / Segoe UI + 微软雅黑 UI / 正黑体 UI / Yu Gothic UI / Malgun Gothic | Cascadia Code / Consolas + 微软雅黑 UI |
| Android | Roboto + Noto Sans CJK | Roboto Mono + Noto Sans CJK |
| Linux | Noto Sans / system-ui + Noto Sans CJK / 思源黑体 | Liberation Mono + Noto Sans CJK |

### 排版规则

- **清晰度**：1x 屏幕保持系统默认亚像素渲染；仅在 HiDPI（`>= 2dppx`）与深色区域（`.dark`、`.glaze-on-dark`）启用 `antialiased`。
- **中英混排**：全局开启 `font-optical-sizing: auto`、`font-variant-numeric: tabular-nums`、`text-autospace: normal` 与 `font-synthesis-style: none`。
- **字重**：页面标题与大号数字用 `700`，卡片标题、小标题与正文强调和表头用 `600`，标签与控件用 `500`，正文用 `400`。不用 `800`，避免中文过重或合成粗体。
- **字距与字号**：负字距（`-0.02em` / `-0.03em`）只用于大号数字，中文标题用默认字距 `0`；字号用整数像素，最小说明文字 `12px` 至少配 `text-glaze-n600`。

### 自定义字体

项目有独立品牌字体时，在引入 `glaze.css` 后覆盖变量即可：

```css
@theme {
  --font-sans: "Your Brand Sans", -apple-system, "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-display: "Your Brand Display", var(--font-sans);
  --font-mono: "Your Brand Mono", ui-monospace, "PingFang SC", "Microsoft YaHei UI", monospace;
}
```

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
