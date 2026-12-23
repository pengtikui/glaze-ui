# Skeleton

> Loading placeholder block that adapts to the surrounding card tone.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/skeleton
```

- **Registry JSON**: `/r/skeleton.json`
- **Import Path**: `@/components/ui/skeleton`
- **Exports**: `Skeleton`, `SkeletonText`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- Async loading placeholder matching a known layout to prevent layout shift
- Automatically adapts placeholder tone inside any pastel or dark Tile

| Alternative | When to Choose It Instead |
| --- | --- |
| [Progress](/llms/components/progress.md) | Tasks with measurable completion percentage (upload, import, export) |
| [EmptyState](/llms/components/empty-state.md) | Loading has finished and returned no results |
| [AspectRatio](/llms/components/aspect-ratio.md) | Images or video only need space reserved at a fixed ratio |

## Keyboard & Reduced Motion

- **Reduced Motion**: Disables shimmer/pulse animations and renders static blocks when reduced motion is enabled

## API Reference

### Skeleton

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `SkeletonVariant` | `'pulse'` | Animation: pulse fades in and out, shimmer sweeps a highlight |
| `shape?` | `SkeletonShape` | `'pill'` | Corner shape: pill, box inner radius, circle, tile card radius |

### SkeletonText

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lines?` | `number` | `3` | Number of placeholder lines |
| `variant?` | `SkeletonVariant` | `'pulse'` | Animation |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-variant` | Animation style (pulse | shimmer) |
| `data-shape` | Border radius shape (pill | box | circle | tile) |

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { useTileTheme } from '@/components/ui/tile'
import { alpha } from '@/lib/tokens'

export type SkeletonVariant = 'pulse' | 'shimmer'
export type SkeletonShape = 'pill' | 'box' | 'circle' | 'tile'

export interface SkeletonProps extends React.ComponentProps<'div'> {
  /** Animation: pulse fades in and out, shimmer sweeps a highlight */
  variant?: SkeletonVariant
  /** Corner shape: pill, box inner radius, circle, tile card radius */
  shape?: SkeletonShape
}

const SHAPE_CLASSES: Record<SkeletonShape, string> = {
  pill: 'rounded-full',
  box: 'rounded-inner',
  circle: 'aspect-square rounded-full',
  tile: 'rounded-tile',
}

export function Skeleton({
  variant = 'pulse',
  shape = 'pill',
  className,
  style,
  ...props
}: SkeletonProps) {
  const theme = useTileTheme()
  const isTintedTile = theme.id !== 'white'

  return (
    <div
      data-slot="skeleton"
      data-variant={variant}
      data-shape={shape}
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden',
        !isTintedTile && 'bg-glaze-n100',
        variant === 'pulse' ? 'animate-pulse' : 'animate-glaze-skeleton',
        SHAPE_CLASSES[shape],
        className,
      )}
      style={
        isTintedTile
          ? { backgroundColor: alpha(theme.ink, theme.dark ? 14 : 10), ...style }
          : style
      }
      {...props}
    />
  )
}

export interface SkeletonTextProps extends React.ComponentProps<'div'> {
  /** Number of placeholder lines */
  lines?: number
  /** Animation */
  variant?: SkeletonVariant
}

/** Multi-line text skeleton; the last line is shorter. */
export function SkeletonText({
  lines = 3,
  variant = 'pulse',
  className,
  ...props
}: SkeletonTextProps) {
  const count = Math.max(1, lines)
  return (
    <div
      data-slot="skeleton-text"
      aria-hidden="true"
      className={cn('flex w-full flex-col gap-2.5', className)}
      {...props}
    >
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton
          key={index}
          variant={variant}
          className={cn('h-3.5', count > 1 && index === count - 1 ? 'w-3/5' : 'w-full')}
        />
      ))}
    </div>
  )
}
```
