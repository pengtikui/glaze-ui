# GeoRegionCard

> Regional Distribution (L34) — Region code badges · proportional bars · values and YoY change

- Install: `npx shadcn@latest add @glaze/geo-region-card`
- Import: `import { GeoRegionCard } from '@/components/cards/geo-region-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/geo-region-card.json

## Usage

```tsx
import { GeoRegionCard } from '@/components/cards/geo-region-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <GeoRegionCard
      tone="white"
      title="Requests by region"
      subtitle="Last 24 hours"
      totalValue="4.86"
      unit="M"
      regions={[
        { code: 'VA', name: 'US East · Virginia', value: '1.85M', percent: 38, delta: '+12.4%', deltaStatus: 'normal', hue: 'periwinkle' },
        { code: 'OR', name: 'US West · Oregon', value: '1.26M', percent: 26, delta: '+8.1%', deltaStatus: 'normal', hue: 'sky' },
        { code: 'DE', name: 'Europe · Frankfurt', value: '972K', percent: 20, delta: '+5.6%', deltaStatus: 'normal', hue: 'aqua' },
        { code: 'SG', name: 'Asia · Singapore', value: '486K', percent: 10, delta: '+16.2%', deltaStatus: 'info', hue: 'mint' },
        { code: 'BR', name: 'S. America · São Paulo', value: '294K', percent: 6, delta: '-2.1%', deltaStatus: 'warning', hue: 'peach' },
      ]}
      onSelect={(code) => toast({ title: `Filtered to ${code}`, status: 'info' })}
    />
  )
}
```

## Props

### GeoRegionCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `subtitle?` | `string` | — | Optional subtitle on the right |
| `totalValue` | `string` | — | Summary metric value text |
| `unit?` | `string` | — | Summary metric unit |
| `regions` | `GeoRegionItem[]` | — | Region distribution data |
| `onSelect?` | `(code: string) => void` | — | Called when a region row is clicked |

### Types

**`GeoRegionItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `code` | `string` | Yes | Region code (e.g. `CN`, `US`, `EU`) |
| `name` | `string` | Yes | Region name |
| `value` | `string` | Yes | Region metric value text |
| `percent` | `number` | Yes | Region share percentage (0–100) |
| `delta` | `string` | No | Optional change text (e.g. `+12.4%`) |
| `deltaStatus` | `Status` | No | Semantic status of the change pill |
| `hue` | `Hue` | No | Hue of the region bar and code badge |

## Built from

- UI components: [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
