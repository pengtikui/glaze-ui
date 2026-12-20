import * as React from 'react'
import { CloudArrowUp } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadList,
} from '@/components/ui/file-upload'
import { ItemIcon } from '@/components/ui/item-icon'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, alpha, glass } from '@/lib/tokens'

export interface FileDropzoneCardProps extends CardTileProps {
  /** 卡片标题 */
  title: string
  /** 副标题（如已选数量或上限说明） */
  subtitle?: string
  /** 允许上传的文件类型，同 input[accept] */
  accept?: string
  /** 最大文件数量 */
  maxFiles?: number
  /** 单文件最大字节数 */
  maxSize?: number
  /** 拖放区底部的格式或体积提示 */
  hint?: string
  /** 已选文件列表（受控） */
  value?: File[]
  /** 默认已选文件列表（非受控） */
  defaultValue?: File[]
  /** 文件列表变更回调 */
  onValueChange?: (files: File[]) => void
}

export function FileDropzoneCard({
  title,
  subtitle,
  accept,
  maxFiles,
  maxSize,
  hint,
  value,
  defaultValue,
  onValueChange,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: FileDropzoneCardProps) {
  const theme = TILE_THEMES[tone]
  const [uncontrolledFiles, setUncontrolledFiles] = React.useState<File[]>(() => defaultValue ?? [])
  const files = value !== undefined ? value : uncontrolledFiles

  const handleValueChange = React.useCallback(
    (next: File[]) => {
      if (value === undefined) setUncontrolledFiles(next)
      onValueChange?.(next)
    },
    [value, onValueChange],
  )

  const innerSurfaceStyle: React.CSSProperties | undefined =
    !theme.dark && theme.id !== 'white' ? { backgroundColor: glass(0.65) } : undefined

  const innerInk = theme.dark ? theme.onInk : theme.ink
  const innerSoft = theme.dark ? alpha(theme.onInk, 65) : theme.soft

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="file-dropzone-card"
      className={cn('justify-start gap-3', className)}
      {...props}
    >
      <FileUpload
        value={files}
        onValueChange={handleValueChange}
        accept={accept}
        maxFiles={maxFiles}
        maxSize={maxSize}
        className="flex-1 gap-3"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="truncate font-glaze-display text-[17px] font-semibold">{title}</div>
            {subtitle && (
              <div className="mt-0.5 truncate text-[13px]" style={{ color: theme.soft }}>
                {subtitle}
              </div>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {files.length > 0 && maxFiles !== undefined && (
              <span
                className="font-glaze-mono text-[12px] font-semibold tabular-nums"
                style={{ color: theme.soft }}
              >
                {files.length}/{maxFiles}
              </span>
            )}
            <FileUploadClear />
          </div>
        </div>

        <FileUploadDropzone className="py-5" style={innerSurfaceStyle}>
          <ItemIcon hue="sky" size="md" onTone={theme.dark ? 'white' : tone}>
            <CloudArrowUp size={20} weight="duotone" />
          </ItemIcon>
          <div className="flex flex-col gap-0.5">
            <span
              className="font-glaze-display text-[14px] font-semibold"
              style={{ color: innerInk }}
            >
              拖拽文件到这里，或点击选择
            </span>
            {hint && (
              <span className="text-[12px]" style={{ color: innerSoft }}>
                {hint}
              </span>
            )}
          </div>
        </FileUploadDropzone>

        <FileUploadList>
          {files.map((file, idx) => (
            <FileUploadItem
              key={`${file.name}-${file.size}-${file.lastModified}-${idx}`}
              value={file}
              style={innerSurfaceStyle}
            >
              <FileUploadItemPreview />
              <FileUploadItemMetadata />
              <FileUploadItemDelete />
            </FileUploadItem>
          ))}
        </FileUploadList>
      </FileUpload>
    </Tile>
  )
}
