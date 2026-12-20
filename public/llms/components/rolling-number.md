# RollingNumber (滚动数字)

> 数值变化时平滑过渡的等宽数字显示。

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

- 实时看板、价格、计数器或 KPI 数值变化时的平滑数字过渡
- 自动按当前值推断小数位数并保持等宽不抖动

| Alternative | When to Choose It Instead |
| --- | --- |
| [CountBadge (数字角标)](/llms/components/count-badge.md) | 导航或标签旁的小号静态角标数 |

## Keyboard & Reduced Motion

- **Reduced Motion**: useReducedMotion 开启时直接跳到目标数值，不做中间帧插值

## API Reference

### RollingNumber

Extends: `Omit<React.ComponentProps<'span'>, 'children' | 'prefix'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | 要展示的数值，变化时平滑滚动过渡 |
| `format?` | `Intl.NumberFormatOptions` | — | Intl.NumberFormat 格式化选项 |
| `locale?` | `string` | `'zh-CN'` | 地区格式，默认 zh-CN |
| `prefix?` | `React.ReactNode` | — | 数值前缀，如 ¥、+ |
| `suffix?` | `React.ReactNode` | — | 数值后缀，如 %、ms |
| `colorByTrend?` | `boolean` | `false` | 按涨跌方向着色（遵循红涨绿跌 TREND_HUES） |
| `animateOnMount?` | `boolean` | `false` | 首次挂载时从 0 滚动到目标值 |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-trend` | 变化方向（up | down | flat） |

## Source Code

```tsx
import * as React from 'react'
import { useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { cn } from 'cn'
import { TREND_HUES } from '@/lib/tokens'

export type RollingNumberTrend = 'up' | 'down' | 'flat'

export interface RollingNumberProps
  extends Omit<React.ComponentProps<'span'>, 'children' | 'prefix'> {
  /** 要展示的数值，变化时平滑滚动过渡 */
  value: number
  /** Intl.NumberFormat 格式化选项 */
  format?: Intl.NumberFormatOptions
  /** 地区格式，默认 zh-CN */
  locale?: string
  /** 数值前缀，如 ¥、+ */
  prefix?: React.ReactNode
  /** 数值后缀，如 %、ms */
  suffix?: React.ReactNode
  /** 按涨跌方向着色（遵循红涨绿跌 TREND_HUES） */
  colorByTrend?: boolean
  /** 首次挂载时从 0 滚动到目标值 */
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
