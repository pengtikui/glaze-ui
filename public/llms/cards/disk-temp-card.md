# DiskTempCard

> Hardware Temp (S24) — Temperature · vertical thermometer bar · device name

- Install: `npx shadcn@latest add @glaze/disk-temp-card`
- Import: `import { DiskTempCard } from '@/components/cards/disk-temp-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/disk-temp-card.json

## Usage

```tsx
import { DiskTempCard } from '@/components/cards/disk-temp-card'

export function Example() {
  return <DiskTempCard tone="coral" label="SSD temp" tempC={48} maxC={75} device="NVMe 2TB" />
}
```

## Props

### DiskTempCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Caption in the card header |
| `tempC` | `number` | — | Current temperature in degrees Celsius |
| `maxC?` | `number` | `75` | Temperature in degrees Celsius at which the gauge is full |
| `device` | `string` | — | Device name under the temperature |
| `tone?` | `TileTone` | `'coral'` | Card background |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
