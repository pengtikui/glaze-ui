# MediaStreamShelfBlock

> Streaming Shelves — A large still above rows of posters that scroll sideways.

- Posters change the large picture
- Oversize ranking numbers
- Resume progress and a watchlist

- Install: `npx shadcn@latest add @glaze/media-stream-shelf-block`
- Import: `import { MediaStreamShelfBlock } from '@/components/blocks/media-stream-shelf-block'`
- Category: media
- Preview route on the docs site: `/view/blocks/media-stream-shelf-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/media-stream-shelf-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { MediaStreamShelfBlock } from '@/components/blocks/media-stream-shelf-block'

export function Example() {
  return <MediaStreamShelfBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { MediaStreamShelfBlock } from '@/components/blocks/media-stream-shelf-block'

type Props = React.ComponentProps<typeof MediaStreamShelfBlock>

export function Example({ initialWatchlist }: { initialWatchlist: NonNullable<Props['watchlist']> }) {
  const [watchlist, setWatchlist] = React.useState(initialWatchlist)
  return (
    <MediaStreamShelfBlock
      watchlist={watchlist}
      onWatchlistChange={setWatchlist}
    />
  )
}
```

## Props

### MediaStreamShelfBlock

Also takes the props of [Tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<TileProps, 'title' \| 'defaultValue' \| 'onPlay' \| 'size' \| 'tone' \| 'render'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `titles?` | `MediaStreamTitle[]` | `DEFAULT_TITLES` | Every title the shelves can show; the first one fills the large picture |
| `ranking?` | `string[]` | `DEFAULT_RANKING` | Title IDs from rank 1 down |
| `watching?` | `{ id: string; episode: string; progress: number }[]` | `DEFAULT_WATCHING` | Titles in progress; `progress` runs from 0 to 100 |
| `defaultValue?` | `string` | — | Title ID in the large picture at first |
| `watchlist?` | `string[]` | — | Title IDs on the watchlist; pass it with onWatchlistChange to control the list |
| `defaultWatchlist?` | `string[]` | `['mist', 'harbor', 'cabin']` | Title IDs on the watchlist at first |
| `onPlay?` | `(id: string) => void` | — | Called with the title ID when play is pressed, in the large picture or on a shelf |
| `onWatchlistChange?` | `(ids: string[], eventDetails: MediaStreamShelfBlockChangeEventDetails) => void` | — | Called with the next title IDs when a title is added to or removed from the watchlist |

### Types

**`MediaStreamTitle`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `title` | `string` | Yes | — |
| `summary` | `string` | Yes | — |
| `meta` | `string[]` | Yes | Year, length and similar facts |
| `picture` | `string` | Yes | — |
| `focus` | `string` | No | CSS `object-position` for the poster and wide crops |

- `MediaStreamShelfBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [aspect-ratio](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/aspect-ratio.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [carousel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/carousel.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/scenes`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
