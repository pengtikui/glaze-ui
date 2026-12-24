# Table

> Base table with three row densities and optional sticky header.

- Install: `npx shadcn@latest add @glaze/table`
- Import from: `@/components/ui/table`
- Exports: `Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`, `TableCell`, `TableCaption`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/table.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/table-demo.json

## Usage

```tsx
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <Table>
      <TableCaption>Core cluster node usage</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Node</TableHead>
          <TableHead>Role</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">CPU</TableHead>
          <TableHead className="text-right">Memory</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">k8s-sh-01</TableCell>
          <TableCell><HueTag size="sm">Ingress</HueTag></TableCell>
          <TableCell><StatusPill status="normal">Online</StatusPill></TableCell>
          <TableCell className="text-right font-glaze-mono">38%</TableCell>
          <TableCell className="text-right font-glaze-mono">12.4 GB</TableCell>
        </TableRow>
        <TableRow data-state="selected">
          <TableCell className="font-medium">k8s-sg-01</TableCell>
          <TableCell><HueTag hue="aqua" size="sm">Worker</HueTag></TableCell>
          <TableCell><StatusPill status="warning">High load</StatusPill></TableCell>
          <TableCell className="text-right font-glaze-mono">72%</TableCell>
          <TableCell className="text-right font-glaze-mono">29.8 GB</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Cluster total</TableCell>
          <TableCell className="text-right font-glaze-mono">Avg 58%</TableCell>
          <TableCell className="text-right font-glaze-mono">90.4 GB</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}
```

## Examples

### Density

density accepts compact, comfortable, or spacious.

```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function Example() {
  return (
    <Table density="compact">
      <TableHeader>
        <TableRow>
          <TableHead>Node</TableHead>
          <TableHead className="text-right">CPU</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">k8s-sh-01</TableCell>
          <TableCell className="text-right font-glaze-mono">38%</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
```

### Sticky header scroll

Pass stickyHeader and constrain max-height on [data-slot=table-container] to pin the header while scrolling.

```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function Example() {
  return (
    <Table stickyHeader density="compact" className="[&_[data-slot=table-container]]:max-h-56">
      <TableHeader>
        <TableRow>
          <TableHead>Node</TableHead>
          <TableHead>Region</TableHead>
          <TableHead className="text-right">CPU</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: 10 }, (_, i) => (
          <TableRow key={i}>
            <TableCell className="font-medium">edge-node-0{i + 1}</TableCell>
            <TableCell>Shanghai</TableCell>
            <TableCell className="text-right font-glaze-mono">{22 + i * 6}%</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
```

## When to Use & Alternatives

- Lightweight static tables, structured comparisons, or externally managed tabular data

| Alternative | When to Choose It Instead |
| --- | --- |
| [DataTable](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/data-table.md) | Column sorting, search filtering, column visibility, pagination, or bulk selection |
| [KeyValueList](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/key-value-list.md) | Attributes of a single object |

## API Reference

### Table

Also takes the props of [`<table>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/table).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `density?` | `TableDensity` | `'comfortable'` | Row height |
| `stickyHeader?` | `boolean` | `false` | Sticky header; the outer scroll container is 540px max height by default, change it with `[&_[data-slot=table-container]]:max-h-80` |

### TableHeader

Also takes the props of [`<thead>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/thead).

### TableBody

Also takes the props of [`<tbody>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tbody).

### TableFooter

Also takes the props of [`<tfoot>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tfoot).

### TableRow

Also takes the props of [`<tr>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/tr).

### TableHead

Also takes the props of [`<th>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/th).

### TableCell

Also takes the props of [`<td>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/td).

### TableCaption

Also takes the props of [`<caption>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/caption).

### Types

- `TableDensity` = `'compact' \| 'comfortable' \| 'spacious'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-density` | Table row density (compact | comfortable | spacious) |
| `data-state` | Highlights row background when set to selected |
