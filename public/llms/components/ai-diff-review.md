# AiDiffReview

> Review and accept or reject AI-generated code patches hunk by hunk.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-diff-review
```

- **Registry JSON**: `/r/ai-diff-review.json`
- **Import Path**: `@/components/ui/ai-diff-review`
- **Exports**: `AiDiffReview`, `AiDiffReviewHeader`, `AiDiffReviewHunk`, `AiDiffReviewHunkHeader`, `AiDiffReviewHunkTitle`, `AiDiffReviewHunkActions`, `AiDiffReviewReject`, `AiDiffReviewAccept`, `AiDiffReviewDecision`, `AiDiffReviewUndo`, `AiDiffReviewCode`, `AiDiffReviewActions`
- **NPM Dependencies**: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/controllable`, `@glaze/status-pill`, `@glaze/style`

## When to Use & Alternatives

- Line-by-line additions/deletions across multi-file coding agent edits with per-file or global accept/reject

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiCodeBlock](/llms/components/ai-code-block.md) | Read-only code snippets or terminal output without before/after diff review |
| [AiConfirmation](/llms/components/ai-confirmation.md) | Approving shell commands or API calls rather than file patches |

## API Reference

### AiDiffReview

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `filePath` | `string` | — | Path of the changed file |
| `additions?` | `number` | — | Number of added lines |
| `deletions?` | `number` | — | Number of removed lines |

### AiDiffReviewHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiDiffReviewHunk

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `decision?` | `AiDiffDecision` | — | Current review state (controlled) |
| `defaultDecision?` | `AiDiffDecision` | `'pending'` | Initial review state (uncontrolled) |
| `onDecisionChange?` | `(decision: AiDiffDecision, eventDetails: AiDiffDecisionChangeEventDetails) => void` | — | Called when the change is accepted, rejected or reopened |

### AiDiffReviewHunkHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiDiffReviewHunkTitle

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### AiDiffReviewHunkActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiDiffReviewReject

Inherits standard Base UI / HTML element props.

### AiDiffReviewAccept

Inherits standard Base UI / HTML element props.

### AiDiffReviewDecision

Extends: `Omit<StatusPillProps, 'status'>`

Inherits standard Base UI / HTML element props.

### AiDiffReviewUndo

Inherits standard Base UI / HTML element props.

### AiDiffReviewCode

Extends: `Omit<React.ComponentProps<'div'>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `diff` | `string` | — | Code in unified diff format (lines start with `+` / `-`) |

### AiDiffReviewActions

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `AiDiffReviewContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `filePath` | `string` | Yes |
| `additions` | `number` | No |
| `deletions` | `number` | No |

#### `HunkContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `decision` | `AiDiffDecision` | Yes |
| `decide` | `(decision: AiDiffDecision, event: React.SyntheticEvent) => void` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-decision` | Hunk review decision (pending | accepted | rejected) |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { Check, FileCode, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button, type ButtonProps } from '@/components/ui/button'
import { StatusPill, type StatusPillProps } from '@/components/ui/status-pill'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'

export type AiDiffDecision = 'pending' | 'accepted' | 'rejected'

export interface AiDiffReviewProps extends React.ComponentProps<'div'> {
  /** Path of the changed file */
  filePath: string
  /** Number of added lines */
  additions?: number
  /** Number of removed lines */
  deletions?: number
}

interface AiDiffReviewContextValue {
  filePath: string
  additions?: number
  deletions?: number
}

const AiDiffReviewContext = React.createContext<AiDiffReviewContextValue>({ filePath: '' })

export function AiDiffReview({
  filePath,
  additions,
  deletions,
  className,
  ...props
}: AiDiffReviewProps) {
  const ctx = React.useMemo(
    () => ({ filePath, additions, deletions }),
    [filePath, additions, deletions],
  )

  return (
    <AiDiffReviewContext.Provider value={ctx}>
      <div
        data-slot="ai-diff-review"
        className={cn(
          'flex w-full flex-col overflow-hidden rounded-inner bg-glaze-n25 text-glaze-n900',
          className,
        )}
        {...props}
      />
    </AiDiffReviewContext.Provider>
  )
}

export function AiDiffReviewHeader({
  className,
  children,
  ...props
}: React.ComponentProps<'div'>) {
  const { filePath, additions, deletions } = React.useContext(AiDiffReviewContext)

  return (
    <div
      data-slot="ai-diff-review-header"
      className={cn(
        'flex flex-wrap items-center justify-between gap-2 border-b border-glaze-n100 px-4 py-2.5',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-2">
        <FileCode size={15} weight="duotone" className="shrink-0 text-glaze-accent-700" />
        <span className="truncate font-glaze-mono text-sm font-medium">{filePath}</span>
        {(additions !== undefined || deletions !== undefined) && (
          <span className="inline-flex items-center gap-1.5 font-glaze-mono text-xs font-medium tabular-nums">
            {additions !== undefined && <span className="text-glaze-mint-700">+{additions}</span>}
            {deletions !== undefined && <span className="text-glaze-coral-700">-{deletions}</span>}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

export type AiDiffDecisionChangeEventDetails = ChangeEventDetails<'trigger-press'>

export interface AiDiffReviewHunkProps extends React.ComponentProps<'div'> {
  /** Current review state (controlled) */
  decision?: AiDiffDecision
  /** Initial review state (uncontrolled) */
  defaultDecision?: AiDiffDecision
  /** Called when the change is accepted, rejected or reopened */
  onDecisionChange?: (decision: AiDiffDecision, eventDetails: AiDiffDecisionChangeEventDetails) => void
}

interface HunkContextValue {
  decision: AiDiffDecision
  decide: (decision: AiDiffDecision, event: React.SyntheticEvent) => void
}

const HunkContext = React.createContext<HunkContextValue | null>(null)

function useHunk() {
  const context = React.useContext(HunkContext)
  if (!context) throw new Error('This part must be used inside <AiDiffReviewHunk>.')
  return context
}

/** One change to accept or reject. */
export function AiDiffReviewHunk({
  decision: controlledDecision,
  defaultDecision = 'pending',
  onDecisionChange,
  className,
  ...props
}: AiDiffReviewHunkProps) {
  const [decision, setDecision] = useControllableState(
    controlledDecision,
    defaultDecision,
    onDecisionChange,
  )
  const context = React.useMemo<HunkContextValue>(
    () => ({
      decision,
      decide: (next, event) => setDecision(next, createChangeEventDetails('trigger-press', event)),
    }),
    [decision, setDecision],
  )

  return (
    <HunkContext.Provider value={context}>
      <div
        data-slot="ai-diff-review-hunk"
        data-decision={decision}
        className={cn('flex flex-col border-b border-glaze-n100 last:border-b-0', className)}
        {...props}
      />
    </HunkContext.Provider>
  )
}

export function AiDiffReviewHunkHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-diff-review-hunk-header"
      className={cn(
        'flex flex-wrap items-center justify-between gap-2 bg-glaze-n50/70 px-4 py-2',
        className,
      )}
      {...props}
    />
  )
}

/** Position or note of the change, such as `@@ -24,6 +24,9 @@`. */
export function AiDiffReviewHunkTitle({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="ai-diff-review-hunk-title"
      className={cn('truncate font-glaze-mono text-xs text-glaze-n600', className)}
      {...props}
    />
  )
}

/** Reject and accept, then the decision with an undo button. Children replace them. */
export function AiDiffReviewHunkActions({ className, children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-diff-review-hunk-actions"
      className={cn('flex items-center gap-1.5', className)}
      {...props}
    >
      {children ?? (
        <>
          <AiDiffReviewReject />
          <AiDiffReviewAccept />
          <AiDiffReviewDecision />
          <AiDiffReviewUndo />
        </>
      )}
    </div>
  )
}

/** Shown until there is a decision. */
export function AiDiffReviewReject({ className, children, ...props }: ButtonProps) {
  const { decision, decide } = useHunk()
  if (decision !== 'pending') return null
  return (
    <Button
      data-slot="ai-diff-review-reject"
      size="sm"
      variant="secondary"
      className={cn('h-7 px-2.5', className)}
      {...mergeProps<typeof Button>({ onClick: (event) => decide('rejected', event) }, props)}
    >
      {children ?? (
        <>
          <X size={13} weight="bold" />
          拒绝
        </>
      )}
    </Button>
  )
}

/** Shown until there is a decision. */
export function AiDiffReviewAccept({ className, children, ...props }: ButtonProps) {
  const { decision, decide } = useHunk()
  if (decision !== 'pending') return null
  return (
    <Button
      data-slot="ai-diff-review-accept"
      size="sm"
      className={cn('h-7 px-2.5', className)}
      {...mergeProps<typeof Button>({ onClick: (event) => decide('accepted', event) }, props)}
    >
      {children ?? (
        <>
          <Check size={13} weight="bold" />
          采纳
        </>
      )}
    </Button>
  )
}

/** The decision, once there is one. */
export function AiDiffReviewDecision({ children, ...props }: Omit<StatusPillProps, 'status'>) {
  const { decision } = useHunk()
  if (decision === 'pending') return null
  return (
    <StatusPill
      data-slot="ai-diff-review-decision"
      status={decision === 'accepted' ? 'normal' : 'error'}
      size="sm"
      {...props}
    >
      {children ?? (decision === 'accepted' ? '已采纳' : '已拒绝')}
    </StatusPill>
  )
}

/** Goes back to deciding. */
export function AiDiffReviewUndo({ className, children = '撤销', ...props }: ButtonProps) {
  const { decision, decide } = useHunk()
  if (decision === 'pending') return null
  return (
    <Button
      data-slot="ai-diff-review-undo"
      size="sm"
      variant="ghost"
      className={cn('h-7 px-2 text-xs', className)}
      {...mergeProps<typeof Button>({ onClick: (event) => decide('pending', event) }, props)}
    >
      {children}
    </Button>
  )
}

export interface AiDiffReviewCodeProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Code in unified diff format (lines start with `+` / `-`) */
  diff: string
}

/** The changed lines; folded away once there is a decision. */
export function AiDiffReviewCode({ diff, className, ...props }: AiDiffReviewCodeProps) {
  const { decision } = useHunk()
  const lines = React.useMemo(() => diff.replace(/\n$/, '').split('\n'), [diff])
  if (decision !== 'pending') return null

  return (
    <div
      data-slot="ai-diff-review-code"
      className={cn(
        'overflow-x-auto bg-glaze-n0 px-3 py-2.5 font-glaze-mono text-xs leading-5',
        className,
      )}
      {...props}
    >
      {lines.map((line, idx) => {
        const isAdd = line.startsWith('+') && !line.startsWith('+++')
        const isDel = line.startsWith('-') && !line.startsWith('---')
        return (
          <div
            key={idx}
            className={cn(
              'rounded-thumb px-2 whitespace-pre',
              isAdd && 'bg-glaze-mint-100 text-glaze-mint-900',
              isDel && 'bg-glaze-coral-100 text-glaze-coral-700',
            )}
          >
            {line || ' '}
          </div>
        )
      })}
    </div>
  )
}

export function AiDiffReviewActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="ai-diff-review-actions"
      className={cn('flex flex-wrap items-center justify-end gap-2 px-4 py-2.5', className)}
      {...props}
    />
  )
}
```
