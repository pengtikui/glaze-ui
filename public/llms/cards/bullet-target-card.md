# BulletTargetCard

> Target Bullet Chart (W45) — Actual vs target markers across multiple metrics with range bands

- Install: `npx shadcn@latest add @glaze/bullet-target-card`
- Import: `import { BulletTargetCard } from '@/components/cards/bullet-target-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/bullet-target-card.json

## Usage

```tsx
import { BulletTargetCard } from '@/components/cards/bullet-target-card'

export function Example() {
  return (
    <BulletTargetCard
      tone="white"
      title="Quarterly KPIs"
      subtitle="As of Nov 27"
      items={[
        { label: 'New revenue', value: 462, target: 420, max: 550, ranges: [250, 380, 550], unit: 'K', hue: 'periwinkle' },
        { label: 'Net retention', value: 118, target: 115, max: 140, ranges: [90, 110, 140], unit: '%', hue: 'mint' },
        { label: 'First response', value: 84, target: 90, max: 100, ranges: [60, 80, 100], unit: '%', hue: 'peach' },
      ]}
    />
  )
}
```

## Props

### BulletTargetCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `subtitle?` | `string` | — | Subtitle (period or metric definition) |
| `items` | `readonly BulletItem[]` | — | Bullet chart metrics |
| `hue?` | `Hue` | `'accent'` | Default progress bar hue |

## Built from

- UI components: [bullet-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bullet-chart.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
