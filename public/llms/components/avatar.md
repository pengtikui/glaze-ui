# Avatar

> User avatar and avatar group with text fallback on image load failure.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/avatar
```

- **Registry JSON**: `/r/avatar.json`
- **Import Path**: `@/components/ui/avatar`
- **Exports**: `Avatar`, `AvatarImage`, `AvatarFallback`, `AvatarGroup`, `AvatarGroupCount`
- **Base UI Primitive**: `@base-ui/react/avatar` ([Base UI Docs](https://base-ui.com/react/components/avatar))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## API Reference

### Avatar

Extends: `Omit<React.ComponentProps<typeof BaseAvatar.Root>, 'className'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'accent'` | Background color when there is no image |
| `size?` | `AvatarSize` | `'md'` | Size: xs 24px, sm 32px, md 40px, lg 48px |
| `className?` | `string` | — | — |

### AvatarImage

Extends: `React.ComponentProps<typeof BaseAvatar.Image>`

Inherits standard Base UI / HTML element props.

### AvatarFallback

Extends: `React.ComponentProps<typeof BaseAvatar.Fallback>`

Inherits standard Base UI / HTML element props.

### AvatarGroup

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AvatarGroupCount

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `AvatarSize` | `'md'` | Same size as the avatars in the group |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-size` | Current size (xs | sm | md | lg) |

## Source Code

```tsx
import * as React from 'react'
import { Avatar as BaseAvatar } from '@base-ui/react/avatar'
import { cn } from 'cn'
import type { Hue } from '@/lib/tokens'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg'

export interface AvatarProps
  extends Omit<React.ComponentProps<typeof BaseAvatar.Root>, 'className'> {
  /** Background color when there is no image */
  hue?: Hue
  /** Size: xs 24px, sm 32px, md 40px, lg 48px */
  size?: AvatarSize
  className?: string
}

const SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
}

const HUE_CLASSES: Record<Hue, string> = {
  sky: 'bg-glaze-sky-100 text-glaze-sky-700',
  mint: 'bg-glaze-mint-100 text-glaze-mint-700',
  peach: 'bg-glaze-peach-100 text-glaze-peach-700',
  lilac: 'bg-glaze-lilac-100 text-glaze-lilac-700',
  rose: 'bg-glaze-rose-100 text-glaze-rose-700',
  lemon: 'bg-glaze-lemon-100 text-glaze-lemon-700',
  aqua: 'bg-glaze-aqua-100 text-glaze-aqua-700',
  periwinkle: 'bg-glaze-periwinkle-100 text-glaze-periwinkle-700',
  accent: 'bg-glaze-accent-100 text-glaze-accent-700',
  coral: 'bg-glaze-coral-100 text-glaze-coral-700',
}

export function Avatar({ hue = 'accent', size = 'md', className, ...props }: AvatarProps) {
  return (
    <BaseAvatar.Root
      data-slot="avatar"
      data-size={size}
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-bold select-none',
        SIZE_CLASSES[size],
        HUE_CLASSES[hue],
        className,
      )}
      {...props}
    />
  )
}

export function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof BaseAvatar.Image>) {
  return (
    <BaseAvatar.Image
      data-slot="avatar-image"
      className={cn('h-full w-full object-cover', className)}
      {...props}
    />
  )
}

export function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof BaseAvatar.Fallback>) {
  return (
    <BaseAvatar.Fallback
      data-slot="avatar-fallback"
      className={cn('flex h-full w-full items-center justify-center', className)}
      {...props}
    />
  )
}

/** Stacked group of avatars. Each avatar has a ring matching the card color; change it with `*:ring-…` in `className`. */
export function AvatarGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="avatar-group"
      className={cn(
        'flex items-center -space-x-2 *:ring-2 *:ring-[color:var(--tile-bg,var(--glaze-n0))]',
        className,
      )}
      {...props}
    />
  )
}

export interface AvatarGroupCountProps extends React.ComponentProps<'span'> {
  /** Same size as the avatars in the group */
  size?: AvatarSize
}

/** "+N" at the end of the avatar group. */
export function AvatarGroupCount({ size = 'md', className, ...props }: AvatarGroupCountProps) {
  return (
    <span
      data-slot="avatar-group-count"
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-full bg-glaze-n50 font-bold text-glaze-n700',
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  )
}
```
