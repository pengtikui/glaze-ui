# DepartureBoardCard

> Departure Board (F23) — Time and flight · destination · gate · remark

- Install: `npx shadcn@latest add @glaze/departure-board-card`
- Import: `import { DepartureBoardCard } from '@/components/cards/departure-board-card'`
- Sizes in the 4-column `<Grid>`: `f` full width, min height auto
- Domain: travel
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/departure-board-card.json

## Usage

```tsx
import { DepartureBoardCard } from '@/components/cards/departure-board-card'

export function Example() {
  return (
    <DepartureBoardCard
      title="Departures"
      time="14:26"
      destinationLength={13}
      departures={[
        { time: '14:40', flight: 'MU5137', destination: 'BOSTON', gate: 'B12', remark: 'Boarding', state: 'boarding' },
        { time: '14:55', flight: 'CZ3524', destination: 'SAN FRANCISCO', gate: 'B07', remark: 'Boards 15:05' },
        { time: '15:10', flight: 'CA1858', destination: 'CHICAGO', gate: 'C21', remark: '40 min late', state: 'delayed' },
        { time: '15:25', flight: 'HO1252', destination: 'SEATTLE', gate: 'A03', remark: 'On time' },
        { time: '15:50', flight: 'MU5722', destination: 'DENVER', gate: 'B04', remark: 'On time' },
      ]}
    />
  )
}
```

## Props

### DepartureBoardCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<CardTileProps<'f'>, 'tone'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Station or terminal |
| `time` | `string` | — | Current time on the board |
| `departures` | `Departure[]` | — | Rows of the board, top to bottom |
| `destinationLength?` | `number` | `9` | Letters per destination; shorter names are padded with empty flaps |

### Types

**`Departure`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `time` | `string` | Yes | — |
| `flight` | `string` | Yes | — |
| `destination` | `string` | Yes | — |
| `gate` | `string` | Yes | — |
| `remark` | `string` | Yes | — |
| `state` | `'normal' \| 'boarding' \| 'delayed'` | No | Remark color |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
