# AiDiffReview (AI 补丁审查)

> 按变更区块逐条采纳或拒绝 AI 生成的代码补丁。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-diff-review
```

- **Registry JSON**: `/r/ai-diff-review.json`
- **Import Path**: `@/components/ui/ai-diff-review`
- **Exports**: `AiDiffReview`, `AiDiffReviewHeader`, `AiDiffReviewHunk`, `AiDiffReviewActions`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/status-pill`, `@glaze/style`

## When to Use & Alternatives

- AI 编程助手生成多文件修改时，展示行级增删差异并支持按文件或全局接受/拒绝

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiCodeBlock (代码块与终端)](/llms/components/ai-code-block.md) | 展示完整代码片段或终端日志，不涉及前后对比审批 |
| [AiConfirmation (操作确认)](/llms/components/ai-confirmation.md) | 审批命令行或 API 调用而非代码文件补丁 |

## API Reference

### AiDiffReview

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `filePath` | `string` | — | 变更文件路径 |
| `additions?` | `number` | — | 新增行数 |
| `deletions?` | `number` | — | 删除行数 |

### AiDiffReviewHeader

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### AiDiffReviewHunk

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `header?` | `React.ReactNode` | — | 区块头部位置或修改说明，如 `@@ -24,6 +24,9 @@` |
| `diff` | `string` | — | 统一 diff 格式代码文本（以 `+` / `-` 开头） |
| `decision?` | `AiDiffDecision` | — | 当前审批状态（受控） |
| `defaultDecision?` | `AiDiffDecision` | `'pending'` | — |
| `onDecisionChange?` | `(decision: AiDiffDecision) => void` | — | — |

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

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-decision` | 区块审批态（pending | accepted | rejected） |

### CSS Variables

- `--radius-inner`

## Source Code

```tsx
import * as React from 'react'
import { Check, FileCode, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'

export type AiDiffDecision = 'pending' | 'accepted' | 'rejected'

export interface AiDiffReviewProps extends React.ComponentProps<'div'> {
  /** 变更文件路径 */
  filePath: string
  /** 新增行数 */
  additions?: number
  /** 删除行数 */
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
        <FileCode size={15} weight="duotone" className="shrink-0 text-glaze-periwinkle-700" />
        <span className="truncate font-glaze-mono text-[13px] font-semibold">{filePath}</span>
        {(additions !== undefined || deletions !== undefined) && (
          <span className="inline-flex items-center gap-1.5 font-glaze-mono text-[12px] font-semibold tabular-nums">
            {additions !== undefined && <span className="text-glaze-mint-700">+{additions}</span>}
            {deletions !== undefined && <span className="text-glaze-coral-700">-{deletions}</span>}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

export interface AiDiffReviewHunkProps extends React.ComponentProps<'div'> {
  /** 区块头部位置或修改说明，如 `@@ -24,6 +24,9 @@` */
  header?: React.ReactNode
  /** 统一 diff 格式代码文本（以 `+` / `-` 开头） */
  diff: string
  /** 当前审批状态（受控） */
  decision?: AiDiffDecision
  defaultDecision?: AiDiffDecision
  onDecisionChange?: (decision: AiDiffDecision) => void
}

export function AiDiffReviewHunk({
  header,
  diff,
  decision: controlledDecision,
  defaultDecision = 'pending',
  onDecisionChange,
  className,
  ...props
}: AiDiffReviewHunkProps) {
  const [uncontrolled, setUncontrolled] = React.useState<AiDiffDecision>(defaultDecision)
  const decision = controlledDecision !== undefined ? controlledDecision : uncontrolled

  const setDecision = (next: AiDiffDecision) => {
    if (controlledDecision === undefined) setUncontrolled(next)
    onDecisionChange?.(next)
  }

  const lines = React.useMemo(() => diff.replace(/\n$/, '').split('\n'), [diff])

  return (
    <div
      data-slot="ai-diff-review-hunk"
      data-decision={decision}
      className={cn('flex flex-col border-b border-glaze-n100 last:border-b-0', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 bg-glaze-n50/70 px-4 py-2">
        <span className="truncate font-glaze-mono text-[12px] text-glaze-n600">
          {header ?? '变更区块'}
        </span>

        {decision === 'pending' ? (
          <div className="flex items-center gap-1.5">
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setDecision('rejected')}
              className="h-7 px-2.5"
            >
              <X size={13} weight="bold" />
              <span>拒绝</span>
            </Button>
            <Button
              size="sm"
              variant="primary"
              onClick={() => setDecision('accepted')}
              className="h-7 px-2.5"
            >
              <Check size={13} weight="bold" />
              <span>采纳</span>
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <StatusPill status={decision === 'accepted' ? 'normal' : 'error'} size="sm">
              {decision === 'accepted' ? '已采纳' : '已拒绝'}
            </StatusPill>
            <button
              type="button"
              onClick={() => setDecision('pending')}
              className="cursor-pointer rounded-full px-2 py-0.5 text-[12px] font-semibold text-glaze-n600 hover:bg-glaze-n100 hover:text-glaze-n900"
            >
              撤销
            </button>
          </div>
        )}
      </div>

      {decision === 'pending' && (
        <div className="overflow-x-auto bg-glaze-n0 px-3 py-2.5 font-glaze-mono text-[12px] leading-[1.6]">
          {lines.map((line, idx) => {
            const isAdd = line.startsWith('+') && !line.startsWith('+++')
            const isDel = line.startsWith('-') && !line.startsWith('---')
            return (
              <div
                key={idx}
                className={cn(
                  'rounded-[6px] px-2 whitespace-pre',
                  isAdd && 'bg-glaze-mint-100 text-glaze-mint-900',
                  isDel && 'bg-glaze-coral-100 text-glaze-coral-700',
                )}
              >
                {line || ' '}
              </div>
            )
          })}
        </div>
      )}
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
