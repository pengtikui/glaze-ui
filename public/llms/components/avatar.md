# Avatar

> User avatar and avatar group with text fallback on image load failure.

- Install: `npx shadcn@latest add @glaze/avatar`
- For the example photos, run `npx shadcn@latest add @glaze/scenes` or use your own image URLs.
- Import from: `@/components/ui/avatar`
- Exports: `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount`
- Built on: `@base-ui/react/avatar` ([Base UI docs](https://base-ui.com/react/components/avatar.md))
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/avatar.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/avatar-demo.json

## Usage

```tsx
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <Avatar hue="sky">
        <AvatarImage src={SCENES.avatar} alt="Zoe Zhou" />
        <AvatarFallback>Z</AvatarFallback>
      </Avatar>
      <AvatarGroup>
        <Avatar size="sm"><AvatarFallback>L</AvatarFallback></Avatar>
        <Avatar hue="sky" size="sm"><AvatarFallback>Z</AvatarFallback></Avatar>
        <Avatar hue="mint" size="sm"><AvatarFallback>C</AvatarFallback></Avatar>
        <Avatar size="sm"><AvatarFallback>G</AvatarFallback></Avatar>
        <AvatarGroupCount size="sm">+1</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}
```

## Examples

### Sizes and status

size accepts xs, sm, md, or lg.

```tsx
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return (
    <div className="relative inline-flex">
      <Avatar size="md" className="ring-2 ring-glaze-n0">
        <AvatarFallback>C</AvatarFallback>
      </Avatar>
      <span className="absolute -right-0.5 -bottom-0.5 flex rounded-full bg-glaze-n0 p-0.5">
        <StatusDot status="normal" mode="ripple" size="sm" />
      </span>
    </div>
  )
}
```

### Group overflow

Ring borders match the containing tile by default; override with *:ring-... on other backgrounds.

```tsx
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from '@/components/ui/avatar'
import type { Hue } from '@/lib/tokens'

const viewers: { name: string; hue: Hue }[] = [
  { name: 'L', hue: 'accent' },
  { name: 'Z', hue: 'sky' },
  { name: 'C', hue: 'mint' },
  { name: 'G', hue: 'accent' },
  { name: 'K', hue: 'sky' },
  { name: 'S', hue: 'mint' },
]

export function Example() {
  return (
    <AvatarGroup className="*:ring-glaze-canvas">
      {viewers.slice(0, 3).map((v) => (
        <Avatar key={v.name} hue={v.hue}>
          <AvatarFallback>{v.name}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount>+{viewers.length - 3}</AvatarGroupCount>
    </AvatarGroup>
  )
}
```

### Image fallback and tile adaptation

AvatarFallback displays automatically when AvatarImage fails to load; AvatarGroup inherits ring colors inside pastel tiles.

```tsx
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'
import { Tile } from '@/components/ui/tile'
import { SCENES } from '@/lib/scenes'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <Avatar hue="sky" size="lg">
        <AvatarImage src={SCENES.avatar} alt="Leo Lin" />
        <AvatarFallback>L</AvatarFallback>
      </Avatar>
      <Tile tone="accent" className="flex-row items-center gap-3 px-4 py-3">
        <AvatarGroup>
          <Avatar size="sm"><AvatarFallback>L</AvatarFallback></Avatar>
          <Avatar hue="sky" size="sm"><AvatarFallback>Z</AvatarFallback></Avatar>
          <AvatarGroupCount size="sm">+5</AvatarGroupCount>
        </AvatarGroup>
      </Tile>
    </div>
  )
}
```

## API Reference

### Avatar

Also takes the props of [Base UI Avatar.Root](https://base-ui.com/react/components/avatar.md). Narrowed as `Omit<React.ComponentProps<typeof BaseAvatar.Root>, 'className'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'accent'` | Background color when there is no image |
| `size?` | `AvatarSize` | `'md'` | Size: xs 24px, sm 32px, md 40px, lg 48px |
| `className?` | `string` | — | Extra classes for the root element |

### AvatarImage

Also takes the props of [Base UI Avatar.Image](https://base-ui.com/react/components/avatar.md).

### AvatarFallback

Also takes the props of [Base UI Avatar.Fallback](https://base-ui.com/react/components/avatar.md).

### AvatarGroup

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### AvatarGroupCount

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `AvatarSize` | `'md'` | Same size as the avatars in the group |

### Types

- `AvatarSize` = `'xs' \| 'sm' \| 'md' \| 'lg'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-size` | Current size (xs | sm | md | lg) |
