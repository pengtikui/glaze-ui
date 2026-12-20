# FileUpload (文件上传)

> 支持拖拽、类型体积校验与进度列表的文件上传。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/file-upload
```

- **Registry JSON**: `/r/file-upload.json`
- **Import Path**: `@/components/ui/file-upload`
- **Exports**: `formatFileSize`, `FileUpload`, `FileUploadDropzone`, `FileUploadTrigger`, `FileUploadList`, `FileUploadItem`, `FileUploadItemPreview`, `FileUploadItemMetadata`, `FileUploadItemProgress`, `FileUploadItemDelete`, `FileUploadClear`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/item-icon`, `@glaze/motion`, `@glaze/progress`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- 表单或导入流程中的文件拖拽上传、类型大小校验与队列展示

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiPromptInput (AI 输入框)](/llms/components/ai-prompt-input.md) | AI 对话里随消息附带上下文附件 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Enter / Space` | 打开系统文件选择器 |

## API Reference

### formatFileSize

Inherits standard Base UI / HTML element props.

### FileUpload

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `File[]` | — | 已选文件列表（受控） |
| `defaultValue?` | `File[]` | `[]` | 默认已选文件列表（非受控） |
| `onValueChange?` | `(files: File[]) => void` | — | 文件列表变更回调 |
| `onFilesAccept?` | `(files: File[]) => void` | — | 新文件通过校验时触发 |
| `onFilesReject?` | `(rejections: FileRejection[]) => void` | — | 文件未通过校验时触发 |
| `accept?` | `string` | — | 允许的文件类型，同 input[accept] |
| `multiple?` | `boolean` | `true` | 允许选择多个文件 |
| `maxFiles?` | `number` | — | 最大文件数量 |
| `maxSize?` | `number` | — | 单文件最大字节数 |
| `disabled?` | `boolean` | `false` | 禁用上传 |

### FileUploadDropzone

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### FileUploadTrigger

Extends: `useRender.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### FileUploadList

Extends: `React.ComponentProps<'ul'>`

Inherits standard Base UI / HTML element props.

### FileUploadItem

Extends: `Omit<React.ComponentProps<'li'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `File` | — | 对应的 File 对象 |
| `status?` | `FileUploadItemStatus` | `'idle'` | 上传状态 |
| `progress?` | `number` | — | 上传进度（0–100） |
| `error?` | `string` | — | 错误提示文案 |

### FileUploadItemPreview

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### FileUploadItemMetadata

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### FileUploadItemProgress

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### FileUploadItemDelete

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### FileUploadClear

Extends: `React.ComponentProps<'button'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `FileRejection`

| Property | Type | Required |
| --- | --- | --- |
| `file` | `File` | Yes |
| `reason` | `FileRejectReason` | Yes |

#### `FileUploadContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `files` | `File[]` | Yes |
| `disabled` | `boolean` | Yes |
| `isDragging` | `boolean` | Yes |
| `setIsDragging` | `React.Dispatch<React.SetStateAction<boolean>>` | Yes |
| `openPicker` | `() => void` | Yes |
| `addFiles` | `(incoming: FileList \| File[]) => void` | Yes |
| `removeFile` | `(file: File) => void` | Yes |
| `clearFiles` | `() => void` | Yes |

#### `FileUploadItemContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `file` | `File` | Yes |
| `status` | `FileUploadItemStatus` | Yes |
| `progress` | `number` | No |
| `error` | `string` | No |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-dragging` | 文件拖到投放区上方时添加 |
| `data-status` | 上传项状态（idle | uploading | done | error） |
| `data-disabled` | 上传被禁用 |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { useRender } from '@base-ui/react/use-render'
import {
  CheckCircle,
  CloudArrowUp,
  File as FileIcon,
  FileArchive,
  FileAudio,
  FileCode,
  FileImage,
  FilePdf,
  FileText,
  FileVideo,
  WarningCircle,
  X,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { ItemIcon } from '@/components/ui/item-icon'
import { Progress } from '@/components/ui/progress'
import { PRESS_CLASS } from '@/lib/motion'
import type { Hue } from '@/lib/tokens'

export type FileRejectReason = 'type' | 'size' | 'max-files'

export interface FileRejection {
  file: File
  reason: FileRejectReason
}

export interface FileUploadProps extends Omit<React.ComponentProps<'div'>, 'defaultValue'> {
  /** 已选文件列表（受控） */
  value?: File[]
  /** 默认已选文件列表（非受控） */
  defaultValue?: File[]
  /** 文件列表变更回调 */
  onValueChange?: (files: File[]) => void
  /** 新文件通过校验时触发 */
  onFilesAccept?: (files: File[]) => void
  /** 文件未通过校验时触发 */
  onFilesReject?: (rejections: FileRejection[]) => void
  /** 允许的文件类型，同 input[accept] */
  accept?: string
  /** 允许选择多个文件 */
  multiple?: boolean
  /** 最大文件数量 */
  maxFiles?: number
  /** 单文件最大字节数 */
  maxSize?: number
  /** 禁用上传 */
  disabled?: boolean
}

interface FileUploadContextValue {
  files: File[]
  disabled: boolean
  isDragging: boolean
  setIsDragging: React.Dispatch<React.SetStateAction<boolean>>
  openPicker: () => void
  addFiles: (incoming: FileList | File[]) => void
  removeFile: (file: File) => void
  clearFiles: () => void
}

const FileUploadContext = React.createContext<FileUploadContextValue | null>(null)

function useFileUploadContext() {
  const ctx = React.useContext(FileUploadContext)
  if (!ctx) {
    throw new Error('FileUpload parts must be used inside <FileUpload>.')
  }
  return ctx
}

function matchesAccept(file: File, accept?: string): boolean {
  if (!accept) return true
  const tokens = accept
    .split(',')
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
  if (tokens.length === 0) return true
  const mime = file.type.toLowerCase()
  const name = file.name.toLowerCase()

  return tokens.some((token) => {
    if (token === '*' || token === '*/*') return true
    if (token.startsWith('.')) return name.endsWith(token)
    if (token.endsWith('/*')) return mime.startsWith(token.slice(0, -1))
    return mime === token
  })
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb < 10 ? kb.toFixed(1) : Math.round(kb)} KB`
  const mb = kb / 1024
  if (mb < 1024) return `${mb < 10 ? mb.toFixed(1) : Math.round(mb)} MB`
  return `${(mb / 1024).toFixed(2)} GB`
}

export function FileUpload({
  value: controlledValue,
  defaultValue = [],
  onValueChange,
  onFilesAccept,
  onFilesReject,
  accept,
  multiple = true,
  maxFiles,
  maxSize,
  disabled = false,
  className,
  children,
  ...props
}: FileUploadProps) {
  const [uncontrolledFiles, setUncontrolledFiles] = React.useState<File[]>(defaultValue)
  const [isDragging, setIsDragging] = React.useState(false)
  const inputRef = React.useRef<HTMLInputElement>(null)

  const files = controlledValue ?? uncontrolledFiles

  const updateFiles = React.useCallback(
    (next: File[]) => {
      if (controlledValue === undefined) setUncontrolledFiles(next)
      onValueChange?.(next)
    },
    [controlledValue, onValueChange],
  )

  const addFiles = React.useCallback(
    (incoming: FileList | File[]) => {
      if (disabled) return
      const candidates = Array.from(incoming)
      if (candidates.length === 0) return

      const accepted: File[] = []
      const rejected: FileRejection[] = []
      const base = multiple ? [...files] : []
      const limit = multiple ? maxFiles : 1

      for (const file of candidates) {
        if (!matchesAccept(file, accept)) {
          rejected.push({ file, reason: 'type' })
          continue
        }
        if (maxSize !== undefined && file.size > maxSize) {
          rejected.push({ file, reason: 'size' })
          continue
        }
        if (limit !== undefined && base.length + accepted.length >= limit) {
          rejected.push({ file, reason: 'max-files' })
          continue
        }
        accepted.push(file)
      }

      if (accepted.length > 0) {
        updateFiles([...base, ...accepted])
        onFilesAccept?.(accepted)
      }
      if (rejected.length > 0) {
        onFilesReject?.(rejected)
      }
    },
    [disabled, multiple, files, accept, maxSize, maxFiles, updateFiles, onFilesAccept, onFilesReject],
  )

  const removeFile = React.useCallback(
    (target: File) => {
      updateFiles(files.filter((f) => f !== target))
    },
    [files, updateFiles],
  )

  const clearFiles = React.useCallback(() => {
    updateFiles([])
  }, [updateFiles])

  const openPicker = React.useCallback(() => {
    if (disabled) return
    inputRef.current?.click()
  }, [disabled])

  const ctx = React.useMemo(
    () => ({
      files,
      disabled,
      isDragging,
      setIsDragging,
      openPicker,
      addFiles,
      removeFile,
      clearFiles,
    }),
    [files, disabled, isDragging, openPicker, addFiles, removeFile, clearFiles],
  )

  return (
    <FileUploadContext.Provider value={ctx}>
      <div
        data-slot="file-upload"
        data-disabled={disabled ? '' : undefined}
        className={cn('flex w-full flex-col gap-3', className)}
        {...props}
      >
        <input
          ref={inputRef}
          type="file"
          tabIndex={-1}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="sr-only"
          onChange={(e) => {
            if (e.target.files) addFiles(e.target.files)
            e.target.value = ''
          }}
        />
        {children}
      </div>
    </FileUploadContext.Provider>
  )
}

export function FileUploadDropzone({
  className,
  children,
  onClick,
  onKeyDown,
  onDragEnter,
  onDragOver,
  onDragLeave,
  onDrop,
  ...props
}: React.ComponentProps<'div'>) {
  const { disabled, isDragging, setIsDragging, openPicker, addFiles } = useFileUploadContext()
  const dragDepthRef = React.useRef(0)

  return (
    <div
      data-slot="file-upload-dropzone"
      data-dragging={isDragging ? '' : undefined}
      data-disabled={disabled ? '' : undefined}
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled || undefined}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented && !(e.target as HTMLElement).closest('button, a, input')) {
          openPicker()
        }
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e)
        if (!e.defaultPrevented && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          openPicker()
        }
      }}
      onDragEnter={(e) => {
        e.preventDefault()
        dragDepthRef.current += 1
        if (!disabled) setIsDragging(true)
        onDragEnter?.(e)
      }}
      onDragOver={(e) => {
        e.preventDefault()
        if (!disabled) setIsDragging(true)
        onDragOver?.(e)
      }}
      onDragLeave={(e) => {
        e.preventDefault()
        dragDepthRef.current = Math.max(0, dragDepthRef.current - 1)
        if (dragDepthRef.current === 0) setIsDragging(false)
        onDragLeave?.(e)
      }}
      onDrop={(e) => {
        e.preventDefault()
        dragDepthRef.current = 0
        setIsDragging(false)
        if (!disabled && e.dataTransfer?.files?.length) {
          addFiles(e.dataTransfer.files)
        }
        onDrop?.(e)
      }}
      className={cn(
        'flex w-full cursor-pointer flex-col items-center justify-center gap-2.5 rounded-inner bg-glaze-n25 px-6 py-8 text-center transition-[background-color,box-shadow] duration-150 outline-none select-none',
        'hover:bg-glaze-n50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-glaze-periwinkle-500',
        'data-dragging:bg-glaze-periwinkle-50 data-dragging:ring-2 data-dragging:ring-inset data-dragging:ring-glaze-periwinkle-500',
        'data-disabled:pointer-events-none data-disabled:opacity-50',
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <ItemIcon hue={isDragging ? 'periwinkle' : 'sky'} size="md" className="h-10 w-10">
            <CloudArrowUp size={20} weight="duotone" />
          </ItemIcon>
          <div className="flex flex-col gap-0.5">
            <span className="font-glaze-display text-[14px] font-semibold text-glaze-n900">
              {isDragging ? '松开添加文件' : '拖拽文件到这里，或点击选择'}
            </span>
          </div>
        </>
      )}
    </div>
  )
}

export interface FileUploadTriggerProps extends useRender.ComponentProps<'button'> {}

export function FileUploadTrigger({ render, onClick, ...props }: FileUploadTriggerProps) {
  const { disabled, openPicker } = useFileUploadContext()

  if (render) {
    return useRender({
      defaultTagName: 'button',
      render,
      props: {
        'data-slot': 'file-upload-trigger',
        disabled,
        onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
          onClick?.(e)
          if (!e.defaultPrevented) openPicker()
        },
        ...props,
      },
    })
  }

  return (
    <Button
      data-slot="file-upload-trigger"
      type="button"
      variant="secondary"
      size="sm"
      disabled={disabled}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) openPicker()
      }}
      {...props}
    />
  )
}

export function FileUploadList({ className, ...props }: React.ComponentProps<'ul'>) {
  return (
    <ul
      data-slot="file-upload-list"
      className={cn('m-0 flex w-full flex-col gap-2 p-0 list-none empty:hidden', className)}
      {...props}
    />
  )
}

export type FileUploadItemStatus = 'idle' | 'uploading' | 'done' | 'error'

interface FileUploadItemContextValue {
  file: File
  status: FileUploadItemStatus
  progress?: number
  error?: string
}

const FileUploadItemContext = React.createContext<FileUploadItemContextValue | null>(null)

function useFileUploadItemContext() {
  const ctx = React.useContext(FileUploadItemContext)
  if (!ctx) {
    throw new Error('FileUploadItem parts must be used inside <FileUploadItem>.')
  }
  return ctx
}

export interface FileUploadItemProps extends Omit<React.ComponentProps<'li'>, 'value'> {
  /** 对应的 File 对象 */
  value: File
  /** 上传状态 */
  status?: FileUploadItemStatus
  /** 上传进度（0–100） */
  progress?: number
  /** 错误提示文案 */
  error?: string
}

export function FileUploadItem({
  value,
  status = 'idle',
  progress,
  error,
  className,
  ...props
}: FileUploadItemProps) {
  const ctx = React.useMemo(
    () => ({ file: value, status, progress, error }),
    [value, status, progress, error],
  )

  return (
    <FileUploadItemContext.Provider value={ctx}>
      <li
        data-slot="file-upload-item"
        data-status={status}
        className={cn(
          'flex w-full items-center gap-3 rounded-inner px-3.5 py-2.5',
          status === 'error' ? 'bg-glaze-coral-50' : 'bg-glaze-n25',
          className,
        )}
        {...props}
      />
    </FileUploadItemContext.Provider>
  )
}

function getFileVisual(file: File): { hue: Hue; icon: React.ReactNode } {
  const type = file.type.toLowerCase()
  const name = file.name.toLowerCase()
  if (type.startsWith('image/')) return { hue: 'lilac', icon: <FileImage size={16} weight="duotone" /> }
  if (type.startsWith('video/')) return { hue: 'rose', icon: <FileVideo size={16} weight="duotone" /> }
  if (type.startsWith('audio/')) return { hue: 'aqua', icon: <FileAudio size={16} weight="duotone" /> }
  if (type === 'application/pdf' || name.endsWith('.pdf')) {
    return { hue: 'coral', icon: <FilePdf size={16} weight="duotone" /> }
  }
  if (/\.(zip|tar|gz|rar|7z)$/.test(name)) {
    return { hue: 'peach', icon: <FileArchive size={16} weight="duotone" /> }
  }
  if (/\.(ts|tsx|js|jsx|json|css|html|py|go|rs|md)$/.test(name)) {
    return { hue: 'periwinkle', icon: <FileCode size={16} weight="duotone" /> }
  }
  if (type.startsWith('text/') || /\.(txt|csv|doc|docx)$/.test(name)) {
    return { hue: 'sky', icon: <FileText size={16} weight="duotone" /> }
  }
  return { hue: 'sky', icon: <FileIcon size={16} weight="duotone" /> }
}

export function FileUploadItemPreview({ className, children, ...props }: React.ComponentProps<'div'>) {
  const { file } = useFileUploadItemContext()
  const isImage = file.type.startsWith('image/')
  const [url, setUrl] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!isImage || typeof URL === 'undefined' || !URL.createObjectURL) {
      setUrl(null)
      return
    }
    const objectUrl = URL.createObjectURL(file)
    setUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file, isImage])

  if (children) {
    return (
      <div data-slot="file-upload-item-preview" className={cn('shrink-0', className)} {...props}>
        {children}
      </div>
    )
  }

  if (url) {
    return (
      <div
        data-slot="file-upload-item-preview"
        className={cn('h-9 w-9 shrink-0 overflow-hidden rounded-icon bg-glaze-n100', className)}
        {...props}
      >
        <img src={url} alt={file.name} className="h-full w-full object-cover" />
      </div>
    )
  }

  const visual = getFileVisual(file)
  return (
    <div data-slot="file-upload-item-preview" className={cn('shrink-0', className)} {...props}>
      <ItemIcon hue={visual.hue} size="md">
        {visual.icon}
      </ItemIcon>
    </div>
  )
}

export function FileUploadItemMetadata({ className, ...props }: React.ComponentProps<'div'>) {
  const { file, status, error } = useFileUploadItemContext()

  return (
    <div
      data-slot="file-upload-item-metadata"
      className={cn('flex min-w-0 flex-1 flex-col gap-0.5', className)}
      {...props}
    >
      <div className="flex items-center gap-1.5">
        <span className="truncate text-[14px] font-semibold text-glaze-n900">{file.name}</span>
        {status === 'done' && (
          <CheckCircle size={15} weight="fill" className="shrink-0 text-glaze-mint-500" />
        )}
        {status === 'error' && (
          <WarningCircle size={15} weight="fill" className="shrink-0 text-glaze-coral-500" />
        )}
      </div>
      <span
        className={cn(
          'truncate text-[12px] tabular-nums',
          status === 'error' ? 'text-glaze-coral-700' : 'text-glaze-n600',
        )}
      >
        {status === 'error' && error ? error : formatFileSize(file.size)}
      </span>
    </div>
  )
}

export function FileUploadItemProgress({ className, ...props }: React.ComponentProps<'div'>) {
  const { status, progress } = useFileUploadItemContext()
  if (progress === undefined && status !== 'uploading') return null

  return (
    <div
      data-slot="file-upload-item-progress"
      className={cn('mt-1.5 w-full', className)}
      {...props}
    >
      <Progress
        value={progress ?? null}
        hue={status === 'done' ? 'mint' : status === 'error' ? 'coral' : 'periwinkle'}
        size="sm"
      />
    </div>
  )
}

export function FileUploadItemDelete({
  className,
  onClick,
  children,
  ...props
}: React.ComponentProps<'button'>) {
  const { removeFile, disabled } = useFileUploadContext()
  const { file } = useFileUploadItemContext()

  return (
    <button
      type="button"
      data-slot="file-upload-item-delete"
      aria-label={`移除 ${file.name}`}
      disabled={disabled}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) removeFile(file)
      }}
      className={cn(
        'inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 outline-none hover:bg-glaze-n100 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 disabled:pointer-events-none disabled:opacity-40',
        PRESS_CLASS,
        className,
      )}
      {...props}
    >
      {children ?? <X size={14} weight="bold" />}
    </button>
  )
}

export function FileUploadClear({
  className,
  onClick,
  children = '清空',
  ...props
}: React.ComponentProps<'button'>) {
  const { files, clearFiles, disabled } = useFileUploadContext()
  if (files.length === 0) return null

  return (
    <Button
      data-slot="file-upload-clear"
      type="button"
      variant="ghost"
      size="sm"
      disabled={disabled}
      onClick={(e) => {
        onClick?.(e)
        if (!e.defaultPrevented) clearFiles()
      }}
      className={className}
      {...props}
    >
      {children}
    </Button>
  )
}
```
