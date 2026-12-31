# MemberCodeCard

> Membership Barcode (W56) — Brand and level · points · barcode

- Install: `npx shadcn@latest add @glaze/member-code-card`
- Import: `import { MemberCodeCard } from '@/components/cards/member-code-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default)
- Domain: commerce
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/member-code-card.json

## Usage

```tsx
import { MemberCodeCard } from '@/components/cards/member-code-card'

export function Example() {
  return <MemberCodeCard brand="Hillside Coffee" level="Gold member" balance="1,280" memberNo="8820260417356" />
}
```

## Props

### MemberCodeCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brand` | `string` | — | Store or brand name |
| `icon?` | `React.ReactNode` | — | Icon in front of the brand |
| `level?` | `string` | — | Membership level |
| `balanceLabel?` | `string` | `'Points'` | Label of the balance on the right |
| `balance` | `string` | — | Points or balance |
| `memberNo` | `string` | — | Member number in the barcode |

## Built from

- UI components: [barcode](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/barcode.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- npm: `cn`
