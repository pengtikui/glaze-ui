# BulletChart (子弹图)

> 带三档区间与目标刻度线的子弹图，适合 SLO 与配额。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/bullet-chart
```

- **Registry JSON**: `/r/bullet-chart.json`
- **Import Path**: `@/components/ui/bullet-chart`
- **Exports**: `BulletChart`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/chart`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- KPI 达成监控：在一行紧凑空间内同时呈现实际值、目标基准线与多段区间阈值

| Alternative | When to Choose It Instead |
| --- | --- |
| [Meter (计量条)](/llms/components/meter.md) | 只需展示单一占用率，无目标线和多段背景区间 |
| [RadialChart (环形进度与仪表盘)](/llms/components/radial-chart.md) | 需要占据独立小卡的大号仪表盘视觉 |

## Keyboard & Reduced Motion

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### BulletChart

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `readonly BulletItem[]` | — | — |
| `hue?` | `Hue` | `'periwinkle'` | — |
| `tone?` | `TileTone` | — | — |

### Supporting Types

#### `BulletItem`

| Property | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `value` | `number` | Yes |
| `target` | `number` | No |
| `max` | `number` | No |
| `ranges` | `readonly [number, number, number]` | No |
| `unit` | `string` | No |
| `hue` | `Hue` | No |
| `subtitle` | `string` | No |

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { useChartTheme } from '@/components/ui/chart'
import { alpha, HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'

export interface BulletItem {
  label: string
  /** 当前实际值 */
  value: number
  /** 目标基准值（渲染竖向刻度线） */
  target?: number
  /** 量程上限，默认取 max(ranges, value, target) */
  max?: number
  /** 三段背景区间阈值 [低, 中, 高]，如 [60, 85, 100] */
  ranges?: readonly [number, number, number]
  /** 单位或后缀，如 "%" / "ms" */
  unit?: string
  hue?: Hue
  /** 副标题或补充说明 */
  subtitle?: string
}

export interface BulletChartProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  items: readonly BulletItem[]
  hue?: Hue
  tone?: TileTone
}

export function BulletChart({
  items,
  hue = 'periwinkle',
  tone,
  className,
  ...props
}: BulletChartProps) {
  const theme = useChartTheme(tone)

  return (
    <div
      data-slot="bullet-chart"
      className={cn('mx-auto flex w-full flex-col gap-3.5', className)}
      {...props}
    >
      {items.map((item) => {
        const itemHue = item.hue ?? hue
        const palette = HUE_PALETTES[itemHue]
        const rangeMax = item.ranges ? item.ranges[2] : 0
        const max = Math.max(item.max ?? 0, rangeMax, item.value, item.target ?? 0, 1)
        const toPct = (v: number) => `${Math.max(0, Math.min(100, (v / max) * 100))}%`
        const ranges = item.ranges ?? [max * 0.5, max * 0.8, max]

        return (
          <div key={item.label} data-slot="bullet-item" className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <div className="flex min-w-0 items-baseline gap-2">
                <span className="truncate text-[13px] font-semibold" style={{ color: theme.tile.ink }}>
                  {item.label}
                </span>
                {item.subtitle && (
                  <span className="truncate text-[12px]" style={{ color: theme.axisColor }}>
                    {item.subtitle}
                  </span>
                )}
              </div>
              <div className="flex shrink-0 items-baseline gap-2 font-glaze-mono text-[12px] tabular-nums">
                <span className="font-bold" style={{ color: theme.tile.ink }}>
                  {item.value.toLocaleString()}
                  {item.unit ?? ''}
                </span>
                {item.target !== undefined && (
                  <span style={{ color: theme.axisColor }}>
                    目标 {item.target.toLocaleString()}
                    {item.unit ?? ''}
                  </span>
                )}
              </div>
            </div>

            <div className="relative h-5 w-full overflow-hidden rounded-full p-[3px]">
              {/* 三档背景区间 */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0"
                style={{
                  width: toPct(ranges[2]),
                  backgroundColor: theme.isDark ? alpha(theme.tile.ink, 10) : 'var(--glaze-n50)',
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0"
                style={{
                  width: toPct(ranges[1]),
                  backgroundColor: theme.isDark ? alpha(theme.tile.ink, 16) : 'var(--glaze-n100)',
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0"
                style={{
                  width: toPct(ranges[0]),
                  backgroundColor: theme.isDark ? alpha(theme.tile.ink, 22) : 'var(--glaze-n150)',
                }}
              />

              {/* 四周对称内边距的进度轨，保证上下左右留白完全一致 */}
              <div className="relative h-full w-full">
                <span
                  className="block h-full rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: toPct(item.value),
                    backgroundColor: palette[500],
                  }}
                />

                {/* 目标基准刻度线 */}
                {item.target !== undefined && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-0.5 -bottom-0.5 w-[2.5px] -translate-x-1/2 rounded-full"
                    style={{
                      left: toPct(item.target),
                      backgroundColor: theme.tile.ink,
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
```
