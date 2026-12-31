# SplitBillCard

> Split Bill (T31) — Total and received · amount per person · payment status · remind button

- Install: `npx shadcn@latest add @glaze/split-bill-card`
- Import: `import { SplitBillCard } from '@/components/cards/split-bill-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/split-bill-card.json

## Usage

```tsx
import { SplitBillCard } from '@/components/cards/split-bill-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <SplitBillCard
      title="Friday dinner"
      subtitle="Oct 16 · Harvest Table"
      people={[
        { name: 'Lena Lin', initials: 'L', amount: 128, paid: true, hue: 'sky' },
        { name: 'Owen Chen', initials: 'O', amount: 128, paid: true, hue: 'mint' },
        { name: 'Sumi Park', initials: 'S', amount: 96, paid: true, hue: 'peach' },
        { name: 'Henry He', initials: 'H', amount: 128, hue: 'lilac' },
        { name: 'May Bai', initials: 'M', amount: 96, hue: 'rose' },
      ]}
      onRemind={(p) => toast({ title: `Reminded ${p.name}`, status: 'normal' })}
    />
  )
}
```

## Props

### SplitBillCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | What was paid for |
| `subtitle?` | `string` | — | Date or place |
| `people` | `SplitBillPerson[]` | — | People sharing the bill, with their amounts and whether they paid |
| `currency?` | `string` | `'$'` | Currency symbol shown before amounts |
| `onRemind?` | `(person: SplitBillPerson) => void` | — | Called when someone is reminded to pay |

### Types

**`SplitBillPerson`**

| Field | Type | Required |
| --- | --- | --- |
| `name` | `string` | Yes |
| `initials` | `string` | Yes |
| `amount` | `number` | Yes |
| `paid` | `boolean` | No |
| `hue` | `Hue` | No |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
