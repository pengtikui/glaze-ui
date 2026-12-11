# ScrollArea (滚动区)

> 带自定义滚动条的滚动容器。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/scroll-area
```

- **Registry JSON**: `/r/scroll-area.json`
- **Import Path**: `@/components/ui/scroll-area`
- **Exports**: `ScrollArea`, `ScrollBar`
- **Base UI Primitive**: `@base-ui/react/scroll-area` ([Base UI Docs](https://base-ui.com/react/components/scroll-area))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`

## API Reference

### ScrollArea

Extends: `React.ComponentProps<typeof BaseScrollArea.Root>`

Inherits standard Base UI / HTML element props.

### ScrollBar

Extends: `React.ComponentProps<typeof BaseScrollArea.Scrollbar>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-hovering` | 指针悬停在滚动区上方 |
| `data-scrolling` | 正在发生滚动 |

## Source Code

```tsx
import * as React from 'react'
import { ScrollArea as BaseScrollArea } from '@base-ui/react/scroll-area'
import { cn } from 'cn'

/** 滚动容器，默认带一条竖向滚动条；横向滚动在 children 里加 `<ScrollBar orientation="horizontal" />`。 */
export function ScrollArea({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseScrollArea.Root>) {
  return (
    <BaseScrollArea.Root
      data-slot="scroll-area"
      className={cn('relative overflow-hidden', className)}
      {...props}
    >
      <BaseScrollArea.Viewport
        data-slot="scroll-area-viewport"
        className="h-full w-full overscroll-contain rounded-[inherit] outline-none"
      >
        <BaseScrollArea.Content data-slot="scroll-area-content">{children}</BaseScrollArea.Content>
      </BaseScrollArea.Viewport>
      <ScrollBar />
    </BaseScrollArea.Root>
  )
}

export function ScrollBar({
  orientation = 'vertical',
  className,
  ...props
}: React.ComponentProps<typeof BaseScrollArea.Scrollbar>) {
  return (
    <BaseScrollArea.Scrollbar
      data-slot="scroll-area-scrollbar"
      orientation={orientation}
      className={cn(
        'm-1 flex justify-center rounded-full bg-transparent opacity-0 transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-hovering:opacity-100 data-scrolling:opacity-100',
        orientation === 'vertical' ? 'w-1.5' : 'h-1.5 flex-col',
        className,
      )}
      {...props}
    >
      <BaseScrollArea.Thumb
        data-slot="scroll-area-thumb"
        className={cn(
          'rounded-full bg-glaze-n300',
          orientation === 'vertical' ? 'w-full' : 'h-full',
        )}
      />
    </BaseScrollArea.Scrollbar>
  )
}
```
