# Pagination

> Standalone pill pagination with first, last, and ellipsis truncation.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/pagination
```

- **Registry JSON**: `/r/pagination.json`
- **Import Path**: `@/components/ui/pagination`
- **Exports**: `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationFirst`, `PaginationLast`, `PaginationEllipsis`, `getPaginationRange`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`

## When to Use & Alternatives

- Server-paginated lists, search results, or card grids with explicit page numbers and navigation

| Alternative | When to Choose It Instead |
| --- | --- |
| [DataTable](/llms/components/data-table.md) | Full-featured data table with built-in sorting, filtering, pagination, and bulk actions |

## API Reference

### Pagination

Extends: `React.ComponentProps<'nav'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `PaginationSize` | `'sm'` | Page button size |

### PaginationContent

Extends: `React.ComponentProps<'ul'>`

Inherits standard Base UI / HTML element props.

### PaginationItem

Extends: `React.ComponentProps<'li'>`

Inherits standard Base UI / HTML element props.

### PaginationLink

Extends: `useRender.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `isActive?` | `boolean` | `false` | Whether this is the current page |
| `size?` | `PaginationSize` | — | Overrides the size of the parent Pagination |

### PaginationPrevious

Extends: `useRender.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `PaginationSize` | — | — |

### PaginationNext

Extends: `useRender.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `PaginationSize` | — | — |

### PaginationFirst

Extends: `useRender.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `PaginationSize` | — | — |

### PaginationLast

Extends: `useRender.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `PaginationSize` | — | — |

### PaginationEllipsis

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### getPaginationRange

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-size` | Page item size (sm | md) |
| `data-active` | Present on the active page item |

## Source Code

```tsx
import * as React from 'react'
import { useRender } from '@base-ui/react/use-render'
import {
  CaretDoubleLeft,
  CaretDoubleRight,
  CaretLeft,
  CaretRight,
  DotsThree,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'

export type PaginationSize = 'sm' | 'md'

export interface PaginationProps extends React.ComponentProps<'nav'> {
  /** Page button size */
  size?: PaginationSize
}

const PaginationContext = React.createContext<PaginationSize>('sm')

export function Pagination({
  size = 'sm',
  'aria-label': ariaLabel = '分页导航',
  className,
  ...props
}: PaginationProps) {
  return (
    <PaginationContext.Provider value={size}>
      <nav
        data-slot="pagination"
        data-size={size}
        role="navigation"
        aria-label={ariaLabel}
        className={cn('flex items-center justify-center', className)}
        {...props}
      />
    </PaginationContext.Provider>
  )
}

export function PaginationContent({ className, ...props }: React.ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn('m-0 flex flex-row items-center gap-1 p-0 list-none', className)}
      {...props}
    />
  )
}

export function PaginationItem({ className, ...props }: React.ComponentProps<'li'>) {
  return <li data-slot="pagination-item" className={cn('inline-flex', className)} {...props} />
}

export interface PaginationLinkProps extends useRender.ComponentProps<'button'> {
  /** Whether this is the current page */
  isActive?: boolean
  /** Overrides the size of the parent Pagination */
  size?: PaginationSize
}

const LINK_SIZE_CLASSES: Record<PaginationSize, string> = {
  sm: 'h-8 min-w-8 px-2 text-[12px]',
  md: 'h-9 min-w-9 px-2.5 text-[14px]',
}

/** Page button; for links pass `render={<a href="…" />}`. */
export function PaginationLink({
  isActive = false,
  size: sizeProp,
  render,
  className,
  ...props
}: PaginationLinkProps) {
  const ctxSize = React.useContext(PaginationContext)
  const size = sizeProp ?? ctxSize

  return useRender({
    defaultTagName: 'button',
    render,
    props: {
      type: render ? undefined : 'button',
      'data-slot': 'pagination-link',
      'data-active': isActive ? '' : undefined,
      'aria-current': isActive ? 'page' : undefined,
      className: cn(
        'inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full font-glaze-mono font-semibold tabular-nums no-underline select-none outline-none',
        PRESS_CLASS,
        'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        'disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40',
        LINK_SIZE_CLASSES[size],
        isActive
          ? 'bg-glaze-inverse text-glaze-on-inverse'
          : 'bg-transparent text-glaze-n700 hover:bg-glaze-n50 hover:text-glaze-n900',
        className,
      ),
      ...props,
    },
  })
}

const NAV_BUTTON_BASE = cn(
  'inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 rounded-full bg-glaze-n25 font-sans font-semibold text-glaze-n700 no-underline select-none outline-none',
  PRESS_CLASS,
  'hover:bg-glaze-n100 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
  'disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40',
)

export interface PaginationNavButtonProps extends useRender.ComponentProps<'button'> {
  size?: PaginationSize
}

function renderNavButton(
  slot: string,
  defaultLabel: string,
  icon: React.ReactNode,
  { size: sizeProp, render, className, children, ...props }: PaginationNavButtonProps,
  iconAfter = false,
) {
  const ctxSize = React.useContext(PaginationContext)
  const size = sizeProp ?? ctxSize
  const hasLabel = children !== undefined && children !== null && children !== false
  const iconOnlyClass = size === 'md' ? 'h-9 w-9 p-0' : 'h-8 w-8 p-0'
  const labeledClass = size === 'md' ? 'h-9 px-3 text-[13px]' : 'h-8 px-2.5 text-[12px]'

  return useRender({
    defaultTagName: 'button',
    render,
    props: {
      type: render ? undefined : 'button',
      'data-slot': slot,
      'aria-label': hasLabel ? undefined : defaultLabel,
      className: cn(NAV_BUTTON_BASE, hasLabel ? labeledClass : iconOnlyClass, className),
      children: hasLabel ? (
        iconAfter ? (
          <>
            {children}
            {icon}
          </>
        ) : (
          <>
            {icon}
            {children}
          </>
        )
      ) : (
        icon
      ),
      ...props,
    },
  })
}

export function PaginationPrevious(props: PaginationNavButtonProps) {
  return renderNavButton(
    'pagination-previous',
    '上一页',
    <CaretLeft size={14} weight="bold" />,
    props,
  )
}

export function PaginationNext(props: PaginationNavButtonProps) {
  return renderNavButton(
    'pagination-next',
    '下一页',
    <CaretRight size={14} weight="bold" />,
    props,
    true,
  )
}

export function PaginationFirst(props: PaginationNavButtonProps) {
  return renderNavButton(
    'pagination-first',
    '首页',
    <CaretDoubleLeft size={14} weight="bold" />,
    props,
  )
}

export function PaginationLast(props: PaginationNavButtonProps) {
  return renderNavButton(
    'pagination-last',
    '末页',
    <CaretDoubleRight size={14} weight="bold" />,
    props,
    true,
  )
}

export function PaginationEllipsis({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="pagination-ellipsis"
      aria-hidden="true"
      className={cn(
        'inline-flex h-8 w-7 items-center justify-center text-glaze-n500 select-none',
        className,
      )}
      {...props}
    >
      <DotsThree size={16} weight="bold" />
      <span className="sr-only">更多页码</span>
    </span>
  )
}

/**
 * Computes the visible page sequence with ellipses (1-based), e.g. `[1, 'ellipsis', 4, 5, 6, 'ellipsis', 12]`.
 */
export function getPaginationRange(
  page: number,
  totalPages: number,
  siblingCount = 1,
): (number | 'ellipsis')[] {
  const total = Math.max(1, totalPages)
  const current = Math.min(Math.max(1, page), total)
  const maxVisible = siblingCount * 2 + 3

  if (total <= maxVisible) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  const items: (number | 'ellipsis')[] = [1]
  const start = Math.max(2, current - siblingCount)
  const end = Math.min(total - 1, current + siblingCount)

  if (start > 2) items.push('ellipsis')
  for (let p = start; p <= end; p++) items.push(p)
  if (end < total - 1) items.push('ellipsis')
  items.push(total)

  return items
}
```
