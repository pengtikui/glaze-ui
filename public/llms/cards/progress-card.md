# ProgressCard

> Progress & Quota (S3) — Label · percentage or used/total · linear progress bar · caption

- Install: `npx shadcn@latest add @glaze/progress-card`
- Import: `import { ProgressCard } from '@/components/cards/progress-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/progress-card.json

## Usage

```tsx
import { ProgressCard } from '@/components/cards/progress-card'

export function Example() {
  return <ProgressCard tone="peach" label="Storage used" percent={71} description="11.4 of 16 TB" />
}
```

## Props

### ProgressCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Metric or quota name |
| `percent?` | `number` | — | Progress percentage (0–100); computed automatically when used/total are passed |
| `used?` | `number` | — | Amount used (quota mode) |
| `total?` | `number` | — | Total quota (quota mode) |
| `unit?` | `string` | — | Quota unit (e.g. `times`, `GB`) |
| `description?` | `string` | — | Caption at the bottom (e.g. progress note or reset date) |

## Built from

- UI components: [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
