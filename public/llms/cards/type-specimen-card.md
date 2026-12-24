# TypeSpecimenCard

> Type Specimen (S52) — Large letters · typeface name · weights

- Install: `npx shadcn@latest add @glaze/type-specimen-card`
- Import: `import { TypeSpecimenCard } from '@/components/cards/type-specimen-card'`
- Size: `s` — 1 × 1 in the 4-column `<Grid>`, min height 200px
- Domain: media
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/type-specimen-card.json

## Usage

```tsx
import { TypeSpecimenCard } from '@/components/cards/type-specimen-card'

export function Example() {
  return (
    <TypeSpecimenCard
      name="IBM Plex Sans"
      defaultWeight={600}
      weights={[
        { value: 400, label: 'Regular' },
        { value: 500, label: 'Medium' },
        { value: 600, label: 'Semibold' },
        { value: 700, label: 'Bold' },
      ]}
    />
  )
}
```

## Props

### TypeSpecimenCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Typeface name |
| `fontFamily?` | `string` | — | CSS font-family; inherits the page font when omitted |
| `sample?` | `string` | `'Ag'` | Letters shown large |
| `weights` | `FontWeightOption[]` | — | Font weights offered as buttons under the sample |
| `defaultWeight?` | `number` | — | Weight shown at first |

### Types

**`FontWeightOption`**

| Field | Type | Required |
| --- | --- | --- |
| `value` | `number` | Yes |
| `label` | `string` | Yes |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
