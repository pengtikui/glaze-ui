---
title: 设计规范
navLabel: 设计规范
description: 颜色、字体、圆角、间距、栅格与动效。
order: 3
interactiveWidget: foundations
---

## 在代码里使用

```tsx
import { HUE_PALETTES, TILE_THEMES, SEMANTIC_TOKENS, DATAVIZ_PALETTES } from '@/lib/tokens'
import { DURATION, EASE_STANDARD, PRESS_CLASS } from '@/lib/motion'
```

写界面时用 Token 类（`bg-glaze-n25`、`text-glaze-n900`、`bg-glaze-sky-100`…），不要写死 Hex 或 `bg-white`，否则暗色模式不生效。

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
