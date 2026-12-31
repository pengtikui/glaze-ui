# AccountHealthCard

> Account Health (T42) — Health score · radar chart of the factors · renewal date and amount

- Install: `npx shadcn@latest add @glaze/account-health-card`
- Import: `import { AccountHealthCard } from '@/components/cards/account-health-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: sales
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/account-health-card.json

## Usage

```tsx
import { AccountHealthCard } from '@/components/cards/account-health-card'

export function Example() {
  return (
    <AccountHealthCard
      company="Harbor Dining Group"
      delta={-6}
      factors={[
        { label: 'Usage', score: 86, note: '42 weekly users' },
        { label: 'Tickets', score: 72, note: '2 open' },
        { label: 'Billing', score: 95, note: '9 on time in a row' },
        { label: 'Contact', score: 35, note: '47 days without a call' },
      ]}
      renewal={{ date: 'Dec 8', amount: '$126,000' }}
    />
  )
}
```

## Props

### AccountHealthCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `company` | `string` | — | Customer name |
| `factors` | `AccountHealthFactor[]` | — | What the score is made of; the health score is their average |
| `delta?` | `number` | — | Change of the score since last month |
| `renewal` | `{ date: string; amount: string }` | — | Next renewal |

### Types

**`AccountHealthFactor`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | Yes | — |
| `score` | `number` | Yes | 0 to 100 |
| `note` | `string` | Yes | The fact behind the score |

## Built from

- UI components: [radar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/radar-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `cn`
