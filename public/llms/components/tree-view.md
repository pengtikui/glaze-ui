# TreeView

> Hierarchical tree with expand/collapse, indent guides, and checkboxes.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/tree-view
```

- **Registry JSON**: `/r/tree-view.json`
- **Import Path**: `@/components/ui/tree-view`
- **Exports**: `TreeView`, `TreeViewItem`, `TreeViewItemTrigger`, `TreeViewItemContent`, `TreeViewCheckbox`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/checkbox`, `@glaze/controllable`, `@glaze/style`

## When to Use & Alternatives

- Browsing and selecting hierarchical structures such as file directories, org charts, nested categories, or code repos

| Alternative | When to Choose It Instead |
| --- | --- |
| [Sidebar](/llms/components/sidebar.md) | Fixed 1–2 level app navigation |
| [JsonViewer](/llms/components/json-viewer.md) | Read-only JSON objects with value-type syntax highlighting |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / Shift + Tab` | Move focus between visible controls |
| `→ / ←` | Press → to expand the focused branch or ← to collapse it |
| `Enter / Space` | Toggle a branch or select a leaf |

## API Reference

### TreeView

Extends: `Omit<React.ComponentProps<'div'>, 'defaultValue'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | — | Value of the selected item (controlled) |
| `defaultValue?` | `string` | — | Initially selected item (uncontrolled) |
| `onValueChange?` | `(value: string, eventDetails: TreeViewChangeEventDetails) => void` | — | Called when another item is selected |
| `expanded?` | `string[]` | — | Values of the expanded items (controlled) |
| `defaultExpanded?` | `string[]` | `NONE_EXPANDED` | Initially expanded items (uncontrolled) |
| `onExpandedChange?` | `(expanded: string[], eventDetails: TreeViewExpandedChangeEventDetails) => void` | — | Called when an item expands or collapses |

### TreeViewItem

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Identifies the item; unique within the tree |
| `branch?` | `boolean` | `false` | Whether it has children (can expand/collapse) |

### TreeViewItemTrigger

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon?` | `React.ReactNode` | — | Custom node icon; shows a folder/file icon by branch state when omitted |
| `hideIcon?` | `boolean` | `false` | Hides the default icon |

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
| `value` | `string` | No |
| `select` | `(value: string, eventDetails: TreeViewChangeEventDetails) => void` | Yes |
| `expanded` | `readonly string[]` | Yes |
| `toggleExpand` | `(value: string, eventDetails: TreeViewExpandedChangeEventDetails) => void` | Yes |

#### `TreeItemContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `string` | Yes |
| `depth` | `number` | Yes |
| `isBranch` | `boolean` | Yes |
| `isOpen` | `boolean` | Yes |
| `isSelected` | `boolean` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-open` | Present when a branch node is expanded |
| `data-selected` | Present on the selected node |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { CaretRight, File, Folder, FolderOpen } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Checkbox } from '@/components/ui/checkbox'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'

export type TreeViewChangeEventDetails = ChangeEventDetails<'item-press'>
export type TreeViewExpandedChangeEventDetails = ChangeEventDetails<'trigger-press' | 'keyboard'>

export interface TreeViewProps extends Omit<React.ComponentProps<'div'>, 'defaultValue'> {
  /** Value of the selected item (controlled) */
  value?: string
  /** Initially selected item (uncontrolled) */
  defaultValue?: string
  /** Called when another item is selected */
  onValueChange?: (value: string, eventDetails: TreeViewChangeEventDetails) => void
  /** Values of the expanded items (controlled) */
  expanded?: string[]
  /** Initially expanded items (uncontrolled) */
  defaultExpanded?: string[]
  /** Called when an item expands or collapses */
  onExpandedChange?: (expanded: string[], eventDetails: TreeViewExpandedChangeEventDetails) => void
}

interface TreeViewContextValue {
  value?: string
  select: (value: string, eventDetails: TreeViewChangeEventDetails) => void
  expanded: readonly string[]
  toggleExpand: (value: string, eventDetails: TreeViewExpandedChangeEventDetails) => void
}

const TreeViewContext = React.createContext<TreeViewContextValue>({
  select: () => {},
  expanded: [],
  toggleExpand: () => {},
})

interface TreeItemContextValue {
  value: string
  depth: number
  isBranch: boolean
  isOpen: boolean
  isSelected: boolean
}

const TreeItemContext = React.createContext<TreeItemContextValue>({
  value: '',
  depth: 0,
  isBranch: false,
  isOpen: false,
  isSelected: false,
})

const NONE_EXPANDED: string[] = []

export function TreeView({
  value: controlledValue,
  defaultValue,
  onValueChange,
  expanded: controlledExpanded,
  defaultExpanded = NONE_EXPANDED,
  onExpandedChange,
  className,
  ...props
}: TreeViewProps) {
  const [value, select] = useControllableState(
    controlledValue,
    defaultValue,
    onValueChange as (value: string | undefined, eventDetails: TreeViewChangeEventDetails) => void,
  )
  const [expanded, setExpanded] = useControllableState(
    controlledExpanded,
    defaultExpanded,
    onExpandedChange,
  )

  const ctx = React.useMemo<TreeViewContextValue>(
    () => ({
      value,
      select,
      expanded,
      toggleExpand: (item, eventDetails) =>
        setExpanded(
          expanded.includes(item) ? expanded.filter((other) => other !== item) : [...expanded, item],
          eventDetails,
        ),
    }),
    [value, select, expanded, setExpanded],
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
  /** Identifies the item; unique within the tree */
  value: string
  /** Whether it has children (can expand/collapse) */
  branch?: boolean
}

export function TreeViewItem({ value, branch = false, className, ...props }: TreeViewItemProps) {
  const { value: selected, expanded } = React.useContext(TreeViewContext)
  const parent = React.useContext(TreeItemContext)
  const depth = parent.value ? parent.depth + 1 : 0
  const isOpen = expanded.includes(value)
  const isSelected = selected === value

  const itemCtx = React.useMemo(
    () => ({ value, depth, isBranch: branch, isOpen, isSelected }),
    [value, depth, branch, isOpen, isSelected],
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
  /** Custom node icon; shows a folder/file icon by branch state when omitted */
  icon?: React.ReactNode
  /** Hides the default icon */
  hideIcon?: boolean
}

export function TreeViewItemTrigger({
  icon,
  hideIcon = false,
  className,
  style,
  children,
  ...props
}: TreeViewItemTriggerProps) {
  const { select, toggleExpand } = React.useContext(TreeViewContext)
  const { value, depth, isBranch, isOpen, isSelected } = React.useContext(TreeItemContext)

  return (
    <button
      type="button"
      data-slot="tree-view-trigger"
      data-selected={isSelected ? '' : undefined}
      style={{ paddingLeft: 10 + depth * 16, ...style }}
      className={cn(
        'flex w-full cursor-pointer items-center justify-between gap-2 rounded-icon py-1.5 pr-2.5 text-left text-sm transition-colors outline-none',
        'focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-glaze-accent-500',
        isSelected
          ? 'bg-glaze-accent-100 font-semibold text-glaze-accent-900'
          : 'font-medium text-glaze-n900 hover:bg-glaze-n0',
        className,
      )}
      {...mergeProps<'button'>(
        {
          onClick(event) {
            if (isBranch) toggleExpand(value, createChangeEventDetails('trigger-press', event))
            else select(value, createChangeEventDetails('item-press', event))
          },
          onKeyDown(event) {
            if (!isBranch || event.key !== (isOpen ? 'ArrowLeft' : 'ArrowRight')) return
            event.preventDefault()
            toggleExpand(value, createChangeEventDetails('keyboard', event))
          },
        },
        props,
      )}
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
              <File size={14} weight="duotone" className="shrink-0 text-glaze-accent-500" />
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

/** Checkbox for use inside TreeViewItemTrigger; clicks don't bubble up to expand/select. */
export function TreeViewCheckbox(props: TreeViewCheckboxProps) {
  return (
    <span
      data-slot="tree-view-checkbox"
      onClick={(e) => e.stopPropagation()}
      className="inline-flex shrink-0 items-center"
    >
      <Checkbox {...props} />
    </span>
  )
}
```
