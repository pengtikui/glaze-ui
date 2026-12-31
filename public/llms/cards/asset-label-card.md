# AssetLabelCard

> Asset Label (W76) — Part number · Data Matrix code · fields · warning stripe

- Install: `npx shadcn@latest add @glaze/asset-label-card`
- Import: `import { AssetLabelCard } from '@/components/cards/asset-label-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default)
- Domain: industry
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/asset-label-card.json

## Usage

```tsx
import { AssetLabelCard } from '@/components/cards/asset-label-card'

export function Example() {
  return (
    <AssetLabelCard
      code="PMP-0427-A"
      name="Centrifugal pump · cooling loop 2"
      notice="POWER OFF FIRST"
      fields={[
        { label: 'Power', value: '7.5 kW' },
        { label: 'In service', value: '2025-03' },
        { label: 'Next service', value: '2027-01' },
      ]}
    />
  )
}
```

## Props

### AssetLabelCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | — | Asset or part number, also the content of the code |
| `name` | `string` | — | Name of the asset or part, shown under the code |
| `fields` | `{ label: string; value: string }[]` | — | Short rows printed on the label, the first two in `s` |
| `notice?` | `string` | — | Handling note on the striped edge |

## Built from

- UI components: [matrix-code](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/matrix-code.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
