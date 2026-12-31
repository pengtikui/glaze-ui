---
title: 栅格
navLabel: 栅格
description: 4 列紧凑栅格、响应式断点、5 档卡片尺寸与排布规则。
section: foundations
order: 6
interactiveWidget: foundations-grid
---

## 4 列紧凑栅格

`<Grid>`（`.glaze-grid`）是卡片页面的基础网格：桌面 4 列，行列间隙统一 `16px`，开启 `grid-auto-flow: row dense`。

- 内容区宽 `1200px` 时，单列宽 `288px`，两列宽 `592px`（含 `16px` 间隙）。
- 开启 `row dense` 后，后方较小的卡片会自动补进前面的空位，减少空白洞。

## 响应式断点

| 视口 | 宽度范围 | 列数 | 卡片表现 |
| --- | --- | --- | --- |
| 桌面 | `>= 1024px` | `4` 列 | 完整支持 `S / W / T / L / F` |
| 平板 | `640px – 1023px` | `2` 列 | `W`、`L`、`F` 占满整行，`S`、`T` 占半行 |
| 手机 | `< 640px` | `1` 列 | 全部转为单列堆叠，跨列与跨行自动取消，最小行高 `160px` |

需要在预览或窄容器里强制固定列数时，给 `<Grid>` 加 `glaze-grid-cols-2` 或 `glaze-grid-cols-1`。

## 5 档卡片尺寸

`<Tile size="…">` 提供 5 档尺寸，卡片目录里的编号首字母（`S / W / T / L / F`）与之一一对应：

| 尺寸 | 类名 | 桌面占比 | 最小高度 | 适用内容 |
| --- | --- | --- | --- | --- |
| `s` | `glaze-size-s` | `1 × 1` | `200px` | 单个核心指标、状态、快捷开关 |
| `w` | `glaze-size-w` | `2 × 1` | `200px` | 迷你趋势图、多指标对比、进度条 |
| `t` | `glaze-size-t` | `1 × 2` | `416px` | 榜单、最近动态、时间线、垂直列表 |
| `l` | `glaze-size-l` | `2 × 2` | `416px` | 大图表、日历、地图、复合统计 |
| `f` | `glaze-size-f` | `4 × 自适应` | `auto` | 数据表格、筛选工具栏、拓扑图、宽图表 |

`t` 和 `l` 的最小高度 `416px` 正好等于两行 `200px` 加上中间 `16px` 间隙，与相邻两张 `s` 或 `w` 卡片底部齐平。

每张卡片只接受适合它的几种尺寸，传其他值类型检查会报错。`f` 放在 `<Grid>` 以外时占满父容器，没有最小高度。

## 排布规则

- **先定主卡，再配小卡**：每屏先放 1–2 张 `l` 或 `w` 主卡，再用 `s` 或 `t` 补齐 4 列。
- **按内容定高**：行高随内容增长（`grid-auto-rows: auto`）。同一行出现明显高低差时，给矮卡补内容或调整尺寸，不把内容拉到上下两端留空。
- **宽内容直接用 `f`**：列数超过 4 列的数据表格或宽画布不要硬塞进 `l` 卡，直接占满 4 列。
- **悬停微抬**：只有整卡可点击时才传 `interactive` 或 `href`；静态展示卡片不加悬停位移。

## 代码用法

```tsx
import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function OverviewGrid() {
  return (
    <Grid>
      <Tile size="l" tone="accent">主图表</Tile>
      <Tile size="t" tone="white">动态列表</Tile>
      <Tile size="s" tone="ink">在线节点</Tile>
      <Tile size="s" tone="white">平均延迟</Tile>
      <Tile size="f" tone="white">明细表格</Tile>
    </Grid>
  )
}
```
