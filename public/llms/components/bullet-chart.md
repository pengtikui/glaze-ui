# BulletChart

> Bullet chart with three qualitative ranges and a target marker for SLOs and quotas.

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

- Compact single-row KPI tracking showing actual value, target benchmark line, and threshold bands together

| Alternative | When to Choose It Instead |
| --- | --- |
| [Meter](/llms/components/meter.md) | Simple single utilization bar without target markers or background bands |
| [RadialChart](/llms/components/radial-chart.md) | Standalone large gauge visual occupying its own tile |

## Keyboard & Reduced Motion

- **Reduced Motion**: Automatically disables transitions and pulse animations when reduced motion is enabled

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
  /** Current actual value */
  value: number
  /** Target value (rendered as a vertical tick) */
  target?: number
  /** Scale maximum, defaults to max(ranges, value, target) */
  max?: number
  /** Thresholds of the three background bands [low, mid, high], e.g. [60, 85, 100] */
  ranges?: readonly [number, number, number]
  /** Unit or suffix, e.g. "%" / "ms" */
  unit?: string
  hue?: Hue
  /** Subtitle or extra note */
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
              {/* Three background bands */}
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

              {/* Progress track with equal padding on all sides */}
              <div className="relative h-full w-full">
                <span
                  className="block h-full rounded-full transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: toPct(item.value),
                    backgroundColor: palette[500],
                  }}
                />

                {/* Target tick */}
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
