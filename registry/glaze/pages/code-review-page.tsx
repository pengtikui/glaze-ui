import * as React from 'react'
import { CaretDownIcon, CheckCircleIcon, CheckIcon, PlusIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useReducedMotion } from 'motion/react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { CountBadge } from '@/components/ui/count-badge'
import { HueTag } from '@/components/ui/hue-tag'
import { Kbd } from '@/components/ui/kbd'
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from '@/components/ui/popover'
import { Progress } from '@/components/ui/progress'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { TreeView, TreeViewItem, TreeViewItemContent, TreeViewItemTrigger } from '@/components/ui/tree-view'
import type { Hue, Status } from '@/lib/tokens'

type LineKind = 'add' | 'del' | 'same'

interface Line {
  id: string
  kind: LineKind
  text: string
}

interface Hunk {
  id: string
  /** Number of the first line before and after the change */
  oldStart: number
  newStart: number
  lines: Line[]
}

interface FileDiff {
  path: string
  hunks: Hunk[]
}

interface Comment {
  who: string
  hue: Hue
  time: string
  text: string
}

interface Thread {
  id: string
  /** Line the thread hangs under */
  line: string
  resolved: boolean
  comments: Comment[]
  /** Replaces the lines from `from` to the thread's own line */
  suggestion?: { from: string; code: string; applied: boolean }
}

/** Reads unified diff text: the first character of each line is `+`, `-`, or a space. */
const hunk = (id: string, oldStart: number, newStart: number, diff: string): Hunk => ({
  id,
  oldStart,
  newStart,
  lines: diff.split('\n').map((row, index) => ({
    id: `${id}-${index}`,
    kind: row.startsWith('+') ? 'add' : row.startsWith('-') ? 'del' : 'same',
    text: row.slice(1),
  })),
})

const FILES: FileDiff[] = [
  {
    path: 'src/stock/reserve.ts',
    hunks: [
      hunk('reserve-a', 1, 1, ` import { db } from '../db'
-import type { Book } from '../types'
+import type { Hold } from '../types'
 
+const HOLD_MINUTES = 15
+
 export async function available(bookId: string) {
   const book = await db.book.find(bookId)
-  return book.stock
+  const held = await db.hold.sum('quantity', { bookId, expiresAt: { after: new Date() } })
+  return book.stock - held
 }`),
      hunk('reserve-b', 14, 17, ` 
-export async function reserve(book: Book, quantity: number) {
-  if (book.stock < quantity) return false
-  await db.book.update(book.id, { stock: book.stock - quantity })
-  return true
+export async function reserve(bookId: string, quantity: number, cartId: string): Promise<Hold | null> {
+  if ((await available(bookId)) < quantity) return null
+  const expiresAt = new Date(Date.now() + HOLD_MINUTES * 60_000)
+  return db.hold.create({ bookId, cartId, quantity, expiresAt })
 }
+
+export async function release(cartId: string) {
+  await db.hold.delete({ cartId })
+}`),
    ],
  },
  {
    path: 'src/stock/stock-badge.tsx',
    hunks: [
      hunk('badge', 1, 1, ` import { Countdown } from '../ui/countdown'
 
-export function StockBadge({ stock }: { stock: number }) {
-  if (stock === 0) return <span className="badge">Sold out</span>
+interface StockBadgeProps {
+  available: number
+  /** Set while this cart holds a copy */
+  expiresAt?: Date
+}
+
+export function StockBadge({ available, expiresAt }: StockBadgeProps) {
+  if (expiresAt) return <Countdown until={expiresAt} />
+  if (available <= 0) return <span className="badge">Sold out</span>
+  if (available <= 3) return <span className="badge badge-low">{available} left</span>
   return null
 }`),
    ],
  },
  {
    path: 'src/cart/use-cart.ts',
    hunks: [
      hunk('cart', 21, 21, `   const add = async (book: Book) => {
-    const ok = await reserve(book, 1)
-    if (!ok) throw new Error('out of stock')
-    setItems([...items, { book, quantity: 1 }])
+    const hold = await reserve(book.id, 1, cartId)
+    if (!hold) {
+      setSoldOut(book.id)
+      return
+    }
+    setItems((current) => [...current, { book, quantity: 1, expiresAt: hold.expiresAt }])
   }
 
   const clear = async () => {
+    await release(cartId)
     setItems([])
   }`),
    ],
  },
  {
    path: 'test/reserve.test.ts',
    hunks: [
      hunk('test', 0, 1, `+import { expect, test, vi } from 'vitest'
+import { available, reserve } from '../src/stock/reserve'
+import { seedBook } from './seed'
+
+test('a held copy is not available to others', async () => {
+  const book = await seedBook({ stock: 1 })
+  await reserve(book.id, 1, 'cart-a')
+  expect(await available(book.id)).toBe(0)
+  expect(await reserve(book.id, 1, 'cart-b')).toBeNull()
+})
+
+test('the copy comes back when the hold expires', async () => {
+  vi.useFakeTimers()
+  const book = await seedBook({ stock: 1 })
+  await reserve(book.id, 1, 'cart-a')
+  vi.advanceTimersByTime(15 * 60_000)
+  expect(await available(book.id)).toBe(1)
+})`),
    ],
  },
]

const THREADS: Thread[] = [
  {
    id: 't1',
    line: 'reserve-b-8',
    resolved: false,
    comments: [
      { who: '陆衍', hue: 'peach', time: '昨天 17:42', text: '两个人同时抢最后一本时，都会先查到“还有 1 本”，然后各建一条预留。查询和创建要锁在一起。' },
    ],
    suggestion: {
      from: 'reserve-b-6',
      applied: false,
      code: `  return db.lock(\`book:\${bookId}\`, async () => {
    if ((await available(bookId)) < quantity) return null
    const expiresAt = new Date(Date.now() + HOLD_MINUTES * 60_000)
    return db.hold.create({ bookId, cartId, quantity, expiresAt })
  })`,
    },
  },
  {
    id: 't2',
    line: 'cart-6',
    resolved: true,
    comments: [
      { who: '江晚', hue: 'mint', time: '昨天 16:05', text: '抢不到时用户能看到提示吗？' },
      { who: '林栖', hue: 'sky', time: '昨天 16:20', text: '能，书名旁边会变成“Sold out”。' },
    ],
  },
]

const AUTHOR = { who: '林栖', hue: 'sky' as Hue }
const ME = { who: '周予', hue: 'accent' as Hue }

type Verdict = 'approve' | 'changes' | 'comment'
const VERDICTS: { value: Verdict; label: string; result: string; status: Status }[] = [
  { value: 'approve', label: '批准合并', result: '你已批准合并', status: 'normal' },
  { value: 'changes', label: '要求修改', result: '你要求修改', status: 'warning' },
  { value: 'comment', label: '只留评论', result: '你留下了评论', status: 'info' },
]

const TOKEN =
  /(\/\*.*?\*\/|\/\/.*$)|('[^']*'|"[^"]*"|`[^`]*`)|\b(import|export|from|type|const|async|await|function|return|if|new|null|interface|throw|true|false)\b|\b(\d[\d_]*)\b|(?<!>)\b([A-Z][A-Za-z]*)\b|\b([a-z][A-Za-z]*)(?=\()/g
const TOKEN_CLASS = ['', 'text-glaze-n600', 'text-glaze-peach-700', 'text-glaze-periwinkle-700', 'text-glaze-rose-700', 'text-glaze-lilac-700', 'text-glaze-sky-700']

function Code({ text }: { text: string }) {
  const parts: React.ReactNode[] = []
  let end = 0
  for (const match of text.matchAll(TOKEN)) {
    parts.push(text.slice(end, match.index))
    const group = match.slice(1).findIndex((value) => value !== undefined) + 1
    parts.push(<span key={match.index} className={TOKEN_CLASS[group]}>{match[0]}</span>)
    end = match.index + match[0].length
  }
  parts.push(text.slice(end))
  return (
    <code dir="ltr" className="block min-w-0 flex-1 px-3 font-glaze-mono whitespace-pre-wrap [overflow-wrap:anywhere]">
      {parts}
      {text === '' && ' '}
    </code>
  )
}

interface NumberedLine extends Line {
  old?: number
  new?: number
}

function numberLines(source: Hunk): NumberedLine[] {
  let before = source.oldStart
  let after = source.newStart
  return source.lines.map((line) => ({
    ...line,
    old: line.kind === 'add' ? undefined : before++,
    new: line.kind === 'del' ? undefined : after++,
  }))
}

/** Puts removed lines beside the added lines that follow them. */
function pairLines(lines: NumberedLine[]): [NumberedLine | undefined, NumberedLine | undefined][] {
  const rows: [NumberedLine | undefined, NumberedLine | undefined][] = []
  let removed: NumberedLine[] = []
  let added: NumberedLine[] = []
  const flush = () => {
    for (let index = 0; index < Math.max(removed.length, added.length); index += 1) rows.push([removed[index], added[index]])
    removed = []
    added = []
  }
  for (const line of lines) {
    if (line.kind === 'del') removed.push(line)
    else if (line.kind === 'add') added.push(line)
    else {
      flush()
      rows.push([line, line])
    }
  }
  flush()
  return rows
}

const LINE_BG: Record<LineKind, string> = {
  add: 'bg-glaze-mint-100/70',
  del: 'bg-glaze-coral-100/70',
  same: '',
}
const count = (file: FileDiff, kind: LineKind) => file.hunks.reduce((sum, item) => sum + item.lines.filter((line) => line.kind === kind).length, 0)

interface CommentFormProps {
  label: string
  submit: string
  onSubmit: (text: string) => void
  onCancel?: () => void
}

function CommentForm({ label, submit, onSubmit, onCancel }: CommentFormProps) {
  const [text, setText] = React.useState('')
  const send = () => {
    if (!text.trim()) return
    onSubmit(text.trim())
    setText('')
  }
  return (
    <form
      className="flex flex-col gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        send()
      }}
    >
      <Textarea
        surface="white"
        rows={onCancel ? 3 : 1}
        autoFocus={onCancel !== undefined}
        aria-label={label}
        placeholder={label}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) send()
          if (event.key === 'Escape') onCancel?.()
        }}
        className={cn(!onCancel && 'min-h-11 resize-none')}
      />
      {(onCancel || text) && (
        <span className="flex justify-end gap-2">
          {onCancel && <Button size="sm" variant="ghost" onClick={onCancel}>取消</Button>}
          <Button size="sm" type="submit" disabled={!text.trim()}>{submit}</Button>
        </span>
      )}
    </form>
  )
}

interface MapMark {
  top: number
  height: number
  kind: 'add' | 'del' | 'thread'
}

/** A pull request read file by file. The strip at the edge maps every change and comment in it. */
export function CodeReviewPage() {
  const reducedMotion = useReducedMotion()
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const contentRef = React.useRef<HTMLDivElement>(null)
  const viewRef = React.useRef<HTMLSpanElement>(null)
  const [files, setFiles] = React.useState(FILES)
  const [threads, setThreads] = React.useState(THREADS)
  const [layout, setLayout] = React.useState<'unified' | 'split'>('unified')
  const [viewed, setViewed] = React.useState<string[]>([])
  const [folded, setFolded] = React.useState<string[]>([])
  const [active, setActive] = React.useState('reserve-a-1')
  const [composing, setComposing] = React.useState<string | null>(null)
  const [verdict, setVerdict] = React.useState<Verdict>('approve')
  const [summary, setSummary] = React.useState('')
  const [submitted, setSubmitted] = React.useState<Verdict | null>(null)
  const [marks, setMarks] = React.useState<MapMark[]>([])

  const lines = files.flatMap((file) => file.hunks.flatMap((item) => item.lines.map((line) => ({ ...line, file: file.path, hunk: item.id }))))
  // A change starts where a changed line follows an unchanged one, or opens a hunk
  const changes = lines.filter((line, index) => line.kind !== 'same' && (lines[index - 1]?.kind === 'same' || lines[index - 1]?.hunk !== line.hunk))
  const activeFile = lines.find((line) => line.id === active)?.file ?? files[0]!.path
  const unresolved = threads.filter((thread) => !thread.resolved)
  const mine = threads.reduce((sum, thread) => sum + thread.comments.filter((comment) => comment.who === ME.who).length, 0)
  const pathOf = (lineId: string) => lines.find((line) => line.id === lineId)?.file

  // Positions of changed lines and threads, as shares of the scrolled height
  React.useEffect(() => {
    const scroller = scrollRef.current
    const content = contentRef.current
    if (!scroller || !content) return
    const showView = () => {
      const view = viewRef.current
      if (!view) return
      view.style.top = `${(scroller.scrollTop / scroller.scrollHeight) * 100}%`
      view.style.height = `${(scroller.clientHeight / scroller.scrollHeight) * 100}%`
    }
    const measure = () => {
      const origin = content.getBoundingClientRect().top
      const total = content.offsetHeight
      const next: MapMark[] = []
      for (const element of content.querySelectorAll<HTMLElement>('[data-mark]')) {
        const box = element.getBoundingClientRect()
        next.push({ top: (box.top - origin) / total, height: box.height / total, kind: element.dataset.mark as MapMark['kind'] })
      }
      setMarks(next)
      showView()
    }
    const observer = new ResizeObserver(measure)
    observer.observe(content)
    observer.observe(scroller)
    scroller.addEventListener('scroll', showView, { passive: true })
    measure()
    return () => {
      observer.disconnect()
      scroller.removeEventListener('scroll', showView)
    }
  }, [files, threads, layout, folded])

  const scrollToElement = (selector: string, block: ScrollLogicalPosition) =>
    contentRef.current?.querySelector(selector)?.scrollIntoView({ block, behavior: reducedMotion ? 'auto' : 'smooth' })

  const goToLine = (id: string, block: ScrollLogicalPosition = 'center') => {
    const path = pathOf(id)
    setActive(id)
    setFolded((current) => current.filter((item) => item !== path))
    requestAnimationFrame(() => {
      scrollToElement(`[data-line="${id}"]`, block)
      contentRef.current?.querySelector<HTMLElement>(`[data-line="${id}"] button`)?.focus({ preventScroll: true })
    })
  }

  const goToFile = (path: string) => {
    const first = changes.find((line) => line.file === path)
    if (first) setActive(first.id)
    setFolded((current) => current.filter((item) => item !== path))
    requestAnimationFrame(() => scrollToElement(`[data-file="${path}"]`, 'start'))
  }

  const stepChange = (direction: 1 | -1) => {
    const position = lines.findIndex((line) => line.id === active)
    const target =
      direction > 0
        ? changes.find((change) => lines.findIndex((line) => line.id === change.id) > position)
        : changes.findLast((change) => lines.findIndex((line) => line.id === change.id) < position)
    if (target) goToLine(target.id)
  }

  const setFileViewed = (path: string, value: boolean) => {
    setViewed((current) => (value ? [...current, path] : current.filter((item) => item !== path)))
    setFolded((current) => (value ? [...current.filter((item) => item !== path), path] : current.filter((item) => item !== path)))
  }

  const onKey = React.useEffectEvent((event: KeyboardEvent) => {
    const target = event.target as HTMLElement
    if (event.metaKey || event.ctrlKey || event.altKey || target.closest('input, textarea, [role=dialog], [role=radio]')) return
    if (event.key === 'j') stepChange(1)
    else if (event.key === 'k') stepChange(-1)
    else if (event.key === 'c') {
      event.preventDefault()
      setFolded((current) => current.filter((item) => item !== activeFile))
      setComposing(active)
    } else if (event.key === 'v') {
      const value = !viewed.includes(activeFile)
      setFileViewed(activeFile, value)
      const next = value && files.find((file) => file.path !== activeFile && !viewed.includes(file.path))
      if (next) goToFile(next.path)
    }
  })
  React.useEffect(() => {
    const listener = (event: KeyboardEvent) => onKey(event)
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [])

  const updateThread = (id: string, change: (thread: Thread) => Thread) =>
    setThreads((current) => current.map((thread) => (thread.id === id ? change(thread) : thread)))

  const addComment = (line: string, text: string) => {
    const comment: Comment = { ...ME, time: '刚刚', text }
    const existing = threads.find((thread) => thread.line === line && !thread.resolved)
    if (existing) updateThread(existing.id, (thread) => ({ ...thread, comments: [...thread.comments, comment] }))
    else setThreads([...threads, { id: `mine-${threads.length}`, line, resolved: false, comments: [comment] }])
    setComposing(null)
  }

  const applySuggestion = (thread: Thread) => {
    const { suggestion } = thread
    if (!suggestion) return
    const added: Line[] = suggestion.code.split('\n').map((text, index) => ({ id: `${thread.id}-new-${index}`, kind: 'add', text }))
    setFiles((current) =>
      current.map((file) => ({
        ...file,
        hunks: file.hunks.map((item) => {
          const from = item.lines.findIndex((line) => line.id === suggestion.from)
          const to = item.lines.findIndex((line) => line.id === thread.line)
          return from < 0 ? item : { ...item, lines: [...item.lines.slice(0, from), ...added, ...item.lines.slice(to + 1)] }
        }),
      })),
    )
    const last = added.at(-1)!.id
    // Other comments on the replaced lines move along instead of disappearing
    const replaced = lines.slice(lines.findIndex((line) => line.id === suggestion.from), lines.findIndex((line) => line.id === thread.line) + 1)
    setThreads((current) =>
      current.map((item) => ({
        ...item,
        line: replaced.some((line) => line.id === item.line) ? last : item.line,
        ...(item.id === thread.id && { resolved: true, suggestion: { ...suggestion, applied: true } }),
      })),
    )
    setActive(added[0]!.id)
  }

  const lineButton = (line: NumberedLine, label: number | undefined, className?: string) => (
    <button
      type="button"
      tabIndex={line.id === active ? 0 : -1}
      aria-label={`评论第 ${line.new ?? line.old} 行`}
      onClick={() => {
        setActive(line.id)
        setComposing(line.id)
      }}
      onKeyDown={(event) => {
        const direction = { ArrowDown: 1, ArrowUp: -1 }[event.key]
        if (!direction) return
        event.preventDefault()
        const next = lines[lines.findIndex((item) => item.id === line.id) + direction]
        if (next) goToLine(next.id, 'nearest')
      }}
      className={cn(
        'glaze-hit-area [--glaze-hit-size:0px] group/number relative flex w-11 shrink-0 cursor-pointer items-start justify-end border-0 bg-transparent p-0 pe-2 font-glaze-mono text-glaze-n600 outline-none focus-visible:bg-glaze-accent-700 focus-visible:text-glaze-on-inverse',
        className,
      )}
    >
      <span className={cn('group-hover/line:invisible group-focus-visible/number:visible', label === undefined && 'invisible')}>{label ?? '+'}</span>
      <PlusIcon
        size={14}
        weight="bold"
        aria-hidden
        className="absolute end-1.5 top-1 hidden rounded-[4px] bg-glaze-accent-700 text-glaze-on-inverse group-hover/line:block group-focus-visible/number:hidden"
      />
    </button>
  )

  /** Threads and the open form under a line */
  const below = (ids: string[]) => {
    const here = threads.filter((thread) => ids.includes(thread.line))
    const formLine = composing && ids.includes(composing) ? composing : null
    if (here.length === 0 && !formLine) return null
    return (
      <div className="flex flex-col gap-2 p-3 font-sans">
        {here.map((thread) => (
          <section key={thread.id} aria-label={`${thread.comments[0]!.who} 的评论`} data-mark={thread.resolved ? undefined : 'thread'} className={cn('rounded-inner bg-glaze-accent-50 px-4', thread.resolved ? 'py-2' : 'py-4')}>
            {thread.resolved ? (
              <p className="m-0 flex flex-wrap items-center gap-x-2 text-sm text-glaze-n600">
                <CheckCircleIcon size={16} weight="fill" aria-hidden className="text-glaze-accent-700" />
                {thread.suggestion?.applied ? `已采用${thread.comments[0]!.who}的建议` : `${thread.comments[0]!.who}的评论已解决`}
                <Button size="sm" variant="ghost" className="glaze-hit-area h-7" onClick={() => updateThread(thread.id, (item) => ({ ...item, resolved: false }))}>
                  重新打开
                </Button>
              </p>
            ) : (
              <div className="flex max-w-180 flex-col gap-3">
                {thread.comments.map((comment, index) => (
                  <div key={index} className="flex gap-3">
                    <Avatar size="sm" hue={comment.hue}>
                      <AvatarFallback className="font-medium">{comment.who.slice(0, 1)}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1 text-sm">
                      <span className="font-medium">{comment.who}</span>
                      <span className="ms-2 text-xs text-glaze-n500">{comment.time}</span>
                      <p className="m-0 mt-0.5 leading-6 whitespace-pre-wrap">{comment.text}</p>
                    </div>
                  </div>
                ))}
                {thread.suggestion && !thread.suggestion.applied && (
                  <div className="overflow-hidden rounded-inner bg-glaze-n0 sm:ms-11">
                    <div className="flex items-center justify-between gap-3 py-2 ps-4 pe-2">
                      <span className="text-sm font-medium">建议改成</span>
                      <Button size="sm" onClick={() => applySuggestion(thread)}>采用</Button>
                    </div>
                    <div className="pb-2 text-xs leading-5">
                      {thread.suggestion.code.split('\n').map((text, index) => (
                        <div key={index} className="flex bg-glaze-mint-100/70"><Code text={text} /></div>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex flex-col gap-2 sm:ms-11">
                  <CommentForm label="回复" submit="回复" onSubmit={(text) => addComment(thread.line, text)} />
                  <Button size="sm" variant="ghost" className="self-start" onClick={() => updateThread(thread.id, (item) => ({ ...item, resolved: true }))}>
                    <CheckIcon size={14} weight="bold" />
                    标为已解决
                  </Button>
                </div>
              </div>
            )}
          </section>
        ))}
        {formLine && (
          <div className="rounded-inner bg-glaze-accent-50 p-4">
            <div className="max-w-180">
              <CommentForm label="写评论" submit="评论" onSubmit={(text) => {
                  addComment(formLine, text)
                  goToLine(formLine, 'nearest')
                }} onCancel={() => closeForm(formLine)} />
            </div>
          </div>
        )}
      </div>
    )
  }

  const closeForm = (id: string) => {
    setComposing(null)
    goToLine(id, 'nearest')
  }

  const renderUnified = (item: Hunk) =>
    numberLines(item).map((line) => (
      <React.Fragment key={line.id}>
        <div data-line={line.id} data-mark={line.kind === 'same' ? undefined : line.kind} className={cn('group/line flex', LINE_BG[line.kind])}>
          <span className="hidden w-11 shrink-0 pe-2 text-end font-glaze-mono text-glaze-n600 sm:block">{line.old}</span>
          {lineButton(line, line.new)}
          <span aria-hidden className={cn('w-3 shrink-0 text-center font-glaze-mono', line.kind === 'add' ? 'text-glaze-mint-700' : 'text-glaze-coral-700')}>
            {line.kind === 'add' ? '+' : line.kind === 'del' ? '−' : ''}
          </span>
          {line.kind !== 'same' && <span className="sr-only">{line.kind === 'add' ? '新增' : '删除'}</span>}
          <Code text={line.text} />
        </div>
        {below([line.id])}
      </React.Fragment>
    ))

  const renderSplit = (item: Hunk) =>
    pairLines(numberLines(item)).map(([left, right], index) => (
      <React.Fragment key={index}>
        <div className="grid grid-cols-2">
          {[left, right].map((line, side) => {
            // An unchanged line appears on both sides; only the right one is a target
            const target = line && (line.kind !== 'same' || side === 1)
            return (
              <div
                key={side}
                data-line={target ? line.id : undefined}
                data-mark={line && line.kind !== 'same' ? line.kind : undefined}
                className={cn('flex min-w-0', side === 1 && 'border-s border-glaze-n100', target && 'group/line', line ? LINE_BG[line.kind] : 'bg-glaze-n50')}
              >
                {target ? (
                  lineButton(line, side === 0 ? line.old : line.new)
                ) : (
                  <span className="w-11 shrink-0 pe-2 text-end font-glaze-mono text-glaze-n600">{line?.old}</span>
                )}
                {line && <Code text={line.text} />}
              </div>
            )
          })}
        </div>
        {below([...new Set([left?.id, right?.id].filter((id) => id !== undefined))])}
      </React.Fragment>
    ))

  const folders = [...new Set(files.map((file) => file.path.slice(0, file.path.lastIndexOf('/'))))]
  const result = VERDICTS.find((item) => item.value === submitted)
  const nothingToSay = verdict !== 'approve' && mine === 0 && !summary.trim()

  return (
    <main data-slot="code-review" className="glaze-accent-periwinkle flex min-h-dvh flex-col gap-4 bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 lg:h-dvh lg:pb-0">
      <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex min-w-0 flex-col gap-2">
          <h1 className="m-0 font-glaze-display text-2xl font-semibold tracking-tight">加入购物车后为顾客保留 15 分钟</h1>
          <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-glaze-n700">
            <Avatar aria-hidden size="xs" hue={AUTHOR.hue}><AvatarFallback className="font-medium">{AUTHOR.who.slice(0, 1)}</AvatarFallback></Avatar>
            {AUTHOR.who}
            <HueTag size="xs" dir="ltr" className="font-glaze-mono">hold-stock → main</HueTag>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <SegmentedControl
            aria-label="差异布局"
            className="max-md:hidden"
            options={[
              { value: 'unified', label: '统一' },
              { value: 'split', label: '左右对照' },
            ]}
            value={layout}
            onValueChange={setLayout}
          />
          {result ? (
            <div role="status" className="flex items-center gap-2">
              <StatusPill status={result.status}>{result.result}</StatusPill>
              <Button variant="secondary" onClick={() => setSubmitted(null)}>撤回</Button>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger render={<Button />}>
                提交评审
                <CaretDownIcon size={14} weight="bold" />
              </PopoverTrigger>
              <PopoverContent align="end" className="glaze-accent-periwinkle w-80 gap-4 p-4">
                <PopoverTitle>提交评审</PopoverTitle>
                <RadioGroup aria-label="结论" value={verdict} onValueChange={(value) => setVerdict(value as Verdict)}>
                  {VERDICTS.map((item) => (
                    <label key={item.value} className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
                      <Radio value={item.value} />
                      {item.label}
                    </label>
                  ))}
                </RadioGroup>
                <Textarea rows={3} aria-label="总结" placeholder="总结" value={summary} onChange={(event) => setSummary(event.target.value)} />
                <p className="m-0 text-sm text-glaze-n600">
                  已看 {viewed.length}/{files.length} 个文件 · {unresolved.length} 条评论未解决
                </p>
                <Button disabled={nothingToSay} onClick={() => setSubmitted(verdict)}>
                  提交
                </Button>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-4 lg:flex-row">
        <div className="flex shrink-0 flex-col gap-4 lg:w-72 lg:overflow-y-auto lg:pb-8 lg:[scrollbar-width:none]">
          <Tile render={<nav aria-label="改动的文件" />} className="min-h-0 shrink-0 justify-start gap-4 p-5">
            <div className="flex flex-col gap-3">
              <h2 className="m-0 flex items-baseline justify-between text-lg font-semibold">
                {files.length} 个文件
                <span className="text-xs font-normal text-glaze-n500">已看 {viewed.length}</span>
              </h2>
              <Progress aria-label="已看的文件" value={(viewed.length / files.length) * 100} />
            </div>
            <TreeView aria-label="文件" value={activeFile} onValueChange={(value) => files.some((file) => file.path === value) && goToFile(value)} defaultExpanded={folders}>
              {folders.map((folder) => (
                <TreeViewItem key={folder} value={folder} branch>
                  <TreeViewItemTrigger>{folder}</TreeViewItemTrigger>
                  <TreeViewItemContent>
                    {files
                      .filter((file) => file.path.slice(0, file.path.lastIndexOf('/')) === folder)
                      .map((file) => {
                        const comments = unresolved.filter((thread) => pathOf(thread.line) === file.path).length
                        return (
                          <TreeViewItem key={file.path} value={file.path}>
                            <TreeViewItemTrigger>
                              <span className="min-w-0 flex-1 truncate">{file.path.split('/').at(-1)}</span>
                              {comments > 0 && <CountBadge count={comments} hue="ink" role="img" aria-label={`${comments} 条评论未解决`} />}
                              {viewed.includes(file.path) && <CheckIcon size={14} weight="bold" aria-label="已看" className="shrink-0 text-glaze-accent-700" />}
                            </TreeViewItemTrigger>
                          </TreeViewItem>
                        )
                      })}
                  </TreeViewItemContent>
                </TreeViewItem>
              ))}
            </TreeView>
          </Tile>

          <Tile tone="accent" render={<section aria-label="说明" />} className="min-h-0 shrink-0 justify-start gap-2 p-5">
            <h2 className="m-0 text-lg font-semibold">说明</h2>
            <p className="m-0 text-sm leading-6">付款前不再直接扣库存。加入购物车时建一条预留，15 分钟后自动失效，书回到货架。</p>
          </Tile>

          <Tile className="min-h-0 shrink-0 p-5 max-lg:hidden">
            <dl className="m-0 grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2.5 text-sm text-glaze-n700">
              <dt className="flex gap-1"><Kbd>J</Kbd><Kbd>K</Kbd></dt>
              <dd className="m-0">下一处、上一处</dd>
              <dt><Kbd>C</Kbd></dt>
              <dd className="m-0">评论</dd>
              <dt><Kbd>V</Kbd></dt>
              <dd className="m-0">看完这个文件</dd>
            </dl>
          </Tile>
        </div>

        <div ref={scrollRef} role="region" aria-label="代码差异" tabIndex={-1} className="min-w-0 flex-1 outline-none lg:overflow-y-auto lg:rounded-t-tile lg:[scrollbar-width:none]">
          <div ref={contentRef} className="relative flex flex-col gap-4 lg:pb-8">
            {files.map((file) => {
              const closed = folded.includes(file.path)
              return (
                // Clipped rather than hidden, so the file name can stick to the top of the scrolling area
                <Tile key={file.path} data-file={file.path} render={<article aria-label={file.path} />} className="min-h-0 justify-start overflow-clip p-0">
                  <div className="sticky top-0 z-10 flex items-center gap-3 bg-glaze-n0 py-3 ps-3 pe-5">
                    <h2 className="m-0 flex min-w-0 flex-1">
                      <Button
                        variant="ghost"
                        aria-expanded={!closed}
                        onClick={() => setFolded(closed ? folded.filter((item) => item !== file.path) : [...folded, file.path])}
                        className="min-w-0 shrink justify-start px-3 text-glaze-n900"
                      >
                        <CaretDownIcon size={14} weight="bold" aria-hidden className={cn('shrink-0 text-glaze-n600 transition-transform motion-reduce:transition-none', closed && '-rotate-90 rtl:rotate-90')} />
                        <span dir="ltr" className="truncate font-glaze-mono">
                          <span className="max-sm:sr-only">{file.path.slice(0, file.path.lastIndexOf('/') + 1)}</span>
                          {file.path.split('/').at(-1)}
                        </span>
                        <span dir="ltr" className="flex shrink-0 gap-1.5 font-glaze-mono text-xs">
                          <span className="text-glaze-mint-700">+{count(file, 'add')}</span>
                          {count(file, 'del') > 0 && <span className="text-glaze-coral-700">−{count(file, 'del')}</span>}
                        </span>
                      </Button>
                    </h2>
                    <label className="flex shrink-0 cursor-pointer items-center gap-2 text-sm font-medium">
                      <Checkbox checked={viewed.includes(file.path)} onCheckedChange={(checked) => setFileViewed(file.path, checked)} />
                      已看
                    </label>
                  </div>
                  {!closed && (
                    <div className="flex flex-col gap-2 px-3 pb-3 text-xs leading-5.5 sm:px-5 sm:pb-5 sm:text-sm sm:leading-6">
                      {file.hunks.map((item) => (
                        <div key={item.id} className="overflow-hidden rounded-inner bg-glaze-n25 py-2">
                          {layout === 'split' ? renderSplit(item) : renderUnified(item)}
                        </div>
                      ))}
                    </div>
                  )}
                </Tile>
              )
            })}
          </div>
        </div>

        {/* A pointer shortcut; the same places are reached with J and K */}
        <Tile
          aria-hidden
          className="mb-8 hidden min-h-0 w-7 shrink-0 cursor-pointer touch-none rounded-full p-0 lg:block"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId)
            jumpTo(event)
          }}
          onPointerMove={(event) => event.buttons === 1 && jumpTo(event)}
        >
          <span ref={viewRef} className="absolute inset-x-0 rounded-full bg-glaze-n900/10" />
          {marks.map((mark, index) => (
            <span
              key={index}
              className={cn(
                'absolute min-h-0.5',
                mark.kind === 'del' && 'start-1.5 w-1.5 bg-glaze-coral-500',
                mark.kind === 'add' && 'end-1.5 w-1.5 bg-glaze-mint-500',
                mark.kind === 'thread' && 'inset-x-1.5 rounded-[3px] bg-glaze-accent-500',
              )}
              style={{ top: `${mark.top * 100}%`, height: `${mark.height * 100}%` }}
            />
          ))}
        </Tile>
      </div>
    </main>
  )

  function jumpTo(event: React.PointerEvent<HTMLElement>) {
    const scroller = scrollRef.current
    if (!scroller) return
    const box = event.currentTarget.getBoundingClientRect()
    scroller.scrollTop = ((event.clientY - box.top) / box.height) * scroller.scrollHeight - scroller.clientHeight / 2
  }
}
