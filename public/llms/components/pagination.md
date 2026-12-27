# Pagination

> Standalone pill pagination with first, last, and ellipsis truncation.

- Install: `npx shadcn@latest add @glaze/pagination`
- Import from: `@/components/ui/pagination`
- Exports: `Pagination`, `PaginationContent`, `PaginationItem`, `PaginationLink`, `PaginationPrevious`, `PaginationNext`, `PaginationFirst`, `PaginationLast`, `PaginationEllipsis`, `getPaginationRange`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/pagination.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/pagination-demo.json

## Usage

```tsx
import * as React from 'react'
import {
  getPaginationRange,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

export function Example() {
  const [page, setPage] = React.useState(4)
  const totalPages = 12
  return (
    <Pagination aria-label="List pages">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled={page <= 1} onClick={() => setPage(page - 1)} />
        </PaginationItem>
        {getPaginationRange(page, totalPages).map((item, i) => (
          <PaginationItem key={item === 'ellipsis' ? `el-${i}` : item}>
            {item === 'ellipsis' ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink active={item === page} onClick={() => setPage(item)}>
                {item}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext disabled={page >= totalPages} onClick={() => setPage(page + 1)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
```

## Examples

### Labeled prev/next

```tsx
import * as React from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

export function Example() {
  const [page, setPage] = React.useState(2)
  return (
    <Pagination aria-label="Pages with text labels" size="md">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            Previous
          </PaginationPrevious>
        </PaginationItem>
        {[1, 2, 3, 4].map((p) => (
          <PaginationItem key={p}>
            <PaginationLink active={p === page} onClick={() => setPage(p)}>{p}</PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext disabled={page >= 4} onClick={() => setPage((p) => p + 1)}>
            Next
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
```

### First/last buttons and link rendering

Jump to ends with PaginationFirst and PaginationLast; pass <a> via render for server links and configure siblingCount with getPaginationRange.

```tsx
import {
  getPaginationRange,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

export function Example() {
  return (
    <Pagination aria-label="Page links">
      <PaginationContent>
        <PaginationItem><PaginationFirst render={<a href="?page=1" />} /></PaginationItem>
        <PaginationItem><PaginationPrevious render={<a href="?page=5" />} /></PaginationItem>
        {getPaginationRange(6, 20, 2).map((item, i) => (
          <PaginationItem key={item === 'ellipsis' ? `el-${i}` : item}>
            {item === 'ellipsis' ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink active={item === 6} render={<a href={`?page=${item}`} />}>
                {item}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem><PaginationNext render={<a href="?page=7" />} /></PaginationItem>
        <PaginationItem><PaginationLast render={<a href="?page=20" />} /></PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}
```

## When to Use & Alternatives

- Server-paginated lists, search results, or card grids with explicit page numbers and navigation

| Alternative | When to Choose It Instead |
| --- | --- |
| [DataTable](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/data-table.md) | Full-featured data table with built-in sorting, filtering, pagination, and bulk actions |

## API Reference

### Pagination

Also takes the props of [`<nav>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `PaginationSize` | `'sm'` | Page button size |

### PaginationContent

Also takes the props of [`<ul>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul).

### PaginationItem

Also takes the props of [`<li>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li).

### PaginationLink

Also takes the props of [useRender (`render` prop)](https://base-ui.com/react/utils/use-render.md), [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | `false` | Whether this is the current page |
| `size?` | `PaginationSize` | — | Overrides the size of the parent Pagination |

### PaginationPrevious

Also takes the props of [useRender (`render` prop)](https://base-ui.com/react/utils/use-render.md), [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `PaginationSize` | — | Button size; follows Pagination's size when omitted |

### PaginationNext

Also takes the props of [useRender (`render` prop)](https://base-ui.com/react/utils/use-render.md), [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `PaginationSize` | — | Button size; follows Pagination's size when omitted |

### PaginationFirst

Also takes the props of [useRender (`render` prop)](https://base-ui.com/react/utils/use-render.md), [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `PaginationSize` | — | Button size; follows Pagination's size when omitted |

### PaginationLast

Also takes the props of [useRender (`render` prop)](https://base-ui.com/react/utils/use-render.md), [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `PaginationSize` | — | Button size; follows Pagination's size when omitted |

### PaginationEllipsis

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### getPaginationRange

No props.

### Types

- `PaginationSize` = `'sm' \| 'md'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-size` | Page item size (sm | md) |
| `data-active` | Present on the active page item |
