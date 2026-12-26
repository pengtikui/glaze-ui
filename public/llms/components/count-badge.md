# CountBadge

> Compact badge for displaying numeric counts.

- Install: `npx shadcn@latest add @glaze/count-badge`
- Import from: `@/components/ui/count-badge`
- Exports: `CountBadge`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/count-badge.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/count-badge-demo.json

## Usage

```tsx
import { CountBadge } from '@/components/ui/count-badge'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <CountBadge count={3} hue="coral" />
      <CountBadge count="99+" hue="sky" />
      <CountBadge count={12} hue="ink" />
    </div>
  )
}
```

## Examples

### Dynamic counter

Pass a string like "99+" when capping values above 99.

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { CountBadge } from '@/components/ui/count-badge'

export function Example() {
  const [count, setCount] = React.useState(7)
  return (
    <div className="flex items-center gap-3">
      <CountBadge count={count > 99 ? '99+' : count} hue="coral" />
      <Button size="sm" variant="secondary" onClick={() => setCount((c) => c + 1)}><bdi dir="ltr">+1</bdi></Button>
    </div>
  )
}
```

### In navigation lists

```tsx
import { CountBadge } from '@/components/ui/count-badge'

export function Example() {
  return (
    <div className="flex items-center justify-between rounded-control bg-glaze-n25 px-4 py-2.5">
      <span className="text-sm font-medium">Pending approvals</span>
      <CountBadge count={16} hue="accent" />
    </div>
  )
}
```

## When to Use & Alternatives

- Display unread counts or item totals next to menu items, tabs, or inbox triggers

| Alternative | When to Choose It Instead |
| --- | --- |
| [StatusPill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md) | Text-based status labels rather than bare numbers |
| [RollingNumber](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/rolling-number.md) | Smooth animated transitions for large KPI values |

## API Reference

### CountBadge

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `number \| string` | — | Number or short text in the badge |
| `hue?` | `Hue \| 'ink' \| 'neutral'` | `'coral'` | Color; ink is inverse, neutral is a gray background |
