# WorkspaceSpreadsheetBlock

> Budget Spreadsheet — A monthly budget sheet with working formulas and weekly spending.

- Live formulas
- Range totals
- Context menu

- Install: `npx shadcn@latest add @glaze/workspace-spreadsheet-block`
- Import: `import { WorkspaceSpreadsheetBlock } from '@/components/blocks/workspace-spreadsheet-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/workspace-spreadsheet-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/workspace-spreadsheet-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { WorkspaceSpreadsheetBlock } from '@/components/blocks/workspace-spreadsheet-block'

export function Example() {
  return <WorkspaceSpreadsheetBlock />
}
```

## Props

### WorkspaceSpreadsheetBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Monthly budget, Mission St'` | Sheet name in the header, also the label of the grid |
| `columns?` | `string[]` | `DEFAULT_COLUMNS` | Column headings in row 1; the first one is the item name |
| `groups?` | `BudgetGroup[]` | `DEFAULT_GROUPS` | Budget lines by group: a row per item with its weekly spend, totals are formulas |
| `month?` | `Date` | — | Month on screen; pass it together with onMonthChange to control it |
| `defaultMonth?` | `Date` | `new Date(2026, 10, 1)` | Month the sheet opens on |
| `onMonthChange?` | `(month: Date, eventDetails: WorkspaceSpreadsheetBlockChangeEventDetails) => void` | — | Called with the next month when one is picked |
| `sheets?` | `Record<string, Record<string, string>>` | — | Edited cells by month (`2026-11`) and address; a month in here replaces its generated sheet |
| `defaultSheets?` | `Record<string, Record<string, string>>` | `{}` | Edited sheets the block starts with when it manages them itself |
| `onSheetsChange?` | `( sheets: Record<string, Record<string, string>>, eventDetails: WorkspaceSpreadsheetBlockChangeEventDetails, ) => void` | — | Called with the next sheets when cells are typed in, pasted or cleared |
| `marks?` | `Record<string, Hue>` | — | Cell background by address; pass it together with onMarksChange to control it |
| `defaultMarks?` | `Record<string, Hue>` | `{}` | Cell backgrounds the block starts with when it manages them itself |
| `onMarksChange?` | `(marks: Record<string, Hue>, eventDetails: WorkspaceSpreadsheetBlockChangeEventDetails) => void` | — | Called with the next backgrounds when a fill is picked for the selected cells |
| `onCellsChange?` | `(cells: Record<string, string>, month: Date) => void` | — | Called with every filled cell of the month, keyed by address such as `B3`, after an edit |

### Types

**`BudgetGroup`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `hue` | `Hue` | Yes | Background color of the group row |
| `items` | `{ name: string; budget: number; weeks: [number, number, number, number] }[]` | Yes | Budget lines: the planned amount and what was spent in each of the four weeks |

- `WorkspaceSpreadsheetBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'keyboard' \| 'none'>`

## Built from

- UI components: [context-menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/context-menu.md), [month-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/month-picker.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
