# LabResultsCard

> Lab Results (T48) — Tests and values · position in the reference range · high and low

- Install: `npx shadcn@latest add @glaze/lab-results-card`
- Import: `import { LabResultsCard } from '@/components/cards/lab-results-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/lab-results-card.json

## Usage

```tsx
import { LabResultsCard } from '@/components/cards/lab-results-card'

export function Example() {
  return (
    <LabResultsCard
      title="Lipids and glucose"
      takenAt="Oct 12"
      tests={[
        { name: 'Fasting glucose', value: 5.4, unit: 'mmol/L', range: [3.9, 6.1] },
        { name: 'Cholesterol', value: 5.9, unit: 'mmol/L', range: [2.8, 5.2] },
        { name: 'Triglycerides', value: 1.3, unit: 'mmol/L', range: [0.5, 1.7] },
        { name: 'Uric acid', value: 446, unit: 'μmol/L', range: [208, 428] },
        { name: 'Hemoglobin', value: 138, unit: 'g/L', range: [130, 175] },
      ]}
    />
  )
}
```

## Props

### LabResultsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Name of the panel |
| `takenAt?` | `string` | — | When the sample was taken |
| `tests` | `LabResult[]` | — | Tests of the panel; the ones out of range are listed first |

### Types

**`LabResult`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `value` | `number` | Yes | — |
| `unit` | `string` | Yes | — |
| `range` | `[low: number, high: number]` | Yes | Lowest and highest normal value |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
