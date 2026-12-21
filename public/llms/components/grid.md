# Grid

> 4-column card grid (2 columns on tablet, 1 on mobile) with automatic dense packing.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/grid
```

- **Registry JSON**: `/r/grid.json`
- **Import Path**: `@/components/ui/grid`
- **Exports**: `Grid`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/style`

## API Reference

### Grid

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### CSS Variables

- `--glaze-canvas`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'

export interface GridProps extends React.ComponentProps<'div'> {}

/**
 * 4-column card grid; 2 columns on tablets, 1 on phones.
 * Fix the column count with `glaze-grid-cols-2` or `glaze-grid-cols-1`.
 */
export function Grid({ className, ...props }: GridProps) {
  return <div data-slot="grid" className={cn('glaze-grid', className)} {...props} />
}
```
