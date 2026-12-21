# Separator

> Horizontal or vertical dividing line.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/separator
```

- **Registry JSON**: `/r/separator.json`
- **Import Path**: `@/components/ui/separator`
- **Exports**: `Separator`
- **Base UI Primitive**: `@base-ui/react/separator` ([Base UI Docs](https://base-ui.com/react/components/separator))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## API Reference

### Separator

Extends: `React.ComponentProps<typeof BaseSeparator>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-orientation` | horizontal | vertical |

## Source Code

```tsx
import * as React from 'react'
import { Separator as BaseSeparator } from '@base-ui/react/separator'
import { cn } from 'cn'

export function Separator({
  orientation = 'horizontal',
  className,
  ...props
}: React.ComponentProps<typeof BaseSeparator>) {
  return (
    <BaseSeparator
      data-slot="separator"
      orientation={orientation}
      className={cn(
        'shrink-0 bg-glaze-n100',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className,
      )}
      {...props}
    />
  )
}
```
