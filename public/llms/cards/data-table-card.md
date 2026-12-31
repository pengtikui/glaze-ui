# DataTableCard

> Data Table (F1) — Full-width table with sorting, search, filters, and column visibility

- Install: `npx shadcn@latest add @glaze/data-table-card`
- Import: `import { DataTableCard } from '@/components/cards/data-table-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px; `f` full width, min height auto (default)
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/data-table-card.json

## Usage

```tsx
import { DataTableCard, type DataTableRow } from '@/components/cards/data-table-card'

const SAMPLE_TABLE_ROWS: DataTableRow[] = [
  {
    id: '1',
    name: 'Q4 planning',
    group: 'Planning',
    groupHue: 'periwinkle',
    owner: 'Liam Brooks',
    ownerAvatar: 'L',
    ownerHue: 'rose',
    progress: 100,
    stateKey: 'done',
    stateLabel: 'Done',
    status: 'normal',
    updatedAt: 'Nov 20',
  },
  {
    id: '2',
    name: 'Design review',
    group: 'Design',
    groupHue: 'lilac',
    owner: 'Zoe Miller',
    ownerAvatar: 'Z',
    ownerHue: 'aqua',
    progress: 75,
    stateKey: 'doing',
    stateLabel: 'In progress',
    status: 'info',
    updatedAt: 'Today 11:00',
  },
  {
    id: '3',
    name: 'Perf regression',
    group: 'Engineering',
    groupHue: 'sky',
    owner: 'Chloe Evans',
    ownerAvatar: 'C',
    ownerHue: 'lemon',
    progress: 40,
    stateKey: 'risk',
    stateLabel: 'At risk',
    status: 'error',
    updatedAt: 'Today 09:20',
  },
]

export function Example() {
  return <DataTableCard tone="white" title="Deliverables" rows={SAMPLE_TABLE_ROWS} />
}
```

## Props

### DataTableCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Table heading, also used in the search placeholder |
| `rows` | `DataTableRow[]` | — | Rows of the table: 6 per page, 4 in `l`, where the group and update time columns start hidden |
| `filterOptions?` | `{ value: TaskFilterState; label: string }[]` | `[ { value: 'all', label: 'All' }, { value: 'doing', label: 'In progress' }, { value: 'done', label: 'Done' }, ]` | Choices of the state filter, the 'all' entry labels the unfiltered state |
| `tone?` | `TileTone` | `'white'` | Card background |
| `headerAction?` | `React.ReactNode` | — | Content on the right side of the header, omit to hide |

### Types

**`DataTableRow`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `name` | `string` | Yes |
| `group` | `string` | Yes |
| `groupHue` | `Hue` | Yes |
| `owner` | `string` | Yes |
| `ownerAvatar` | `string` | Yes |
| `ownerHue` | `Hue` | Yes |
| `progress` | `number` | Yes |
| `stateKey` | `Exclude<TaskFilterState, 'all'>` | Yes |
| `stateLabel` | `string` | Yes |
| `status` | `Status` | Yes |
| `updatedAt` | `string` | Yes |

- `TaskFilterState` = `'all' \| 'doing' \| 'done' \| 'risk' \| 'todo'`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [data-table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/data-table.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/tokens`
- npm: `cn`
