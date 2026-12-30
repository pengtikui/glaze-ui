import * as React from 'react'
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CaretDownIcon,
  MagnifyingGlassIcon,
  PauseIcon,
  PlayIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { InlineEdit, InlineEditInput, InlineEditPreview } from '@/components/ui/inline-edit'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { Kbd } from '@/components/ui/kbd'
import { LineChart } from '@/components/ui/line-chart'
import { KeyValueItem, KeyValueLabel, KeyValueList, KeyValueValue } from '@/components/ui/key-value-list'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'
import { Meter } from '@/components/ui/meter'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { SparkChart } from '@/components/ui/spark-chart'
import { Switch } from '@/components/ui/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { SCENES, type SceneId } from '@/lib/scenes'
import { alpha, HUE_PALETTES, type Hue } from '@/lib/tokens'

type View = 'campaigns' | 'hours' | 'creatives'
type Range = 'today' | '7d' | '30d'
type Metric = 'spend' | 'clicks' | 'conversions' | 'cost'
type SortKey = Metric | 'name' | 'budget' | 'roas'

interface Campaign {
  id: string
  name: string
  channel: string
  /** Daily budget at the start of the day */
  budget: number
  /** Share of the budget a normal day spends */
  fill: number
  /** Cost of one click */
  cpc: number
  /** Orders per click */
  rate: number
  /** Average order value */
  order: number
  /** Days since the campaign was paused; missing while it runs */
  pausedFor?: number
}

interface Point {
  spend: number
  clicks: number
  conversions: number
}

const CAMPAIGNS: Campaign[] = [
  { id: 'c1', name: '品牌词', channel: '搜索', budget: 1200, fill: 0.82, cpc: 1.1, rate: 0.072, order: 128 },
  { id: 'c2', name: '挂耳咖啡 · 通用词', channel: '搜索', budget: 2600, fill: 0.96, cpc: 2.4, rate: 0.051, order: 119 },
  { id: 'c3', name: '竞品词', channel: '搜索', budget: 900, fill: 0.7, cpc: 3.8, rate: 0.034, order: 122 },
  { id: 'c4', name: '秋季拼配上新', channel: '信息流', budget: 4200, fill: 0.98, cpc: 1.6, rate: 0.038, order: 146 },
  { id: 'c5', name: '老客复购', channel: '信息流', budget: 1500, fill: 0.88, cpc: 0.9, rate: 0.066, order: 168 },
  { id: 'c6', name: '相似人群 · 茶饮', channel: '信息流', budget: 1800, fill: 0.93, cpc: 1.4, rate: 0.019, order: 109 },
  { id: 'c7', name: '办公室囤货', channel: '信息流', budget: 1600, fill: 0.9, cpc: 1.7, rate: 0.036, order: 212 },
  { id: 'c8', name: '手冲教程', channel: '短视频', budget: 2200, fill: 0.95, cpc: 0.7, rate: 0.021, order: 134 },
  { id: 'c9', name: '探店达人合拍', channel: '短视频', budget: 3000, fill: 0.97, cpc: 0.8, rate: 0.016, order: 98 },
  { id: 'c10', name: '开箱混剪', channel: '短视频', budget: 1000, fill: 0.86, cpc: 0.6, rate: 0.011, order: 96, pausedFor: 9 },
  { id: 'c11', name: '豆子 · 全店商品', channel: '购物', budget: 2400, fill: 0.94, cpc: 1.9, rate: 0.058, order: 138 },
  { id: 'c12', name: '器具 · 磨豆机', channel: '购物', budget: 1400, fill: 0.78, cpc: 3.1, rate: 0.022, order: 486 },
  { id: 'c13', name: '礼盒', channel: '购物', budget: 800, fill: 0.62, cpc: 2.2, rate: 0.041, order: 258 },
  { id: 'c14', name: '夏季冷萃清仓', channel: '购物', budget: 600, fill: 0.9, cpc: 1.5, rate: 0.03, order: 79, pausedFor: 16 },
]

const CREATIVES: { id: string; name: string; campaign: string; scene: SceneId; share: number; ctr: number; days: number; drop: number }[] = [
  { id: 'm1', name: '清晨第一杯', campaign: 'c4', scene: 'coffee', share: 0.46, ctr: 3.8, days: 6, drop: 4 },
  { id: 'm2', name: '早餐桌', campaign: 'c4', scene: 'breakfast', share: 0.31, ctr: 3.1, days: 12, drop: 11 },
  { id: 'm3', name: '山里的早晨', campaign: 'c4', scene: 'dawn', share: 0.23, ctr: 2.2, days: 24, drop: 38 },
  { id: 'm4', name: '下午茶搭配', campaign: 'c5', scene: 'cake', share: 0.62, ctr: 4.6, days: 9, drop: 7 },
  { id: 'm5', name: '沙发角落', campaign: 'c5', scene: 'sofa', share: 0.38, ctr: 3.4, days: 15, drop: 16 },
  { id: 'm6', name: '会客区', campaign: 'c7', scene: 'room', share: 1, ctr: 2.7, days: 18, drop: 21 },
  { id: 'm7', name: '露营手冲', campaign: 'c8', scene: 'night', share: 0.58, ctr: 2.9, days: 5, drop: 2 },
  { id: 'm8', name: '湖边木屋', campaign: 'c8', scene: 'lakeside', share: 0.42, ctr: 2.4, days: 20, drop: 29 },
  { id: 'm9', name: '街角小店', campaign: 'c9', scene: 'city', share: 0.55, ctr: 1.9, days: 11, drop: 13 },
  { id: 'm10', name: '新包装到货', campaign: 'c9', scene: 'parcel', share: 0.45, ctr: 1.6, days: 27, drop: 44 },
]

/** The day is 14 October 2026, just after 15:00 */
const TODAY = new Date(2026, 9, 14)
const HOURS_DONE = 15
/** What the account may pay for one order */
const COST_TARGET = 45
const MAX_CURVES = 4
const CURVE_HUES: Hue[] = ['accent', 'peach', 'lilac', 'mint']
const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

/** Share of a day's spend in each hour */
const HOUR_SHARE = [1.6, 0.9, 0.6, 0.4, 0.5, 1, 2.4, 4.6, 6.2, 6.4, 5.8, 5.2, 6, 5.6, 5.1, 4.9, 4.6, 4.4, 4.8, 5.8, 7.2, 7.6, 5.4, 3].map(
  (value, _, all) => value / all.reduce((sum, item) => sum + item, 0),
)
/** How readily people order in each hour, against the day's average */
const HOUR_QUALITY = [0.45, 0.35, 0.3, 0.3, 0.4, 0.7, 1.05, 1.35, 1.4, 1.25, 1.1, 0.95, 0.8, 0.85, 1.05, 1.1, 1, 0.8, 0.75, 0.95, 1.15, 1.2, 0.9, 0.6]

const VIEWS: { value: View; label: string }[] = [
  { value: 'campaigns', label: '计划' },
  { value: 'hours', label: '时段' },
  { value: 'creatives', label: '素材' },
]
const CHANNELS = [...new Set(CAMPAIGNS.map((item) => item.channel))]
const RANGES: { value: Range; label: string }[] = [
  { value: 'today', label: '今天' },
  { value: '7d', label: '近 7 天' },
  { value: '30d', label: '近 30 天' },
]
const METRICS: { value: Metric; label: string }[] = [
  { value: 'spend', label: '花费' },
  { value: 'clicks', label: '点击' },
  { value: 'conversions', label: '转化' },
  { value: 'cost', label: '成本' },
]

/** Steady variation, so every render shows the same history */
const wobble = (seed: number, index: number) =>
  1 +
  0.09 * Math.sin(seed * 1.7 + index * (0.9 + (seed % 5) * 0.23)) +
  0.06 * Math.sin(seed * 3.1 + index * 2.9) +
  ((seed % 4) - 1.5) * 0.004 * index

/** Turns a spend history into whole clicks and orders; rounding the running total keeps small campaigns from ending at zero */
function history(campaign: Campaign, seed: number, spends: number[]): Point[] {
  let clicks = 0
  let conversions = 0
  return spends.map((spend, index) => {
    const before = { clicks: Math.round(clicks), conversions: Math.round(conversions) }
    const visits = spend / (campaign.cpc * wobble(seed + 3, index))
    clicks += visits
    conversions += visits * campaign.rate * wobble(seed + 7, index)
    return {
      spend: Math.round(spend),
      clicks: Math.round(clicks) - before.clicks,
      conversions: Math.round(conversions) - before.conversions,
    }
  })
}

const HISTORY = Object.fromEntries(
  CAMPAIGNS.map((campaign, seed) => {
    const daily = Array.from({ length: 30 }, (_, index) => {
      const paused = campaign.pausedFor !== undefined && index >= 30 - campaign.pausedFor
      return paused ? 0 : campaign.budget * campaign.fill * Math.min(1.02, wobble(seed, index))
    })
    const hourly = Array.from({ length: HOURS_DONE }, (_, hour) =>
      campaign.pausedFor === undefined ? campaign.budget * campaign.fill * HOUR_SHARE[hour]! * wobble(seed, hour) : 0,
    )
    return [campaign.id, { daily: history(campaign, seed, daily), hourly: history(campaign, seed, hourly) }]
  }),
)

const seriesOf = (id: string, range: Range) =>
  range === 'today' ? HISTORY[id]!.hourly : range === '7d' ? HISTORY[id]!.daily.slice(-7) : HISTORY[id]!.daily
const add = (points: Point[]): Point =>
  points.reduce(
    (sum, item) => ({
      spend: sum.spend + item.spend,
      clicks: sum.clicks + item.clicks,
      conversions: sum.conversions + item.conversions,
    }),
    { spend: 0, clicks: 0, conversions: 0 },
  )
const read = (value: Point, metric: Metric) =>
  metric === 'cost' ? (value.conversions ? value.spend / value.conversions : undefined) : value[metric]
const number = (value: number) => Math.round(value).toLocaleString('zh-CN')
const money = (value: number) => `¥${number(value)}`
const format = (value: number | undefined, metric: Metric) =>
  value === undefined ? '–' : metric === 'cost' || metric === 'spend' ? money(value) : number(value)

const dayBefore = (days: number) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - days)
const xLabels = (range: Range) =>
  range === 'today'
    ? Array.from({ length: HOURS_DONE }, (_, hour) => `${hour}:00`)
    : Array.from({ length: range === '7d' ? 7 : 30 }, (_, index, days = range === '7d' ? 7 : 30) => {
        const day = dayBefore(days - index)
        return `${day.getMonth() + 1}/${day.getDate()}`
      })

interface Budget {
  on: boolean
  budget: number
}

/** Console for a media buyer: the campaign table with its curves, dayparting, and creatives. */
export function AdsDashboardPage() {
  const [view, setView] = React.useState<View>('campaigns')
  const [range, setRange] = React.useState<Range>('today')
  const [settings, setSettings] = React.useState<Record<string, Budget>>(() =>
    Object.fromEntries(CAMPAIGNS.map((item) => [item.id, { on: item.pausedFor === undefined, budget: item.budget }])),
  )

  return (
    <main data-slot="ads-dashboard" className="glaze-accent-sky min-h-dvh bg-glaze-canvas text-glaze-n900">
      <Tabs value={view} onValueChange={(next) => setView(next as View)} className="mx-auto max-w-360 gap-6 px-5 py-6 sm:px-6 sm:py-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">半日咖啡</h1>
          <div className="flex flex-wrap items-center gap-3">
            {view === 'campaigns' && (
              <Select items={RANGES} value={range} onValueChange={(value) => setRange(value as Range)}>
                <SelectTrigger surface="white" aria-label="日期" className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {RANGES.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
            <TabsList aria-label="视图">
              {VIEWS.map((item) => (
                <TabsTrigger key={item.value} value={item.value}>
                  {item.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
        </header>
        <TabsContent value="campaigns" className="grid grid-cols-1 gap-4 lg:grid-cols-4">
          <Campaigns range={range} settings={settings} onSettingsChange={setSettings} />
        </TabsContent>
        <TabsContent value="hours" className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Hours />
        </TabsContent>
        <TabsContent value="creatives">
          <Creatives settings={settings} />
        </TabsContent>
      </Tabs>
    </main>
  )
}

/** What today has cost so far, against the budgets as they are set now */
function TodayBudget({ settings }: { settings: Record<string, Budget> }) {
  const sum = (items: Campaign[]) =>
    items.reduce(
      (total, item) => {
        const spent = add(HISTORY[item.id]!.hourly).spend
        // A paused campaign cannot spend more than it already has
        return { spent: total.spent + spent, budget: total.budget + (settings[item.id]!.on ? Math.max(settings[item.id]!.budget, spent) : spent) }
      },
      { spent: 0, budget: 0 },
    )
  const all = sum(CAMPAIGNS)
  return (
    <Tile tone="accent" render={<section aria-label="今日预算" />} className="min-h-0 min-w-0 gap-6">
      <div className="flex flex-col gap-1">
        <h2 className="m-0 text-lg font-semibold">今日已花</h2>
        <span className="font-glaze-display text-4xl font-bold tracking-tight">{money(all.spent)}</span>
        <span className="text-sm">预算 {money(all.budget)}</span>
      </div>
      <div className="flex flex-col gap-4">
        {CHANNELS.map((channel) => {
          const { spent, budget } = sum(CAMPAIGNS.filter((item) => item.channel === channel))
          return (
            <div key={channel} className="flex flex-col gap-1.5 text-sm">
              <span className="flex justify-between gap-2 font-medium">
                {channel}
                <span>{money(spent)}</span>
              </span>
              <Meter value={spent} max={budget || 1} hue="accent" aria-label={channel} />
            </div>
          )
        })}
      </div>
    </Tile>
  )
}

interface CampaignsProps {
  range: Range
  settings: Record<string, Budget>
  onSettingsChange: (next: Record<string, Budget>) => void
}

function Campaigns({ range, settings, onSettingsChange }: CampaignsProps) {
  const toast = useToast()
  const [metric, setMetric] = React.useState<Metric>('spend')
  const [selected, setSelected] = React.useState<string[]>(['c4', 'c2', 'c9'])
  const [query, setQuery] = React.useState('')
  const [sort, setSort] = React.useState<{ key: SortKey; down: boolean }>({ key: 'spend', down: true })
  const filterRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    const focusFilter = (event: KeyboardEvent) => {
      if (event.key !== '/' || (event.target as HTMLElement).closest('input, textarea')) return
      event.preventDefault()
      filterRef.current?.focus()
    }
    window.addEventListener('keydown', focusFilter)
    return () => window.removeEventListener('keydown', focusFilter)
  }, [])

  const rows = CAMPAIGNS.filter((item) => `${item.name} ${item.channel}`.toLowerCase().includes(query.trim().toLowerCase())).map((item) => {
    const total = add(seriesOf(item.id, range))
    const today = add(HISTORY[item.id]!.hourly).spend
    return {
      ...item,
      ...settings[item.id]!,
      ...total,
      today,
      cost: read(total, 'cost'),
      roas: total.spend ? (total.conversions * item.order) / total.spend : undefined,
      trend: seriesOf(item.id, range).map((value) => value.spend),
    }
  })
  type Row = (typeof rows)[number]
  rows.sort((a, b) => {
    // Rows without a value stay at the bottom either way
    if (a[sort.key] === undefined) return 1
    if (b[sort.key] === undefined) return -1
    const order = sort.key === 'name' ? a.name.localeCompare(b.name, 'zh-CN') : (a[sort.key] as number) - (b[sort.key] as number)
    return sort.down ? -order : order
  })

  const total = add(rows)
  const revenue = rows.reduce((sum, row) => sum + row.conversions * row.order, 0)
  const curves = selected.slice(0, MAX_CURVES)
  const labels = xLabels(range)
  const chartData = labels.map((x, index) => ({
    x,
    ...(curves.length
      ? Object.fromEntries(curves.map((id) => [id, read(seriesOf(id, range)[index]!, metric)]))
      : { all: read(add(CAMPAIGNS.map((item) => seriesOf(item.id, range)[index]!)), metric) }),
  }))

  const update = (id: string, patch: Partial<Budget>) => onSettingsChange({ ...settings, [id]: { ...settings[id]!, ...patch } })
  const updateSelected = (text: string, change: (value: Budget) => Budget) => {
    onSettingsChange(
      Object.fromEntries(Object.entries(settings).map(([id, value]) => [id, selected.includes(id) ? change(value) : value])),
    )
    toast({ title: `${selected.length} 个计划${text}`, status: 'normal', actionLabel: '撤销', onAction: () => onSettingsChange(settings) })
  }
  const toggle = (id: string, checked: boolean) => setSelected(checked ? [...selected, id] : selected.filter((item) => item !== id))

  const head = (key: SortKey, label: string, className?: string) => (
    <TableHead aria-sort={sort.key === key ? (sort.down ? 'descending' : 'ascending') : 'none'} className={cn('py-0', className)}>
      <button
        type="button"
        onClick={() => setSort({ key, down: sort.key === key ? !sort.down : key !== 'name' })}
        className={cn(
          'glaze-hit-area inline-flex h-9 cursor-pointer items-center gap-1 rounded-item [--glaze-hit-size:36px] glaze-focus hover:text-glaze-n900',
          sort.key === key && 'text-glaze-n900',
        )}
      >
        {label}
        {sort.key === key && (sort.down ? <ArrowDownIcon size={12} weight="bold" /> : <ArrowUpIcon size={12} weight="bold" />)}
      </button>
    </TableHead>
  )
  const curveMark = (id: string) => {
    const index = curves.indexOf(id)
    return index < 0 ? undefined : { backgroundColor: HUE_PALETTES[CURVE_HUES[index]!][500] }
  }
  const budgetField = (row: Row, caption?: string) => (
    <InlineEdit
      className="max-w-none"
      value={String(row.budget)}
      onValueCommitted={(value) => {
        const next = Math.round(Number(value.replace(/[^\d.]/g, '')))
        if (next > 0) update(row.id, { budget: next })
      }}
    >
      <InlineEditPreview showIcon={false} aria-label={`${row.name} 日预算 ${money(row.budget)}`} className="glaze-hit-area -me-2 max-w-none [--glaze-hit-size:36px] hover:bg-glaze-n100">
        {caption} {money(row.budget)}
      </InlineEditPreview>
      <InlineEditInput inputMode="numeric" aria-label={`${row.name} 日预算`} className="-me-2 w-20 min-w-0 text-end" />
    </InlineEdit>
  )
  const costTone = (cost: number | undefined) => (cost !== undefined && cost > COST_TARGET ? 'text-glaze-coral-700' : 'text-glaze-n900')

  return (
    <>
      <Tile render={<section aria-label="走势" />} className="min-h-0 min-w-0 justify-start gap-5 lg:col-span-3">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 text-sm font-medium">
            {(curves.length ? curves : ['all']).map((id) => (
              <li key={id} className="flex items-center gap-2">
                <span aria-hidden className="size-2.5 rounded-full" style={curveMark(id) ?? { backgroundColor: 'var(--glaze-accent-500)' }} />
                {id === 'all' ? '全部计划' : CAMPAIGNS.find((item) => item.id === id)!.name}
              </li>
            ))}
            {selected.length > MAX_CURVES && <li className="font-normal text-glaze-n600">另 {selected.length - MAX_CURVES} 个未画出</li>}
          </ul>
          <SegmentedControl size="sm" aria-label="指标" options={METRICS} value={metric} onValueChange={setMetric} />
        </div>
        <LineChart
          data={chartData}
          xKey="x"
          series={(curves.length ? curves : ['all']).map((id, index) => ({
            dataKey: id,
            label: id === 'all' ? '全部计划' : CAMPAIGNS.find((item) => item.id === id)!.name,
            hue: CURVE_HUES[index],
            strokeWidth: 2.5,
          }))}
          showYAxis
          connectNulls={false}
          yTickFormatter={(value) => format(Number(value), metric)}
          valueFormatter={(value) => format(Number(value), metric)}
          referenceLine={metric === 'cost' ? { y: COST_TARGET, label: `目标 ¥${COST_TARGET}` } : undefined}
          aria-label="所选计划的走势"
          className="h-72"
        />
      </Tile>
      <TodayBudget settings={settings} />

      <Tile render={<section aria-label="计划列表" />} className="min-h-0 min-w-0 justify-start gap-4 lg:col-span-4">
        <div className="flex min-h-13 flex-wrap items-center gap-3">
        <InputGroup className="w-full sm:w-64">
          <InputGroupAddon>
            <MagnifyingGlassIcon size={16} />
          </InputGroupAddon>
          <InputGroupInput
            ref={filterRef}
            aria-label="筛选计划"
            placeholder="筛选计划"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => event.key === 'Escape' && setQuery('')}
          />
          <InputGroupAddon align="inline-end" className="max-md:hidden">
            <Kbd>/</Kbd>
          </InputGroupAddon>
        </InputGroup>
          <div className="min-w-0 flex-1 max-sm:basis-full">
            <ActionBar position="inline" open={selected.length > 0}>
              <ActionBarCount count={selected.length}>个计划</ActionBarCount>
              <ActionBarActions>
                <Button size="sm" variant="secondary" onClick={() => updateSelected('已暂停', (value) => ({ ...value, on: false }))}>
                  <PauseIcon size={14} weight="fill" />
                  暂停
                </Button>
                <Button size="sm" variant="secondary" onClick={() => updateSelected('已开启', (value) => ({ ...value, on: true }))}>
                  <PlayIcon size={14} weight="fill" />
                  开启
                </Button>
                <Menu>
                  <MenuTrigger
                    render={
                      <Button size="sm" variant="secondary">
                        调整预算
                        <CaretDownIcon size={12} weight="bold" />
                      </Button>
                    }
                  />
                  <MenuContent className="min-w-32">
                    {[50, 20, 10, -10, -20, -50].map((percent) => {
                      const text = `${percent > 0 ? '+' : '−'}${Math.abs(percent)}%`
                      return (
                        <MenuItem
                          key={percent}
                          onClick={() =>
                            updateSelected(`预算 ${text}`, (value) => ({ ...value, budget: Math.max(10, Math.round((value.budget * (100 + percent)) / 1000) * 10) }))
                          }
                        >
                          <bdi dir="ltr">{text}</bdi>
                        </MenuItem>
                      )
                    })}
                  </MenuContent>
                </Menu>
                <ActionBarDismiss onClick={() => setSelected([])} />
              </ActionBarActions>
            </ActionBar>
          </div>
        </div>

        <div className="max-md:hidden">
          <Table density="compact">
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox
                    aria-label="全选"
                    checked={rows.length > 0 && rows.every((row) => selected.includes(row.id))}
                    indeterminate={rows.some((row) => selected.includes(row.id)) && !rows.every((row) => selected.includes(row.id))}
                    onCheckedChange={(checked) => setSelected(checked ? rows.map((row) => row.id) : [])}
                    className="align-middle"
                  />
                </TableHead>
                <TableHead className="w-14">启停</TableHead>
                {head('name', '计划')}
                {head('budget', '日预算', 'text-end')}
                <TableHead className="w-36 max-xl:hidden">今日进度</TableHead>
                {head('spend', '花费', 'text-end')}
                {head('clicks', '点击', 'text-end max-lg:hidden')}
                {head('conversions', '转化', 'text-end')}
                {head('cost', '成本', 'text-end')}
                {head('roas', '回报', 'text-end max-xl:hidden')}
                <TableHead className="w-32 max-lg:hidden">花费走势</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => {
                const checked = selected.includes(row.id)
                const share = Math.min(1, row.today / row.budget)
                return (
                  <TableRow key={row.id} data-state={checked ? 'selected' : undefined} className="h-12">
                    <TableCell>
                      <Checkbox aria-label={`选择 ${row.name}`} checked={checked} onCheckedChange={(value) => toggle(row.id, value)} className="align-middle" />
                    </TableCell>
                    <TableCell>
                      <Switch size="sm" aria-label={`投放 ${row.name}`} checked={row.on} onCheckedChange={(on) => update(row.id, { on })} className="align-middle" />
                    </TableCell>
                    <TableCell className="whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        <span className={cn('font-medium', !row.on && 'text-glaze-n600')}>{row.name}</span>
                        <span className="text-xs text-glaze-n500">{row.channel}</span>
                        <span aria-hidden className="size-2.5 rounded-full" style={curveMark(row.id)} />
                      </span>
                    </TableCell>
                    <TableCell className="text-end">{budgetField(row)}</TableCell>
                    <TableCell className="max-xl:hidden">
                      <span className="flex items-center gap-2">
                        <Meter value={share * 100} hue="accent" aria-label={`${row.name} 今日进度`} className={cn(!row.on && 'opacity-50')} />
                        <span className="w-9 shrink-0 text-end text-xs text-glaze-n500">{Math.round(share * 100)}%</span>
                      </span>
                    </TableCell>
                    <TableCell className="text-end font-medium">{money(row.spend)}</TableCell>
                    <TableCell className="text-end max-lg:hidden">{number(row.clicks)}</TableCell>
                    <TableCell className="text-end">{number(row.conversions)}</TableCell>
                    <TableCell className={cn('text-end', costTone(row.cost))}>{format(row.cost, 'cost')}</TableCell>
                    <TableCell className="text-end max-xl:hidden">{row.roas === undefined ? '–' : row.roas.toFixed(1)}</TableCell>
                    <TableCell className="max-lg:hidden">
                      <SparkChart aria-hidden showTooltip={false} data={row.trend} color={row.on ? undefined : 'var(--glaze-n400)'} animate={false} className="h-7 w-28" />
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
            <TableFooter>
              <TableRow className="h-12">
                <TableCell colSpan={3}>合计 {rows.length} 个计划</TableCell>
                <TableCell className="text-end">{money(rows.reduce((sum, row) => sum + (row.on ? row.budget : 0), 0))}</TableCell>
                <TableCell className="max-xl:hidden" />
                <TableCell className="text-end">{money(total.spend)}</TableCell>
                <TableCell className="text-end max-lg:hidden">{number(total.clicks)}</TableCell>
                <TableCell className="text-end">{number(total.conversions)}</TableCell>
                <TableCell className={cn('text-end', costTone(read(total, 'cost')))}>{format(read(total, 'cost'), 'cost')}</TableCell>
                <TableCell className="text-end max-xl:hidden">{total.spend ? (revenue / total.spend).toFixed(1) : '–'}</TableCell>
                <TableCell className="max-lg:hidden" />
              </TableRow>
            </TableFooter>
          </Table>
        </div>

        <ul aria-label="计划" className="m-0 flex list-none flex-col p-0 md:hidden">
          {rows.map((row) => (
            <li key={row.id} className={cn('flex flex-col gap-2 border-t border-glaze-n50 py-3', !row.on && 'text-glaze-n600')}>
              <div className="flex items-center gap-3">
                <Checkbox aria-label={`选择 ${row.name}`} checked={selected.includes(row.id)} onCheckedChange={(value) => toggle(row.id, value)} />
                <span className="min-w-0 flex-1 truncate text-sm font-medium">{row.name}</span>
                <Switch size="sm" aria-label={`投放 ${row.name}`} checked={row.on} onCheckedChange={(on) => update(row.id, { on })} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm whitespace-nowrap">
                <span className="font-semibold">{money(row.spend)}</span>
                <span>{number(row.conversions)} 转化</span>
                <span className={costTone(row.cost)}>成本 {format(row.cost, 'cost')}</span>
                {budgetField(row, '预算')}
              </div>
            </li>
          ))}
          <li className="flex justify-between border-t border-glaze-n50 pt-4 text-sm font-semibold">
            <span>合计</span>
            <span>{money(total.spend)}</span>
            <span>{number(total.conversions)} 转化</span>
            <span>成本 {format(read(total, 'cost'), 'cost')}</span>
          </li>
        </ul>
        {rows.length === 0 && <p className="m-0 py-10 text-center text-sm text-glaze-n600">没有叫“{query}”的计划</p>}
      </Tile>
    </>
  )
}

/** Last seven full days, hour by hour, for the whole account */
const WEEK = Array.from({ length: 7 }, (_, index) => {
  const day = add(CAMPAIGNS.map((item) => HISTORY[item.id]!.daily[23 + index]!))
  const weight = HOUR_SHARE.map((share, hour) => share * HOUR_QUALITY[hour]! * wobble(index + 2, hour))
  const sum = weight.reduce((total, value) => total + value, 0)
  return {
    label: WEEKDAYS[dayBefore(7 - index).getDay()]!,
    cells: HOUR_SHARE.map((share, hour) => {
      const spend = day.spend * share
      const conversions = (day.conversions * weight[hour]!) / sum
      return { spend, conversions, cost: spend / conversions }
    }),
  }
})
const MOST_ORDERS = Math.max(...WEEK.flatMap((day) => day.cells.map((cell) => cell.conversions)))

/** Orders deepen one color; cost turns from the accent to coral once it passes the target */
function heat(cell: { conversions: number; cost: number }, metric: 'cost' | 'conversions') {
  if (metric === 'conversions') return alpha('var(--glaze-accent-500)', Math.round(6 + (cell.conversions / MOST_ORDERS) * 90))
  const over = cell.cost / COST_TARGET - 1
  return over > 0
    ? alpha('var(--glaze-coral-500)', Math.round(20 + Math.min(1, over) * 75))
    : alpha('var(--glaze-accent-500)', Math.round(20 + Math.min(1, -over / 0.4) * 75))
}

function Hours() {
  const [metric, setMetric] = React.useState<'cost' | 'conversions'>('cost')
  const [off, setOff] = React.useState<ReadonlySet<string>>(new Set())
  const [active, setActive] = React.useState({ day: 0, hour: 9 })
  const gridRef = React.useRef<HTMLDivElement>(null)
  const cell = WEEK[active.day]!.cells[active.hour]!
  const stopped = WEEK.flatMap((day, d) => day.cells.filter((_, h) => off.has(`${d}-${h}`)))
  const saved = stopped.reduce((sum, item) => sum + item.spend, 0)
  const lost = stopped.reduce((sum, item) => sum + item.conversions, 0)
  const costly = WEEK.flatMap((day, d) => day.cells.flatMap((item, h) => (item.cost > COST_TARGET * 1.5 ? [`${d}-${h}`] : [])))

  const flip = (keys: string[]) => {
    const next = new Set(off)
    const stop = keys.some((key) => !next.has(key))
    for (const key of keys) {
      if (stop) next.add(key)
      else next.delete(key)
    }
    setOff(next)
  }
  const move = (event: React.KeyboardEvent) => {
    const step = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[event.key]
    if (!step) return
    event.preventDefault()
    const next = { day: (active.day + step[0]! + 7) % 7, hour: (active.hour + step[1]! + 24) % 24 }
    setActive(next)
    gridRef.current?.querySelector<HTMLElement>(`[data-cell="${next.day}-${next.hour}"]`)?.focus()
  }

  return (
    <>
      <Tile render={<section aria-label="时段" />} className="min-h-0 min-w-0 justify-start gap-5 lg:col-span-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="m-0 text-lg font-semibold">每周投放时段</h2>
          <SegmentedControl
            size="sm"
            aria-label="指标"
            value={metric}
            onValueChange={setMetric}
            options={[
              { value: 'cost', label: '成本' },
              { value: 'conversions', label: '转化' },
            ]}
          />
        </div>
        <div className="-mx-1 overflow-x-auto p-1">
          <div ref={gridRef} role="group" aria-label="每周投放时段" onKeyDown={move} className="grid min-w-4xl grid-cols-[3rem_repeat(24,minmax(0,1fr))] grid-rows-[auto_repeat(7,minmax(2.5rem,1fr))] gap-1">
            <span />
            {HOUR_SHARE.map((_, hour) => (
              <button
                key={hour}
                type="button"
                aria-label={`每天 ${hour} 点`}
                onClick={() => flip(WEEK.map((_, day) => `${day}-${hour}`))}
                className="glaze-hit-area h-7 cursor-pointer rounded-thumb text-xs text-glaze-n600 [--glaze-hit-size:0px] glaze-focus hover:bg-glaze-n50 hover:text-glaze-n900"
              >
                {hour}
              </button>
            ))}
            {WEEK.map((day, d) => (
              <React.Fragment key={day.label}>
                <button
                  type="button"
                  aria-label={`${day.label}全天`}
                  onClick={() => flip(day.cells.map((_, hour) => `${d}-${hour}`))}
                  className="sticky start-0 z-10 cursor-pointer rounded-thumb bg-glaze-n0 text-start text-sm text-glaze-n700 glaze-focus hover:text-glaze-n900"
                >
                  {day.label}
                </button>
                {day.cells.map((item, hour) => {
                  const key = `${d}-${hour}`
                  const stop = off.has(key)
                  return (
                    <button
                      key={key}
                      type="button"
                      data-cell={key}
                      tabIndex={active.day === d && active.hour === hour ? 0 : -1}
                      aria-pressed={!stop}
                      aria-label={`${day.label} ${hour} 点，成本 ${money(item.cost)}，转化 ${number(item.conversions)}`}
                      onFocus={() => setActive({ day: d, hour })}
                      onPointerEnter={() => setActive({ day: d, hour })}
                      onClick={() => flip([key])}
                      className={cn(
                        'min-h-10 cursor-pointer rounded-thumb outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-700',
                        active.day === d && active.hour === hour && 'ring-1 ring-glaze-n900',
                        stop && 'border border-dashed border-glaze-n400',
                      )}
                      style={stop ? undefined : { backgroundColor: heat(item, metric) }}
                    />
                  )
                })}
              </React.Fragment>
            ))}
          </div>
        </div>
      </Tile>

      <Tile className="min-h-0 min-w-0 justify-start gap-4">
        <h2 className="m-0 text-lg font-semibold">
          {WEEK[active.day]!.label} {active.hour}:00
        </h2>
        <KeyValueList>
          <KeyValueItem>
            <KeyValueLabel>花费</KeyValueLabel>
            <KeyValueValue>{money(cell.spend)}</KeyValueValue>
          </KeyValueItem>
          <KeyValueItem>
            <KeyValueLabel>转化</KeyValueLabel>
            <KeyValueValue>{number(cell.conversions)}</KeyValueValue>
          </KeyValueItem>
          <KeyValueItem>
            <KeyValueLabel>成本</KeyValueLabel>
            <KeyValueValue>{money(cell.cost)}</KeyValueValue>
          </KeyValueItem>
        </KeyValueList>
      </Tile>
      <Tile tone="accent" className="min-h-0 min-w-0 gap-6 lg:col-span-2">
        <p role="status" className="m-0 text-2xl font-semibold tracking-tight">
          {off.size === 0 ? '全天投放' : `每周停投 ${off.size} 小时，少花 ${money(saved)}，少 ${number(lost)} 单`}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button disabled={costly.every((key) => off.has(key))} onClick={() => setOff(new Set([...off, ...costly]))}>
            停掉成本超 ¥{Math.round(COST_TARGET * 1.5)} 的时段
          </Button>
          <Button variant="secondary" disabled={off.size === 0} onClick={() => setOff(new Set())}>
            全部恢复
          </Button>
        </div>
      </Tile>
    </>
  )
}

function Creatives({ settings }: { settings: Record<string, Budget> }) {
  const [sort, setSort] = React.useState<'conversions' | 'ctr' | 'drop'>('conversions')
  const [paused, setPaused] = React.useState<string[]>([])
  const items = CREATIVES.map((item) => {
    const week = add(seriesOf(item.campaign, '7d'))
    return { ...item, conversions: Math.round(week.conversions * item.share), campaignName: CAMPAIGNS.find((entry) => entry.id === item.campaign)!.name }
  }).sort((a, b) => b[sort] - a[sort])

  return (
    <section aria-label="素材" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="m-0 text-xl font-semibold tracking-tight">近 7 天素材</h2>
        <SegmentedControl
          aria-label="排序"
          value={sort}
          onValueChange={setSort}
          options={[
            { value: 'conversions', label: '转化' },
            { value: 'ctr', label: '点击率' },
            { value: 'drop', label: '跌幅' },
          ]}
        />
      </div>
      <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
        {items.map((item) => {
          const stopped = paused.includes(item.id)
          const running = !stopped && settings[item.campaign]!.on
          return (
            <Tile key={item.id} render={<li />} className="min-h-0 min-w-0 justify-start gap-4 p-4">
              <img src={SCENES[item.scene]} alt={item.name} className={cn('aspect-4/3 w-full rounded-inner object-cover transition-[filter,opacity]', !running && 'opacity-40 grayscale')} />
              <div className="flex items-center justify-between gap-2">
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold">{item.name}</span>
                  <span className="block truncate text-xs text-glaze-n500">{item.campaignName}</span>
                </span>
                <Switch
                  size="sm"
                  aria-label={`投放 ${item.name}`}
                  checked={!stopped}
                  onCheckedChange={(on) => setPaused(on ? paused.filter((id) => id !== item.id) : [...paused, item.id])}
                />
              </div>
              <KeyValueList>
                <KeyValueItem>
                  <KeyValueLabel>转化</KeyValueLabel>
                  <KeyValueValue>{number(item.conversions)}</KeyValueValue>
                </KeyValueItem>
                <KeyValueItem>
                  <KeyValueLabel>点击率</KeyValueLabel>
                  <KeyValueValue>{item.ctr}%</KeyValueValue>
                </KeyValueItem>
                <KeyValueItem>
                  <KeyValueLabel>{item.days} 天跌幅</KeyValueLabel>
                  <KeyValueValue className={item.drop > 25 ? 'text-glaze-coral-700' : undefined}>{item.drop}%</KeyValueValue>
                </KeyValueItem>
              </KeyValueList>
            </Tile>
          )
        })}
      </ol>
    </section>
  )
}
