# MilestoneBannerCard

> Milestone (W21) — Version tag · progress bar · owner avatars

- Install: `npx shadcn@latest add @glaze/milestone-banner-card`
- Import: `import { MilestoneBannerCard } from '@/components/cards/milestone-banner-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/milestone-banner-card.json

## Usage

```tsx
import { MilestoneBannerCard } from '@/components/cards/milestone-banner-card'

export function Example() {
  return (
    <MilestoneBannerCard
      tone="mint"
      version="v2.0.0"
      title="Billing Center launch"
      progress={88}
      dueDate="Dec 3"
      owners={[
        { initials: 'L', hue: 'rose' },
        { initials: 'M', hue: 'aqua' },
        { initials: 'W', hue: 'peach' },
      ]}
    />
  )
}
```

## Props

### MilestoneBannerCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `version` | `string` | — | Version tag above the title |
| `title` | `string` | — | Name of the milestone |
| `progress` | `number` | — | Completion from 0 to 100 |
| `dueDate` | `string` | — | Target delivery date, pre-formatted |
| `owners` | `{ initials: string; hue: Hue }[]` | — | Owners shown as overlapping avatars |
| `tone?` | `TileTone` | `'mint'` | Card background |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
