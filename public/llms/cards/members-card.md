# MembersCard

> Team Members (S12) — Headcount · avatar group · activity note

- Install: `npx shadcn@latest add @glaze/members-card`
- Import: `import { MembersCard } from '@/components/cards/members-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/members-card.json

## Usage

```tsx
import { MembersCard } from '@/components/cards/members-card'

export function Example() {
  return (
    <MembersCard
      tone="white"
      label="Project members"
      countLabel="12 people"
      members={[
        { label: 'L', hue: 'rose' },
        { label: 'Z', hue: 'aqua' },
        { label: 'C', hue: 'lemon' },
        { label: 'W', hue: 'peach' },
      ]}
      description="8 online today"
    />
  )
}
```

## Props

### MembersCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Small caption at the top of the card |
| `members` | `{ label: string; hue: Hue; src?: string }[]` | — | People as avatars: three are drawn (eight in `w`), the rest counted; label is the fallback text |
| `countLabel` | `string` | — | Large text under the avatars, e.g. the number of members |
| `description?` | `string` | — | Note beside the count, omit to hide |
| `tone?` | `TileTone` | `'lemon'` | Card background |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
