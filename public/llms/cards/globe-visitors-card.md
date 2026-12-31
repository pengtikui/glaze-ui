# GlobeVisitorsCard

> Live Visitors (L35) — People online · list of cities · draggable globe

- Install: `npx shadcn@latest add @glaze/globe-visitors-card`
- Import: `import { GlobeVisitorsCard } from '@/components/cards/globe-visitors-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/globe-visitors-card.json

## Usage

```tsx
import { GlobeVisitorsCard } from '@/components/cards/globe-visitors-card'

export function Example() {
  return (
    <GlobeVisitorsCard
      total={2846}
      places={[
        { id: 'new-york', name: 'New York', location: [40.71, -74.01], visitors: 1204 },
        { id: 'singapore', name: 'Singapore', location: [1.35, 103.82], visitors: 486 },
        { id: 'tokyo', name: 'Tokyo', location: [35.68, 139.69], visitors: 352 },
        { id: 'berlin', name: 'Berlin', location: [52.52, 13.4], visitors: 218 },
        { id: 'san-francisco', name: 'San Francisco', location: [37.77, -122.42], visitors: 164 },
      ]}
    />
  )
}
```

## Props

### GlobeVisitorsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Live visitors'` | Card title |
| `total?` | `number` | — | People online now; the sum of every place by default |
| `places` | `GlobeVisitorsPlace[]` | — | Where people are. The globe turns to the one that is picked |
| `onPlaceChange?` | `(id: string \| null) => void` | — | Called when a place is picked, or with `null` when it is let go |

### Types

**`GlobeVisitorsPlace`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique place ID |
| `name` | `string` | Yes | City or region name |
| `location` | `GlobeLocation` | Yes | Latitude and longitude |
| `visitors` | `number` | Yes | People online there |

## Built from

- UI components: [globe](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/globe.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `cn`
