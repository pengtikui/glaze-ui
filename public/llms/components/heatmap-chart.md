# HeatmapChart

> 2D grid density and activity heatmap with cell tooltips.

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

- Activity calendars, time-slot load matrices, or correlation matrices highlighting peaks and troughs by color intensity

| Alternative | When to Choose It Instead |
| --- | --- |
| [ScatterChart](/llms/components/scatter-chart.md) | Continuous numeric X/Y coordinates instead of discrete cells |
| [BarChart](/llms/components/bar-chart.md) | Comparing a single dimension of categories |

## Keyboard & Reduced Motion

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

## API Reference

### HeatmapChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `values` | `readonly number[]` | — | Flattened intensity array (length = rows * cols), values 0..4 or any positive number |
| `rows?` | `number` | `7` | Number of rows |
| `columns?` | `number` | `24` | Number of columns |
| `rowLabels?` | `readonly string[]` | — | Row labels (shown on the left, e.g. Mon..Sun) |
| `axisLabels?` | `readonly string[]` | — | Column tick labels (shown at the bottom, e.g. 00:00..23:00) |
| `hue?` | `Hue` | — | Single hue; uses DATAVIZ_PALETTES.heatmapLevels when omitted |
| `tone?` | `TileTone` | — | Card theme the colors follow |
| `showLegend?` | `boolean` | `false` | Shows the less/more legend in the top-right corner |
| `cellTooltip?` | `(cell: { row: number; col: number; value: number; level: number }) => React.ReactNode` | — | Custom cell hover tooltip |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-level` | Cell intensity level (0..4) |

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { useChartTheme } from '@/components/ui/chart'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { alpha, DATAVIZ_PALETTES, HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'

export interface HeatmapChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Flattened intensity array (length = rows * cols), values 0..4 or any positive number */
  values: readonly number[]
  /** Number of rows */
  rows?: number
  /** Number of columns */
  columns?: number
  /** Row labels (shown on the left, e.g. Mon..Sun) */
  rowLabels?: readonly string[]
  /** Column tick labels (shown at the bottom, e.g. 00:00..23:00) */
  axisLabels?: readonly string[]
  /** Single hue; uses DATAVIZ_PALETTES.heatmapLevels when omitted */
  hue?: Hue
  /** Card theme the colors follow */
  tone?: TileTone
  /** Shows the less/more legend in the top-right corner */
  showLegend?: boolean
  /** Custom cell hover tooltip */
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
