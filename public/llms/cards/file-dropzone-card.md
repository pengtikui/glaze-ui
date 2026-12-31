# FileDropzoneCard

> File Dropzone (W44) — Drag-and-drop area · format limit note · queued file list

- Install: `npx shadcn@latest add @glaze/file-dropzone-card`
- Import: `import { FileDropzoneCard } from '@/components/cards/file-dropzone-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: controls
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/file-dropzone-card.json

## Usage

```tsx
import { FileDropzoneCard } from '@/components/cards/file-dropzone-card'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <FileDropzoneCard
      tone="white"
      title="Upload receipts"
      subtitle="Up to 5 files"
      accept=".pdf,.png,.jpg,.xlsx"
      maxFiles={5}
      maxSize={10 * 1024 * 1024}
      hint="PDF, PNG, JPG or XLSX · Max 10 MB each"
      onValueChange={(files) => {
        if (files.length > 0) {
          toast({ title: `${files.length} files selected`, status: 'normal' })
        }
      }}
    />
  )
}
```

## Props

### FileDropzoneCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `subtitle?` | `string` | — | Subtitle (e.g. selected count or limits) |
| `accept?` | `string` | — | Accepted file types, same as input[accept] |
| `maxFiles?` | `number` | — | Maximum number of files |
| `maxSize?` | `number` | — | Maximum size per file in bytes |
| `hint?` | `string` | — | Format or size hint at the bottom of the drop zone |
| `value?` | `File[]` | — | Selected files (controlled) |
| `defaultValue?` | `File[]` | — | Default selected files (uncontrolled) |
| `onValueChange?` | `(files: File[]) => void` | — | Called when the file list changes |

## Built from

- UI components: [file-upload](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/file-upload.md), [item-icon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
