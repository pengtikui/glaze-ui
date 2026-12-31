# RunSplitsCard

> Run Splits (L36) — Distance, time, pace, and heart rate · pace bar per kilometer

- Install: `npx shadcn@latest add @glaze/run-splits-card`
- Import: `import { RunSplitsCard } from '@/components/cards/run-splits-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default)
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/run-splits-card.json

## Usage

```tsx
import { RunSplitsCard } from '@/components/cards/run-splits-card'

export function Example() {
  return (
    <RunSplitsCard
      title="Riverside morning run"
      subtitle="Today 06:32"
      distance={10.02}
      stats={[
        { label: 'Time', value: '52:18' },
        { label: 'Avg pace', value: `5'13"` },
        { label: 'Avg heart rate', value: '152' },
      ]}
      splits={[
        { pace: 332, heartRate: 138 },
        { pace: 324, heartRate: 145 },
        { pace: 318, heartRate: 148 },
        { pace: 316, heartRate: 151 },
        { pace: 312, heartRate: 153 },
        { pace: 315, heartRate: 154 },
        { pace: 320, heartRate: 154 },
        { pace: 308, heartRate: 157 },
        { pace: 302, heartRate: 160 },
        { pace: 291, heartRate: 166 },
      ]}
    />
  )
}
```

## Props

### RunSplitsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Name of the run |
| `subtitle?` | `string` | — | Date and time |
| `distance` | `number` | — | Distance in km |
| `stats` | `{ label: string; value: string }[]` | — | Totals next to the distance, such as time, pace and heart rate |
| `splits` | `RunSplit[]` | — | One entry per kilometer |

### Types

**`RunSplit`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `pace` | `number` | Yes | Pace in seconds per kilometer |
| `heartRate` | `number` | No | — |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- npm: `cn`
