# SplitCompareCard

> Split Compare (F16) — Side-by-side canary configuration and metric comparison with draggable divider

- Install: `npx shadcn@latest add @glaze/split-compare-card`
- Import: `import { SplitCompareCard } from '@/components/cards/split-compare-card'`
- Size: `f` — full width in the 4-column `<Grid>`, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/split-compare-card.json

## Usage

```tsx
import { SplitCompareCard } from '@/components/cards/split-compare-card'

export function Example() {
  return (
    <SplitCompareCard
      tone="white"
      left={{
        badge: 'Stable v4.11',
        badgeHue: 'sky',
        title: 'Main cluster',
        status: 'normal',
        statusLabel: '90% traffic',
        metrics: [
          { label: 'P99 latency', value: '24ms' },
          { label: 'Error rate', value: '0.02%' },
          { label: 'CPU avg', value: '52%' },
        ],
        snippet: 'protocol: http2\npool_size: 128\nkeepalive: 30s',
      }}
      right={{
        badge: 'Canary v4.12',
        badgeHue: 'mint',
        title: 'Canary cluster',
        status: 'normal',
        statusLabel: '10% traffic',
        metrics: [
          { label: 'P99 latency', value: '18ms' },
          { label: 'Error rate', value: '0.00%' },
          { label: 'CPU avg', value: '41%' },
        ],
        snippet: 'protocol: http3-quic\npool_size: 256\nkeepalive: 60s',
      }}
    />
  )
}
```

## Props

### SplitCompareCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Compare versions'` | Heading of the card |
| `subtitle?` | `string` | — | Note opposite the heading; omit to hide it |
| `left` | `SplitComparePane` | — | Content of the left pane |
| `right` | `SplitComparePane` | — | Content of the right pane |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`SplitComparePane`**

| Field | Type | Required |
| --- | --- | --- |
| `badge` | `string` | Yes |
| `badgeHue` | `Hue` | Yes |
| `title` | `string` | Yes |
| `status` | `Status` | No |
| `statusLabel` | `string` | No |
| `metrics` | `{ label: string; value: string }[]` | Yes |
| `snippet` | `string` | No |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [resizable](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/resizable.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@base-ui/react`, `cn`
