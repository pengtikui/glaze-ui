# Table

> Base table with three row densities and optional sticky header.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/table
```

- **Registry JSON**: `/r/table.json`
- **Import Path**: `@/components/ui/table`
- **Exports**: `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/style`

## When to Use & Alternatives

- Lightweight static tables, structured comparisons, or externally managed tabular data

| Alternative | When to Choose It Instead |
| --- | --- |
| [DataTable](/llms/components/data-table.md) | Column sorting, search filtering, column visibility, pagination, or bulk selection |
| [KeyValueList](/llms/components/key-value-list.md) | Attributes of a single object |

## API Reference

### Table

Extends: `React.ComponentProps<'table'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `density?` | `TableDensity` | `'comfortable'` | Row height |
| `stickyHeader?` | `boolean` | `false` | Sticky header; the outer scroll container is 540px max height by default, change it with `[&_[data-slot=table-container]]:max-h-80` |

### TableHeader

Extends: `React.ComponentProps<'thead'>`

Inherits standard Base UI / HTML element props.

### TableBody

Extends: `React.ComponentProps<'tbody'>`

Inherits standard Base UI / HTML element props.

### TableFooter

Extends: `React.ComponentProps<'tfoot'>`

Inherits standard Base UI / HTML element props.

### TableRow

Extends: `React.ComponentProps<'tr'>`

Inherits standard Base UI / HTML element props.

### TableHead

Extends: `React.ComponentProps<'th'>`

Inherits standard Base UI / HTML element props.

### TableCell

Extends: `React.ComponentProps<'td'>`

Inherits standard Base UI / HTML element props.

### TableCaption

Extends: `React.ComponentProps<'caption'>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-density` | Table row density (compact | comfortable | spacious) |
| `data-state` | Highlights row background when set to selected |

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'

export type TableDensity = 'compact' | 'comfortable' | 'spacious'

export interface TableProps extends React.ComponentProps<'table'> {
  /** Row height */
  density?: TableDensity
  /** Sticky header; the outer scroll container is 540px max height by default, change it with `[&_[data-slot=table-container]]:max-h-80` */
  stickyHeader?: boolean
}

const DENSITY_CELL_PADDING: Record<TableDensity, string> = {
  compact: 'py-2 px-3',
  comfortable: 'py-3 px-3.5',
  spacious: 'py-4 px-4',
}

const DENSITY_HEAD_PADDING: Record<TableDensity, string> = {
  compact: 'py-2 px-3',
  comfortable: 'py-2.5 px-3.5',
  spacious: 'py-3 px-4',
}

const TableContext = React.createContext<{ density: TableDensity; stickyHeader: boolean }>({
  density: 'comfortable',
  stickyHeader: false,
})

/** The table itself, wrapped in a horizontal scroll container (`data-slot="table-container"`). */
export function Table({
  density = 'comfortable',
  stickyHeader = false,
  className,
  ...props
}: TableProps) {
  const context = React.useMemo(() => ({ density, stickyHeader }), [density, stickyHeader])
  return (
    <TableContext.Provider value={context}>
      <div
        data-slot="table-container"
        className={cn('w-full overflow-x-auto', stickyHeader && 'max-h-[540px] overflow-y-auto')}
      >
        <table
          data-slot="table"
          data-density={density}
          className={cn(
            'w-full border-collapse text-left text-[14px] text-glaze-n900 tabular-nums',
            className,
          )}
          {...props}
        />
      </div>
    </TableContext.Provider>
  )
}

export function TableHeader({ className, ...props }: React.ComponentProps<'thead'>) {
  return (
    <thead
      data-slot="table-header"
      className={cn(
        'text-[12px] font-semibold text-glaze-n600 [&_tr]:hover:bg-transparent',
        className,
      )}
      {...props}
    />
  )
}

export function TableBody({ className, ...props }: React.ComponentProps<'tbody'>) {
  return (
    <tbody
      data-slot="table-body"
      className={cn('divide-y divide-glaze-n50', className)}
      {...props}
    />
  )
}

export function TableFooter({ className, ...props }: React.ComponentProps<'tfoot'>) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        'border-t border-glaze-n100 bg-glaze-n25/70 font-semibold text-glaze-n900 [&_tr]:hover:bg-transparent',
        className,
      )}
      {...props}
    />
  )
}

/** Pass `data-state="selected"` for selected rows. */
export function TableRow({ className, ...props }: React.ComponentProps<'tr'>) {
  return (
    <tr
      data-slot="table-row"
      className={cn(
        'transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-glaze-n25/85',
        'data-[state=selected]:bg-glaze-periwinkle-50/85 data-[state=selected]:hover:bg-glaze-periwinkle-50',
        className,
      )}
      {...props}
    />
  )
}

export function TableHead({ className, ...props }: React.ComponentProps<'th'>) {
  const { density, stickyHeader } = React.useContext(TableContext)
  return (
    <th
      data-slot="table-head"
      className={cn(
        'border-b border-glaze-n150 text-left font-semibold whitespace-nowrap text-glaze-n600 select-none',
        DENSITY_HEAD_PADDING[density],
        stickyHeader && 'sticky top-0 z-10 bg-glaze-n0',
        className,
      )}
      {...props}
    />
  )
}

export function TableCell({ className, ...props }: React.ComponentProps<'td'>) {
  const { density } = React.useContext(TableContext)
  return (
    <td
      data-slot="table-cell"
      className={cn('align-middle text-glaze-n900', DENSITY_CELL_PADDING[density], className)}
      {...props}
    />
  )
}

export function TableCaption({ className, ...props }: React.ComponentProps<'caption'>) {
  return (
    <caption
      data-slot="table-caption"
      className={cn('mt-3 text-[12px] text-glaze-n600', className)}
      {...props}
    />
  )
}
```
