# HeatmapChart (热力图)

> 二维网格密度与活跃度热力图，带单元格提示。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/heatmap-chart
```

- **Registry JSON**: `/r/heatmap-chart.json`
- **Import Path**: `@/components/ui/heatmap-chart`
- **Exports**: `HeatmapChart`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`, `@glaze/tooltip`

## When to Use & Alternatives

- 活跃日历、时段负载矩阵或相关性矩阵，用颜色深浅直观暴露高峰与低谷

| Alternative | When to Choose It Instead |
| --- | --- |
| [ScatterChart (散点图)](/llms/components/scatter-chart.md) | 横纵轴为连续实数坐标而非离散格子 |
| [BarChart (柱状图)](/llms/components/bar-chart.md) | 只需对比一维分类大小 |

## Keyboard & Reduced Motion

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### HeatmapChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `values` | `readonly number[]` | — | 扁平化的强度数组（长度 = rows * cols），取值 0..4 或任意正数 |
| `rows?` | `number` | `7` | 行数 |
| `columns?` | `number` | `24` | 列数 |
| `rowLabels?` | `readonly string[]` | — | 行标签（展示在左侧，如周一..周日） |
| `axisLabels?` | `readonly string[]` | — | 列刻度标签（展示在底部，如 00 时..23 时） |
| `hue?` | `Hue` | — | 单色色系；不传时使用 DATAVIZ_PALETTES.heatmapLevels |
| `tone?` | `TileTone` | — | 配色跟随的卡片主题 |
| `showLegend?` | `boolean` | `false` | 显示右上角少/多图例 |
| `cellTooltip?` | `(cell: { row: number; col: number; value: number; level: number }) => React.ReactNode` | — | 自定义单元格悬停提示 |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-level` | 单元格强度档位（0..4） |

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { useChartTheme } from '@/components/ui/chart'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { alpha, DATAVIZ_PALETTES, HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'

export interface HeatmapChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** 扁平化的强度数组（长度 = rows * cols），取值 0..4 或任意正数 */
  values: readonly number[]
  /** 行数 */
  rows?: number
  /** 列数 */
  columns?: number
  /** 行标签（展示在左侧，如周一..周日） */
  rowLabels?: readonly string[]
  /** 列刻度标签（展示在底部，如 00 时..23 时） */
  axisLabels?: readonly string[]
  /** 单色色系；不传时使用 DATAVIZ_PALETTES.heatmapLevels */
  hue?: Hue
  /** 配色跟随的卡片主题 */
  tone?: TileTone
  /** 显示右上角少/多图例 */
  showLegend?: boolean
  /** 自定义单元格悬停提示 */
  cellTooltip?: (cell: { row: number; col: number; value: number; level: number }) => React.ReactNode
}

function resolveLevels(hue: Hue | undefined, isDark: boolean): readonly string[] {
  if (!hue) return DATAVIZ_PALETTES.heatmapLevels
  const p = HUE_PALETTES[hue]
  return [
    isDark ? alpha('var(--glaze-n0)', 10) : 'var(--glaze-n50)',
    p[100],
    p[300],
    p[500],
    p[700],
  ]
}

export function HeatmapChart({
  values,
  rows = 7,
  columns = 24,
  rowLabels,
  axisLabels,
  hue,
  tone,
  showLegend = false,
  cellTooltip,
  className,
  ...props
}: HeatmapChartProps) {
  const theme = useChartTheme(tone)
  const levels = React.useMemo(() => resolveLevels(hue, theme.isDark), [hue, theme.isDark])
  const maxVal = React.useMemo(() => Math.max(4, ...values, 1), [values])
  const total = rows * columns

  const toLevel = (v: number) => {
    if (v <= 0) return 0
    if (maxVal <= 4) return Math.min(4, Math.round(v))
    return Math.min(4, Math.max(1, Math.ceil((v / maxVal) * 4)))
  }

  return (
    <div
      data-slot="heatmap-chart"
      className={cn('mx-auto flex w-full flex-col gap-2', className)}
      {...props}
    >
      {showLegend && (
        <div className="flex items-center justify-end gap-1 text-[12px]" style={{ color: theme.axisColor }}>
          <span>少</span>
          {levels.map((color, idx) => (
            <span
              key={idx}
              className="h-2.5 w-2.5 rounded-[3px]"
              style={{ backgroundColor: color }}
            />
          ))}
          <span>多</span>
        </div>
      )}

      <div className="flex min-h-0 flex-1 items-stretch gap-2">
        {rowLabels && rowLabels.length > 0 && (
          <div
            className="grid shrink-0 gap-0.75 text-[11px]"
            style={{
              gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
              color: theme.axisColor,
            }}
          >
            {rowLabels.slice(0, rows).map((label, r) => (
              <span key={r} className="flex items-center leading-none">
                {label}
              </span>
            ))}
          </div>
        )}

        <div
          className="grid min-h-24 flex-1 gap-0.75"
          style={{
            gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
          }}
        >
          {values.slice(0, total).map((val, idx) => {
            const row = Math.floor(idx / columns)
            const col = idx % columns
            const level = toLevel(val)
            const tip = cellTooltip
              ? cellTooltip({ row, col, value: val, level })
              : `${rowLabels?.[row] ?? `第 ${row + 1} 行`} · 列 ${col + 1} · ${val}`
            return (
              <Tooltip key={idx}>
                <TooltipTrigger
                  render={
                    <span
                      data-slot="heatmap-cell"
                      data-level={level}
                      className="rounded-[3px] transition-opacity hover:opacity-80"
                      style={{ backgroundColor: levels[level] ?? levels[0] }}
                    />
                  }
                />
                <TooltipContent>{tip}</TooltipContent>
              </Tooltip>
            )
          })}
        </div>
      </div>

      {axisLabels && axisLabels.length > 0 && (
        <div
          className={cn('flex justify-between text-[12px]', rowLabels && 'pl-9')}
          style={{ color: theme.axisColor }}
        >
          {axisLabels.map((label, i) => (
            <span key={i}>{label}</span>
          ))}
        </div>
      )}
    </div>
  )
}
```
