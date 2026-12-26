import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { CaretRightIcon, FileIcon, FolderIcon, FolderOpenIcon } from '@phosphor-icons/react'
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
      style={{ paddingInlineStart: 10 + depth * 16, ...style }}
      className={cn(
        'flex w-full cursor-pointer items-center justify-between gap-2 rounded-icon py-1.5 pe-2.5 text-start text-sm transition-colors outline-none',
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
            const rtl = event.currentTarget.matches(':dir(rtl)')
            if (!isBranch || event.key !== (isOpen !== rtl ? 'ArrowLeft' : 'ArrowRight')) return
            event.preventDefault()
            toggleExpand(value, createChangeEventDetails('keyboard', event))
          },
        },
        props,
      )}
    >
      <span className="flex min-w-0 flex-1 items-center gap-1.5">
        {isBranch ? (
          <CaretRightIcon
            size={13}
            weight="bold"
            className={cn(
              'shrink-0 text-glaze-n500 transition-transform duration-150',
              isOpen ? 'rotate-90' : 'rtl:-scale-x-100',
            )}
          />
        ) : (
          <span className="w-[13px] shrink-0" />
        )}
        {!hideIcon &&
          (icon ??
            (isBranch ? (
              isOpen ? (
                <FolderOpenIcon size={14} weight="duotone" className="shrink-0 text-glaze-sky-500" />
              ) : (
                <FolderIcon size={14} weight="duotone" className="shrink-0 text-glaze-sky-500" />
              )
            ) : (
              <FileIcon size={14} weight="duotone" className="shrink-0 text-glaze-accent-500" />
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
        style={{ insetInlineStart: 16 + depth * 16 }}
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
