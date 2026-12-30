import * as React from 'react'
import { ClipboardTextIcon, CopyIcon, EraserIcon, PaintBucketIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import { MonthPicker, MonthPickerCalendar, MonthPickerContent, MonthPickerTrigger } from '@/components/ui/month-picker'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface WorkspaceSpreadsheetBlockProps extends Omit<React.ComponentProps<'section'>, 'title'> {
  /** Sheet name in the header, also the label of the grid */
  title?: string
  /** Column headings in row 1; the first one is the item name */
  columns?: string[]
  /** Budget lines by group: a row per item with its weekly spend, totals are formulas */
  groups?: BudgetGroup[]
  /** Month on screen; pass it together with onMonthChange to control it */
  month?: Date
  /** Month the sheet opens on */
  defaultMonth?: Date
  /** Called with the next month when one is picked */
  onMonthChange?: (month: Date, eventDetails: WorkspaceSpreadsheetBlockChangeEventDetails) => void
  /** Edited cells by month (`2026-11`) and address; a month in here replaces its generated sheet */
  sheets?: Record<string, Record<string, string>>
  /** Edited sheets the block starts with when it manages them itself */
  defaultSheets?: Record<string, Record<string, string>>
  /** Called with the next sheets when cells are typed in, pasted or cleared */
  onSheetsChange?: (
    sheets: Record<string, Record<string, string>>,
    eventDetails: WorkspaceSpreadsheetBlockChangeEventDetails,
  ) => void
  /** Cell background by address; pass it together with onMarksChange to control it */
  marks?: Record<string, Hue>
  /** Cell backgrounds the block starts with when it manages them itself */
  defaultMarks?: Record<string, Hue>
  /** Called with the next backgrounds when a fill is picked for the selected cells */
  onMarksChange?: (marks: Record<string, Hue>, eventDetails: WorkspaceSpreadsheetBlockChangeEventDetails) => void
  /** Called with every filled cell of the month, keyed by address such as `B3`, after an edit */
  onCellsChange?: (cells: Record<string, string>, month: Date) => void
}

export type WorkspaceSpreadsheetBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'keyboard' | 'none'>

export interface BudgetGroup {
  name: string
  /** Background color of the group row */
  hue: Hue
  /** Budget lines: the planned amount and what was spent in each of the four weeks */
  items: { name: string; budget: number; weeks: [number, number, number, number] }[]
}

const DEFAULT_COLUMNS = ['项目', '预算', '第 1 周', '第 2 周', '第 3 周', '第 4 周', '实际', '剩余']

const DEFAULT_GROUPS: BudgetGroup[] = [
  {
    name: '食材',
    hue: 'mint',
    items: [
      { name: '蔬菜水果', budget: 18000, weeks: [4210, 4580, 4390, 4120] },
      { name: '肉类海鲜', budget: 26000, weeks: [6800, 7150, 6920, 6640] },
      { name: '米面粮油', budget: 7200, weeks: [2400, 1100, 1650, 1200] },
    ],
  },
  {
    name: '人员',
    hue: 'sky',
    items: [
      { name: '后厨', budget: 32000, weeks: [8000, 8000, 8000, 8000] },
      { name: '前厅', budget: 21000, weeks: [5100, 5300, 5250, 5100] },
    ],
  },
  {
    name: '门店',
    hue: 'peach',
    items: [
      { name: '房租', budget: 24000, weeks: [24000, 0, 0, 0] },
      { name: '水电燃气', budget: 6500, weeks: [1580, 1720, 1690, 1810] },
      { name: '维修', budget: 2000, weeks: [0, 680, 0, 320] },
    ],
  },
]

const COLS = 'ABCDEFGH'.split('')
const MARKS: { value: Hue; label: string }[] = [
  { value: 'lemon', label: '黄色' },
  { value: 'rose', label: '粉色' },
  { value: 'aqua', label: '青色' },
]

type Cells = Record<string, string>
type Address = { col: number; row: number }
const addressOf = ({ col, row }: Address) => `${COLS[col]}${row}`

/**
 * Lays the groups out as sheet cells: a row per item, a subtotal on each group row, and a grand total.
 * `factor` scales the weekly numbers of the sample data; `null` keeps them as given.
 */
function buildSheet(columns: string[], groups: BudgetGroup[], factor: number | null) {
  const cells: Cells = {}
  const rowHues: Record<number, Hue> = {}
  columns.slice(0, COLS.length).forEach((name, i) => (cells[`${COLS[i]}1`] = name))
  let row = 2
  const groupRows: number[] = []
  groups.forEach((group) => {
    const head = row++
    groupRows.push(head)
    rowHues[head] = group.hue
    cells[`A${head}`] = group.name
    group.items.forEach((item) => {
      cells[`A${row}`] = item.name
      cells[`B${row}`] = String(item.budget)
      item.weeks.forEach(
        (value, i) =>
          (cells[`${COLS[i + 2]}${row}`] = String(factor === null ? value : Math.round((value * factor) / 10) * 10)),
      )
      cells[`G${row}`] = `=SUM(C${row}:F${row})`
      cells[`H${row}`] = `=B${row}-G${row}`
      row++
    })
    COLS.slice(1).forEach((col) => (cells[`${col}${head}`] = `=SUM(${col}${head + 1}:${col}${row - 1})`))
  })
  cells[`A${row}`] = '合计'
  COLS.slice(1).forEach((col) => (cells[`${col}${row}`] = `=${groupRows.map((r) => `${col}${r}`).join('+')}`))
  return { cells, rowHues, totalRow: row }
}

/** Value of a cell: text as is, numbers as numbers, `=` formulas with + - * / ( ), references and SUM. */
function evaluate(cells: Cells, address: string, path: string[] = []): number | string {
  const raw = cells[address] ?? ''
  if (!raw.startsWith('=')) return raw !== '' && Number.isFinite(Number(raw)) ? Number(raw) : raw
  if (path.includes(address)) return '#REF!'
  const numberAt = (ref: string) => Number(evaluate(cells, ref, [...path, address])) || 0
  const tokens =
    raw
      .slice(1)
      .toUpperCase()
      .replace(/SUM\(([A-H])(\d+):([A-H])(\d+)\)/g, (_, c1: string, r1: string, c2: string, r2: string) => {
        let sum = 0
        for (let c = COLS.indexOf(c1); c <= COLS.indexOf(c2); c++)
          for (let r = Number(r1); r <= Number(r2); r++) sum += numberAt(`${COLS[c]}${r}`)
        return `(${sum})`
      })
      .replace(/[A-H]\d+/g, (ref) => `(${numberAt(ref)})`)
      .match(/\d+(\.\d+)?|[-+*/()]|\S/g) ?? []
  let i = 0
  const factor = (): number => {
    const token = tokens[i++]
    if (token === '-') return -factor()
    if (token === '(') {
      const value = sum()
      if (tokens[i++] !== ')') return NaN
      return value
    }
    return Number(token)
  }
  const product = (): number => {
    let value = factor()
    while (tokens[i] === '*' || tokens[i] === '/') value = tokens[i++] === '*' ? value * factor() : value / factor()
    return value
  }
  const sum = (): number => {
    let value = product()
    while (tokens[i] === '+' || tokens[i] === '-') value = tokens[i++] === '+' ? value + product() : value - product()
    return value
  }
  const result = sum()
  return i < tokens.length || !Number.isFinite(result) ? '#ERROR' : result
}

const show = (value: number | string) => (typeof value === 'number' ? value.toLocaleString('en-US') : value)

export function WorkspaceSpreadsheetBlock({
  title = '静安店月度预算',
  columns = DEFAULT_COLUMNS,
  groups = DEFAULT_GROUPS,
  month: monthProp,
  defaultMonth = new Date(2026, 10, 1),
  onMonthChange,
  sheets: sheetsProp,
  defaultSheets = {},
  onSheetsChange,
  marks: marksProp,
  defaultMarks = {},
  onMarksChange,
  onCellsChange,
  className,
  ...props
}: WorkspaceSpreadsheetBlockProps) {
  const id = React.useId()
  const gridRef = React.useRef<HTMLDivElement>(null)
  const [month, setMonth] = useControllableState<Date, WorkspaceSpreadsheetBlockChangeEventDetails>(
    monthProp,
    defaultMonth,
    onMonthChange,
  )
  const [sheets, setSheets] = useControllableState<Record<string, Cells>, WorkspaceSpreadsheetBlockChangeEventDetails>(
    sheetsProp,
    defaultSheets,
    onSheetsChange,
  )
  const [marks, setMarks] = useControllableState<Record<string, Hue>, WorkspaceSpreadsheetBlockChangeEventDetails>(
    marksProp,
    defaultMarks,
    onMarksChange,
  )
  const [active, setActive] = React.useState<Address>({ col: 2, row: 3 })
  const [anchor, setAnchor] = React.useState<Address>({ col: 2, row: 3 })
  const [draft, setDraft] = React.useState<string | null>(null)
  const clipboard = React.useRef('')

  const monthKey = `${month.getFullYear()}-${month.getMonth() + 1}`
  const base = React.useMemo(
    // The sample budget differs a little from month to month; groups passed in are shown as they are
    () => buildSheet(columns, groups, groups === DEFAULT_GROUPS ? 0.92 + ((month.getMonth() * 5 + 1) % 7) * 0.02 : null),
    [columns, groups, month],
  )
  const cells = sheets[monthKey] ?? base.cells
  const rows = Array.from({ length: base.totalRow + 3 }, (_, i) => i + 1)
  const activeAddress = addressOf(active)

  const inRange = (col: number, row: number) =>
    col >= Math.min(active.col, anchor.col) &&
    col <= Math.max(active.col, anchor.col) &&
    row >= Math.min(active.row, anchor.row) &&
    row <= Math.max(active.row, anchor.row)
  const selected = rows.flatMap((row) => COLS.flatMap((_, col) => (inRange(col, row) ? [addressOf({ col, row })] : [])))
  const numbers = selected.map((address) => evaluate(cells, address)).filter((v): v is number => typeof v === 'number')
  const total = numbers.reduce((sum, value) => sum + value, 0)

  const detailsOf = (event: React.SyntheticEvent) =>
    createChangeEventDetails(event.type === 'keydown' ? 'keyboard' : event.type === 'blur' ? 'none' : 'item-press', event)
  const write = (changes: Cells, event: React.SyntheticEvent) => {
    const next = { ...cells, ...changes }
    if (!setSheets({ ...sheets, [monthKey]: next }, detailsOf(event))) return
    onCellsChange?.(next, month)
  }
  const select = (next: Address, extend = false) => {
    const clamped = {
      col: Math.min(COLS.length - 1, Math.max(0, next.col)),
      row: Math.min(rows.length, Math.max(1, next.row)),
    }
    setActive(clamped)
    if (!extend) setAnchor(clamped)
    document.getElementById(`${id}-${addressOf(clamped)}`)?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
  const finish = (colStep: number, rowStep: number, event: React.KeyboardEvent) => {
    if (draft !== null) write({ [activeAddress]: draft.trim() }, event)
    setDraft(null)
    select({ col: active.col + colStep, row: active.row + rowStep })
    gridRef.current?.focus({ preventScroll: true })
  }
  const clear = (event: React.SyntheticEvent) => write(Object.fromEntries(selected.map((address) => [address, ''])), event)
  const copy = () => {
    clipboard.current = cells[activeAddress] ?? ''
    void navigator.clipboard?.writeText(show(evaluate(cells, activeAddress))).catch(() => {})
  }
  const paste = (event: React.SyntheticEvent) =>
    write(Object.fromEntries(selected.map((address) => [address, clipboard.current])), event)

  const handleKeyDown = (event: React.KeyboardEvent) => {
    const forward = event.currentTarget.matches(':dir(rtl)') ? -1 : 1
    if (event.target !== event.currentTarget) return
    const move: Record<string, [number, number]> = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-forward, 0],
      ArrowRight: [forward, 0],
    }
    const arrow = move[event.key]
    const command = event.metaKey || event.ctrlKey
    if (arrow) select({ col: active.col + arrow[0], row: active.row + arrow[1] }, event.shiftKey)
    else if (event.key === 'Enter' || event.key === 'F2') setDraft(cells[activeAddress] ?? '')
    else if (event.key === 'Backspace' || event.key === 'Delete') clear(event)
    else if (command && event.key === 'c') copy()
    else if (command && event.key === 'v') paste(event)
    else if (!command && !event.altKey && event.key.length === 1) setDraft(event.key)
    else return
    event.preventDefault()
  }
  const handleEditKeyDown = (event: React.KeyboardEvent) => {
    if (event.nativeEvent.isComposing) return
    if (event.key === 'Enter') finish(0, 1, event)
    else if (event.key === 'Tab') finish(event.shiftKey ? -1 : 1, 0, event)
    else if (event.key === 'Escape') {
      setDraft(null)
      gridRef.current?.focus({ preventScroll: true })
    } else return
    event.preventDefault()
  }

  return (
    <section
      data-slot="workspace-spreadsheet-block"
      className={cn('glaze-accent-mint flex flex-col overflow-hidden rounded-tile border border-glaze-hairline bg-glaze-n0', className)}
      {...props}
    >
      <header className="flex flex-wrap items-center justify-between gap-3 bg-glaze-mint-100 px-5 py-4 text-glaze-mint-900">
        <h2 className="m-0 text-xl font-semibold">{title}</h2>
        <MonthPicker
          value={month}
          onValueChange={(value, eventDetails) => {
            if (!value || !setMonth(value, createChangeEventDetails('item-press', eventDetails.event))) return
            setDraft(null)
          }}
        >
          <MonthPickerTrigger surface="white" className="w-44" />
          <MonthPickerContent align="end">
            <MonthPickerCalendar />
          </MonthPickerContent>
        </MonthPicker>
      </header>

      <div className="flex items-center gap-3 border-b border-glaze-n100 px-3 py-2">
        <span className="w-11 shrink-0 text-center font-glaze-mono text-sm font-medium text-glaze-n700">{activeAddress}</span>
        <span className="font-glaze-mono text-sm text-glaze-n600 italic" aria-hidden>
          fx
        </span>
        <input
          aria-label="单元格内容"
          value={draft ?? cells[activeAddress] ?? ''}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleEditKeyDown}
          onBlur={(event) => {
            if (draft === null) return
            write({ [activeAddress]: draft.trim() }, event)
            setDraft(null)
          }}
          className="h-8 min-w-0 flex-1 rounded-item bg-glaze-n25 px-3 font-glaze-mono text-sm outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
        />
      </div>

      <ContextMenu>
        <ContextMenuTrigger
          ref={gridRef}
          role="grid"
          aria-label={title}
          aria-activedescendant={`${id}-${activeAddress}`}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="max-h-150 overflow-auto outline-none"
        >
          <div className="grid w-max min-w-full grid-cols-[2.75rem_minmax(8.5rem,1.4fr)_repeat(7,minmax(6.5rem,1fr))] text-sm tabular-nums">
            <div role="row" className="contents">
              <span className="sticky top-0 start-0 z-20 h-7 bg-glaze-n50" />
              {COLS.map((name, col) => (
                <span
                  key={name}
                  role="columnheader"
                  className={cn(
                    'sticky top-0 z-10 flex h-7 items-center justify-center border-s border-glaze-n100 text-xs',
                    col === active.col ? 'bg-glaze-accent-100 font-medium text-glaze-accent-700' : 'bg-glaze-n50 text-glaze-n500',
                  )}
                >
                  {name}
                </span>
              ))}
            </div>
            {rows.map((row) => {
              const hue = base.rowHues[row]
              const isTotal = row === base.totalRow
              return (
                <div key={row} role="row" className="contents">
                  <span
                    role="rowheader"
                    className={cn(
                      'sticky start-0 z-10 flex items-center justify-center border-t border-glaze-n100 text-xs',
                      row === active.row ? 'bg-glaze-accent-100 font-medium text-glaze-accent-700' : 'bg-glaze-n50 text-glaze-n500',
                    )}
                  >
                    {row}
                  </span>
                  {COLS.map((_, col) => {
                    const address = addressOf({ col, row })
                    const value = evaluate(cells, address)
                    const isActive = col === active.col && row === active.row
                    const mark = marks[address]
                    const tint = mark ?? hue
                    return (
                      <div
                        key={address}
                        id={`${id}-${address}`}
                        role="gridcell"
                        aria-selected={inRange(col, row)}
                        onPointerDown={(event) => {
                          if (event.button !== 0 || (isActive && draft !== null)) return
                          if (draft !== null) {
                            write({ [activeAddress]: draft.trim() }, event)
                            setDraft(null)
                          }
                          select({ col, row }, event.shiftKey)
                        }}
                        onPointerEnter={(event) => {
                          if (event.buttons === 1 && draft === null && event.pointerType === 'mouse') setActive({ col, row })
                        }}
                        onDoubleClick={() => setDraft(cells[address] ?? '')}
                        onContextMenu={() => {
                          if (!inRange(col, row)) select({ col, row })
                        }}
                        className={cn(
                          'relative flex h-9 cursor-cell items-center border-t border-s border-glaze-n50 px-2.5 whitespace-nowrap select-none',
                          col > 0 && (typeof value === 'number' || row === 1) && 'justify-end',
                          (row === 1 || hue) && 'font-semibold',
                          isTotal && !mark && 'border-transparent bg-glaze-inverse font-semibold text-glaze-on-inverse',
                          typeof value === 'number' && value < 0 && !isTotal && 'text-glaze-coral-700',
                          typeof value === 'string' && value.startsWith('#') && 'text-glaze-coral-700',
                          isActive && 'z-1 ring-2 ring-glaze-accent-500 ring-inset',
                        )}
                        style={tint && { backgroundColor: HUE_PALETTES[tint][100], color: mark ? HUE_PALETTES[tint][900] : undefined }}
                      >
                        {inRange(col, row) && selected.length > 1 && (
                          <span className="pointer-events-none absolute inset-0 bg-glaze-accent-500/15" />
                        )}
                        {isActive && draft !== null ? (
                          <input
                            dir="auto"
                            autoFocus
                            aria-label={address}
                            value={draft}
                            onChange={(event) => setDraft(event.target.value)}
                            onKeyDown={handleEditKeyDown}
                            onFocus={(event) => event.target.setSelectionRange(event.target.value.length, event.target.value.length)}
                            className="absolute inset-0.5 min-w-0 bg-glaze-n0 px-2 text-glaze-n900 outline-none"
                          />
                        ) : (
                          <bdi dir={typeof value === 'number' ? 'ltr' : 'auto'}>{show(value)}</bdi>
                        )}
                      </div>
                    )
                  })}
                </div>
              )
            })}
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onClick={copy}>
            <CopyIcon size={16} />
            复制
            <ContextMenuShortcut>⌘C</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuItem onClick={paste}>
            <ClipboardTextIcon size={16} />
            粘贴
            <ContextMenuShortcut>⌘V</ContextMenuShortcut>
          </ContextMenuItem>
          <ContextMenuSub>
            <ContextMenuSubTrigger>
              <PaintBucketIcon size={16} />
              底色
            </ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <ContextMenuRadioGroup
                value={marks[activeAddress] ?? 'none'}
                onValueChange={(value: Hue | 'none', eventDetails) => {
                  const next = { ...marks }
                  selected.forEach((address) => {
                    if (value === 'none') delete next[address]
                    else next[address] = value
                  })
                  setMarks(next, createChangeEventDetails('item-press', eventDetails.event))
                }}
              >
                <ContextMenuRadioItem value="none">无</ContextMenuRadioItem>
                {MARKS.map((mark) => (
                  <ContextMenuRadioItem key={mark.value} value={mark.value}>
                    <span className="size-3 rounded-full" style={{ backgroundColor: HUE_PALETTES[mark.value][500] }} />
                    {mark.label}
                  </ContextMenuRadioItem>
                ))}
              </ContextMenuRadioGroup>
            </ContextMenuSubContent>
          </ContextMenuSub>
          <ContextMenuSeparator />
          <ContextMenuItem onClick={clear}>
            <EraserIcon size={16} />
            清空
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>

      <footer className="flex min-h-10 flex-wrap items-center justify-end gap-x-5 gap-y-1 border-t border-glaze-n100 px-5 py-2 text-xs text-glaze-n500 tabular-nums">
        {numbers.length > 1 && (
          <>
            <span>平均 {show(Math.round(total / numbers.length))}</span>
            <span>计数 {numbers.length}</span>
          </>
        )}
        <span>
          求和 <b className="font-medium text-glaze-n900">{show(total)}</b>
        </span>
      </footer>
    </section>
  )
}
