# PhotoAdjustCard

> Photo Adjustments (T24) — Photo preview · exposure, contrast, and saturation · reset

- Install: `npx shadcn@latest add @glaze/photo-adjust-card`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import: `import { PhotoAdjustCard } from '@/components/cards/photo-adjust-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/photo-adjust-card.json

## Usage

```tsx
import { PhotoAdjustCard } from '@/components/cards/photo-adjust-card'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return <PhotoAdjustCard src={SCENES.lake} alt="Sailboat on a lake" defaultAdjustments={{ exposure: 12, saturation: 24 }} />
}
```

## Props

### PhotoAdjustCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Adjust photo'` | Card title |
| `src` | `string` | — | Photo URL |
| `alt` | `string` | — | Describes the photo |
| `defaultAdjustments?` | `Partial<PhotoAdjustments>` | — | Initial adjustments; 0 keeps the photo as it is |
| `onAdjustmentsChange?` | `(adjustments: PhotoAdjustments) => void` | — | Called while a value changes |

### Types

**`PhotoAdjustments`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `exposure` | `number` | Yes | Brightness, -100 to 100 |
| `contrast` | `number` | Yes | Contrast, -100 to 100 |
| `saturation` | `number` | Yes | Color strength, -100 to 100 |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [scrub-slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scrub-slider.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
