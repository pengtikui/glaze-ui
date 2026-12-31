# JsonInspectorCard

> JSON Inspector (L29) — Collapsible structured JSON tree · one-click payload copy

- Install: `npx shadcn@latest add @glaze/json-inspector-card`
- Import: `import { JsonInspectorCard } from '@/components/cards/json-inspector-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/json-inspector-card.json

## Usage

```tsx
import { JsonInspectorCard } from '@/components/cards/json-inspector-card'

export function Example() {
  return (
    <JsonInspectorCard
      tone="white"
      title="Order webhook payload"
      subtitle="POST /webhooks/payment · 42ms"
      badge="200 OK"
      rootName="payload"
      defaultExpandDepth={2}
      data={{
        event: 'order.paid',
        orderId: 'ORD-20261127-8841',
        amount: 29800,
        currency: 'USD',
        customer: {
          id: 'cus_92a8f1',
          name: 'Nebula Labs',
          region: 'New York',
        },
        items: [
          { sku: 'pro-seat', qty: 10, price: 2980 },
        ],
        paidAt: '2026-11-27T14:22:08Z',
      }}
    />
  )
}
```

## Props

### JsonInspectorCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `subtitle?` | `string` | — | Subtitle (e.g. endpoint path or response time) |
| `badge?` | `string` | — | Status or format badge in the top-right corner (e.g. 200 OK) |
| `data` | `unknown` | — | Any JSON data to display |
| `rootName?` | `string` | — | Root key name |
| `defaultExpandDepth?` | `number` | `2` | Default expand depth |

## Built from

- UI components: [copy-button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [json-viewer](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/json-viewer.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
