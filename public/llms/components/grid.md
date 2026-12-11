# Grid (栅格)

> 4 列卡片栅格，平板 2 列、手机 1 列，自动填满空位。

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
 * 4 列卡片栅格，平板 2 列、手机 1 列。
 * 固定列数加 `glaze-grid-cols-2` 或 `glaze-grid-cols-1`。
 */
export function Grid({ className, ...props }: GridProps) {
  return <div data-slot="grid" className={cn('glaze-grid', className)} {...props} />
}
```
