# AspectRatio

> Container with a fixed width-to-height ratio for images, video, or maps.

- Install: `npx shadcn@latest add @glaze/aspect-ratio`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import from: `@/components/ui/aspect-ratio`
- Exports: `AspectRatio`
- npm dependencies: `cn`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/aspect-ratio.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/aspect-ratio-demo.json

## Usage

```tsx
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return (
    <AspectRatio ratio={16 / 9} className="max-w-md">
      <img src={SCENES.sunset} alt="Sunset over a lake" className="size-full rounded-inner object-cover" />
    </AspectRatio>
  )
}
```

## Examples

### Common ratios

```tsx
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return (
    <div className="grid grid-cols-4 items-end gap-4">
      {[4 / 3, 1, 3 / 4, 9 / 16].map((ratio) => (
        <AspectRatio key={ratio} ratio={ratio}>
          <img src={SCENES.sunset} alt="Sunset over a lake" className="size-full rounded-inner object-cover" />
        </AspectRatio>
      ))}
    </div>
  )
}
```

### Card covers

One photo is landscape and one is portrait; both covers are the same height.

```tsx
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Tile } from '@/components/ui/tile'
import { SCENES } from '@/lib/scenes'

const STAYS = [
  { name: 'Lakeside cabin', price: '¥680 / night', photo: SCENES.lakeside },
  { name: 'Forest cottage', price: '¥920 / night', photo: SCENES.cabin },
]

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {STAYS.map((stay) => (
        <Tile key={stay.name} tone="white" className="gap-3 p-3">
          <AspectRatio ratio={4 / 3}>
            <img src={stay.photo} alt={stay.name} className="size-full rounded-inner object-cover" />
          </AspectRatio>
          <div className="flex justify-between px-1 pb-1 text-sm">
            <span className="font-semibold">{stay.name}</span>
            <span className="font-medium">{stay.price}</span>
          </div>
        </Tile>
      ))}
    </div>
  )
}
```

### Loading placeholder

Show a Skeleton until the image loads; the height stays the same.

```tsx
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Skeleton } from '@/components/ui/skeleton'

export function Cover({ src, alt }: { src?: string; alt: string }) {
  return (
    <AspectRatio ratio={16 / 9}>
      {src ? (
        <img src={src} alt={alt} className="size-full rounded-inner object-cover" />
      ) : (
        <Skeleton shape="box" className="size-full" />
      )}
    </AspectRatio>
  )
}
```

## When to Use & Alternatives

- Cover images, video, maps, or embeds that follow the layout width at a constant ratio
- Keeps cards aligned and the page still while images load or come in different sizes

| Alternative | When to Choose It Instead |
| --- | --- |
| [Avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md) | User or organization avatars |
| [Skeleton](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/skeleton.md) | Loading placeholders whose height comes from the content |

## API Reference

### AspectRatio

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ratio` | `number` | — | Width divided by height, such as 16 / 9 |

### CSS Variables

- `--aspect-ratio`
