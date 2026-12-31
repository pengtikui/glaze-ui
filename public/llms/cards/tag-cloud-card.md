# TagCloudCard

> Tag Cloud (S25) — Title · multi-hue HueTag cluster

- Install: `npx shadcn@latest add @glaze/tag-cloud-card`
- Import: `import { TagCloudCard } from '@/components/cards/tag-cloud-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px (default); `w` 2 × 1, min height 200px
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/tag-cloud-card.json

## Usage

```tsx
import { TagCloudCard } from '@/components/cards/tag-cloud-card'

export function Example() {
  return (
    <TagCloudCard
      tone="white"
      label="Trending topics"
      tags={[
        { text: 'TypeScript', hue: 'periwinkle' },
        { text: 'Kubernetes', hue: 'lilac' },
        { text: 'React 19', hue: 'sky' },
        { text: 'PostgreSQL', hue: 'aqua' },
        { text: 'Rust', hue: 'mint' },
      ]}
    />
  )
}
```

## Props

### TagCloudCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Heading of the card |
| `tags` | `{ text: string; hue: Hue }[]` | — | Tags to show; only the first eight are rendered |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
