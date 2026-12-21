# Toolbar

> Horizontal bar of buttons, groups, and separators.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/toolbar
```

- **Registry JSON**: `/r/toolbar.json`
- **Import Path**: `@/components/ui/toolbar`
- **Exports**: `Toolbar`, `ToolbarButton`, `ToolbarGroup`, `ToolbarSeparator`, `ToolbarLink`, `ToolbarInput`
- **Base UI Primitive**: `@base-ui/react/toolbar` ([Base UI Docs](https://base-ui.com/react/components/toolbar))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## API Reference

### Toolbar

Extends: `React.ComponentProps<typeof BaseToolbar.Root>`

Inherits standard Base UI / HTML element props.

### ToolbarButton

Extends: `React.ComponentProps<typeof BaseToolbar.Button>`

Inherits standard Base UI / HTML element props.

### ToolbarGroup

Extends: `React.ComponentProps<typeof BaseToolbar.Group>`

Inherits standard Base UI / HTML element props.

### ToolbarSeparator

Extends: `React.ComponentProps<typeof BaseToolbar.Separator>`

Inherits standard Base UI / HTML element props.

### ToolbarLink

Extends: `React.ComponentProps<typeof BaseToolbar.Link>`

Inherits standard Base UI / HTML element props.

### ToolbarInput

Extends: `React.ComponentProps<typeof BaseToolbar.Input>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-orientation` | Layout orientation |

## Source Code

```tsx
import * as React from 'react'
import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'

export function Toolbar({
  className,
  ...props
}: React.ComponentProps<typeof BaseToolbar.Root>) {
  return (
    <BaseToolbar.Root
      data-slot="toolbar"
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-full bg-glaze-n50 p-1.5',
        className,
      )}
      {...props}
    />
  )
}

/** Toolbar button. Pressed state reads `aria-pressed` / `data-pressed`; use with `render={<Toggle />}` for toggle buttons. */
export function ToolbarButton({
  className,
  ...props
}: React.ComponentProps<typeof BaseToolbar.Button>) {
  return (
    <BaseToolbar.Button
      data-slot="toolbar-button"
      className={cn(
        'inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-[14px] font-semibold outline-none',
        PRESS_CLASS,
        'text-glaze-n700 hover:bg-glaze-raised hover:text-glaze-n900',
        'aria-pressed:bg-glaze-inverse aria-pressed:text-glaze-on-inverse data-pressed:bg-glaze-inverse data-pressed:text-glaze-on-inverse',
        'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        'data-disabled:pointer-events-none data-disabled:opacity-40',
        className,
      )}
      {...props}
    />
  )
}

export function ToolbarGroup({
  className,
  ...props
}: React.ComponentProps<typeof BaseToolbar.Group>) {
  return (
    <BaseToolbar.Group
      data-slot="toolbar-group"
      className={cn('inline-flex items-center gap-1', className)}
      {...props}
    />
  )
}

export function ToolbarSeparator({
  className,
  ...props
}: React.ComponentProps<typeof BaseToolbar.Separator>) {
  return (
    <BaseToolbar.Separator
      data-slot="toolbar-separator"
      className={cn('mx-1 h-4 w-px bg-glaze-n300', className)}
      {...props}
    />
  )
}

export function ToolbarLink({
  className,
  ...props
}: React.ComponentProps<typeof BaseToolbar.Link>) {
  return (
    <BaseToolbar.Link
      data-slot="toolbar-link"
      className={cn(
        'inline-flex h-8 items-center rounded-full px-3 text-[14px] font-semibold text-glaze-periwinkle-700 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-periwinkle-100',
        className,
      )}
      {...props}
    />
  )
}

export function ToolbarInput({
  className,
  ...props
}: React.ComponentProps<typeof BaseToolbar.Input>) {
  return (
    <BaseToolbar.Input
      data-slot="toolbar-input"
      className={cn(
        'h-8 min-w-0 rounded-full bg-glaze-n0 px-3 text-[14px] text-glaze-n900 outline-none placeholder:text-glaze-n500',
        'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        'data-disabled:pointer-events-none data-disabled:opacity-40',
        className,
      )}
      {...props}
    />
  )
}
```
