# FloorPlanSensorCard

> Room Sensors (L9) — 4-room temperature, humidity, and lighting status

- Install: `npx shadcn@latest add @glaze/floor-plan-sensor-card`
- Import: `import { FloorPlanSensorCard } from '@/components/cards/floor-plan-sensor-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/floor-plan-sensor-card.json

## Usage

```tsx
import { FloorPlanSensorCard } from '@/components/cards/floor-plan-sensor-card'

export function Example() {
  return (
    <FloorPlanSensorCard
      tone="aqua"
      title="Home sensors"
      rooms={[
        { name: 'Living room', temp: '23.4°', humidity: '52%', lightOn: true, hue: 'peach' },
        { name: 'Bedroom', temp: '22.0°', humidity: '54%', lightOn: false, hue: 'lilac' },
        { name: 'Study', temp: '24.1°', humidity: '48%', lightOn: true, hue: 'sky' },
        { name: 'Kitchen', temp: '25.0°', humidity: '58%', lightOn: false, hue: 'mint' },
      ]}
    />
  )
}
```

## Props

### FloorPlanSensorCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `rooms` | `{ name: string; temp: string; humidity: string; lightOn: boolean; hue: Hue }[]` | — | Rooms with their readings and light state; only the first 4 are shown |
| `tone?` | `TileTone` | `'aqua'` | Card background |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
