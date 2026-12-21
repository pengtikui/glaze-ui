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

默认字体栈为 **IBM Plex Sans + Noto Sans SC**，代码用 **IBM Plex Mono**（均为 SIL OFL 开源协议），未加载 Web 字体时自动回退至各系统原生字体：

| 用途 | 变量 | 字体 | 字重 |
| --- | --- | --- | --- |
| 标题与数字 | `--font-display` | IBM Plex Sans + Noto Sans SC | `600`（标题）/ `700`（大号数字） |
| 正文与控件 | `--font-sans` | IBM Plex Sans + Noto Sans SC | `400` / `500` / `600` |
| 代码与等宽 | `--font-mono` | IBM Plex Mono + Noto Sans SC | `400` / `500` / `600`（含斜体） |

### 排版规则

- **清晰度**：1x 低分屏（`< 1.5dppx`）保持系统默认亚像素渲染，中文自动回退至带像素微调的系统原生字体（保留 `IBM Plex Sans` 渲染拉丁与数字）；高分屏（`>= 1.5dppx`）启用 `Noto Sans SC`，在 `>= 2dppx` 与深色区域（`.dark`、`.glaze-on-dark`）开启 `antialiased`。
- **中英混排**：全局开启 `font-optical-sizing: auto`、`font-variant-numeric: tabular-nums`、`text-autospace: normal` 与 `font-synthesis-style: none`。
- **字重**：大号数字用 `700`，页面标题、卡片标题、小标题、正文强调和表头用 `600`，标签与控件用 `500`，正文用 `400`。不用 `800`，避免中文过重或合成粗体。
- **字距与字号**：负字距用于大号数字（`-0.02em` / `-0.03em`）和页面大标题（`-0.015em`）；字号用整数像素，最小说明文字 `12px` 至少配 `text-glaze-n600`。

### 替换字体

在引入 `glaze.css` 之后覆盖主题变量即可，无需改组件代码：

```css
/* 常规替换（Google Fonts / @fontsource / 自托管 @font-face） */
@theme {
  --font-display: "Your Brand Display", "Noto Sans SC", -apple-system, "PingFang SC", sans-serif;
  --font-sans: "Your Brand Sans", "Noto Sans SC", -apple-system, "PingFang SC", sans-serif;
  --font-mono: "Your Brand Mono", ui-monospace, "PingFang SC", monospace;
}
```

使用 Next.js `next/font` 或 Astro Fonts API 等由 CSS 变量注入字体的方案时，改用 `@theme inline`：

```css
@theme inline {
  --font-display: var(--font-geist), "Noto Sans SC", -apple-system, "PingFang SC", sans-serif;
  --font-sans: var(--font-geist), "Noto Sans SC", -apple-system, "PingFang SC", sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "SF Mono", monospace;
}
```

只想用系统原生字体时，不加载 Web 字体会自动回退，也可显式覆盖为系统栈：

```css
@theme {
  --font-display: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-sans: var(--font-display);
  --font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
}
```

若只替换长文排版区字体，在容器上覆盖 `--typeset-font-heading`、`--typeset-font-body`、`--typeset-font-mono` 即可（见 [排版](/zh-CN/docs/typeset)）。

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
