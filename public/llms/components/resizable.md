# Resizable

> Split-pane layout with draggable resize handles.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/resizable
```

- **Registry JSON**: `/r/resizable.json`
- **Import Path**: `@/components/ui/resizable`
- **Exports**: `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle`, `ResizableSeparatorOverlay`, `useDefaultLayout`, `useGroupRef`, `usePanelRef`, `useParentGroup`, `useParentPanel`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`, `react-resizable-panels`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Workbenches, IDEs, split mail views, or log viewers where users drag handles to resize panes

| Alternative | When to Choose It Instead |
| --- | --- |
| [Grid](/llms/components/grid.md) | Responsive Bento card layouts without manual drag resizing |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / →` | Resize side-by-side panels with the handle focused |
| `↑ / ↓` | Resize stacked panels with the handle focused |
| `Home / End` | Move the handle to its minimum or maximum position |
| `Enter` | Collapse or restore the panel before the handle if it is collapsible |

## API Reference

### ResizablePanelGroup

Extends: `GroupProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation?` | `ResizableOrientation` | `'horizontal'` | Panel direction: horizontal (side by side) or vertical (stacked) |
| `className?` | `string` | — | Custom class name for the outer container |

### ResizablePanel

Extends: `PanelProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className?` | `string` | — | Class name for the panel content (react-resizable-panels v4 applies it to the inner flex child) |

### ResizableHandle

Extends: `SeparatorProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `withHandle?` | `boolean` | `false` | Whether to show a pill handle with a grip icon in the middle of the separator |
| `variant?` | `ResizableHandleVariant` | `'line'` | Separator style: line (thin line), pill (soft pill track), gap (transparent gap, for separating cards) |
| `hue?` | `Hue` | `'accent'` | Accent color on hover, focus and drag |
| `className?` | `string` | — | Custom class name for the separator container |

### ResizableSeparatorOverlay

Extends: `SeparatorOverlayProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'accent'` | Accent color of the preview line |
| `className?` | `string` | — | Custom class name for the preview line |

### useDefaultLayout

Inherits standard Base UI / HTML element props.

### useGroupRef

Inherits standard Base UI / HTML element props.

### usePanelRef

Inherits standard Base UI / HTML element props.

### useParentGroup

Inherits standard Base UI / HTML element props.

### useParentPanel

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-orientation` | Panel group orientation (horizontal | vertical) |
| `data-variant` | Resize handle visual variant (line | pill | gap) |
| `data-separator` | Handle interaction state (inactive | hover | focus | active | disabled) |
| `data-separator-overlay` | Deferred preview line state (active | inactive) |

### CSS Variables

- `--glaze-resize-soft`
- `--glaze-resize-hover`
- `--glaze-resize-active`
- `--glaze-resize-ink`

## Source Code

```tsx
import * as React from 'react'
import {
  Group,
  Panel,
  Separator,
  SeparatorOverlay,
  useDefaultLayout,
  useGroupRef,
  usePanelRef,
  useParentGroup,
  useParentPanel,
  type GroupImperativeHandle,
  type GroupProps,
  type Layout,
  type Orientation,
  type PanelImperativeHandle,
  type PanelProps,
  type PanelSize,
  type SeparatorOverlayProps,
  type SeparatorProps,
} from 'react-resizable-panels'
import { DotsSix, DotsSixVertical } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type ResizableOrientation = Orientation
export type ResizableHandleVariant = 'line' | 'pill' | 'gap'

export interface ResizablePanelGroupProps extends GroupProps {
  /** Panel direction: horizontal (side by side) or vertical (stacked) */
  orientation?: ResizableOrientation
  /** Custom class name for the outer container */
  className?: string
}

/** A group of resizable panels (react-resizable-panels v4 Group); can be nested. */
export function ResizablePanelGroup({
  orientation = 'horizontal',
  className,
  ...props
}: ResizablePanelGroupProps) {
  return (
    <Group
      data-slot="resizable-panel-group"
      data-orientation={orientation}
      orientation={orientation}
      className={cn(
        'flex h-full w-full',
        orientation === 'vertical' ? 'flex-col' : 'flex-row',
        className,
      )}
      {...props}
    />
  )
}

export interface ResizablePanelProps extends PanelProps {
  /** Class name for the panel content (react-resizable-panels v4 applies it to the inner flex child) */
  className?: string
}

/** A single panel. Numeric sizes are px, strings with "%" are percentages (e.g. defaultSize="30%"). */
export function ResizablePanel({ className, ...props }: ResizablePanelProps) {
  return (
    <Panel
      data-slot="resizable-panel"
      className={cn('min-h-0 min-w-0', className)}
      {...props}
    />
  )
}

export interface ResizableHandleProps extends SeparatorProps {
  /** Whether to show a pill handle with a grip icon in the middle of the separator */
  withHandle?: boolean
  /** Separator style: line (thin line), pill (soft pill track), gap (transparent gap, for separating cards) */
  variant?: ResizableHandleVariant
  /** Accent color on hover, focus and drag */
  hue?: Hue
  /** Custom class name for the separator container */
  className?: string
}

/** Drag handle between panels; direction follows the parent ResizablePanelGroup. */
export function ResizableHandle({
  withHandle = false,
  variant = 'line',
  hue = 'accent',
  className,
  style,
  children,
  ...props
}: ResizableHandleProps) {
  const parentGroup = useParentGroup()
  const orientation = parentGroup?.orientation ?? 'horizontal'
  const isVerticalGroup = orientation === 'vertical'
  const palette = HUE_PALETTES[hue]

  const cssVars = {
    '--glaze-resize-soft': palette[100],
    '--glaze-resize-hover': palette[300],
    '--glaze-resize-active': palette[500],
    '--glaze-resize-ink': palette[700],
    ...style,
  } as React.CSSProperties

  return (
    <Separator
      data-slot="resizable-handle"
      data-orientation={orientation}
      data-variant={variant}
      style={cssVars}
      className={cn(
        'group relative flex shrink-0 items-center justify-center select-none outline-none transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
        'focus-visible:z-10',
        'data-[separator=disabled]:cursor-not-allowed data-[separator=disabled]:opacity-45',
        // Line variant: 1px hairline with expanded hit area
        variant === 'line' && [
          'bg-glaze-n100',
          'data-[separator=hover]:bg-[var(--glaze-resize-hover)]',
          'data-[separator=focus]:bg-[var(--glaze-resize-active)]',
          'data-[separator=active]:bg-[var(--glaze-resize-active)]',
          isVerticalGroup
            ? 'h-px w-full after:absolute after:inset-x-0 after:-top-1.5 after:-bottom-1.5 after:content-[""]'
            : 'h-full w-px after:absolute after:inset-y-0 after:-left-1.5 after:-right-1.5 after:content-[""]',
        ],
        // Pill variant: visible soft gutter with centered capsule bar
        variant === 'pill' && [
          'bg-transparent',
          isVerticalGroup ? 'h-3.5 w-full' : 'h-full w-3.5',
        ],
        // Gap variant: invisible gutter between Glaze Tiles on var(--glaze-canvas) canvas
        variant === 'gap' && [
          'bg-transparent',
          isVerticalGroup ? 'h-4 w-full' : 'h-full w-4',
        ],
        className,
      )}
      {...props}
    >
      {children ? (
        children
      ) : withHandle ? (
        <div
          data-slot="resizable-handle-grip"
          aria-hidden="true"
          className={cn(
            'z-10 flex items-center justify-center rounded-full border border-glaze-n100 bg-glaze-n0 text-glaze-n500 shadow-glaze-subtle transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
            'group-data-[separator=hover]:border-[var(--glaze-resize-hover)] group-data-[separator=hover]:text-[var(--glaze-resize-ink)]',
            'group-data-[separator=focus]:border-[var(--glaze-resize-active)] group-data-[separator=focus]:bg-[var(--glaze-resize-soft)] group-data-[separator=focus]:text-[var(--glaze-resize-ink)] group-data-[separator=focus]:ring-2 group-data-[separator=focus]:ring-[var(--glaze-resize-active)]/35',
            'group-data-[separator=active]:scale-105 group-data-[separator=active]:border-[var(--glaze-resize-active)] group-data-[separator=active]:bg-[var(--glaze-resize-active)] group-data-[separator=active]:text-glaze-on-accent',
            isVerticalGroup ? 'h-4 w-8' : 'h-8 w-4',
          )}
        >
          {isVerticalGroup ? (
            <DotsSix size={12} weight="bold" />
          ) : (
            <DotsSixVertical size={12} weight="bold" />
          )}
        </div>
      ) : variant === 'pill' || variant === 'gap' ? (
        <span
          data-slot="resizable-handle-bar"
          aria-hidden="true"
          className={cn(
            'rounded-full transition-[background-color,transform,opacity] duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
            variant === 'pill'
              ? 'bg-glaze-n300 opacity-85'
              : 'bg-glaze-n300/70 opacity-0 group-data-[separator=hover]:opacity-100 group-data-[separator=focus]:opacity-100 group-data-[separator=active]:opacity-100',
            'group-data-[separator=hover]:bg-[var(--glaze-resize-hover)]',
            'group-data-[separator=focus]:bg-[var(--glaze-resize-active)] group-data-[separator=focus]:ring-2 group-data-[separator=focus]:ring-[var(--glaze-resize-active)]/35',
            'group-data-[separator=active]:bg-[var(--glaze-resize-active)]',
            isVerticalGroup
              ? 'h-1 w-9 group-data-[separator=active]:scale-x-125'
              : 'h-9 w-1 group-data-[separator=active]:scale-y-125',
          )}
        />
      ) : null}
    </Separator>
  )
}

export interface ResizableSeparatorOverlayProps extends SeparatorOverlayProps {
  /** Accent color of the preview line */
  hue?: Hue
  /** Custom class name for the preview line */
  className?: string
}

/** Use with ResizablePanelGroup's resizePreviewMode="separator": only a preview line is drawn while dragging; the layout changes on release. */
export function ResizableSeparatorOverlay({
  hue = 'accent',
  className,
  style,
  ...props
}: ResizableSeparatorOverlayProps) {
  const palette = HUE_PALETTES[hue]
  return (
    <SeparatorOverlay
      data-slot="resizable-separator-overlay"
      style={{ '--glaze-resize-active': palette[500], ...style } as React.CSSProperties}
      className={cn(
        'rounded-full bg-(--glaze-resize-active) opacity-90 data-[separator-overlay=inactive]:opacity-40',
        className,
      )}
      {...props}
    />
  )
}

export {
  useDefaultLayout,
  useGroupRef,
  usePanelRef,
  useParentGroup,
  useParentPanel,
  type GroupImperativeHandle,
  type Layout,
  type PanelImperativeHandle,
  type PanelSize,
}
```
