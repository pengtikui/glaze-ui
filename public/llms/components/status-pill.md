# StatusPill

> Pill badge for 5 semantic states: normal, warning, error, info, and disabled.

- Install: `npx shadcn@latest add @glaze/status-pill`
- Import from: `@/components/ui/status-pill`
- Exports: `StatusPill`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/status-pill.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/status-pill-demo.json

## Usage

```tsx
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusPill status="normal">Healthy</StatusPill>
      <StatusPill status="warning">High usage</StatusPill>
      <StatusPill status="error">Node offline</StatusPill>
      <StatusPill status="info">Deploying</StatusPill>
      <StatusPill status="disabled">Disabled</StatusPill>
    </div>
  )
}
```

## Examples

### Tile sizes

```tsx
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <StatusPill size="sm" status="normal">Online</StatusPill>
      <StatusPill size="md" status="normal">Online</StatusPill>
    </div>
  )
}
```

### Dot and default label

showDot={false} hides the dot; omitting label shows the default status text.

```tsx
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusPill status="normal" showDot={false}>SLA 99.99%</StatusPill>
      <StatusPill status="info" showDot={false}>v2.4.0-rc1</StatusPill>
      <StatusPill status="normal" />
    </div>
  )
}
```

## When to Use & Alternatives

- Represent 5 fixed semantic states: normal, warning, error, info, and inactive
- Inline semantic status badge for list rows, table status columns, or card headers

| Alternative | When to Choose It Instead |
| --- | --- |
| [HueTag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md) | Categories, tags, or brand themes without alert/success semantics |
| [StatusDot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md) | Compact spaces where a single dot indicates online or alert state |
| [CountBadge](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/count-badge.md) | Displaying numeric counters or unread counts only |

## API Reference

### StatusPill

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `Status` | — | Status, which sets the color and the default label |
| `showDot?` | `boolean` | `true` | Dot before the text |
| `size?` | `'sm' \| 'md'` | `'md'` | Padding of the pill; sm is narrower |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-status` | Current status (normal | warning | error | info | disabled) |
