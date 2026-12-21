---
title: 颜色
navLabel: 颜色
description: 强调色、9 组柔彩色、中性色、语义色与图表配色。
section: foundations
order: 1
interactiveWidget: foundations-colors
---

## 基本规则

- 颜色全部用 Token 类（`bg-glaze-*`、`text-glaze-*`、`border-glaze-*`）或 `var(--glaze-*)`。
- 不要写死 `#Hex`、`bg-white`、`text-white` 或 `bg-white/60`，否则暗色模式不会切换。
- 一个页面只用一个主色，其余颜色留给状态和分类。

## 强调色

焦点环、选中态、链接、进度条和图表第一个系列统一读 `accent`。带 `hue` 属性的组件默认 `hue="accent"`。

`accent` 默认指向长春花蓝（`periwinkle`）。换色有两种方式：

1. 用内置预设：加 `glaze-accent-<色>` 类（9 种柔彩色任选其一）。
2. 用自定义品牌色：覆盖 6 个变量。

全站换色写在 `<html>` 上，门户弹出的菜单和对话框才会一起变色。局部换色写在对应容器上即可。

```html
<!-- 切换内置色系 -->
<html class="glaze-accent-aqua">
```

```css
/* 自定义品牌色，需同时写明暗两套 */
:root {
  --glaze-accent-50: #eff6ff;
  --glaze-accent-100: #dbeafe;
  --glaze-accent-300: #93c5fd;
  --glaze-accent-500: #2563eb;
  --glaze-accent-700: #1d4ed8;
  --glaze-accent-900: #1e3a8a;
}

.dark {
  --glaze-accent-50: #131c2e;
  --glaze-accent-100: #1a2944;
  --glaze-accent-300: #2c4a7c;
  --glaze-accent-500: #3b82f6;
  --glaze-accent-700: #93c5fd;
  --glaze-accent-900: #dbeafe;
}
```

## 9 组柔彩色与 6 级深浅

9 组柔彩色是 `sky`、`mint`、`peach`、`lilac`、`rose`、`lemon`、`aqua`、`periwinkle`、`coral`。每组固定 6 级，分工明确：

| 级别 | 用途 | 常见搭配 |
| --- | --- | --- |
| `50` | 轻背景、状态条底色 | `bg-glaze-mint-50` |
| `100` | 柔彩卡片底色、标签底色、图标底托 | `bg-glaze-accent-100` |
| `300` | 边框、较弱的图表填充、深色卡强调色 | `border-glaze-sky-300` |
| `500` | 图表主色、开关滑槽、实色圆点、焦点环 | `ring-glaze-accent-500` |
| `700` | 浅底上的标签、链接、图标前景 | `text-glaze-accent-700` |
| `900` | 浅底上的标题与正文 | `text-glaze-accent-900` |

`100` 底配 `700` 或 `900` 字在浅色与暗色下对比度都成立。实色 `500` 底上的字用 `text-glaze-on-accent`，两种模式都是白色。

## 卡片配色

`<Tile>` 有 15 种 `tone`：`white`、`accent`、9 种柔彩色和 4 种深色（`ink`、`sky-dark`、`lilac-dark`、`aqua-dark`）。

页面按 **70% 白卡 · 20% 强调色卡 · 10% 深色卡** 分配：

- 常规信息放 `tone="white"`。
- 重点指标放 `tone="accent"`。
- 深色卡一页最多放一到两张。
- 其他柔彩色只用于状态和需要区分的类别（标签、日历日程），不用来给每张卡片换底色。

柔彩卡片里的半透明白块用 `glaze-glass-60` 或 `glass(0.6)`，不要写 `bg-white/60`。

## 中性色

13 级中性色负责背景、边框和文字。暗色下深浅自动对调，角色不变：

| 类别 | Token | 用途 |
| --- | --- | --- |
| 背景 | `canvas` | 页面背景 |
| 表面 | `n0`、`n25`、`n50` | 卡片底色、内嵌块与输入框、轨道与次级按钮 |
| 分隔与禁用 | `n100`、`n150`、`n300`、`n400` | 浮层描边、列表分隔线、禁用态、控件描边 |
| 文字 | `n900`、`n800`、`n700`、`n600`、`n500` | 标题与正文、次级正文、标签、说明、占位符 |

页面标题直接用 `text-glaze-n900`，不单独上色。

## 语义色与涨跌色

5 种状态对应固定的色系，通过 `SEMANTIC_TOKENS` 或 `<StatusPill>` 使用：

| 状态 | 对应色系 | 常见场景 |
| --- | --- | --- |
| `normal` | 薄荷 `mint` | 正常、成功、在线 |
| `warning` | 杏桃 `peach` | 注意、临近阈值、待处理 |
| `error` | 珊瑚 `coral` | 异常、失败、中断 |
| `info` | 天蓝 `sky` | 进行中、提示 |
| `disabled` | 中性 `n300` / `n700` | 停用、未开启 |

- 状态标签只在需要被注意到的地方用，一张卡片最多放一个。
- 涨跌、盈亏、买卖和资金流向统一读 `TREND_HUES` 与 `TREND_STATUS`，默认红涨绿跌（`coral` 涨、`mint` 跌）。需要绿涨红跌时，在 `lib/tokens.ts` 里对调两项即可。
- 涨跌幅写成带颜色的文字（如 `+18.4%`），不套标签底色。

## 图表配色

`DATAVIZ_PALETTES` 提供 4 套方案：

| 方案 | 顺序与含义 | 适用场景 |
| --- | --- | --- |
| `series` | 强调色 `500` → 强调色 `700` → 中性 `n400` → 强调色 `300`，第 5 个系列起换色系 | 默认，所有折线、柱状、面积图 |
| `categorical` | 8 种不同色系的 `500` | 互不相关的类别对比（饼图、分组柱图） |
| `sequential` | 强调色 `100` → `900` 5 级 | 单变量强弱、热力图 |
| `diverging` | 珊瑚 `700→300` → 中性 `n50` → 湖水 `300→700` | 正负对比、偏差分布 |

## 代码用法

```tsx
import {
  HUE_PALETTES,
  TILE_THEMES,
  SEMANTIC_TOKENS,
  TREND_HUES,
  DATAVIZ_PALETTES,
  alpha,
  glass,
  HUE_HEX,
} from '@/lib/tokens'
```

- 组件样式里读 `HUE_PALETTES`、`TILE_THEMES` 等导出，它们的值是 `var(--glaze-*)`，切换暗色无需重渲染。
- 做半透明颜色用 `alpha(color, 25)`，不要拼 `${hex}40`。
- 需要给 Canvas 或导出图传字面色值时，读 `HUE_HEX[resolvedTheme]` 或 `NEUTRAL_HEX[resolvedTheme]`。
- 暗色模式细节见 [暗色模式](/zh-CN/docs/foundations/dark-mode)。
