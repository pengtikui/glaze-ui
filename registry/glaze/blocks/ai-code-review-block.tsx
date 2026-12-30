import * as React from 'react'
import { ArrowRightIcon, CheckCircleIcon, CircleDashedIcon, GitMergeIcon, SparkleIcon, XCircleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  AiDiffReview,
  AiDiffReviewCode,
  AiDiffReviewHeader,
  AiDiffReviewHunk,
  AiDiffReviewHunkActions,
  AiDiffReviewHunkHeader,
  AiDiffReviewHunkTitle,
  type AiDiffDecision,
} from '@/components/ui/ai-diff-review'
import { Button } from '@/components/ui/button'
import { TreeView, TreeViewItem, TreeViewItemContent, TreeViewItemTrigger } from '@/components/ui/tree-view'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export type AiCodeReviewBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export interface AiCodeReviewBlockProps extends Omit<React.ComponentProps<'section'>, 'title'> {
  /** Pull request title */
  title?: string
  /** Branch being merged */
  branch?: string
  /** Branch it goes into */
  base?: string
  /** Changed files with the hunks to review */
  files?: ReviewFile[]
  /** Decision per hunk id; pass it together with onDecisionsChange to control the review */
  decisions?: Record<string, AiDiffDecision>
  /** Decisions the review starts with when it keeps them itself */
  defaultDecisions?: Record<string, AiDiffDecision>
  /** Called with the next decisions when a hunk is accepted or rejected, or all are accepted */
  onDecisionsChange?: (decisions: Record<string, AiDiffDecision>, eventDetails: AiCodeReviewBlockChangeEventDetails) => void
  /** Called with the decision on every change when merging */
  onMerge?: (decisions: Record<string, AiDiffDecision>) => void
}

export interface ReviewFile {
  /** Path from the repository root */
  path: string
  /** Changes in this file, top to bottom */
  hunks: ReviewHunk[]
}

export interface ReviewHunk {
  /** Key of the hunk in `decisions`, unique across all files */
  id: string
  /** Line range, such as `@@ -12,4 +12,6 @@` */
  range: string
  /** Unified diff; lines start with `+`, `-`, or a space */
  diff: string
  /** Reviewer's remark on the change */
  note?: string
  /** Marks a remark that should be looked at first */
  risky?: boolean
}

const DEFAULT_FILES: ReviewFile[] = [
  {
    path: 'src/cart/total.ts',
    hunks: [
      {
        id: 'total-1',
        range: '@@ -8,6 +8,7 @@',
        diff: ` export function cartTotal(items: CartItem[]) {
-  let total = 0
-  items.forEach((item) => { total += item.price * item.qty })
-  return total
+  const cents = items.reduce(
+    (sum, item) => sum + Math.round(item.price * 100) * item.qty, 0)
+  return cents / 100
 }`,
        note: '按分累加，0.1 + 0.2 的误差不会再出现在小票上。',
      },
      {
        id: 'total-2',
        range: '@@ -21,3 +22,4 @@',
        diff: ` export function withCoupon(total: number, coupon: Coupon) {
-  return total - coupon.amount
+  if (total < coupon.minimum) return total
+  return total - coupon.amount
 }`,
        note: '优惠额大于订单金额时，结果仍会是负数。',
        risky: true,
      },
    ],
  },
  {
    path: 'src/cart/use-cart.ts',
    hunks: [
      {
        id: 'use-cart-1',
        range: '@@ -30,5 +30,5 @@',
        diff: `   const update = (id: string, qty: number) => {
-    items.find((item) => item.id === id)!.qty = qty
-    setItems(items)
+    setItems((current) =>
+      current.map((item) => (item.id === id ? { ...item, qty } : item)))
   }`,
      },
    ],
  },
  {
    path: 'test/total.test.ts',
    hunks: [
      {
        id: 'test-1',
        range: '@@ -1,4 +1,7 @@',
        diff: ` test('adds up prices', () => {
   expect(cartTotal([{ id: 'a', price: 5, qty: 2 }])).toBe(10)
 })
+
+test('keeps cents exact', () => {
+  expect(cartTotal([{ id: 'a', price: 0.1, qty: 3 }])).toBe(0.3)
+})`,
      },
    ],
  },
]

const countLines = (file: ReviewFile, sign: '+' | '-') =>
  file.hunks.reduce((sum, hunk) => sum + hunk.diff.split('\n').filter((line) => line.startsWith(sign)).length, 0)

export function AiCodeReviewBlock({
  title = '修正购物车金额误差',
  branch = 'fix/cart-total',
  base = 'main',
  files = DEFAULT_FILES,
  decisions: decisionsProp,
  defaultDecisions = {},
  onDecisionsChange,
  onMerge,
  className,
  ...props
}: AiCodeReviewBlockProps) {
  const listRef = React.useRef<HTMLDivElement>(null)
  const [decisions, setDecisions] = useControllableState<Record<string, AiDiffDecision>, AiCodeReviewBlockChangeEventDetails>(
    decisionsProp,
    defaultDecisions,
    onDecisionsChange,
  )
  const [current, setCurrent] = React.useState(files[0]?.path ?? '')
  const [merged, setMerged] = React.useState(false)

  const hunks = files.flatMap((file) => file.hunks.map((hunk) => ({ ...hunk, path: file.path })))
  const decisionOf = (id: string) => decisions[id] ?? 'pending'
  const done = hunks.filter((hunk) => decisionOf(hunk.id) !== 'pending').length
  const accepted = hunks.filter((hunk) => decisionOf(hunk.id) === 'accepted').length
  const next = hunks.find((hunk) => decisionOf(hunk.id) === 'pending')

  const folders = [...new Set(files.map((file) => file.path.slice(0, file.path.lastIndexOf('/'))))]
  const decideAll = (decision: AiDiffDecision, event: React.SyntheticEvent) =>
    setDecisions(
      Object.fromEntries(hunks.map((hunk) => [hunk.id, decisionOf(hunk.id) === 'pending' ? decision : decisionOf(hunk.id)])),
      createChangeEventDetails('item-press', event),
    )

  const goTo = (path: string, hunkId?: string) => {
    setCurrent(path)
    const list = listRef.current
    const target = list?.querySelector<HTMLElement>(hunkId ? `[data-hunk="${hunkId}"]` : `[data-file="${path}"]`)
    if (list && target) {
      const offset = target.getBoundingClientRect().top - list.getBoundingClientRect().top
      list.scrollTo({ top: list.scrollTop + offset - 12, behavior: 'smooth' })
    }
  }

  return (
    <section
      data-slot="ai-code-review-block"
      className={cn(
        'grid grid-cols-1 overflow-hidden rounded-tile border border-glaze-hairline bg-glaze-n0 lg:h-180 lg:grid-cols-[13rem_minmax(0,1fr)_17rem]',
        className,
      )}
      {...props}
    >
      <aside className="flex flex-col gap-3 bg-glaze-n25 p-4 lg:overflow-y-auto">
        <span className="px-2 text-sm font-medium text-glaze-n700">{files.length} 个文件</span>
        <TreeView
          aria-label="改动的文件"
          value={current}
          onValueChange={(path) => files.some((file) => file.path === path) && goTo(path)}
          defaultExpanded={folders}
        >
          {folders.map((folder) => (
            <TreeViewItem key={folder} value={folder} branch>
              <TreeViewItemTrigger>{folder}</TreeViewItemTrigger>
              <TreeViewItemContent>
                {files
                  .filter((file) => file.path.slice(0, file.path.lastIndexOf('/')) === folder)
                  .map((file) => {
                    const left = file.hunks.filter((hunk) => decisionOf(hunk.id) === 'pending').length
                    return (
                      <TreeViewItem key={file.path} value={file.path}>
                        <TreeViewItemTrigger>
                          <span className="min-w-0 flex-1 truncate">{file.path.split('/').at(-1)}</span>
                          {left ? (
                            <span className="text-xs text-glaze-n600 tabular-nums" aria-label={`还有 ${left} 处`}>
                              {left}
                            </span>
                          ) : (
                            <CheckCircleIcon size={16} weight="fill" className="text-glaze-mint-500" aria-label="看完了" />
                          )}
                        </TreeViewItemTrigger>
                      </TreeViewItem>
                    )
                  })}
              </TreeViewItemContent>
            </TreeViewItem>
          ))}
        </TreeView>
      </aside>

      <div ref={listRef} className="flex min-w-0 flex-col gap-6 p-4 sm:p-6 lg:overflow-y-auto">
        <header className="flex flex-col gap-2">
          <h2 className="m-0 text-2xl font-semibold tracking-tight">{title}</h2>
          <span dir="ltr" className="flex flex-wrap items-center gap-2 font-glaze-mono text-xs text-glaze-n500">
            {branch}
            <ArrowRightIcon size={12} />
            {base}
          </span>
        </header>
        {files.map((file) => (
          <div key={file.path} data-file={file.path}>
            <AiDiffReview filePath={file.path} additions={countLines(file, '+')} deletions={countLines(file, '-')}>
              <AiDiffReviewHeader />
              {file.hunks.map((hunk) => (
                <div key={hunk.id} data-hunk={hunk.id}>
                  <AiDiffReviewHunk
                    decision={decisionOf(hunk.id)}
                    onDecisionChange={(decision, eventDetails) => {
                      if (merged) return
                      setCurrent(file.path)
                      setDecisions({ ...decisions, [hunk.id]: decision }, createChangeEventDetails('item-press', eventDetails.event))
                    }}
                  >
                    <AiDiffReviewHunkHeader>
                      <AiDiffReviewHunkTitle>{hunk.range}</AiDiffReviewHunkTitle>
                      <AiDiffReviewHunkActions />
                    </AiDiffReviewHunkHeader>
                    <AiDiffReviewCode diff={hunk.diff} />
                    {hunk.note && (
                      <p
                        className={cn(
                          'm-0 flex items-start gap-2.5 px-4 py-3 text-sm',
                          hunk.risky ? 'bg-glaze-peach-100 text-glaze-peach-900' : 'bg-glaze-accent-50 text-glaze-accent-900',
                        )}
                      >
                        <SparkleIcon size={16} weight="fill" className="mt-0.5 shrink-0" aria-hidden />
                        {hunk.note}
                      </p>
                    )}
                  </AiDiffReviewHunk>
                </div>
              ))}
            </AiDiffReview>
          </div>
        ))}
      </div>

      <aside className="glaze-on-dark flex flex-col gap-6 bg-glaze-ink p-6 text-glaze-n0 lg:overflow-y-auto">
        <div className="flex flex-col gap-4">
          <span className="font-glaze-display text-6xl font-bold tracking-tight tabular-nums">
            {done}
            <span className="text-3xl text-glaze-n0/45">/{hunks.length}</span>
          </span>
          <div className="flex gap-1" role="progressbar" aria-label="审查进度" aria-valuemin={0} aria-valuemax={hunks.length} aria-valuenow={done}>
            {hunks.map((hunk) => (
              <span
                key={hunk.id}
                className={cn(
                  'h-1.5 flex-1 rounded-full bg-glaze-n0/15',
                  decisionOf(hunk.id) === 'accepted' && 'bg-glaze-mint-500',
                  decisionOf(hunk.id) === 'rejected' && 'bg-glaze-coral-500',
                )}
              />
            ))}
          </div>
        </div>

        <ul className="m-0 flex list-none flex-col gap-1 p-0">
          {hunks.map((hunk) => {
            const decision = decisionOf(hunk.id)
            return (
              <li key={hunk.id}>
                <button
                  type="button"
                  onClick={() => goTo(hunk.path, hunk.id)}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-control px-2 py-2 text-start text-sm outline-none hover:bg-glaze-n0/10 focus-visible:ring-2 focus-visible:ring-glaze-accent-300"
                >
                  {decision === 'accepted' ? (
                    <CheckCircleIcon size={18} weight="fill" className="shrink-0 text-glaze-mint-500" aria-label="已采纳" />
                  ) : decision === 'rejected' ? (
                    <XCircleIcon size={18} weight="fill" className="shrink-0 text-glaze-coral-500" aria-label="已拒绝" />
                  ) : (
                    <CircleDashedIcon size={18} className="shrink-0 text-glaze-n0/45" aria-label="待处理" />
                  )}
                  <span className="min-w-0 flex-1 truncate">{hunk.path.split('/').at(-1)}</span>
                  <span dir="ltr" className="font-glaze-mono text-xs text-glaze-n0/55">{hunk.range.match(/\+\d+/)?.[0]}</span>
                </button>
              </li>
            )
          })}
        </ul>

        <div className="mt-auto flex flex-col gap-2.5">
          {merged ? (
            <span className="flex items-center gap-2.5 rounded-inner bg-glaze-mint-700 px-4 py-3.5 text-sm font-medium text-glaze-on-inverse">
              <GitMergeIcon size={18} weight="bold" />
              已合并 {accepted} 处改动
            </span>
          ) : (
            <>
              {next && (
                <div className="grid grid-cols-2 gap-2.5">
                  <Button variant="dark-surface" onClick={(event) => decideAll('accepted', event)}>
                    全部采纳
                  </Button>
                  <Button variant="dark-surface" onClick={() => goTo(next.path, next.id)}>
                    下一处
                  </Button>
                </div>
              )}
              <Button
                variant="secondary"
                size="lg"
                disabled={done < hunks.length || accepted === 0}
                onClick={() => {
                  setMerged(true)
                  onMerge?.(decisions)
                }}
              >
                <GitMergeIcon size={18} weight="bold" />
                合并
              </Button>
            </>
          )}
        </div>
      </aside>
    </section>
  )
}
