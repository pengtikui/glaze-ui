# AssetAllocationCard

> Asset Allocation (L22) — Donut chart with center total · legend rows with weight, value, and delta

- Install: `npx shadcn@latest add @glaze/asset-allocation-card`
- Import: `import { AssetAllocationCard } from '@/components/cards/asset-allocation-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: finance
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/asset-allocation-card.json

## Usage

```tsx
import { AssetAllocationCard } from '@/components/cards/asset-allocation-card'

export function Example() {
  return (
    <AssetAllocationCard
      tone="white"
      title="Asset allocation"
      total="$1.29M"
      totalLabel="Total assets"
      assets={[
        { name: 'US stocks', value: 52.8, amount: '$528.0K', hue: 'periwinkle', delta: '+2.4%' },
        { name: 'Intl stocks', value: 21.36, amount: '$213.6K', hue: 'aqua', delta: '-0.8%' },
        { name: 'ETFs', value: 18.72, amount: '$187.2K', hue: 'sky', delta: '+1.6%' },
        { name: 'Mutual funds', value: 16.4, amount: '$164.0K', hue: 'peach', delta: '+0.5%' },
        { name: 'Bonds', value: 12.86, amount: '$128.6K', hue: 'lilac', delta: '+0.1%' },
        { name: 'Cash', value: 6.5, amount: '$65.0K', hue: 'lemon' },
      ]}
    />
  )
}
```

## Props

### AssetAllocationCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `total` | `string` | — | Pre-formatted total shown in the donut centre, e.g. `1.2864M`. |
| `totalLabel?` | `string` | `'Total assets'` | Caption under the centre total (defaults to the Chinese for "Total assets"). |
| `subtitle?` | `string` | — | Small caption on the right of the header (defaults to "N asset classes" in Chinese). |
| `assets` | `AllocationAsset[]` | — | Asset classes, each an arc of the donut and a legend row |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`AllocationAsset`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `value` | `number` | Yes | Raw weight used for the arc size and the computed percentage. |
| `amount` | `string` | Yes | Pre-formatted market value shown in the legend, e.g. `¥528K`. |
| `hue` | `Hue` | Yes | — |
| `delta` | `string` | No | Optional signed change, e.g. `+2.4%`. A leading `+` / `-` decides the colour. |

## Built from

- UI components: [pie-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/pie-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
