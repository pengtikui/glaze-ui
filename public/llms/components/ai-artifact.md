# AiArtifact

> Preview pane and checkpoints for AI-generated artifacts.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-artifact
```

- **Registry JSON**: `/r/ai-artifact.json`
- **Import Path**: `@/components/ui/ai-artifact`
- **Exports**: `AiArtifact`, `AiArtifactHeader`, `AiArtifactHeading`, `AiArtifactTitle`, `AiArtifactDescription`, `AiArtifactActions`, `AiArtifactViewToggle`, `AiArtifactContent`, `AiCheckpoint`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/segmented-control`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Dedicated container for generated deliverables (documents, components, HTML) with copy and preview/source switching

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiCodeBlock](/llms/components/ai-code-block.md) | Short inline code block in chat without a separate artifact header or live preview |

## API Reference

### AiArtifact

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue` | `'accent'` | — |
| `view?` | `AiArtifactView` | — | Current view (controlled) |
| `defaultView?` | `AiArtifactView` | `'preview'` | — |
| `onViewChange?` | `(view: AiArtifactView) => void` | — | — |

### AiArtifactHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiArtifactHeading

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon?` | `React.ReactNode` | — | Replaces the file icon on the left |

### AiArtifactTitle

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badge?` | `React.ReactNode` | — | Small tag after the title, e.g. the file type |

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

### AiArtifactContent

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `view?` | `AiArtifactView` | — | Shown only in the matching view; always shown when omitted |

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

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-view` | Active view mode (preview | code) |

### CSS Variables

- `--radius-tile`
- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { ArrowCounterClockwise, FileCode, FlagBanner } from '@phosphor-icons/react'
import { cn } from 'cn'
import { SegmentedControl } from '@/components/ui/segmented-control'
import type { Hue } from '@/lib/tokens'
import { PRESS_CLASS } from '@/lib/motion'

export type AiArtifactView = 'preview' | 'code'

export interface AiArtifactProps extends React.ComponentProps<'div'> {
  hue?: Hue
  /** Current view (controlled) */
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
  hue: 'accent',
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
  accent: 'bg-glaze-accent-100 text-glaze-accent-700',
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
  accent: 'bg-glaze-accent-50 text-glaze-accent-700',
  coral: 'bg-glaze-coral-50 text-glaze-coral-700',
}

export function AiArtifact({
  hue = 'accent',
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
        className={cn('flex w-full flex-col overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0', className)}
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
  /** Replaces the file icon on the left */
  icon?: React.ReactNode
}

/** Icon and title area; put AiArtifactTitle and AiArtifactDescription in children. */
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
  /** Small tag after the title, e.g. the file type */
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
      <span className="truncate font-glaze-display text-sm font-semibold text-glaze-n900">
        {children}
      </span>
      {badge && (
        <span
          className={cn(
            'shrink-0 rounded-full px-2 py-0.5 font-glaze-mono text-xs font-medium',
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
      className={cn('truncate text-xs text-glaze-n600', className)}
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

/** Preview / source toggle. */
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

export interface AiArtifactContentProps extends React.ComponentProps<'div'> {
  /** Shown only in the matching view; always shown when omitted */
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
      <div className="flex items-center gap-2 rounded-full bg-glaze-n25 py-1 pr-2 pl-3 text-xs font-medium text-glaze-n700">
        <FlagBanner size={14} weight="duotone" className="text-glaze-accent-700" />
        <span>{label}</span>
        {timestamp && <span className="font-glaze-mono text-xs text-glaze-n600">{timestamp}</span>}
        {onRestore && (
          <button
            type="button"
            onClick={onRestore}
            className={cn(
              'ml-1 inline-flex cursor-pointer items-center gap-1 rounded-full bg-glaze-n0 px-2.5 py-0.5 text-xs font-medium text-glaze-n900 hover:bg-glaze-accent-100 hover:text-glaze-accent-900',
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
