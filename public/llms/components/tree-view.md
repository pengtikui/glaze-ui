# TreeView (树形视图)

> 支持折叠展开、缩进引导线与复选框的层级树。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/tree-view
```

- **Registry JSON**: `/r/tree-view.json`
- **Import Path**: `@/components/ui/tree-view`
- **Exports**: `TreeView`, `TreeViewItem`, `TreeViewItemTrigger`, `TreeViewItemContent`, `TreeViewCheckbox`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/checkbox`, `@glaze/style`

## When to Use & Alternatives

- 文件目录、组织架构、多级分类或代码仓库结构的展开与选中

| Alternative | When to Choose It Instead |
| --- | --- |
| [Sidebar (侧边栏)](/llms/components/sidebar.md) | 一级或两级固定的应用侧栏导航 |
| [JsonViewer (JSON 查看器)](/llms/components/json-viewer.md) | 展示带数据类型着色的只读 JSON 对象 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `↑ / ↓` | 在可见树节点间移动 |
| `→ / ←` | 展开目录或收起 / 回到父节点 |
| `Enter / Space` | 选中节点或切换展开 |

## API Reference

### TreeView

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selectedId?` | `string` | — | 当前选中节点 ID（受控） |
| `defaultSelectedId?` | `string` | — | — |
| `onSelectedChange?` | `(id: string) => void` | — | — |
| `expandedIds?` | `string[]` | — | 展开的节点 ID 列表（受控） |
| `defaultExpandedIds?` | `string[]` | `[]` | — |
| `onExpandedChange?` | `(ids: string[]) => void` | — | — |

### TreeViewItem

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | 节点唯一 ID |
| `branch?` | `boolean` | `false` | 是否包含子节点（可展开/收起） |

### TreeViewItemTrigger

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon?` | `React.ReactNode` | — | 自定义节点图标；不传时按是否分支显示文件夹/文件图标 |
| `hideIcon?` | `boolean` | `false` | 隐藏默认图标 |

### TreeViewItemContent

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TreeViewCheckbox

Extends: `React.ComponentProps<typeof Checkbox>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `TreeViewContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `selectedId` | `string` | No |
| `select` | `(id: string) => void` | Yes |
| `expanded` | `Set<string>` | Yes |
| `toggleExpand` | `(id: string) => void` | Yes |

#### `TreeItemContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `depth` | `number` | Yes |
| `isBranch` | `boolean` | Yes |
| `isOpen` | `boolean` | Yes |
| `isSelected` | `boolean` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-open` | 分支节点已展开 |
| `data-selected` | 当前选中节点 |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { CaretRight, File, Folder, FolderOpen } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Checkbox } from '@/components/ui/checkbox'

export interface TreeViewProps extends Omit<React.ComponentProps<'div'>, 'defaultValue'> {
  /** 当前选中节点 ID（受控） */
  selectedId?: string
  defaultSelectedId?: string
  onSelectedChange?: (id: string) => void
  /** 展开的节点 ID 列表（受控） */
  expandedIds?: string[]
  defaultExpandedIds?: string[]
  onExpandedChange?: (ids: string[]) => void
}

interface TreeViewContextValue {
  selectedId?: string
  select: (id: string) => void
  expanded: Set<string>
  toggleExpand: (id: string) => void
}

const TreeViewContext = React.createContext<TreeViewContextValue>({
  select: () => {},
  expanded: new Set(),
  toggleExpand: () => {},
})

interface TreeItemContextValue {
  id: string
  depth: number
  isBranch: boolean
  isOpen: boolean
  isSelected: boolean
}

const TreeItemContext = React.createContext<TreeItemContextValue>({
  id: '',
  depth: 0,
  isBranch: false,
  isOpen: false,
  isSelected: false,
})

export function TreeView({
  selectedId: controlledSelected,
  defaultSelectedId,
  onSelectedChange,
  expandedIds: controlledExpanded,
  defaultExpandedIds = [],
  onExpandedChange,
  className,
  ...props
}: TreeViewProps) {
  const [uncontrolledSelected, setUncontrolledSelected] = React.useState(defaultSelectedId)
  const [uncontrolledExpanded, setUncontrolledExpanded] = React.useState<string[]>(defaultExpandedIds)

  const selectedId = controlledSelected !== undefined ? controlledSelected : uncontrolledSelected
  const expandedList = controlledExpanded !== undefined ? controlledExpanded : uncontrolledExpanded
  const expanded = React.useMemo(() => new Set(expandedList), [expandedList])

  const select = React.useCallback(
    (id: string) => {
      if (controlledSelected === undefined) setUncontrolledSelected(id)
      onSelectedChange?.(id)
    },
    [controlledSelected, onSelectedChange],
  )

  const toggleExpand = React.useCallback(
    (id: string) => {
      const next = expanded.has(id)
        ? expandedList.filter((item) => item !== id)
        : [...expandedList, id]
      if (controlledExpanded === undefined) setUncontrolledExpanded(next)
      onExpandedChange?.(next)
    },
    [expanded, expandedList, controlledExpanded, onExpandedChange],
  )

  const ctx = React.useMemo(
    () => ({ selectedId, select, expanded, toggleExpand }),
    [selectedId, select, expanded, toggleExpand],
  )

  return (
    <TreeViewContext.Provider value={ctx}>
      <div
        data-slot="tree-view"
        role="tree"
        className={cn('flex w-full flex-col gap-0.5 rounded-inner bg-glaze-n25 p-2', className)}
        {...props}
      />
    </TreeViewContext.Provider>
  )
}

export interface TreeViewItemProps extends React.ComponentProps<'div'> {
  /** 节点唯一 ID */
  id: string
  /** 是否包含子节点（可展开/收起） */
  branch?: boolean
}

export function TreeViewItem({ id, branch = false, className, ...props }: TreeViewItemProps) {
  const { selectedId, expanded } = React.useContext(TreeViewContext)
  const parent = React.useContext(TreeItemContext)
  const depth = parent.id ? parent.depth + 1 : 0
  const isOpen = expanded.has(id)
  const isSelected = selectedId === id

  const itemCtx = React.useMemo(
    () => ({ id, depth, isBranch: branch, isOpen, isSelected }),
    [id, depth, branch, isOpen, isSelected],
  )

  return (
    <TreeItemContext.Provider value={itemCtx}>
      <div
        data-slot="tree-view-item"
        role="treeitem"
        aria-expanded={branch ? isOpen : undefined}
        aria-selected={isSelected}
        data-open={isOpen ? '' : undefined}
        data-selected={isSelected ? '' : undefined}
        className={cn('flex flex-col', className)}
        {...props}
      />
    </TreeItemContext.Provider>
  )
}

export interface TreeViewItemTriggerProps extends React.ComponentProps<'button'> {
  /** 自定义节点图标；不传时按是否分支显示文件夹/文件图标 */
  icon?: React.ReactNode
  /** 隐藏默认图标 */
  hideIcon?: boolean
}

export function TreeViewItemTrigger({
  icon,
  hideIcon = false,
  className,
  style,
  children,
  onClick,
  onKeyDown,
  ...props
}: TreeViewItemTriggerProps) {
  const { select, toggleExpand } = React.useContext(TreeViewContext)
  const { id, depth, isBranch, isOpen, isSelected } = React.useContext(TreeItemContext)

  return (
    <button
      type="button"
      data-slot="tree-view-trigger"
      data-selected={isSelected ? '' : undefined}
      onClick={(e) => {
        if (isBranch) toggleExpand(id)
        else select(id)
        onClick?.(e)
      }}
      onKeyDown={(e) => {
        if (isBranch && e.key === 'ArrowRight' && !isOpen) {
          e.preventDefault()
          toggleExpand(id)
        } else if (isBranch && e.key === 'ArrowLeft' && isOpen) {
          e.preventDefault()
          toggleExpand(id)
        }
        onKeyDown?.(e)
      }}
      style={{ paddingLeft: 10 + depth * 16, ...style }}
      className={cn(
        'flex w-full cursor-pointer items-center justify-between gap-2 rounded-icon py-1.5 pr-2.5 text-left text-[13px] transition-colors outline-none',
        'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-glaze-periwinkle-500',
        isSelected
          ? 'bg-glaze-periwinkle-100 font-semibold text-glaze-periwinkle-900'
          : 'font-medium text-glaze-n900 hover:bg-glaze-n0',
        className,
      )}
      {...props}
    >
      <span className="flex min-w-0 flex-1 items-center gap-1.5">
        {isBranch ? (
          <CaretRight
            size={13}
            weight="bold"
            className={cn(
              'shrink-0 text-glaze-n500 transition-transform duration-150',
              isOpen && 'rotate-90',
            )}
          />
        ) : (
          <span className="w-[13px] shrink-0" />
        )}
        {!hideIcon &&
          (icon ??
            (isBranch ? (
              isOpen ? (
                <FolderOpen size={14} weight="duotone" className="shrink-0 text-glaze-sky-500" />
              ) : (
                <Folder size={14} weight="duotone" className="shrink-0 text-glaze-sky-500" />
              )
            ) : (
              <File size={14} weight="duotone" className="shrink-0 text-glaze-periwinkle-500" />
            )))}
        <span className="flex min-w-0 flex-1 items-center justify-between gap-2 truncate">
          {children}
        </span>
      </span>
    </button>
  )
}

export function TreeViewItemContent({ className, ...props }: React.ComponentProps<'div'>) {
  const { isOpen, depth } = React.useContext(TreeItemContext)
  if (!isOpen) return null

  return (
    <div
      data-slot="tree-view-content"
      role="group"
      className={cn('relative flex flex-col gap-0.5', className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0.5 bottom-0.5 w-px bg-glaze-n150"
        style={{ left: 16 + depth * 16 }}
      />
      {props.children}
    </div>
  )
}

export interface TreeViewCheckboxProps extends React.ComponentProps<typeof Checkbox> {}

/** 可放在 TreeViewItemTrigger 内的复选框，点击时不触发展开/选中冒泡。 */
export function TreeViewCheckbox({ onClick, ...props }: TreeViewCheckboxProps) {
  return (
    <span
      data-slot="tree-view-checkbox"
      onClick={(e) => e.stopPropagation()}
      className="inline-flex shrink-0 items-center"
    >
      <Checkbox onClick={onClick} {...props} />
    </span>
  )
}
```
