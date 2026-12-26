# RollingNumber

> Tabular numeric display that smoothly animates value transitions.

- Install: `npx shadcn@latest add @glaze/rolling-number`
- Import from: `@/components/ui/rolling-number`
- Exports: `RollingNumber`
- npm dependencies: `cn`, `motion`
- Registry dependencies: `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/rolling-number.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/rolling-number-demo.json

## Usage

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { RollingNumber } from '@/components/ui/rolling-number'

export function Example() {
  const [amount, setAmount] = React.useState(12840)
  return (
    <div className="flex flex-col items-center gap-4">
      <RollingNumber value={amount} prefix="$" className="font-glaze-display text-4xl font-bold" />
      <Button size="sm" variant="secondary" onClick={() => setAmount((v) => v + 2400)}>
        <bdi dir="ltr">+2,400</bdi>
      </Button>
    </div>
  )
}
```

## Examples

### Decimals and trend colors

Control decimals with format and automatically apply trend colors with colorByTrend.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { RollingNumber } from '@/components/ui/rolling-number'

export function Example() {
  const [rate, setRate] = React.useState(99.82)
  return (
    <div className="flex items-center gap-4">
      <RollingNumber
        value={rate}
        suffix="%"
        colorByTrend
        format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
        className="font-glaze-display text-3xl font-bold"
      />
      <Button size="sm" variant="secondary" onClick={() => setRate((v) => Number((v + 0.12).toFixed(2)))}>
        <bdi dir="ltr">+0.12%</bdi>
      </Button>
      <Button size="sm" variant="secondary" onClick={() => setRate((v) => Number((v - 0.18).toFixed(2)))}>
        <bdi dir="ltr">-0.18%</bdi>
      </Button>
    </div>
  )
}
```

### Mount animation and locale

animateOnMount rolls from 0 on initial mount; locale configures grouping and currency formatting.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { RollingNumber } from '@/components/ui/rolling-number'

export function Example() {
  const [runKey, setRunKey] = React.useState(0)
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-baseline gap-8">
        <RollingNumber key={`cn-${runKey}`} value={48290} animateOnMount prefix="¥" />
        <RollingNumber
          key={`us-${runKey}`}
          value={1248500}
          animateOnMount
          locale="en-US"
          format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
        />
        <RollingNumber
          key={`de-${runKey}`}
          value={3640.5}
          animateOnMount
          locale="de-DE"
          format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
          suffix=" €"
        />
      </div>
      <Button size="sm" variant="secondary" onClick={() => setRunKey((k) => k + 1)}>
        Replay animation
      </Button>
    </div>
  )
}
```

## When to Use & Alternatives

- Smooth rolling digit transitions for live dashboards, prices, counters, and KPI values
- Infers decimal precision automatically with tabular numerals to avoid jitter

| Alternative | When to Choose It Instead |
| --- | --- |
| [CountBadge](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/count-badge.md) | Small static numeric badges next to nav items or tabs |

## Keyboard & Reduced Motion

- **Reduced Motion**: Jumps straight to the target value when the system asks for reduced motion

## API Reference

### RollingNumber

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span). Narrowed as `Omit<React.ComponentProps<'span'>, 'children' \| 'prefix'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Value to display; rolls smoothly when it changes |
| `format?` | `Intl.NumberFormatOptions` | — | Intl.NumberFormat options |
| `locale?` | `string` | `'en-US'` | Locale, defaults to zh-CN |
| `prefix?` | `React.ReactNode` | — | Value prefix, e.g. ¥, + |
| `suffix?` | `React.ReactNode` | — | Value suffix, e.g. %, ms |
| `colorByTrend?` | `boolean` | `false` | Colors by trend direction (red-up/green-down via TREND_HUES) |
| `animateOnMount?` | `boolean` | `false` | Rolls from 0 to the target value on first mount |

### Types

- `RollingNumberTrend` = `'up' \| 'down' \| 'flat'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-trend` | Direction of change (up | down | flat) |
