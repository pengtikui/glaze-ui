# CsvImportBlock

> CSV Import — Three-step CSV import wizard covering upload, column mapping, and row validation.

- Stepper-guided upload and schema mapping flow
- Per-column dropdown mapping to target fields
- Invalid row highlighting with automatic skip option

- Install: `npx shadcn@latest add @glaze/csv-import-block`
- Import: `import { CsvImportBlock } from '@/components/blocks/csv-import-block'`
- Category: dashboard
- Preview route on the docs site: `/view/blocks/csv-import-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/csv-import-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { CsvImportBlock } from '@/components/blocks/csv-import-block'

export function Example() {
  return <CsvImportBlock />
}
```

## Props

### CsvImportBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Import CSV'` | Block title |
| `subtitle?` | `string` | — | Subtitle; defaults to the file name and sample row count |
| `defaultFileName?` | `string` | `'team-members-2026.csv'` | File name shown by default |
| `defaultStep?` | `0 \| 1 \| 2` | `1` | Initial step index (0 upload / 1 map / 2 validate) |
| `sourceColumns?` | `CsvSourceColumn[]` | `DEFAULT_SOURCE_COLUMNS` | Source header column definitions |
| `targetFields?` | `CsvTargetField[]` | `DEFAULT_TARGET_FIELDS` | Available target fields |
| `previewRows?` | `CsvPreviewRow[]` | `DEFAULT_PREVIEW_ROWS` | Validation preview rows |
| `mapping?` | `Record<string, string>` | — | Target field per source column; pass it together with onMappingChange to control the mapping |
| `defaultMapping?` | `Record<string, string>` | — | Mapping the block starts with; without it each column uses its defaultTarget |
| `onMappingChange?` | `(mapping: Record<string, string>, eventDetails: CsvImportBlockChangeEventDetails) => void` | — | Called with the next mapping when a column is pointed at another target field |
| `onFileSelect?` | `(file: File) => void` | — | Called when a new CSV file is selected |
| `onImport?` | `(result: CsvImportResult) => void` | — | Called when the confirm import button is clicked |

### Types

**`CsvSourceColumn`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `source` | `string` | Yes | Source header column name |
| `sample` | `string` | Yes | Sample values for the column |
| `defaultTarget` | `string` | Yes | Target field value mapped by default |

**`CsvTargetField`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `value` | `string` | Yes | Target field value |
| `label` | `string` | Yes | Target field display name |

**`CsvPreviewRow`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `row` | `number` | Yes | Row number in the source file |
| `name` | `string` | Yes | Name sample |
| `email` | `string` | Yes | Email sample |
| `dept` | `string` | Yes | Department sample |
| `ok` | `boolean` | Yes | Whether validation passed |
| `note` | `string` | Yes | Validation result message |

**`CsvImportResult`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fileName` | `string` | Yes | Imported file name |
| `mapping` | `Record<string, string>` | Yes | Mapping from source columns to target fields |
| `importedCount` | `number` | Yes | Number of rows imported |
| `skippedCount` | `number` | Yes | Number of invalid rows skipped |

- `CsvImportBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- UI components: [alert](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/alert.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [file-upload](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/file-upload.md), [select](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/select.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [stepper](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/stepper.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `cn`
