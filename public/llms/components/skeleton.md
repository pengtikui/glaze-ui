# Skeleton

> Loading placeholder block that adapts to the surrounding card tone.

- Install: `npx shadcn@latest add @glaze/skeleton`
- Import from: `@/components/ui/skeleton`
- Exports: `Skeleton`, `SkeletonText`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/skeleton.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/skeleton-demo.json

## Usage

```tsx
import { Skeleton } from '@/components/ui/skeleton'

export function Example() {
  return (
    <div className="flex items-center gap-3.5">
      <Skeleton shape="circle" className="h-10 w-10 shrink-0" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3.5 w-full" />
      </div>
    </div>
  )
}
```

## Examples

### Shapes and multi-line text

shape accepts pill, box, circle, or tile; SkeletonText automatically shortens the last line.

```tsx
import { Skeleton, SkeletonText } from '@/components/ui/skeleton'

export function Example() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <Skeleton shape="pill" className="h-6 w-20" />
        <Skeleton shape="box" className="h-12 w-24" />
        <Skeleton shape="circle" className="h-12 w-12" />
        <Skeleton shape="tile" className="h-14 w-28" />
      </div>
      <SkeletonText lines={3} />
    </div>
  )
}
```

### Shimmer and tile adaptation

Enable shimmer with variant="shimmer"; adapts automatically inside pastel and dark tiles.

```tsx
import { Skeleton, SkeletonText } from '@/components/ui/skeleton'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile size="s" tone="accent" className="gap-3">
      <Skeleton variant="shimmer" className="h-4 w-20" />
      <SkeletonText variant="shimmer" lines={2} />
    </Tile>
  )
}
```

## When to Use & Alternatives

- Async loading placeholder matching a known layout to prevent layout shift
- Automatically adapts placeholder tone inside any pastel or dark Tile

| Alternative | When to Choose It Instead |
| --- | --- |
| [Progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md) | Tasks with measurable completion percentage (upload, import, export) |
| [EmptyState](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md) | Loading has finished and returned no results |
| [AspectRatio](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/aspect-ratio.md) | Images or video only need space reserved at a fixed ratio |

## Keyboard & Reduced Motion

- **Reduced Motion**: Disables shimmer/pulse animations and renders static blocks when reduced motion is enabled

## API Reference

### Skeleton

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `SkeletonVariant` | `'pulse'` | Animation: pulse fades in and out, shimmer sweeps a highlight |
| `shape?` | `SkeletonShape` | `'pill'` | Corner shape: pill, box inner radius, circle, tile card radius |

### SkeletonText

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lines?` | `number` | `3` | Number of placeholder lines |
| `variant?` | `SkeletonVariant` | `'pulse'` | Animation |

### Types

- `SkeletonVariant` = `'pulse' \| 'shimmer'`
- `SkeletonShape` = `'pill' \| 'box' \| 'circle' \| 'tile'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-variant` | Animation style (pulse | shimmer) |
| `data-shape` | Border radius shape (pill | box | circle | tile) |
