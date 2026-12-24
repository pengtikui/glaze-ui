# StatusDot

> Indicator dot for online or alert states, with optional pulse animation.

- Install: `npx shadcn@latest add @glaze/status-dot`
- Import from: `@/components/ui/status-dot`
- Exports: `StatusDot`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/status-dot.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/status-dot-demo.json

## Usage

```tsx
import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return <StatusDot status="normal" mode="ripple" size="lg" />
}
```

## Examples

### Animations

```tsx
import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <StatusDot status="normal" mode="static" size="lg" />
      <StatusDot status="normal" mode="ripple" size="lg" />
      <StatusDot status="error" mode="blink" size="lg" />
    </div>
  )
}
```

### Sizes and colors

Use size-* in className to change diameter and text-* to change color.

```tsx
import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <StatusDot status="info" size="sm" />
      <StatusDot status="info" size="md" />
      <StatusDot status="info" size="lg" />
      <StatusDot mode="ripple" className="text-glaze-accent-500 size-3.5" />
    </div>
  )
}
```

## When to Use & Alternatives

- Compact online, alert, or offline indicator next to avatars, nodes, or device names
- Subtle breathing pulse to signal live activity

| Alternative | When to Choose It Instead |
| --- | --- |
| [StatusPill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md) | When text is needed to state the status explicitly |
| [CountBadge](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/count-badge.md) | When displaying an exact numeric count |

## Keyboard & Reduced Motion

- **Reduced Motion**: Stops the breathing pulse animation when reduced motion is enabled

## API Reference

### StatusDot

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `Status` | `'normal'` | Status that sets the color of the dot |
| `mode?` | `'static' \| 'ripple' \| 'blink'` | `'static'` | Animation: static, ripple spreads outward, blink |
| `size?` | `'sm' \| 'md' \| 'lg'` | — | Diameter: sm 7px, md 9px, lg 12px; 8px when omitted |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-status` | Current status (normal | warning | error | info | disabled) |
