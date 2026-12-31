# DistributionBarCard

> Distribution Bar (W9) — Stacked proportional color bar · horizontal legend or vertical breakdown

- Install: `npx shadcn@latest add @glaze/distribution-bar-card`
- Import: `import { DistributionBarCard } from '@/components/cards/distribution-bar-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/distribution-bar-card.json

## Usage

```tsx
import { DistributionBarCard } from '@/components/cards/distribution-bar-card'

export function Example() {
  return (
    <DistributionBarCard
      tone="white"
      title="Disk usage"
      summary="11.4 TB used"
      segments={[
        { name: 'Media', percent: 46, color: 'var(--glaze-lilac-500)' },
        { name: 'Photo backup', percent: 28, color: 'var(--glaze-rose-500)' },
        { name: 'Container images', percent: 16, color: 'var(--glaze-sky-500)' },
        { name: 'Other', percent: 10, color: 'var(--glaze-n100)' },
      ]}
    />
  )
}
```

## Props

### DistributionBarCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `summary?` | `string` | — | Summary text on the right (compact grid layout) |
| `total?` | `string \| number` | — | Headline summary number (e.g. `¥1.28M` / `256`) |
| `unit?` | `string` | — | Summary unit |
| `delta?` | `string` | — | Period-over-period or change pill |
| `deltaStatus?` | `Status` | `'normal'` | Semantic status of the change pill |
| `segments` | `DistributionSegment[]` | — | Share segments, the legend lists the first four in `s`, two when `total` is set |
| `layout?` | `'grid' \| 'list'` | — | Detail layout: grid (columns side by side) / list (stacked rows, recommended at L/F size) |
| `footnote?` | `string` | — | Footnote, not shown in `s` |

### Types

**`DistributionSegment`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Segment name |
| `percent` | `number` | Yes | Share percentage (0–100) |
| `hue` | `Hue` | No | Segment hue (recommended) |
| `color` | `string` | No | Custom CSS variable color, kept for compatibility |
| `amount` | `string` | No | Optional display value (e.g. `¥482K` / `48 GB`) |
| `detail` | `string` | No | Optional secondary text, not shown in `s` and `t` |

## Built from

- UI components: [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
