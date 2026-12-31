# MoonPhaseCard

> Moon Phase (S49) — Moon shape · phase name · moonrise and moonset

- Install: `npx shadcn@latest add @glaze/moon-phase-card`
- Import: `import { MoonPhaseCard } from '@/components/cards/moon-phase-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px; `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px
- Domain: life
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/moon-phase-card.json

## Usage

```tsx
import { MoonPhaseCard } from '@/components/cards/moon-phase-card'

export function Example() {
  return <MoonPhaseCard phase={0.17} rise="09:42" set="20:15" />
}
```

## Props

### MoonPhaseCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `phase` | `number` | — | Position in the lunar cycle: 0 new, 0.25 first quarter, 0.5 full, 0.75 last quarter |
| `rise` | `string` | — | Moonrise time |
| `set` | `string` | — | Moonset time |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
