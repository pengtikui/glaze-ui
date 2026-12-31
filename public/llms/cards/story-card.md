# StoryCard

> Story (T35) — Full-bleed picture · segmented progress · moves on by itself

- Install: `npx shadcn@latest add @glaze/story-card`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import: `import { StoryCard } from '@/components/cards/story-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px (default); `l` 2 × 2, min height 416px
- Domain: social
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/story-card.json

## Usage

```tsx
import { StoryCard } from '@/components/cards/story-card'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return (
    <StoryCard
      author="Jordan Reed"
      authorHue="peach"
      frames={[
        { picture: SCENES.night, caption: 'Camp on the first night. Once the wind dropped we could hear the creek', time: '2h ago' },
        { picture: SCENES.forest, caption: 'Pine needles all the way down', time: '1h ago' },
        { picture: SCENES.noodles, caption: 'Walked six miles for this bowl of noodles', time: '20m ago' },
      ]}
    />
  )
}
```

## Props

### StoryCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<CardTileProps<'t' \| 'l'>, 'tone'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `author` | `string` | — | Name of the poster, its first character is the avatar text |
| `authorHue?` | `Hue` | `'accent'` | Color of the avatar |
| `frames` | `StoryFrame[]` | — | Pictures of the story, in play order |
| `interval?` | `number` | `5` | Seconds each picture stays |
| `defaultPlaying?` | `boolean` | `true` | Whether it plays on its own at first |
| `onFrameChange?` | `(index: number) => void` | — | Called when another picture shows |

### Types

**`StoryFrame`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `picture` | `string` | Yes | — |
| `caption` | `string` | Yes | — |
| `time` | `string` | Yes | Time since posting |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
