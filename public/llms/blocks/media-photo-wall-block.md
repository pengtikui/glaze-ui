# MediaPhotoWallBlock

> Photo Wall — Photos of mixed heights that open full size.

- Filter by album or favorites
- Select several to favorite, download, or delete
- Browse full-size photos

- Install: `npx shadcn@latest add @glaze/media-photo-wall-block`
- Import: `import { MediaPhotoWallBlock } from '@/components/blocks/media-photo-wall-block'`
- Category: media
- Preview route on the docs site: `/view/blocks/media-photo-wall-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/media-photo-wall-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { MediaPhotoWallBlock } from '@/components/blocks/media-photo-wall-block'

export function Example() {
  return <MediaPhotoWallBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { MediaPhotoWallBlock, type MediaPhoto } from '@/components/blocks/media-photo-wall-block'

export function Example({ initialPhotos }: { initialPhotos: MediaPhoto[] }) {
  const [photos, setPhotos] = React.useState(initialPhotos)
  return (
    <MediaPhotoWallBlock
      photos={photos}
      onPhotosChange={setPhotos}
    />
  )
}
```

## Props

### MediaPhotoWallBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Autumn, Heading South'` | Heading above the wall |
| `photos?` | `MediaPhoto[]` | — | Photos on the wall; pass it together with onPhotosChange to control the list |
| `defaultPhotos?` | `MediaPhoto[]` | `DEFAULT_PHOTOS` | Photos the wall starts with when it manages the list itself |
| `onPhotosChange?` | `(photos: MediaPhoto[], eventDetails: MediaPhotoWallBlockChangeEventDetails) => void` | — | Called with the next list when the selected photos are favorited or removed |
| `onFavorite?` | `(ids: string[]) => void` | — | Called with the photo IDs when the selected photos are favorited |
| `onDownload?` | `(ids: string[]) => void` | — | Called with the photo IDs when Download is clicked in selection mode |
| `onRemove?` | `(ids: string[]) => void` | — | Called with the photo IDs when photos are removed |

### Types

**`MediaPhoto`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `src` | `string` | Yes | — |
| `alt` | `string` | Yes | — |
| `album` | `string` | Yes | Album the photo is filtered by |
| `caption` | `string` | Yes | Shown on hover and below the enlarged photo |
| `ratio` | `number` | Yes | Width divided by height in the wall |
| `favorite` | `boolean` | No | Marks the photo with a heart and lists it under the favorites filter |

- `MediaPhotoWallBlockChangeEventDetails` = `ChangeEventDetails<'item-press'>`

## Built from

- UI components: [action-bar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/action-bar.md), [aspect-ratio](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/aspect-ratio.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [lightbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/lightbox.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md), [toggle-group](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toggle-group.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/scenes`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
