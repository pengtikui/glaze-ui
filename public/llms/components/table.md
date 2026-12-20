# Table (表格)

> 基础表格，有三种行高，表头可吸顶。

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

- 轻量静态数据展示、键值对比或已由外部控制好数据的简单表格

| Alternative | When to Choose It Instead |
| --- | --- |
| [DataTable (数据表格)](/llms/components/data-table.md) | 需要列排序、搜索过滤、列显隐、分页或勾选批量操作 |
| [KeyValueList (属性列表)](/llms/components/key-value-list.md) | 只展示单条对象的属性名与值 |

## API Reference

### Table

Extends: `React.ComponentProps<'table'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `density?` | `TableDensity` | `'comfortable'` | 行高 |
| `stickyHeader?` | `boolean` | `false` | 表头吸顶；外层滚动容器默认最高 540px，可用 `[&_[data-slot=table-container]]:max-h-80` 改 |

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
| `data-density` | 表格密度（compact | comfortable | spacious） |
| `data-state` | 行上传 selected 时显示选中底色 |

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'

export type TableDensity = 'compact' | 'comfortable' | 'spacious'

export interface TableProps extends React.ComponentProps<'table'> {
  /** 行高 */
  density?: TableDensity
  /** 表头吸顶；外层滚动容器默认最高 540px，可用 `[&_[data-slot=table-container]]:max-h-80` 改 */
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

/** 表格本体，外面包一层横向滚动容器（`data-slot="table-container"`）。 */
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

/** 选中行传 `data-state="selected"`。 */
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
