# AspectRatio

> Container with a fixed width-to-height ratio for images, video, or maps.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/aspect-ratio
```

- **Registry JSON**: `/r/aspect-ratio.json`
- **Import Path**: `@/components/ui/aspect-ratio`
- **Exports**: `AspectRatio`
- **NPM Dependencies**: `cn`

## When to Use & Alternatives

- Cover images, video, maps, or embeds that follow the layout width at a constant ratio
- Keeps cards aligned and the page still while images load or come in different sizes

| Alternative | When to Choose It Instead |
| --- | --- |
| [Avatar](/llms/components/avatar.md) | User or organization avatars |
| [Skeleton](/llms/components/skeleton.md) | Loading placeholders whose height comes from the content |

## API Reference

### AspectRatio

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ratio` | `number` | — | Width divided by height, such as 16 / 9 |

### CSS Variables

- `--aspect-ratio`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'

export interface AspectRatioProps extends React.ComponentProps<'div'> {
  /** Width divided by height, such as 16 / 9 */
  ratio: number
}

/** Box that keeps its ratio at any width. Fill it with `size-full` content, plus `object-cover` for images; taller content overflows. */
export function AspectRatio({ ratio, className, style, ...props }: AspectRatioProps) {
  return (
    <div
      data-slot="aspect-ratio"
      style={{ '--aspect-ratio': ratio, ...style } as React.CSSProperties}
      className={cn('relative aspect-(--aspect-ratio) min-h-0 w-full', className)}
      {...props}
    />
  )
}
```
