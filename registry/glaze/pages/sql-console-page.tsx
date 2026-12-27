import * as React from 'react'
import {
  CalendarBlankIcon,
  ClockCounterClockwiseIcon,
  DownloadSimpleIcon,
  FloppyDiskIcon,
  HashIcon,
  PlayIcon,
  TableIcon,
  TextTIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Alert, AlertTitle } from '@/components/ui/alert'
import { BarChart } from '@/components/ui/bar-chart'
import { Button } from '@/components/ui/button'
import { EmptyState, EmptyStateTitle } from '@/components/ui/empty-state'
import { Kbd } from '@/components/ui/kbd'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tabs, TabsContent, TabsIndicator, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { TreeView, TreeViewItem, TreeViewItemContent, TreeViewItemTrigger } from '@/components/ui/tree-view'

type Cell = string | number | null
type ColumnType = 'text' | 'int' | 'numeric' | 'date'
interface DataTable {
  name: string
  columns: { name: string; type: ColumnType }[]
  rows: Cell[][]
}

const TABLES: DataTable[] = [
  {
    name: 'daily_sales',
    columns: [
      { name: 'day', type: 'date' },
      { name: 'store', type: 'text' },
      { name: 'orders', type: 'int' },
      { name: 'revenue', type: 'numeric' },
    ],
    rows: [
      ['2026-11-23', '静安店', 214, 8420],
      ['2026-11-24', '静安店', 198, 7760],
      ['2026-11-25', '静安店', 226, 9105],
      ['2026-11-26', '静安店', 241, 9880],
      ['2026-11-27', '静安店', 305, 12460],
      ['2026-11-28', '静安店', 412, 17230],
      ['2026-11-29', '静安店', 388, 16040],
    ],
  },
  {
    name: 'customers',
    columns: [
      { name: 'id', type: 'int' },
      { name: 'name', type: 'text' },
      { name: 'city', type: 'text' },
      { name: 'level', type: 'text' },
      { name: 'spent', type: 'numeric' },
    ],
    rows: [
      [1001, '顾明远', '杭州', '银卡', 2846],
      [1002, 'Olivia Chen', '上海', '金卡', 9120],
      [1003, '蒋一帆', '宁波', '普通', 412],
      [1004, '苏棠', '苏州', '普通', 598],
      [1005, '韩既白', '南京', '银卡', 1730],
      [1006, '林小暖', '杭州', '金卡', 7364],
    ],
  },
  {
    name: 'products',
    columns: [
      { name: 'sku', type: 'text' },
      { name: 'name', type: 'text' },
      { name: 'stock', type: 'int' },
      { name: 'discontinued_at', type: 'date' },
    ],
    rows: [
      ['KT-0412', '细口手冲壶 600ml', 86, null],
      ['CF-1080', '云南保山日晒豆 250g', 412, null],
      ['GL-0027', '双层玻璃杯 350ml', 0, null],
      ['MC-0009', '法压壶 1L', 12, '2026-09-30'],
      ['GR-0150', '手摇磨豆机', 64, null],
    ],
  },
]

const COLUMN_ICONS: Record<ColumnType, React.ReactNode> = {
  text: <TextTIcon size={14} />,
  int: <HashIcon size={14} />,
  numeric: <HashIcon size={14} />,
  date: <CalendarBlankIcon size={14} />,
}

const DATABASES = [
  { value: 'replica', label: '只读副本' },
  { value: 'staging', label: '测试库' },
]

const HISTORY = [
  { id: 'h1', sql: 'select name, city, spent from customers order by spent desc limit 3', time: '10:24', ms: 18 },
  { id: 'h2', sql: 'select sku, name, stock from products order by stock limit 3', time: '09:51', ms: 12 },
]

interface Result {
  columns: string[]
  rows: Cell[][]
  numeric: boolean[]
  ms: number
}

/**
 * Runs `select … from … [order by … [desc]] [limit n]` against the sample tables.
 * Replace it with a request to the server in a real console.
 */
function runQuery(sql: string): Omit<Result, 'ms'> {
  const text = sql.replace(/--.*$/gm, ' ').replace(/\s+/g, ' ').replace(/;\s*$/, '').trim()
  const match = /^select (.+?) from (\w+)(?: order by (\w+)( asc| desc)?)?(?: limit (\d+))?$/i.exec(text)
  if (!match) throw new Error('syntax error: expected select … from … [order by …] [limit …]')
  const [, list, tableName, orderBy, direction, limit] = match
  const table = TABLES.find((item) => item.name === tableName!.toLowerCase())
  if (!table) throw new Error(`relation "${tableName}" does not exist`)

  const indexOf = (name: string) => {
    const index = table.columns.findIndex((column) => column.name === name.toLowerCase())
    if (index === -1) throw new Error(`column "${name}" does not exist`)
    return index
  }
  const picked = list!.trim() === '*' ? table.columns.map((_, i) => i) : list!.split(',').map((name) => indexOf(name.trim()))

  let rows = [...table.rows]
  if (orderBy) {
    const index = indexOf(orderBy)
    const sign = direction?.trim().toLowerCase() === 'desc' ? -1 : 1
    rows.sort((a, b) => {
      const [x, y] = [a[index] ?? '', b[index] ?? '']
      return sign * (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y)))
    })
  }
  if (limit) rows = rows.slice(0, Number(limit))

  return {
    columns: picked.map((i) => table.columns[i]!.name),
    numeric: picked.map((i) => table.columns[i]!.type === 'int' || table.columns[i]!.type === 'numeric'),
    rows: rows.map((row) => picked.map((i) => row[i]!)),
  }
}

const toCsv = (result: Result) =>
  [result.columns, ...result.rows].map((row) => row.map((cell) => `"${String(cell ?? '').replaceAll('"', '""')}"`).join(',')).join('\n')

const INITIAL_SQL = `-- 静安店上周营业额
select day, orders, revenue
from daily_sales
order by day
limit 100`

export function SqlConsolePage() {
  const toast = useToast()
  const [database, setDatabase] = React.useState('replica')
  const [sql, setSql] = React.useState(INITIAL_SQL)
  const [result, setResult] = React.useState<Result | null>(() => ({ ...runQuery(INITIAL_SQL), ms: 23 }))
  const [error, setError] = React.useState<string | null>(null)
  const [history, setHistory] = React.useState(HISTORY)
  const [tab, setTab] = React.useState('table')
  const gutterRef = React.useRef<HTMLDivElement>(null)

  const run = (text: string) => {
    if (!text.trim()) return
    const started = performance.now()
    try {
      const next = runQuery(text)
      const ms = Math.max(1, Math.round(performance.now() - started))
      setResult({ ...next, ms })
      setError(null)
      if (tab === 'history') setTab('table')
      const time = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })
      setHistory((prev) => [{ id: `h${Date.now()}`, sql: text.replace(/\s+/g, ' ').trim(), time, ms }, ...prev].slice(0, 20))
    } catch (cause) {
      setResult(null)
      setError(cause instanceof Error ? cause.message : String(cause))
      setTab('table')
    }
  }

  const load = (text: string) => {
    setSql(text)
    run(text)
  }

  const download = () => {
    if (!result) return
    const url = URL.createObjectURL(new Blob([`\uFEFF${toCsv(result)}`], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'result.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  const labelIndex = result ? result.numeric.findIndex((numeric) => !numeric) : -1
  const valueIndex = result ? result.numeric.findLastIndex((numeric, i) => numeric && result.columns[i] !== 'id') : -1
  const lineCount = sql.split('\n').length

  return (
    <div className="glaze-accent-periwinkle flex min-h-dvh flex-col gap-4 bg-glaze-canvas p-3 text-glaze-n900 sm:p-4 lg:h-dvh lg:flex-row">
      <Tile role="complementary" aria-label="数据表" className="min-h-0 justify-start gap-4 p-4 lg:w-64 lg:shrink-0">
        <h1 className="m-0 px-2 pt-1 font-glaze-display text-xl font-semibold tracking-tight">数据查询</h1>
        <Select items={DATABASES} value={database} onValueChange={(value) => value && setDatabase(value)}>
          <SelectTrigger aria-label="数据库">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {DATABASES.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <TreeView aria-label="数据表" defaultExpanded={['daily_sales']} className="min-h-0 overflow-y-auto bg-transparent p-0">
          {TABLES.map((table) => (
            <TreeViewItem key={table.name} value={table.name} branch>
              <TreeViewItemTrigger
                icon={<TableIcon size={16} />}
                aria-keyshortcuts="Shift+Enter"
                title="双击或按 Shift+Enter 填充查询"
                onKeyDown={(event) => {
                  if (event.shiftKey && event.key === 'Enter') {
                    event.preventDefault()
                    load(`select *\nfrom ${table.name}\nlimit 100`)
                  }
                }}
                onDoubleClick={() => load(`select *\nfrom ${table.name}\nlimit 100`)}
              >
                <span className="font-glaze-mono text-sm">{table.name}</span>
              </TreeViewItemTrigger>
              <TreeViewItemContent>
                {table.columns.map((column) => (
                  <TreeViewItem key={column.name} value={`${table.name}.${column.name}`}>
                    <TreeViewItemTrigger icon={COLUMN_ICONS[column.type]}>
                      <span className="flex min-w-0 flex-1 justify-between gap-2 font-glaze-mono text-xs">
                        <span className="truncate">{column.name}</span>
                        <span className="text-glaze-n600">{column.type}</span>
                      </span>
                    </TreeViewItemTrigger>
                  </TreeViewItem>
                ))}
              </TreeViewItemContent>
            </TreeViewItem>
          ))}
        </TreeView>
      </Tile>

      <main className="flex min-w-0 flex-1 flex-col gap-4">
        <Tile className="min-h-0 shrink-0 gap-0 p-0">
          <div dir="ltr" className="flex max-h-72 min-h-44 overflow-hidden">
            <div
              ref={gutterRef}
              aria-hidden
              className="shrink-0 overflow-hidden py-4 pe-2 ps-5 text-end font-glaze-mono text-sm leading-6 text-glaze-n600 select-none"
            >
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <textarea
              value={sql}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              wrap="off"
              aria-label="SQL"
              onChange={(event) => setSql(event.target.value)}
              onScroll={(event) => {
                if (gutterRef.current) gutterRef.current.scrollTop = event.currentTarget.scrollTop
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
                  event.preventDefault()
                  run(sql)
                }
              }}
              className="min-w-0 flex-1 resize-none border-0 bg-transparent py-4 pe-5 ps-3 font-glaze-mono text-sm leading-6 text-glaze-n900 outline-none"
            />
          </div>
          <div className="flex items-center justify-between gap-3 border-t border-glaze-n100 px-4 py-3">
            <Button size="sm" variant="ghost" onClick={() => toast({ title: '查询已保存', status: 'normal' })}>
              <FloppyDiskIcon size={16} />
              保存
            </Button>
            <Button size="sm" onClick={() => run(sql)}>
              <PlayIcon size={14} weight="fill" />
              运行
              <Kbd className="hidden sm:inline-flex">⌘↵</Kbd>
            </Button>
          </div>
        </Tile>

        <Tile className="min-h-96 min-w-0 flex-1 justify-start gap-4 lg:min-h-0">
          <Tabs value={tab} onValueChange={(value) => setTab(value as string)} className="flex min-h-0 flex-1 flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <TabsList>
                <TabsIndicator />
                <TabsTrigger value="table">结果</TabsTrigger>
                <TabsTrigger value="chart">图表</TabsTrigger>
                <TabsTrigger value="history">历史</TabsTrigger>
              </TabsList>
              {result && tab !== 'history' && (
                <span className="flex items-center gap-3 text-sm text-glaze-n600 tabular-nums">
                  {result.rows.length} 行 · {result.ms} ms
                  <Button size="sm" variant="secondary" onClick={download}>
                    <DownloadSimpleIcon size={16} />
                    CSV
                  </Button>
                </span>
              )}
            </div>

            <TabsContent value="table" className="min-h-0 flex-1 overflow-auto">
              {error && (
                <Alert status="error">
                  <AlertTitle className="font-glaze-mono">{error}</AlertTitle>
                </Alert>
              )}
              {result && (
                <Table density="compact">
                  <TableHeader>
                    <TableRow>
                      {result.columns.map((column, i) => (
                        <TableHead key={column} className={cn('font-glaze-mono', result.numeric[i] && 'text-end')}>
                          {column}
                        </TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {result.rows.map((row, rowIndex) => (
                      <TableRow key={rowIndex}>
                        {row.map((cell, i) => (
                          <TableCell key={i} className={cn('font-glaze-mono whitespace-nowrap', result.numeric[i] && 'text-end tabular-nums')}>
                            {cell === null ? <span className="text-glaze-n500">NULL</span> : cell}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </TabsContent>

            <TabsContent value="chart" className="min-h-0 flex-1">
              {result && labelIndex >= 0 && valueIndex >= 0 ? (
                <BarChart
                  className="h-full min-h-56"
                  data={result.rows.map((row) => ({ label: row[labelIndex], value: row[valueIndex] }))}
                  xKey="label"
                  series={[{ dataKey: 'value', label: result.columns[valueIndex], hue: 'accent' }]}
                />
              ) : (
                <EmptyState size="sm">
                  <EmptyStateTitle>需要一列文本和一列数字</EmptyStateTitle>
                </EmptyState>
              )}
            </TabsContent>

            <TabsContent value="history" className="min-h-0 flex-1 overflow-y-auto">
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {history.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => load(item.sql)}
                      className="flex w-full cursor-pointer items-center gap-3 rounded-control border-0 bg-transparent px-3 py-2.5 text-start text-glaze-n900 outline-none hover:bg-glaze-n50 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
                    >
                      <ClockCounterClockwiseIcon size={16} className="shrink-0 text-glaze-n600" aria-hidden />
                      <span dir="ltr" className="min-w-0 flex-1 truncate font-glaze-mono text-sm">{item.sql}</span>
                      <span className="shrink-0 text-xs text-glaze-n600 tabular-nums">
                        {item.time} · {item.ms} ms
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </TabsContent>
          </Tabs>
        </Tile>
      </main>
    </div>
  )
}
