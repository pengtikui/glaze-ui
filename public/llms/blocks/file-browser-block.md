# FileBrowserBlock

> File Browser — Directory tree, breadcrumb path, grid/list toggle, drag upload, and bulk actions.

- TreeView folders synchronized with Breadcrumb path
- Toggle between grid and list file views
- Multi-selection triggers a floating container ActionBar

- Install: `npx shadcn@latest add @glaze/file-browser-block`
- Import: `import { FileBrowserBlock } from '@/components/blocks/file-browser-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/file-browser-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/file-browser-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { FileBrowserBlock } from '@/components/blocks/file-browser-block'

export function Example() {
  return <FileBrowserBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { FileBrowserBlock, type BrowserFile } from '@/components/blocks/file-browser-block'

type Props = React.ComponentProps<typeof FileBrowserBlock>

export function Example({ initialFiles, initialSelectedIds }: { initialFiles: BrowserFile[]; initialSelectedIds: NonNullable<Props['selectedIds']> }) {
  const [files, setFiles] = React.useState(initialFiles)
  const [selectedIds, setSelectedIds] = React.useState(initialSelectedIds)
  return (
    <FileBrowserBlock
      files={files}
      onFilesChange={setFiles}
      selectedIds={selectedIds}
      onSelectedIdsChange={setSelectedIds}
    />
  )
}
```

## Props

### FileBrowserBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'All files'` | Root folder name and block title |
| `subtitle?` | `string` | — | Subtitle |
| `files?` | `BrowserFile[]` | — | Files in the browser; pass it together with onFilesChange to control the list |
| `defaultFiles?` | `BrowserFile[]` | `DEFAULT_FILES` | Files the browser starts with when it manages the list itself |
| `onFilesChange?` | `(files: BrowserFile[], eventDetails: FileBrowserBlockChangeEventDetails) => void` | — | Called with the next list when files are uploaded or deleted |
| `folders?` | `BrowserFolder[]` | `DEFAULT_FOLDERS` | Subfolders |
| `defaultView?` | `'grid' \| 'list'` | `'grid'` | Default view mode |
| `selectedIds?` | `string[]` | — | Selected file IDs; pass it together with onSelectedIdsChange to control the selection |
| `defaultSelectedIds?` | `string[]` | — | File IDs selected by default |
| `onSelectedIdsChange?` | `(selectedIds: string[], eventDetails: FileBrowserBlockChangeEventDetails) => void` | — | Called with the next selection when a file is checked or unchecked, or the selection is cleared |
| `onUpload?` | `(added: BrowserFile[], rawFiles: File[]) => void` | — | Called when a file upload completes |
| `onDownload?` | `(selectedFiles: BrowserFile[]) => void` | — | Called when bulk download is clicked |
| `onDelete?` | `(deletedIds: string[]) => void` | — | Called when bulk delete is clicked |

### Types

**`BrowserFile`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique file ID |
| `name` | `string` | Yes | File name |
| `folder` | `string` | Yes | Parent folder ID |
| `kind` | `'doc' \| 'image' \| 'pdf'` | Yes | File type |
| `size` | `string` | Yes | Formatted file size |
| `updatedAt` | `string` | Yes | Updated time text |

**`BrowserFolder`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique folder ID |
| `label` | `string` | Yes | Folder name |

- `FileBrowserBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'input-change' \| 'drop' \| 'none'>`

## Built from

- UI components: [action-bar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/action-bar.md), [breadcrumb](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/breadcrumb.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [checkbox](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/checkbox.md), [empty-state](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/empty-state.md), [file-upload](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/file-upload.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md), [tree-view](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tree-view.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`, `kubai-icons-react`
