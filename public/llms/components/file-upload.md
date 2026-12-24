# FileUpload

> File uploader with drag-and-drop, type/size validation, and progress list.

- Install: `npx shadcn@latest add @glaze/file-upload`
- Import from: `@/components/ui/file-upload`
- Exports: `formatFileSize`, `FileUpload`, `FileUploadDropzone`, `FileUploadTrigger`, `FileUploadList`, `FileUploadItem`, `FileUploadItemPreview`, `FileUploadItemMetadata`, `FileUploadItemProgress`, `FileUploadItemDelete`, `FileUploadClear`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/controllable`, `@glaze/item-icon`, `@glaze/motion`, `@glaze/progress`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/file-upload.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/file-upload-demo.json

## Usage

```tsx
import * as React from 'react'
import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadList,
  FileUploadTrigger,
} from '@/components/ui/file-upload'

export function Example() {
  const [files, setFiles] = React.useState<File[]>([])
  return (
    <FileUpload value={files} onValueChange={setFiles} maxFiles={5}>
      <FileUploadDropzone />
      <FileUploadList>
        {files.map((file, i) => (
          <FileUploadItem key={i} value={file} status="uploading" progress={64}>
            <FileUploadItemPreview />
            <div className="flex min-w-0 flex-1 flex-col">
              <FileUploadItemMetadata />
              <FileUploadItemProgress />
            </div>
            <FileUploadItemDelete />
          </FileUploadItem>
        ))}
      </FileUploadList>
      <div className="flex items-center justify-between">
        <FileUploadTrigger>Choose files</FileUploadTrigger>
        <FileUploadClear />
      </div>
    </FileUpload>
  )
}
```

## Examples

### Type, size limits, and rejection callback

Constrain uploads with accept, maxSize, and maxFiles, handle rejected files via onFilesReject, and format byte counts with formatFileSize.

```tsx
import * as React from 'react'
import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadList,
  FileUploadTrigger,
  formatFileSize,
  type FileRejection,
} from '@/components/ui/file-upload'

export function Example() {
  const [files, setFiles] = React.useState<File[]>([])
  const [rejections, setRejections] = React.useState<FileRejection[]>([])

  return (
    <FileUpload
      value={files}
      onValueChange={setFiles}
      accept="image/*,.pdf"
      maxFiles={3}
      maxSize={2 * 1024 * 1024}
      onFilesAccept={() => setRejections([])}
      onFilesReject={setRejections}
    >
      <FileUploadDropzone>
        <span className="font-semibold">Images or PDF only</span>
        <span className="text-xs text-glaze-n600">
          Up to {formatFileSize(2 * 1024 * 1024)} each, max 3 files
        </span>
      </FileUploadDropzone>
      <FileUploadList>
        {files.map((file, i) => (
          <FileUploadItem key={i} value={file} status="done">
            <FileUploadItemPreview />
            <FileUploadItemMetadata />
            <FileUploadItemDelete />
          </FileUploadItem>
        ))}
      </FileUploadList>
      <div className="flex items-center justify-between">
        <FileUploadTrigger>Choose files</FileUploadTrigger>
        <FileUploadClear />
      </div>
      {rejections.length > 0 && (
        <span className="text-xs text-glaze-coral-700">
          {rejections.length} files rejected
        </span>
      )}
    </FileUpload>
  )
}
```

### File icons, progress, and error states

FileUploadItem supports idle, uploading, done, and error states alongside FileUploadItemProgress and error messages.

```tsx
import {
  FileUpload,
  FileUploadItem,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadList,
} from '@/components/ui/file-upload'

export function Example({ files }: { files: File[] }) {
  return (
    <FileUpload value={files}>
      <FileUploadList>
        <FileUploadItem value={files[0]} status="done">
          <FileUploadItemPreview />
          <FileUploadItemMetadata />
        </FileUploadItem>
        <FileUploadItem value={files[1]} status="uploading" progress={58}>
          <FileUploadItemPreview />
          <div className="flex min-w-0 flex-1 flex-col">
            <FileUploadItemMetadata />
            <FileUploadItemProgress />
          </div>
        </FileUploadItem>
        <FileUploadItem value={files[2]} status="error" error="Check failed: archive is corrupted">
          <FileUploadItemPreview />
          <FileUploadItemMetadata />
        </FileUploadItem>
      </FileUploadList>
    </FileUpload>
  )
}
```

### Single file, custom trigger, and disabled

multiple={false} replaces the current file on each selection; FileUploadTrigger accepts render for custom triggers, and disabled locks the entire area.

```tsx
import { Button } from '@/components/ui/button'
import { FileUpload, FileUploadDropzone, FileUploadTrigger } from '@/components/ui/file-upload'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <FileUpload multiple={false} accept=".csv,.xlsx">
        <FileUploadTrigger render={<Button variant="soft" size="sm" />}>
          Import sheet (single file)
        </FileUploadTrigger>
      </FileUpload>
      <FileUpload disabled>
        <FileUploadDropzone />
      </FileUpload>
    </div>
  )
}
```

## When to Use & Alternatives

- Drag-and-drop file upload with type/size validation and queue management in forms or import flows

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiPromptInput](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-prompt-input.md) | Attaching context files directly to AI chat messages |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | Open the system file picker |

## API Reference

### formatFileSize

No props.

### FileUpload

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div). Narrowed as `Omit<React.ComponentProps<'div'>, 'defaultValue'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `File[]` | — | Selected files (controlled) |
| `defaultValue?` | `File[]` | `NO_FILES` | Default selected files (uncontrolled) |
| `onValueChange?` | `(files: File[], eventDetails: FileUploadChangeEventDetails) => void` | — | Called when the file list changes |
| `onFilesAccept?` | `(files: File[]) => void` | — | Fired when a new file passes validation |
| `onFilesReject?` | `(rejections: FileRejection[]) => void` | — | Fired when a file fails validation |
| `accept?` | `string` | — | Accepted file types, same as input[accept] |
| `multiple?` | `boolean` | `true` | Allows selecting multiple files |
| `maxFiles?` | `number` | — | Max number of files |
| `maxSize?` | `number` | — | Max bytes per file |
| `name?` | `string` | — | Submits the files with a form under this name |
| `disabled?` | `boolean` | `false` | Disables uploading |

### FileUploadDropzone

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### FileUploadTrigger

Also takes the props of [useRender (`render` prop)](https://base-ui.com/react/utils/use-render.md), [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### FileUploadList

Also takes the props of [`<ul>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul).

### FileUploadItem

Also takes the props of [`<li>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li). Narrowed as `Omit<React.ComponentProps<'li'>, 'value'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `File` | — | The matching File object |
| `status?` | `FileUploadItemStatus` | `'idle'` | Upload status |
| `progress?` | `number` | — | Upload progress (0–100) |
| `error?` | `string` | — | Error message |

### FileUploadItemPreview

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### FileUploadItemMetadata

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### FileUploadItemProgress

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### FileUploadItemDelete

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### FileUploadClear

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### Types

**`FileRejection`**

| Field | Type | Required |
| --- | --- | --- |
| `file` | `File` | Yes |
| `reason` | `FileRejectReason` | Yes |

**`FileUploadContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `files` | `File[]` | Yes |
| `disabled` | `boolean` | Yes |
| `isDragging` | `boolean` | Yes |
| `setIsDragging` | `React.Dispatch<React.SetStateAction<boolean>>` | Yes |
| `openPicker` | `() => void` | Yes |
| `addFiles` | `(incoming: FileList \| File[], eventDetails: FileUploadChangeEventDetails) => void` | Yes |
| `removeFile` | `(file: File, eventDetails: FileUploadChangeEventDetails) => void` | Yes |
| `clearFiles` | `(eventDetails: FileUploadChangeEventDetails) => void` | Yes |

**`FileUploadItemContextValue`**

| Field | Type | Required |
| --- | --- | --- |
| `file` | `File` | Yes |
| `status` | `FileUploadItemStatus` | Yes |
| `progress` | `number` | No |
| `error` | `string` | No |

- `FileRejectReason` = `'type' \| 'size' \| 'max-files'`
- `FileUploadChangeEventDetails` = `ChangeEventDetails< 'input-change' \| 'drop' \| 'remove-press' \| 'clear-press' >` — `input-change` when files were chosen in the system dialog
- `FileUploadItemStatus` = `'idle' \| 'uploading' \| 'done' \| 'error'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-dragging` | Present while dragging files over the dropzone |
| `data-status` | Upload item status (idle | uploading | done | error) |
| `data-disabled` | Present when uploading is disabled |

### CSS Variables

- `--radius-inner`
