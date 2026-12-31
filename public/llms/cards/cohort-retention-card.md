# CohortRetentionCard

> Cohort Retention (F20) — Weekly/monthly cohort retention heatmap table

- Install: `npx shadcn@latest add @glaze/cohort-retention-card`
- Import: `import { CohortRetentionCard } from '@/components/cards/cohort-retention-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px; `f` full width, min height auto (default)
- Domain: charts
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/cohort-retention-card.json

## Usage

```tsx
import { CohortRetentionCard } from '@/components/cards/cohort-retention-card'

export function Example() {
  return (
    <CohortRetentionCard
      tone="white"
      title="Weekly retention"
      subtitle="Teams signed up Oct–Nov 2026"
      hue="periwinkle"
      headers={['W0', 'W1', 'W2', 'W3', 'W4', 'W5']}
      rows={[
        { cohort: 'Oct W3', size: 1240, values: [100, 68, 56, 49, 44, 41] },
        { cohort: 'Oct W4', size: 1385, values: [100, 71, 59, 52, 47, null] },
        { cohort: 'Nov W1', size: 1510, values: [100, 73, 62, 54, null, null] },
        { cohort: 'Nov W2', size: 1620, values: [100, 75, 64, null, null, null] },
        { cohort: 'Nov W3', size: 1740, values: [100, 77, null, null, null, null] },
      ]}
    />
  )
}
```

## Props

### CohortRetentionCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Retention cohorts'` | Card title |
| `subtitle?` | `string` | — | Subtitle (sample range or metric definition) |
| `headers` | `string[]` | — | Period column headers (e.g. ["Week 0", "Week 1", ...]) |
| `rows` | `CohortRetentionRow[]` | — | Cohort retention rows |
| `hue?` | `Hue` | `'accent'` | Heatmap hue |
| `tone?` | `TileTone` | `'white'` | Card background |

### Types

**`CohortRetentionRow`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cohort` | `string` | Yes | Cohort name (e.g. "Week 1 of March") |
| `size` | `number` | Yes | Initial cohort size |
| `values` | `(number \| null)[]` | Yes | Retention rate per period (0–100); pass null for periods not reached yet |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
