# Toolbar (工具栏)

> 集成按钮、分组、分隔线与链接的胶囊操作工具栏，支持左右方向键漫游焦点。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/toolbar
```

- **Registry JSON**: `/r/toolbar.json`
- **Import Path**: `@/components/ui/toolbar`
- **Exports**: `Toolbar`, `ToolbarButton`, `ToolbarGroup`, `ToolbarSeparator`, `ToolbarLink`
- **Base UI Primitive**: `@base-ui/react/toolbar` ([Base UI Docs](https://base-ui.com/react/components/toolbar))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## API Reference

### Toolbar

Inherits standard Base UI / HTML element props.

### ToolbarButton

Inherits standard Base UI / HTML element props.

### ToolbarGroup

Inherits standard Base UI / HTML element props.

### ToolbarSeparator

Inherits standard Base UI / HTML element props.

### ToolbarLink

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-orientation` | 排列方向 |

## Source Code

```tsx
import * as React from 'react'
import { Toolbar as BaseToolbar } from '@base-ui/react/toolbar'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'

export function Toolbar({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseToolbar.Root>) {
  return (
    <BaseToolbar.Root
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-full bg-glaze-n50 p-1.5',
        className,
      )}
      {...props}
    />
  )
}

export function ToolbarButton({
  className,
  active,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseToolbar.Button> & {
  active?: boolean
}) {
  return (
    <BaseToolbar.Button
      className={cn(
        'inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-[13px] font-semibold outline-none',
        PRESS_CLASS,
        active
          ? 'bg-glaze-inverse text-glaze-on-inverse'
          : 'text-glaze-n700 hover:bg-glaze-raised hover:text-glaze-n900',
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
}: React.ComponentPropsWithoutRef<typeof BaseToolbar.Group>) {
  return (
    <BaseToolbar.Group
      className={cn('inline-flex items-center gap-1', className)}
      {...props}
    />
  )
}

export function ToolbarSeparator({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseToolbar.Separator>) {
  return (
    <BaseToolbar.Separator
      className={cn('mx-1 h-4 w-px bg-glaze-n300', className)}
      {...props}
    />
  )
}

export function ToolbarLink({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof BaseToolbar.Link>) {
  return (
    <BaseToolbar.Link
      className={cn(
        'inline-flex h-8 items-center rounded-full px-3 text-[13px] font-semibold text-glaze-periwinkle-700 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-periwinkle-100',
        className,
      )}
      {...props}
    />
  )
}
```
