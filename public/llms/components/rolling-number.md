# RollingNumber

> Tabular numeric display that smoothly animates value transitions.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/rolling-number
```

- **Registry JSON**: `/r/rolling-number.json`
- **Import Path**: `@/components/ui/rolling-number`
- **Exports**: `RollingNumber`
- **NPM Dependencies**: `cn`, `motion`
- **Registry Dependencies**: `@glaze/tokens`

## When to Use & Alternatives

- Smooth rolling digit transitions for live dashboards, prices, counters, and KPI values
- Infers decimal precision automatically with tabular numerals to avoid jitter

| Alternative | When to Choose It Instead |
| --- | --- |
| [CountBadge](/llms/components/count-badge.md) | Small static numeric badges next to nav items or tabs |

## Keyboard & Reduced Motion

- **Reduced Motion**: Jumps directly to the target value without interpolation when useReducedMotion is active

## API Reference

### RollingNumber

Extends: `Omit<React.ComponentProps<'span'>, 'children' | 'prefix'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Value to display; rolls smoothly when it changes |
| `format?` | `Intl.NumberFormatOptions` | — | Intl.NumberFormat options |
| `locale?` | `string` | `'zh-CN'` | Locale, defaults to zh-CN |
| `prefix?` | `React.ReactNode` | — | Value prefix, e.g. ¥, + |
| `suffix?` | `React.ReactNode` | — | Value suffix, e.g. %, ms |
| `colorByTrend?` | `boolean` | `false` | Colors by trend direction (red-up/green-down via TREND_HUES) |
| `animateOnMount?` | `boolean` | `false` | Rolls from 0 to the target value on first mount |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-trend` | Direction of change (up | down | flat) |

## Source Code

```tsx
import * as React from 'react'
import { useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { cn } from 'cn'
import { TREND_HUES } from '@/lib/tokens'

export type RollingNumberTrend = 'up' | 'down' | 'flat'

export interface RollingNumberProps
  extends Omit<React.ComponentProps<'span'>, 'children' | 'prefix'> {
  /** Value to display; rolls smoothly when it changes */
  value: number
  /** Intl.NumberFormat options */
  format?: Intl.NumberFormatOptions
  /** Locale, defaults to zh-CN */
  locale?: string
  /** Value prefix, e.g. ¥, + */
  prefix?: React.ReactNode
  /** Value suffix, e.g. %, ms */
  suffix?: React.ReactNode
  /** Colors by trend direction (red-up/green-down via TREND_HUES) */
  colorByTrend?: boolean
  /** Rolls from 0 to the target value on first mount */
  animateOnMount?: boolean
}

export function RollingNumber({
  value,
  format,
  locale = 'zh-CN',
  prefix,
  suffix,
  colorByTrend = false,
  animateOnMount = false,
  className,
  style,
  ...props
}: RollingNumberProps) {
  const reducedMotion = useReducedMotion()
  const numberRef = React.useRef<HTMLSpanElement>(null)
  const prevValueRef = React.useRef(value)
  const [trend, setTrend] = React.useState<RollingNumberTrend>('flat')

  const inferredDecimals = React.useMemo(() => {
    if (Number.isInteger(value)) return 0
    return String(value).split('.')[1]?.length ?? 0
  }, [value])

  const formatKey = format ? JSON.stringify(format) : ''
  const formatter = React.useMemo(() => {
    const userOptions = formatKey ? (JSON.parse(formatKey) as Intl.NumberFormatOptions) : undefined
    const options: Intl.NumberFormatOptions = {
      minimumFractionDigits: inferredDecimals,
      maximumFractionDigits: inferredDecimals,
      ...userOptions,
    }
    return new Intl.NumberFormat(locale, options)
  }, [locale, formatKey, inferredDecimals])

  const motionValue = useMotionValue(animateOnMount && !reducedMotion ? 0 : value)
  const spring = useSpring(motionValue, { stiffness: 180, damping: 28, mass: 0.8 })

  React.useEffect(() => {
    const prev = prevValueRef.current
    if (value > prev) setTrend('up')
    else if (value < prev) setTrend('down')
    prevValueRef.current = value

    if (reducedMotion) {
      motionValue.jump(value)
      if (numberRef.current) {
        numberRef.current.textContent = formatter.format(value)
      }
      return
    }
    motionValue.set(value)
  }, [value, reducedMotion, motionValue, formatter])

  React.useEffect(() => {
    if (reducedMotion) return
    const unsubscribe = spring.on('change', (latest) => {
      if (numberRef.current) {
        const clean = Math.abs(latest) < 1e-9 ? 0 : latest
        numberRef.current.textContent = formatter.format(clean)
      }
    })
    return unsubscribe
  }, [spring, formatter, reducedMotion])

  const trendColor =
    colorByTrend && trend !== 'flat'
      ? (trend === 'up' ? TREND_HUES.up : TREND_HUES.down)[700]
      : undefined

  return (
    <span
      data-slot="rolling-number"
      data-trend={trend}
      className={cn('inline-flex items-baseline tabular-nums', className)}
      style={trendColor ? { color: trendColor, ...style } : style}
      {...props}
    >
      {prefix}
      <span ref={numberRef}>{formatter.format(value)}</span>
      {suffix}
    </span>
  )
}
```
