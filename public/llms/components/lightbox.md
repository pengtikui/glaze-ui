# Lightbox

> Full-screen image viewer opened from thumbnails, with zoom and gallery navigation.

- Install: `npx shadcn@latest add @glaze/lightbox`
- Import from: `@/components/ui/lightbox`
- Exports: `Lightbox`, `LightboxTrigger`, `LightboxActions`
- npm dependencies: `@base-ui/react`, `cn`, `lightbox3`
- Registry dependencies: `@glaze/controllable`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/lightbox.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/lightbox-demo.json

## Usage

```tsx
import { Lightbox, LightboxTrigger } from '@/components/ui/lightbox'

const photos = [
  { src: '/photos/sunrise.svg', alt: 'Sunrise over mountains', caption: 'Mount Mogan summit, 5:40 am', width: 2400, height: 1600 },
  { src: '/photos/lake.svg', alt: 'Sailboat on a lake', caption: 'Sailing on Lake Tai, light breeze', width: 2400, height: 1600 },
  { src: '/photos/forest.svg', alt: 'Pine forest', caption: 'Pine forest on the way down', width: 1600, height: 2400 },
]

export function Example() {
  return (
    <Lightbox>
      <div className="grid grid-cols-3 gap-3">
        {photos.map((photo) => (
          <LightboxTrigger
            key={photo.src}
            href={photo.src}
            caption={photo.caption}
            data-width={photo.width}
            data-height={photo.height}
          >
            <img src={photo.src} alt={photo.alt} className="aspect-4/3 w-full object-cover" />
          </LightboxTrigger>
        ))}
      </div>
    </Lightbox>
  )
}
```

## Examples

### Open from a button, with looping

open controls visibility; value is the current image, starting at 0.

```tsx
import * as React from 'react'
import { ImagesIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Lightbox, LightboxTrigger } from '@/components/ui/lightbox'

const photos = [
  { src: '/photos/sunrise.svg', alt: 'Sunrise over mountains', caption: 'Mount Mogan summit, 5:40 am', width: 2400, height: 1600 },
  { src: '/photos/lake.svg', alt: 'Sailboat on a lake', caption: 'Sailing on Lake Tai, light breeze', width: 2400, height: 1600 },
  { src: '/photos/forest.svg', alt: 'Pine forest', caption: 'Pine forest on the way down', width: 1600, height: 2400 },
]

export function Example() {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState(0)

  return (
    <Lightbox open={open} onOpenChange={setOpen} value={value} onValueChange={setValue} loop>
      <div className="flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-3">
          {photos.map((photo) => (
            <LightboxTrigger key={photo.src} href={photo.src} caption={photo.caption}>
              <img src={photo.src} alt={photo.alt} className="aspect-square w-full object-cover" />
            </LightboxTrigger>
          ))}
        </div>
        <Button
          variant="secondary"
          className="self-start"
          onClick={() => {
            setValue(0)
            setOpen(true)
          }}
        >
          <ImagesIcon size={16} weight="bold" />
          View from start
        </Button>
      </div>
    </Lightbox>
  )
}
```

### Download original

Buttons inside LightboxActions appear beside the close button.

```tsx
import * as React from 'react'
import { DownloadSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Lightbox, LightboxActions, LightboxTrigger } from '@/components/ui/lightbox'

const photos = [
  { src: '/photos/camp.svg', alt: 'Tent under the stars', caption: 'Camp on the first night' },
  { src: '/photos/coast.svg', alt: 'Lighthouse by the sea', caption: 'Dongji Island lighthouse' },
]

export function Example() {
  const [value, setValue] = React.useState(0)

  return (
    <Lightbox value={value} onValueChange={setValue}>
      <div className="grid grid-cols-2 gap-3">
        {photos.map((photo) => (
          <LightboxTrigger key={photo.src} href={photo.src} caption={photo.caption}>
            <img src={photo.src} alt={photo.alt} className="aspect-4/3 w-full object-cover" />
          </LightboxTrigger>
        ))}
      </div>
      <LightboxActions>
        <Button
          variant="dark-surface"
          size="icon"
          aria-label="Download original"
          nativeButton={false}
          render={<a href={photos[value]?.src} download />}
        >
          <DownloadSimpleIcon size={18} weight="bold" />
        </Button>
      </LightboxActions>
    </Lightbox>
  )
}
```

### Text link

```tsx
import { Lightbox, LightboxTrigger } from '@/components/ui/lightbox'

export function Example() {
  return (
    <Lightbox>
      <p className="text-sm text-glaze-n700">
        Your parcel is at the front desk. 
        <LightboxTrigger
          href="/photos/coast.svg"
          caption="Signed for on Dec 23, 3:20 pm"
          className="inline cursor-pointer rounded-thumb font-medium text-glaze-accent-700 underline underline-offset-4"
        >
          View delivery photo
        </LightboxTrigger>
      </p>
    </Lightbox>
  )
}
```

## When to Use & Alternatives

- Enlarging photos from albums, product galleries, chat messages, or delivery records

| Alternative | When to Choose It Instead |
| --- | --- |
| [Dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md) | The image sits next to a form or longer text |
| [PreviewCard](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/preview-card.md) | A small preview on hover is enough |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter` | Open the image from a focused thumbnail |
| `← / →` | Previous or next image |
| `Esc` | Close the image and return focus to the trigger |
| `Tab / Shift + Tab` | Cycle through the close, navigation, and extra buttons |

- **Reduced Motion**: Opens and closes without the expanding animation when reduced motion is on

## API Reference

### Lightbox

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open?` | `boolean` | — | Whether the lightbox is open (controlled) |
| `defaultOpen?` | `boolean` | `false` | Whether it starts open (uncontrolled) |
| `onOpenChange?` | `(open: boolean, eventDetails: LightboxChangeEventDetails) => void` | — | Called when it opens or starts closing |
| `value?` | `number` | — | Current image in trigger order, starting at 0 (controlled) |
| `defaultValue?` | `number` | `0` | Image shown when opened without a trigger, starting at 0 (uncontrolled) |
| `onValueChange?` | `(value: number, eventDetails: LightboxChangeEventDetails) => void` | — | Called when another image is shown |
| `loop?` | `boolean` | `false` | Wraps around at the first and last image |
| `upscale?` | `boolean \| number` | `false` | Enlarges images smaller than the screen; a number caps the scale |
| `children?` | `React.ReactNode` | — | LightboxTrigger elements and LightboxActions |

### LightboxTrigger

Also takes the props of [useRender (`render` prop)](https://base-ui.com/react/utils/use-render.md), [`<a>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | — | Full-size image |
| `caption?` | `string` | — | Text shown below the image |

### LightboxActions

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Types

**`LightboxContextValue`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `gallery` | `string` | Yes | Gallery name shared by the triggers of one `<Lightbox>` |
| `actionsSlot` | `HTMLElement \| null` | Yes | Where LightboxActions renders; null while closed |

- `LightboxChangeEventDetails` = `ChangeEventDetails<'trigger-press' \| 'escape-key' \| 'none'>` — `trigger-press` when a thumbnail opens it, `escape-key` for Escape; lightbox3 does not report other causes, so they are `none`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-width` | Set on LightboxTrigger: the full image's natural width |
| `data-height` | Set on LightboxTrigger: the full image's natural height |

### CSS Variables

- `--lb-backdrop-color`
- `--lb-image-padding`
- `--lb-image-border-radius`
- `--lb-z-index`
