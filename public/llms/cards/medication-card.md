# MedicationCard

> Medication Reminder (S42) — Medicine and dosage · doses of the day · take button

- Install: `npx shadcn@latest add @glaze/medication-card`
- Import: `import { MedicationCard } from '@/components/cards/medication-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/medication-card.json

## Usage

```tsx
import { MedicationCard } from '@/components/cards/medication-card'

export function Example() {
  return (
    <MedicationCard
      tone="mint"
      name="Amoxicillin"
      dosage="500 mg · after meals"
      doses={[{ time: '08:00', taken: true }, { time: '13:00' }, { time: '20:00' }]}
    />
  )
}
```

## Props

### MedicationCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Medicine name |
| `dosage` | `string` | — | Amount and how to take it |
| `doses` | `MedicationDose[]` | — | Doses of the day in order |
| `onTake?` | `(index: number) => void` | — | Called with the index of the dose that was just taken |

### Types

**`MedicationDose`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `time` | `string` | Yes | Time such as `08:00` |
| `taken` | `boolean` | No | — |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
