---
title: 设计规范与动效
navLabel: 设计规范
description: 色板、字体、圆角、4 列栅格与纯 CSS 动效基线。
order: 3
interactiveWidget: foundations
---

## 核心红线

1. **画布与卡片**：画布固定 `bg-glaze-canvas`（浅色 `#F2F4F8` / 暗色 `#0D0F13`）；`<Tile>` 禁止添加 `border` 与 `shadow-*`。
2. **圆角分层**：单行控件 `rounded-full`（`h-11` / `bg-glaze-n25`）；内嵌块 `18px`；浮层 `20px`；卡片与弹窗 `28px`。
3. **色彩比例**：仪表盘推荐 60% 白卡 + 30% 柔彩 + 10% 深色聚焦卡（每页 1–2 张）。
4. **动效约束**：遮罩禁用 `backdrop-blur`；按压缩放（`0.97`）仅用于独立按钮，不用于浮层触发器与卡片。

```tsx
import { HUE_PALETTES, TILE_THEMES, SEMANTIC_TOKENS, DATAVIZ_PALETTES } from '@/lib/tokens'
import { DURATION, EASE_STANDARD, PRESS_CLASS } from '@/lib/motion'
```

## 暗色模式

Glaze 的全部颜色都是 `glaze.css` 中的 CSS 变量，在 `<html>` 上切换 `.dark` 类即可换肤，无需重新渲染。右上角的切换按钮可以实时预览本页所有色板。

| 概念 | 说明 |
| --- | --- |
| **镜像色阶** | 中性色 `n0` 始终是卡片表面、`n900` 始终是正文；色相 `50 / 100 / 300` 在暗色下变为低饱和深色底，`700 / 900` 变为浅色文字，`500` 保持不变 |
| **反相语义** | `bg-glaze-inverse` + `text-glaze-on-inverse`（主按钮、Tooltip、选中态）；`bg-glaze-raised`（轨道上的浮起胶囊）；`bg-glaze-track`；`bg-glaze-scrim`（遮罩） |
| **恒深表面** | 深色 Tile、代码块等两种模式下都保持深色的容器加 `glaze-on-dark`，内部色阶恢复浅色值 |
| **玻璃层** | 柔彩卡片上的半透明白层用 `glass(0.6)` 或 `glaze-glass-60`，暗色下自动降低强度 |
| **浮层抬升** | Menu / Popover / Dialog / Drawer / Toast 在暗色下自动使用抬升一级的中性色阶 |
| **局部作用域** | 任意容器加 `.light` / `.dark` 可锁定该区域的主题 |

```tsx
// 1. <head> 内联初始化脚本，首屏无闪烁
import { THEME_INIT_SCRIPT, useTheme } from '@/lib/theme'
<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />

// 2. 任意位置放置切换控件，或用 useTheme() 自定义
import { ThemeToggle } from '@/components/ui/theme-toggle'
<ThemeToggle />
<ThemeToggle variant="segmented" showLabels />
```

编写自定义界面时使用 Token 工具类（`bg-glaze-n25`、`text-glaze-n900`、`bg-glaze-sky-100`…），不要写死 Hex 或 `bg-white`。

## Token 与交互示例
