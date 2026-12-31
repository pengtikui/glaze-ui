# BrandColorCard

> Brand Color (S40) — Color sample · contrast ratio · color picker

- Install: `npx shadcn@latest add @glaze/brand-color-card`
- Import: `import { BrandColorCard } from '@/components/cards/brand-color-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/brand-color-card.json

## Usage

```tsx
import { BrandColorCard } from '@/components/cards/brand-color-card'

export function Example() {
  return <BrandColorCard />
}
```

## Props

### BrandColorCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Brand color'` | Card title |
| `defaultValue?` | `string` | `'#4F62D8'` | Initial color |
| `sample?` | `string` | `'Book'` | Text on the sample |
| `onValueCommitted?` | `(value: string) => void` | — | Called once a color is picked |

## Built from

- UI components: [color-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/color-picker.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/color`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
