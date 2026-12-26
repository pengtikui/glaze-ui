import * as React from 'react'
import { CaretRightIcon, MagnifyingGlassIcon, PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { BarChart } from '@/components/ui/bar-chart'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tile } from '@/components/ui/tile'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export interface OpsLogSearchBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Heading above the log list */
  title?: string
  /** Log lines in display order; the service filter is built from them */
  entries?: LogEntry[]
  /** Number of entries per time slot, shown above the list */
  histogram?: LogHistogramSlot[]
  /** Whether live tail is on; pass it together with onLiveChange to control it */
  live?: boolean
  /** Whether live tail starts on when the block manages the state itself */
  defaultLive?: boolean
  /** Called with the next state when live tail is turned on or off */
  onLiveChange?: (live: boolean, eventDetails: OpsLogSearchBlockChangeEventDetails) => void
}

export type OpsLogSearchBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export type LogSeverity = 'info' | 'warn' | 'error'

export interface LogEntry {
  /** Unique entry id */
  id: string
  /** Formatted time with milliseconds */
  time: string
  /** Severity, matched against the level filter */
  level: LogSeverity
  /** Name of the service that wrote the line */
  service: string
  /** Log line */
  message: string
  /** Fields shown when the row is expanded */
  fields?: Record<string, string>
}

export interface LogHistogramSlot {
  /** Label of the time slot on the axis */
  time: string
  /** Number of info entries in the slot */
  info: number
  /** Number of warnings in the slot */
  warn: number
  /** Number of errors in the slot */
  error: number
}

const LEVELS: { value: LogSeverity; label: string; className: string }[] = [
  { value: 'info', label: 'INFO', className: 'text-glaze-sky-700' },
  { value: 'warn', label: 'WARN', className: 'text-glaze-peach-700' },
  { value: 'error', label: 'ERROR', className: 'text-glaze-coral-700' },
]

const DEFAULT_HISTOGRAM: LogHistogramSlot[] = Array.from({ length: 30 }, (_, index) => ({
  time: `14:${String(index + 2).padStart(2, '0')}`,
  info: 42 + ((index * 17) % 23),
  warn: 3 + ((index * 7) % 5),
  error: index > 18 && index < 24 ? 14 + ((index * 5) % 11) : index % 9 === 0 ? 2 : 0,
}))

const DEFAULT_ENTRIES: LogEntry[] = [
  { id: 'l1', time: '14:31:08.412', level: 'info', service: 'order-api', message: 'POST /orders 201 in 84ms', fields: { trace: '7f3a91c2', user: 'u_20481', region: 'hangzhou' } },
  { id: 'l2', time: '14:31:07.955', level: 'error', service: 'payment', message: 'acquire connection timeout after 5000ms', fields: { trace: '7f3a91c0', pool: 'primary', waiting: '48', region: 'hangzhou' } },
  { id: 'l3', time: '14:31:07.301', level: 'warn', service: 'payment', message: 'connection pool at 96% capacity', fields: { pool: 'primary', active: '192', max: '200' } },
  { id: 'l4', time: '14:31:06.870', level: 'info', service: 'inventory', message: 'stock reserved sku=TEA-012 qty=2', fields: { trace: '7f3a91bd', warehouse: 'HZ-2' } },
  { id: 'l5', time: '14:31:06.118', level: 'error', service: 'payment', message: 'charge failed: upstream returned 503', fields: { trace: '7f3a91b8', provider: 'unionpay', retry: '2' } },
  { id: 'l6', time: '14:31:05.640', level: 'info', service: 'order-api', message: 'GET /orders/98213 200 in 12ms', fields: { trace: '7f3a91b5', user: 'u_10932' } },
  { id: 'l7', time: '14:31:04.987', level: 'warn', service: 'order-api', message: 'slow query 1240ms on orders_by_user', fields: { trace: '7f3a91b1', rows: '8420' } },
  { id: 'l8', time: '14:31:04.203', level: 'info', service: 'inventory', message: 'cache refreshed keys=1284', fields: { duration: '310ms' } },
]

export function OpsLogSearchBlock({
  title = '日志',
  entries = DEFAULT_ENTRIES,
  histogram = DEFAULT_HISTOGRAM,
  live: liveProp,
  defaultLive = true,
  onLiveChange,
  className,
  ...props
}: OpsLogSearchBlockProps) {
  const [query, setQuery] = React.useState('')
  const [service, setService] = React.useState('all')
  const [levels, setLevels] = React.useState<LogSeverity[]>(['info', 'warn', 'error'])
  const [expanded, setExpanded] = React.useState<string | null>(entries[1]?.id ?? null)
  const [live, setLive] = useControllableState<boolean, OpsLogSearchBlockChangeEventDetails>(
    liveProp,
    defaultLive,
    onLiveChange,
  )

  const services = [
    { value: 'all', label: '全部服务' },
    ...[...new Set(entries.map((entry) => entry.service))].map((name) => ({ value: name, label: name })),
  ]
  const keyword = query.trim().toLowerCase()
  const visible = entries.filter(
    (entry) =>
      levels.includes(entry.level) &&
      (service === 'all' || entry.service === service) &&
      (!keyword ||
        `${entry.message} ${Object.entries(entry.fields ?? {}).flat().join(' ')}`.toLowerCase().includes(keyword)),
  )

  return (
    <section data-slot="ops-log-search-block" className={cn('flex flex-col', className)} {...props}>
      <Tile className="min-w-0 gap-5 p-6">
        <div className="flex flex-wrap items-center gap-3">
          <h3 className="m-0 me-auto text-lg font-semibold">{title}</h3>
          <InputGroup size="sm" className="w-full sm:w-64">
            <InputGroupAddon>
              <MagnifyingGlassIcon size={16} />
            </InputGroupAddon>
            <InputGroupInput
              aria-label="搜索日志"
              placeholder="内容或 trace"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </InputGroup>
          <Select items={services} value={service} onValueChange={(value) => setService(value ?? 'all')}>
            <SelectTrigger size="sm" className="w-36" aria-label="服务">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {services.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <ToggleGroup
            multiple
            size="sm"
            aria-label="级别"
            value={levels}
            onValueChange={(value) => setLevels(value as LogSeverity[])}
          >
            {LEVELS.map((level) => (
              <ToggleGroupItem key={level.value} value={level.value} className="font-glaze-mono">
                {level.label}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Button
            size="sm"
            variant={live ? 'primary' : 'secondary'}
            aria-pressed={live}
            onClick={(event) => setLive(!live, createChangeEventDetails('item-press', event))}
          >
            {live ? <PauseIcon size={14} weight="fill" /> : <PlayIcon size={14} weight="fill" />}
            {live ? '暂停' : '实时'}
          </Button>
        </div>

        <BarChart
          className="h-32"
          data={histogram}
          xKey="time"
          stacked
          valueDomain={[0, 'dataMax']}
          showGrid={false}
          xAxisProps={{ interval: 4, padding: { left: 12, right: 12 } }}
          barCategoryGap="20%"
          series={[
            { dataKey: 'info', label: 'INFO', color: 'var(--glaze-n300)' },
            { dataKey: 'warn', label: 'WARN', color: 'var(--glaze-lemon-500)' },
            { dataKey: 'error', label: 'ERROR', color: 'var(--glaze-coral-500)' },
          ].filter((series) => levels.includes(series.dataKey as LogSeverity))}
        />

        <ul className="m-0 flex list-none flex-col gap-0.5 p-0 font-glaze-mono text-sm">
          {visible.map((entry) => {
            const level = LEVELS.find((item) => item.value === entry.level)!
            const open = expanded === entry.id
            return (
              <li key={entry.id} className={cn('rounded-item', open && 'bg-glaze-n25')}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setExpanded(open ? null : entry.id)}
                  className="flex w-full cursor-pointer flex-wrap items-center gap-x-3 gap-y-0.5 rounded-item px-3 py-2 text-start outline-none hover:bg-glaze-n25 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 md:flex-nowrap"
                >
                  <CaretRightIcon
                    size={12}
                    weight="bold"
                    className={cn('shrink-0 text-glaze-n500 transition-transform', open ? 'rotate-90' : 'rtl:-scale-x-100')}
                    aria-hidden
                  />
                  <span className="shrink-0 text-glaze-n600">{entry.time}</span>
                  <span className={cn('w-12 shrink-0 font-semibold', level.className)}>{level.label}</span>
                  <span className="w-20 shrink-0 truncate text-glaze-n600">{entry.service}</span>
                  <span className="w-full min-w-0 truncate md:w-auto md:flex-1">{entry.message}</span>
                </button>
                {open && entry.fields && (
                  <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 px-9 pb-3">
                    {Object.entries(entry.fields).map(([key, value]) => (
                      <React.Fragment key={key}>
                        <dt className="text-glaze-n600">{key}</dt>
                        <dd className="m-0 break-all">{value}</dd>
                      </React.Fragment>
                    ))}
                  </dl>
                )}
              </li>
            )
          })}
          {visible.length === 0 && (
            <li className="grid h-32 place-items-center font-sans text-glaze-n600">没有匹配的日志</li>
          )}
        </ul>
      </Tile>
    </section>
  )
}
