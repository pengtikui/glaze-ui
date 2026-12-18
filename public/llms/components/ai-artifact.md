# AiArtifact (产物预览)

> AI 生成内容的预览面板、文件树和检查点。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-artifact
```

- **Registry JSON**: `/r/ai-artifact.json`
- **Import Path**: `@/components/ui/ai-artifact`
- **Exports**: `AiArtifact`, `AiArtifactHeader`, `AiArtifactHeading`, `AiArtifactTitle`, `AiArtifactDescription`, `AiArtifactActions`, `AiArtifactViewToggle`, `AiArtifactCopyButton`, `AiArtifactContent`, `AiFileTree`, `AiCheckpoint`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/segmented-control`, `@glaze/style`, `@glaze/tokens`

## API Reference

### AiArtifact

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'periwinkle'` | — |
| `view?` | `AiArtifactView` | — | 当前视图（受控） |
| `defaultView?` | `AiArtifactView` | `'preview'` | — |
| `onViewChange?` | `(view: AiArtifactView) => void` | — | — |

### AiArtifactHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiArtifactHeading

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon?` | `React.ReactNode` | — | 替换左侧的文件图标 |

### AiArtifactTitle

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badge?` | `React.ReactNode` | — | 标题后的小标签，如文件类型 |

### AiArtifactDescription

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiArtifactActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiArtifactViewToggle

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | — |

### AiArtifactCopyButton

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | 复制到剪贴板的内容 |

### AiArtifactContent

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `view?` | `AiArtifactView` | — | 只在对应视图下显示；不传时总是显示 |

### AiFileTree

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `AiFileTreeNode[]` | — | — |
| `selectedPath?` | `string` | — | — |
| `onSelectPath?` | `(path: string) => void` | — | — |
| `defaultExpanded?` | `string[]` | `[]` | — |

### AiCheckpoint

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label?` | `string` | `'检查点已保存'` | — |
| `timestamp?` | `string` | — | — |
| `onRestore?` | `() => void` | — | — |
| `restoreLabel?` | `string` | `'恢复到这里'` | — |

### Supporting Types

#### `AiArtifactContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `hue` | `Hue` | Yes |
| `view` | `AiArtifactView` | Yes |
| `setView` | `(view: AiArtifactView) => void` | Yes |

#### `AiFileTreeNode`

| Property | Type | Required |
| --- | --- | --- |
| `path` | `string` | Yes |
| `name` | `string` | Yes |
| `type` | `'file' \| 'folder'` | Yes |
| `status` | `'added' \| 'modified' \| 'deleted'` | No |
| `children` | `AiFileTreeNode[]` | No |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-view` | 当前视图（preview | code） |
| `data-selected` | 文件树中选中的文件 |

### CSS Variables

- `--radius-tile`
- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import {
  ArrowCounterClockwise,
  CaretRight,
  Check,
  Copy,
  FileCode,
  FlagBanner,
  Folder,
  FolderOpen,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { SEMANTIC_TOKENS, type Hue } from '@/lib/tokens'
import { PRESS_CLASS } from '@/lib/motion'

export type AiArtifactView = 'preview' | 'code'

export interface AiArtifactProps extends React.ComponentProps<'div'> {
  hue?: Hue
  /** 当前视图（受控） */
  view?: AiArtifactView
  defaultView?: AiArtifactView
  onViewChange?: (view: AiArtifactView) => void
}

interface AiArtifactContextValue {
  hue: Hue
  view: AiArtifactView
  setView: (view: AiArtifactView) => void
}

const AiArtifactContext = React.createContext<AiArtifactContextValue>({
  hue: 'periwinkle',
  view: 'preview',
  setView: () => {},
})

const ICON_HUE: Record<Hue, string> = {
  sky: 'bg-glaze-sky-100 text-glaze-sky-700',
  mint: 'bg-glaze-mint-100 text-glaze-mint-700',
  peach: 'bg-glaze-peach-100 text-glaze-peach-700',
  lilac: 'bg-glaze-lilac-100 text-glaze-lilac-700',
  rose: 'bg-glaze-rose-100 text-glaze-rose-700',
  lemon: 'bg-glaze-lemon-100 text-glaze-lemon-700',
  aqua: 'bg-glaze-aqua-100 text-glaze-aqua-700',
  periwinkle: 'bg-glaze-periwinkle-100 text-glaze-periwinkle-700',
  coral: 'bg-glaze-coral-100 text-glaze-coral-700',
}

const BADGE_HUE: Record<Hue, string> = {
  sky: 'bg-glaze-sky-50 text-glaze-sky-700',
  mint: 'bg-glaze-mint-50 text-glaze-mint-700',
  peach: 'bg-glaze-peach-50 text-glaze-peach-700',
  lilac: 'bg-glaze-lilac-50 text-glaze-lilac-700',
  rose: 'bg-glaze-rose-50 text-glaze-rose-700',
  lemon: 'bg-glaze-lemon-50 text-glaze-lemon-700',
  aqua: 'bg-glaze-aqua-50 text-glaze-aqua-700',
  periwinkle: 'bg-glaze-periwinkle-50 text-glaze-periwinkle-700',
  coral: 'bg-glaze-coral-50 text-glaze-coral-700',
}

export function AiArtifact({
  hue = 'periwinkle',
  view: controlledView,
  defaultView = 'preview',
  onViewChange,
  className,
  ...props
}: AiArtifactProps) {
  const [uncontrolledView, setUncontrolledView] = React.useState<AiArtifactView>(defaultView)
  const view = controlledView ?? uncontrolledView
  const setView = React.useCallback(
    (next: AiArtifactView) => {
      if (controlledView === undefined) setUncontrolledView(next)
      onViewChange?.(next)
    },
    [controlledView, onViewChange],
  )
  const value = React.useMemo(() => ({ hue, view, setView }), [hue, view, setView])

  return (
    <AiArtifactContext.Provider value={value}>
      <div
        data-slot="ai-artifact"
        data-view={view}
        className={cn('flex w-full flex-col overflow-hidden rounded-tile bg-glaze-n0', className)}
        {...props}
      />
    </AiArtifactContext.Provider>
  )
}

export function AiArtifactHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-artifact-header"
      className={cn(
        'flex flex-wrap items-center justify-between gap-2 border-b border-glaze-n150 px-4 py-3',
        className,
      )}
      {...props}
    />
  )
}

export interface AiArtifactHeadingProps extends React.ComponentProps<'div'> {
  /** 替换左侧的文件图标 */
  icon?: React.ReactNode
}

/** 图标加标题区；children 放 AiArtifactTitle、AiArtifactDescription。 */
export function AiArtifactHeading({ icon, className, children, ...props }: AiArtifactHeadingProps) {
  const { hue } = React.useContext(AiArtifactContext)
  return (
    <div
      data-slot="ai-artifact-heading"
      className={cn('flex min-w-0 items-center gap-2.5', className)}
      {...props}
    >
      <span
        className={cn(
          'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-icon',
          ICON_HUE[hue],
        )}
      >
        {icon ?? <FileCode size={16} weight="duotone" />}
      </span>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

export interface AiArtifactTitleProps extends React.ComponentProps<'div'> {
  /** 标题后的小标签，如文件类型 */
  badge?: React.ReactNode
}

export function AiArtifactTitle({ badge, className, children, ...props }: AiArtifactTitleProps) {
  const { hue } = React.useContext(AiArtifactContext)
  return (
    <div
      data-slot="ai-artifact-title"
      className={cn('flex items-center gap-2', className)}
      {...props}
    >
      <span className="truncate font-glaze-display text-[14px] font-semibold text-glaze-n900">
        {children}
      </span>
      {badge && (
        <span
          className={cn(
            'shrink-0 rounded-full px-2 py-0.5 font-glaze-mono text-[12px] font-semibold',
            BADGE_HUE[hue],
          )}
        >
          {badge}
        </span>
      )}
    </div>
  )
}

export function AiArtifactDescription({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-artifact-description"
      className={cn('truncate text-[12px] text-glaze-n600', className)}
      {...props}
    />
  )
}

export function AiArtifactActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-artifact-actions"
      className={cn('flex flex-wrap items-center gap-1.5', className)}
      {...props}
    />
  )
}

/** 预览 / 源码切换。 */
export function AiArtifactViewToggle({ className }: { className?: string }) {
  const { view, setView } = React.useContext(AiArtifactContext)
  return (
    <SegmentedControl
      size="sm"
      value={view}
      onValueChange={setView}
      className={className}
      options={[
        { value: 'preview', label: '预览' },
        { value: 'code', label: '源码' },
      ]}
    />
  )
}

export interface AiArtifactCopyButtonProps extends React.ComponentProps<'button'> {
  /** 复制到剪贴板的内容 */
  text: string
}

export function AiArtifactCopyButton({
  text,
  className,
  onClick,
  ...props
}: AiArtifactCopyButtonProps) {
  const [copied, setCopied] = React.useState(false)
  return (
    <button
      data-slot="ai-artifact-copy-button"
      type="button"
      onClick={(e) => {
        navigator.clipboard?.writeText(text).catch(() => {})
        setCopied(true)
        window.setTimeout(() => setCopied(false), 1600)
        onClick?.(e)
      }}
      className={cn(
        'inline-flex h-8 cursor-pointer items-center gap-1 rounded-full bg-glaze-n50 px-3 text-[12px] font-semibold text-glaze-n900 hover:bg-glaze-n100',
        PRESS_CLASS,
        className,
      )}
      {...props}
    >
      {copied ? <Check size={14} weight="bold" /> : <Copy size={14} />}
      <span>{copied ? '已复制' : '复制'}</span>
    </button>
  )
}

export interface AiArtifactContentProps extends React.ComponentProps<'div'> {
  /** 只在对应视图下显示；不传时总是显示 */
  view?: AiArtifactView
}

export function AiArtifactContent({ view, className, ...props }: AiArtifactContentProps) {
  const ctx = React.useContext(AiArtifactContext)
  if (view && view !== ctx.view) return null
  return (
    <div
      data-slot="ai-artifact-content"
      className={cn('min-h-0 flex-1 p-4', className)}
      {...props}
    />
  )
}

export interface AiFileTreeNode {
  path: string
  name: string
  type: 'file' | 'folder'
  status?: 'added' | 'modified' | 'deleted'
  children?: AiFileTreeNode[]
}

export interface AiFileTreeProps extends React.ComponentProps<'div'> {
  nodes: AiFileTreeNode[]
  selectedPath?: string
  onSelectPath?: (path: string) => void
  defaultExpanded?: string[]
}

export function AiFileTree({
  nodes,
  selectedPath,
  onSelectPath,
  defaultExpanded = [],
  className,
  ...props
}: AiFileTreeProps) {
  const [expanded, setExpanded] = React.useState<Set<string>>(() => new Set(defaultExpanded))

  const toggle = (p: string) => {
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(p)) next.delete(p)
      else next.add(p)
      return next
    })
  }

  const renderNode = (node: AiFileTreeNode, depth: number) => {
    const isFolder = node.type === 'folder'
    const isOpen = expanded.has(node.path)
    const isSelected = selectedPath === node.path
    const statusBadge =
      node.status === 'added'
        ? { label: 'A', color: SEMANTIC_TOKENS.normal.ink, bg: SEMANTIC_TOKENS.normal.pillBg }
        : node.status === 'modified'
          ? { label: 'M', color: SEMANTIC_TOKENS.warning.ink, bg: SEMANTIC_TOKENS.warning.pillBg }
          : node.status === 'deleted'
            ? { label: 'D', color: SEMANTIC_TOKENS.error.ink, bg: SEMANTIC_TOKENS.error.pillBg }
            : null

    return (
      <div key={node.path}>
        <button
          type="button"
          data-slot="ai-file-tree-item"
          data-selected={isSelected ? '' : undefined}
          onClick={() => (isFolder ? toggle(node.path) : onSelectPath?.(node.path))}
          style={{ paddingLeft: 10 + depth * 14 }}
          className={cn(
            'flex w-full cursor-pointer items-center justify-between gap-2 rounded-icon py-1.5 pr-2.5 text-left text-[12px] transition-colors outline-none',
            isSelected
              ? 'bg-glaze-periwinkle-100 font-bold text-glaze-periwinkle-900'
              : 'font-medium text-glaze-n900 hover:bg-glaze-n0',
          )}
        >
          <span className="flex min-w-0 items-center gap-1.5">
            {isFolder ? (
              <>
                <CaretRight
                  size={14}
                  weight="bold"
                  className={cn(
                    'shrink-0 text-glaze-n500 transition-transform duration-150',
                    isOpen && 'rotate-90',
                  )}
                />
                {isOpen ? (
                  <FolderOpen size={14} weight="duotone" className="shrink-0 text-glaze-sky-500" />
                ) : (
                  <Folder size={14} weight="duotone" className="shrink-0 text-glaze-sky-500" />
                )}
              </>
            ) : (
              <>
                <span className="w-[11px] shrink-0" />
                <FileCode size={14} weight="duotone" className="shrink-0 text-glaze-periwinkle-500" />
              </>
            )}
            <span className="truncate font-glaze-mono">{node.name}</span>
          </span>
          {statusBadge && (
            <span
              className="shrink-0 rounded-full px-1.5 py-0.5 font-glaze-mono text-[12px] font-semibold"
              style={{ backgroundColor: statusBadge.bg, color: statusBadge.color }}
            >
              {statusBadge.label}
            </span>
          )}
        </button>
        {isFolder && isOpen && node.children?.map((child) => renderNode(child, depth + 1))}
      </div>
    )
  }

  return (
    <div
      data-slot="ai-file-tree"
      className={cn('flex w-full flex-col gap-0.5 rounded-inner bg-glaze-n25 p-2', className)}
      {...props}
    >
      {nodes.map((n) => renderNode(n, 0))}
    </div>
  )
}

export interface AiCheckpointProps extends React.ComponentProps<'div'> {
  label?: string
  timestamp?: string
  onRestore?: () => void
  restoreLabel?: string
}

export function AiCheckpoint({
  label = '检查点已保存',
  timestamp,
  onRestore,
  restoreLabel = '恢复到这里',
  className,
  ...props
}: AiCheckpointProps) {
  return (
    <div
      data-slot="ai-checkpoint"
      className={cn('flex w-full items-center gap-3 py-1', className)}
      {...props}
    >
      <span className="h-px flex-1 bg-glaze-n100" />
      <div className="flex items-center gap-2 rounded-full bg-glaze-n25 py-1 pr-2 pl-3 text-[12px] font-semibold text-glaze-n700">
        <FlagBanner size={14} weight="duotone" className="text-glaze-periwinkle-700" />
        <span>{label}</span>
        {timestamp && <span className="font-glaze-mono text-[12px] text-glaze-n600">{timestamp}</span>}
        {onRestore && (
          <button
            type="button"
            onClick={onRestore}
            className={cn(
              'ml-1 inline-flex cursor-pointer items-center gap-1 rounded-full bg-glaze-n0 px-2.5 py-0.5 text-[12px] font-semibold text-glaze-sky-900 hover:bg-glaze-periwinkle-100 hover:text-glaze-periwinkle-900',
              PRESS_CLASS,
            )}
          >
            <ArrowCounterClockwise size={14} weight="bold" />
            <span>{restoreLabel}</span>
          </button>
        )}
      </div>
      <span className="h-px flex-1 bg-glaze-n100" />
    </div>
  )
}
```
