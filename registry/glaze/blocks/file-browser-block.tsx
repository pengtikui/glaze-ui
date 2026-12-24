import * as React from 'react'
import { FilePdfIcon, FileTextIcon, ImageIcon, MagnifyingGlassIcon, UploadSimpleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import FolderIcon from 'kubai-icons-react/icons/folder'
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadTrigger,
} from '@/components/ui/file-upload'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import {
  TreeView,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export type FileBrowserBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'input-change' | 'drop' | 'none'>

export interface BrowserFile {
  /** Unique file ID */
  id: string
  /** File name */
  name: string
  /** Parent folder ID */
  folder: string
  /** File type */
  kind: 'doc' | 'image' | 'pdf'
  /** Formatted file size */
  size: string
  /** Updated time text */
  updatedAt: string
}

export interface BrowserFolder {
  /** Unique folder ID */
  id: string
  /** Folder name */
  label: string
}

export interface FileBrowserBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Root folder name and block title */
  title?: string
  /** Subtitle */
  subtitle?: string
  /** Files in the browser; pass it together with onFilesChange to control the list */
  files?: BrowserFile[]
  /** Files the browser starts with when it manages the list itself */
  defaultFiles?: BrowserFile[]
  /** Called with the next list when files are uploaded or deleted */
  onFilesChange?: (files: BrowserFile[], eventDetails: FileBrowserBlockChangeEventDetails) => void
  /** Subfolders */
  folders?: BrowserFolder[]
  /** Default view mode */
  defaultView?: 'grid' | 'list'
  /** Selected file IDs; pass it together with onSelectedIdsChange to control the selection */
  selectedIds?: string[]
  /** File IDs selected by default */
  defaultSelectedIds?: string[]
  /** Called with the next selection when a file is checked or unchecked, or the selection is cleared */
  onSelectedIdsChange?: (selectedIds: string[], eventDetails: FileBrowserBlockChangeEventDetails) => void
  /** Called when a file upload completes */
  onUpload?: (added: BrowserFile[], rawFiles: File[]) => void
  /** Called when bulk download is clicked */
  onDownload?: (selectedFiles: BrowserFile[]) => void
  /** Called when bulk delete is clicked */
  onDelete?: (deletedIds: string[]) => void
}

const DEFAULT_FOLDERS: BrowserFolder[] = [
  { id: 'design', label: '设计资产' },
  { id: 'ops', label: '运维文档' },
]

const DEFAULT_FILES: BrowserFile[] = [
  { id: 'f1', name: 'Q4-产品发布计划.pdf', folder: 'design', kind: 'pdf', size: '2.4 MB', updatedAt: '10 分钟前' },
  { id: 'f2', name: '仪表盘视觉规范.png', folder: 'design', kind: 'image', size: '4.1 MB', updatedAt: '1 小时前' },
  { id: 'f3', name: '网关扩容方案.md', folder: 'ops', kind: 'doc', size: '128 KB', updatedAt: '昨天' },
  { id: 'f4', name: '主库索引迁移评审.pdf', folder: 'ops', kind: 'pdf', size: '940 KB', updatedAt: '3 天前' },
  { id: 'f5', name: '组件配色对照表.png', folder: 'design', kind: 'image', size: '1.8 MB', updatedAt: '本周' },
]

export function FileBrowserBlock({
  title = '全部文件',
  subtitle,
  files: filesProp,
  defaultFiles = DEFAULT_FILES,
  folders = DEFAULT_FOLDERS,
  defaultView = 'grid',
  onFilesChange,
  selectedIds,
  defaultSelectedIds,
  onSelectedIdsChange,
  onUpload,
  onDownload,
  onDelete,
  className,
  ...props
}: FileBrowserBlockProps) {
  const toast = useToast()
  const [folder, setFolder] = React.useState('all')
  const [view, setView] = React.useState<'grid' | 'list'>(defaultView)
  const [query, setQuery] = React.useState('')
  const [files, setFiles] = useControllableState<BrowserFile[], FileBrowserBlockChangeEventDetails>(
    filesProp,
    defaultFiles,
    onFilesChange,
  )
  const [selected, setSelected] = useControllableState<string[], FileBrowserBlockChangeEventDetails>(
    selectedIds,
    defaultSelectedIds ?? (files === DEFAULT_FILES ? ['f1'] : []),
    onSelectedIdsChange,
  )
  const [showUpload, setShowUpload] = React.useState(false)

  const folderLabelMap = React.useMemo(
    () => new Map(folders.map((item) => [item.id, item.label])),
    [folders],
  )

  const filtered = files.filter((f) => {
    if (folder !== 'all' && f.folder !== folder) return false
    if (query.trim() && !f.name.toLowerCase().includes(query.trim().toLowerCase())) return false
    return true
  })

  const toggleSelect = (id: string, event: Event | React.SyntheticEvent) => {
    setSelected(
      selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id],
      createChangeEventDetails('item-press', event),
    )
  }

  const clearSelection = (event: React.MouseEvent) => setSelected([], createChangeEventDetails('item-press', event))

  const renderIcon = (kind: BrowserFile['kind']) => {
    if (kind === 'pdf') return <FilePdfIcon size={18} weight="duotone" className="text-glaze-coral-700" />
    if (kind === 'image') return <ImageIcon size={18} weight="duotone" className="text-glaze-sky-700" />
    return <FileTextIcon size={18} weight="duotone" className="text-glaze-periwinkle-700" />
  }

  return (
    <section
      data-slot="file-browser-block"
      className={cn('w-full', className)}
      {...props}
    >
      <Tile size="f" tone="white" className="relative justify-start gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-0.5">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink render={<button type="button" onClick={() => setFolder('all')} />}>
                    {title}
                  </BreadcrumbLink>
                </BreadcrumbItem>
                {folder !== 'all' && (
                  <>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbPage>{folderLabelMap.get(folder) ?? folder}</BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                )}
              </BreadcrumbList>
            </Breadcrumb>
            {subtitle && <span className="text-xs text-glaze-n600">{subtitle}</span>}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <InputGroup className="w-48">
              <InputGroupAddon>
                <MagnifyingGlassIcon size={15} />
              </InputGroupAddon>
              <InputGroupInput
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜索文件名…"
              />
            </InputGroup>
            <SegmentedControl
              size="sm"
              value={view}
              onValueChange={(v) => setView(v as 'grid' | 'list')}
              options={[
                { value: 'grid', label: '网格' },
                { value: 'list', label: '列表' },
              ]}
            />
            <Button size="sm" variant="primary" onClick={() => setShowUpload((s) => !s)}>
              <UploadSimpleIcon size={14} weight="bold" />
              <span>上传</span>
            </Button>
          </div>
        </div>

        {showUpload && (
          <FileUpload
            multiple
            onValueChange={(uploaded, eventDetails) => {
              if (uploaded.length === 0) return
              const targetFolder = folder === 'all' ? (folders[0]?.id ?? 'design') : folder
              const added: BrowserFile[] = uploaded.map((file, i) => ({
                id: `up-${Date.now()}-${i}`,
                name: file.name,
                folder: targetFolder,
                kind: file.type.startsWith('image/')
                  ? 'image'
                  : file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
                    ? 'pdf'
                    : 'doc',
                size: `${Math.max(1, Math.round(file.size / 1024))} KB`,
                updatedAt: '刚刚',
              }))
              const reason = eventDetails.reason === 'drop' ? 'drop' : 'input-change'
              if (!setFiles([...added, ...files], createChangeEventDetails(reason, eventDetails.event))) return
              setShowUpload(false)
              onUpload?.(added, uploaded)
              toast({ title: `已添加 ${added.length} 个文件`, status: 'normal' })
            }}
          >
            <FileUploadDropzone>
              <FileUploadTrigger>选择或拖入文件</FileUploadTrigger>
            </FileUploadDropzone>
          </FileUpload>
        )}

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <TreeView
              value={folder}
              onValueChange={setFolder}
              defaultExpanded={['all']}
            >
              <TreeViewItem value="all" branch>
                <TreeViewItemTrigger>{title}</TreeViewItemTrigger>
                <TreeViewItemContent>
                  {folders.map((item) => (
                    <TreeViewItem key={item.id} value={item.id}>
                      <TreeViewItemTrigger>{item.label}</TreeViewItemTrigger>
                    </TreeViewItem>
                  ))}
                </TreeViewItemContent>
              </TreeViewItem>
            </TreeView>
          </div>

          <div className="pb-12 lg:col-span-9">
            {filtered.length === 0 ? (
              <EmptyState size="sm" surface="soft">
                <EmptyStateIcon hue="sky"><FolderIcon /></EmptyStateIcon>
                <EmptyStateTitle>没有匹配的文件</EmptyStateTitle>
                <EmptyStateDescription>换个关键词或切换目录查看</EmptyStateDescription>
              </EmptyState>
            ) : view === 'grid' ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((file) => {
                  const checked = selected.includes(file.id)
                  return (
                    <div
                      key={file.id}
                      onClick={(event) => toggleSelect(file.id, event)}
                      className="flex cursor-pointer flex-col gap-3 rounded-inner bg-glaze-n25 p-3.5 transition-colors hover:bg-glaze-n50"
                    >
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-icon bg-glaze-n0">
                          {renderIcon(file.kind)}
                        </span>
                        <Checkbox
                          checked={checked}
                          onCheckedChange={(_, eventDetails) => toggleSelect(file.id, eventDetails.event)}
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`选择 ${file.name}`}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-glaze-n900">
                          {file.name}
                        </div>
                        <div className="mt-0.5 text-xs text-glaze-n600">
                          {file.size} · {file.updatedAt}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="flex flex-col gap-1.5">
                {filtered.map((file) => {
                  const checked = selected.includes(file.id)
                  return (
                    <div
                      key={file.id}
                      onClick={(event) => toggleSelect(file.id, event)}
                      className="flex cursor-pointer items-center justify-between gap-3 rounded-control bg-glaze-n25 px-3.5 py-2.5 transition-colors hover:bg-glaze-n50"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Checkbox
                          checked={checked}
                          onCheckedChange={(_, eventDetails) => toggleSelect(file.id, eventDetails.event)}
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`选择 ${file.name}`}
                        />
                        {renderIcon(file.kind)}
                        <span className="truncate text-sm font-semibold text-glaze-n900">
                          {file.name}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-3 font-glaze-mono text-xs text-glaze-n600">
                        <span>{file.size}</span>
                        <span>{file.updatedAt}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>

        <ActionBar position="floating" scope="container" open={selected.length > 0}>
          <ActionBarCount count={selected.length}>已选 {selected.length} 个文件</ActionBarCount>
          <ActionBarActions>
            <Button
              size="sm"
              variant="dark-surface"
              onClick={(event) => {
                const selectedSet = new Set(selected)
                onDownload?.(files.filter((f) => selectedSet.has(f.id)))
                toast({ title: `正在打包下载 ${selected.length} 个文件`, status: 'info' })
                clearSelection(event)
              }}
            >
              下载
            </Button>
            <Button
              size="sm"
              variant="dark-on-coral"
              onClick={(event) => {
                const del = new Set(selected)
                const deletedIds = [...del]
                const kept = files.filter((f) => !del.has(f.id))
                if (!setFiles(kept, createChangeEventDetails('item-press', event))) return
                clearSelection(event)
                onDelete?.(deletedIds)
                toast({ title: `已删除 ${del.size} 个文件`, status: 'warning' })
              }}
            >
              删除
            </Button>
            <ActionBarDismiss onClick={clearSelection}>取消</ActionBarDismiss>
          </ActionBarActions>
        </ActionBar>
      </Tile>
    </section>
  )
}
