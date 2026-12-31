# TransitBoardCard

> Transit Board (T27) — Stop · lines and directions · minutes to arrival · next departure

- Install: `npx shadcn@latest add @glaze/transit-board-card`
- Import: `import { TransitBoardCard } from '@/components/cards/transit-board-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/transit-board-card.json

## Usage

```tsx
import { TransitBoardCard } from '@/components/cards/transit-board-card'

export function Example() {
  return (
    <TransitBoardCard
      stop="Changde Rd & W Beijing Rd"
      subtitle="3 min walk"
      departures={[
        { line: '15', destination: 'Tianyaoqiao Road', minutes: 0, following: 11, hue: 'mint' },
        { line: '21', destination: 'Fisherman’s Wharf', minutes: 4, following: 16, hue: 'sky' },
        { line: '23', destination: 'Dapuqiao', minutes: 7, following: 19, hue: 'peach' },
        { line: '40', destination: 'Railway Station', minutes: 12, hue: 'lilac' },
        { line: '304', destination: 'Jing’an Temple', minutes: 18, hue: 'rose' },
      ]}
    />
  )
}
```

## Props

### TransitBoardCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stop` | `string` | — | Stop name |
| `subtitle?` | `string` | — | Walking distance or stop number |
| `departures` | `TransitDeparture[]` | — | Lines that stop here |

### Types

**`TransitDeparture`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `line` | `string` | Yes | Line number |
| `destination` | `string` | Yes | Last stop in this direction |
| `minutes` | `number` | Yes | Minutes until the next one; 0 means it is arriving |
| `following` | `number` | No | Minutes until the one after it |
| `hue` | `Hue` | No | — |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
