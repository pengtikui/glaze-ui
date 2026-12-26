import * as React from 'react'
import {
  CaretLeftIcon,
  CaretRightIcon,
  ChartLineUpIcon,
  CheckIcon,
  NotebookIcon,
  ScalesIcon,
  TrendDownIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { HoldingsCard, type HoldingPosition } from '@/components/cards/holdings-card'
import { PnlCalendarCard, type PnlCalendarDay } from '@/components/cards/pnl-calendar-card'
import { SavingsGoalCard } from '@/components/cards/savings-goal-card'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import { HueTag } from '@/components/ui/hue-tag'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { trendColors, trendFromNumber } from '@/lib/finance'
import { TILE_THEMES, TREND_HUES, type Hue, type MarketTrend } from '@/lib/tokens'

export interface FinancePnlJournalBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Block subtitle (generated from the current month's trades when omitted) */
  subtitle?: string
  /** Review data organized by month */
  months?: PnlJournalMonth[]
  /** Month ID selected initially */
  defaultMonthId?: string
  /** Called when a day in the calendar is clicked */
  onSelectDay?: (day: PnlCalendarDay, monthId: string) => void
  /** Called when a holding is clicked */
  onSelectSymbol?: (symbol: string) => void
  /** Called with the trimmed note, its day and the month ID when the review note is saved */
  onSaveNote?: (note: string, day: PnlCalendarDay, monthId: string) => void
}

export interface PnlJournalMonth {
  /** Unique month ID */
  id: string
  /** Full month label */
  label: string
  /** Short label for the segmented control */
  shortLabel: string
  /** Month-to-date P&L text */
  totalPnl: string
  /** Direction of this month's P&L */
  totalTrend: MarketTrend
  /** Win rate text */
  winRate: string
  /** Profitable days */
  winDays: number
  /** Losing days */
  lossDays: number
  /** Max drawdown text */
  maxDrawdown: string
  /** Date of the max drawdown */
  maxDrawdownNote: string
  /** Sharpe ratio */
  sharpeRatio: string
  /** Profit/loss ratio */
  profitFactor: string
  /** Number of trades this month */
  tradeCount: number
  /** Daily P&L records */
  days: PnlCalendarDay[]
  /** Review notes indexed by day number */
  notes: Record<number, { summary: string; tags: { label: string; hue: Hue }[] }>
  /** Total market value of holdings */
  holdingsTotalValue: string
  /** Cumulative P&L text for holdings */
  holdingsTotalPnl: string
  /** Cumulative return on holdings */
  holdingsTotalPnlPct: number
  /** Holdings breakdown */
  positions: HoldingPosition[]
  /** Progress toward the annual return goal */
  goal: {
    /** Goal name */
    title: string
    /** Return earned so far */
    saved: number
    /** Return to reach by the end of the year */
    target: number
    /** Text for the return needed per month */
    monthlyPlan: string
    /** Text for the time left */
    eta: string
  }
}

const DEFAULT_MONTHS: PnlJournalMonth[] = [
  {
    id: '2026-11',
    label: '2026 年 11 月',
    shortLabel: '11 月',
    totalPnl: '+¥24,680',
    totalTrend: 'up',
    winRate: '68%',
    winDays: 13,
    lossDays: 6,
    maxDrawdown: '-3.42%',
    maxDrawdownNote: '11-12 科技板块回调',
    sharpeRatio: '2.18',
    profitFactor: '2.45',
    tradeCount: 38,
    days: [
      { day: 2, pnl: 3420, label: '宁德时代突破加仓' },
      { day: 3, pnl: -1260, label: '早盘追高止损' },
      { day: 4, pnl: 2890, label: '消费龙头反弹兑现' },
      { day: 5, pnl: 1640, label: '波段止盈一半' },
      { day: 6, pnl: 0, label: '空仓观望' },
      { day: 9, pnl: 4180, label: '财报超预期高开减仓' },
      { day: 10, pnl: -2340, label: '半导体回撤触发风控' },
      { day: 11, pnl: -1850, label: '减仓降杠杆' },
      { day: 12, pnl: 1920, label: '低吸公用事业修复' },
      { day: 13, pnl: 3150, label: '银行股轮动补涨' },
      { day: 16, pnl: 2480, label: '回踩均线接回仓位' },
      { day: 17, pnl: -980, label: '小仓位试错止损' },
      { day: 18, pnl: 3620, label: '主升浪持有不动' },
      { day: 19, pnl: 2140, label: '分批锁定利润' },
      { day: 20, pnl: -1420, label: '尾盘对冲成本' },
      { day: 23, pnl: 2790, label: '高股息配置稳健' },
      { day: 24, pnl: 1860, label: '科创指数放量突破' },
      { day: 25, pnl: -1120, label: '短线回吐' },
      { day: 26, pnl: 2240, label: '按计划止盈' },
      { day: 27, pnl: 1320, label: '轻仓收官' },
    ],
    notes: {
      27: {
        summary: '严格执行盘前止损线，避开午后题材冲高回落；仓位控制在 65% 以内，整体波动明显收窄。',
        tags: [
          { label: '纪律执行', hue: 'mint' },
          { label: '仓位控制', hue: 'sky' },
        ],
      },
      10: {
        summary: '开盘 15 分钟情绪偏热，追高买入后未及时减半仓；下次突破单只在回踩确认后分批入场。',
        tags: [
          { label: '情绪追高', hue: 'peach' },
          { label: '待改进', hue: 'coral' },
        ],
      },
      9: {
        summary: '提前埋伏三季报预期标的，高开 4% 按预案分三批落袋，锁定单周主要利润。',
        tags: [
          { label: '财报博弈', hue: 'periwinkle' },
          { label: '分批止盈', hue: 'mint' },
        ],
      },
    },
    holdingsTotalValue: '1,184,600',
    holdingsTotalPnl: '+¥96,420',
    holdingsTotalPnlPct: 8.86,
    positions: [
      { symbol: '300750', name: '宁德时代', qty: 1200, avgCost: 238.4, lastPrice: 268.5, marketValue: '322,200', pnl: '+¥36,120', pnlPct: 12.63, weight: 27.2 },
      { symbol: '600519', name: '贵州茅台', qty: 200, avgCost: 1522.0, lastPrice: 1688.2, marketValue: '337,640', pnl: '+¥33,240', pnlPct: 10.92, weight: 28.5 },
      { symbol: '600036', name: '招商银行', qty: 4000, avgCost: 39.8, lastPrice: 38.62, marketValue: '154,480', pnl: '-¥4,720', pnlPct: -2.96, weight: 13.0 },
      { symbol: '600900', name: '长江电力', qty: 6500, avgCost: 27.4, lastPrice: 29.52, marketValue: '191,880', pnl: '+¥13,780', pnlPct: 7.74, weight: 16.2 },
      { symbol: '000858', name: '五粮液', qty: 1200, avgCost: 133.6, lastPrice: 148.67, marketValue: '178,400', pnl: '+¥18,000', pnlPct: 11.28, weight: 15.1 },
    ],
    goal: {
      title: '年度收益目标',
      saved: 186400,
      target: 240000,
      monthlyPlan: '月均需 +¥18,000',
      eta: '剩余 1 个月',
    },
  },
  {
    id: '2026-10',
    label: '2026 年 10 月',
    shortLabel: '10 月',
    totalPnl: '+¥15,940',
    totalTrend: 'up',
    winRate: '65%',
    winDays: 11,
    lossDays: 6,
    maxDrawdown: '-4.85%',
    maxDrawdownNote: '10-19 节后获利盘回吐',
    sharpeRatio: '1.74',
    profitFactor: '1.92',
    tradeCount: 31,
    days: [
      { day: 8, pnl: 4650, label: '节后首日开门红' },
      { day: 9, pnl: 1820, label: '顺势持有主线' },
      { day: 12, pnl: -2140, label: '冲高回落减仓' },
      { day: 13, pnl: -1580, label: '板块切换试错' },
      { day: 14, pnl: 2310, label: '新能源龙头修复' },
      { day: 15, pnl: 1940, label: '做 T 降低持仓成本' },
      { day: 16, pnl: -2860, label: '跌破 10 日线止损' },
      { day: 19, pnl: -1120, label: '缩量阴跌减仓' },
      { day: 20, pnl: 3280, label: '错杀标的反弹' },
      { day: 21, pnl: 2450, label: '业绩预告兑现' },
      { day: 22, pnl: 1380, label: '稳健持有高股息' },
      { day: 23, pnl: -940, label: '尾盘小幅回撤' },
      { day: 26, pnl: 1760, label: '波段回补仓位' },
      { day: 27, pnl: 2640, label: '指数放量普涨' },
      { day: 28, pnl: -1450, label: '兑现部分短线仓' },
      { day: 29, pnl: 2120, label: '银行与公用事业领涨' },
      { day: 30, pnl: 1680, label: '调仓换股，月底收红' },
    ],
    notes: {
      30: {
        summary: '10 月中旬回撤偏大，原因在于单只成长股仓位超过 35%。月底重新按 25% 上限再平衡。',
        tags: [
          { label: '仓位上限', hue: 'peach' },
          { label: '再平衡', hue: 'sky' },
        ],
      },
    },
    holdingsTotalValue: '1,142,800',
    holdingsTotalPnl: '+¥71,740',
    holdingsTotalPnlPct: 6.7,
    positions: [
      { symbol: '600519', name: '贵州茅台', qty: 200, avgCost: 1522.0, lastPrice: 1642.0, marketValue: '328,400', pnl: '+¥24,000', pnlPct: 7.88, weight: 28.7 },
      { symbol: '300750', name: '宁德时代', qty: 1100, avgCost: 236.0, lastPrice: 256.8, marketValue: '282,480', pnl: '+¥22,880', pnlPct: 8.81, weight: 24.7 },
      { symbol: '600900', name: '长江电力', qty: 6500, avgCost: 27.4, lastPrice: 28.9, marketValue: '187,850', pnl: '+¥9,750', pnlPct: 5.47, weight: 16.4 },
      { symbol: '600036', name: '招商银行', qty: 4500, avgCost: 39.8, lastPrice: 37.9, marketValue: '170,550', pnl: '-¥8,550', pnlPct: -4.77, weight: 14.9 },
      { symbol: '000858', name: '五粮液', qty: 1200, avgCost: 133.6, lastPrice: 144.6, marketValue: '173,520', pnl: '+¥13,200', pnlPct: 8.23, weight: 15.2 },
    ],
    goal: {
      title: '年度收益目标',
      saved: 161720,
      target: 240000,
      monthlyPlan: '月均需 +¥26,000',
      eta: '剩余 2 个月',
    },
  },
  {
    id: '2026-09',
    label: '2026 年 9 月',
    shortLabel: '9 月',
    totalPnl: '-¥6,820',
    totalTrend: 'down',
    winRate: '47%',
    winDays: 9,
    lossDays: 10,
    maxDrawdown: '-6.12%',
    maxDrawdownNote: '9-17 缩量震荡连续止损',
    sharpeRatio: '0.86',
    profitFactor: '0.88',
    tradeCount: 44,
    days: [
      { day: 1, pnl: -1640, label: '月初突破失败' },
      { day: 2, pnl: 1280, label: '防御板块对冲' },
      { day: 3, pnl: -2320, label: '成长股回调止损' },
      { day: 4, pnl: 960, label: '日内做 T 减亏' },
      { day: 7, pnl: -1480, label: '反复震荡磨损' },
      { day: 8, pnl: 1850, label: '反弹减仓' },
      { day: 9, pnl: -2150, label: '情绪低迷割肉' },
      { day: 10, pnl: -1190, label: '继续降低仓位' },
      { day: 14, pnl: 2420, label: '超跌反弹修复' },
      { day: 15, pnl: -1780, label: '假突破回撤' },
      { day: 16, pnl: -2460, label: '触发月度回撤线' },
      { day: 17, pnl: -980, label: '降仓至 40%' },
      { day: 18, pnl: 1920, label: '只做龙头回踩' },
      { day: 21, pnl: 1340, label: '缩量企稳' },
      { day: 22, pnl: -860, label: '小仓位试探' },
      { day: 23, pnl: 1680, label: '消费修复' },
      { day: 24, pnl: -1120, label: '节前避险减仓' },
      { day: 28, pnl: 1520, label: '低吸回补' },
      { day: 29, pnl: 2190, label: '月底企稳反弹' },
    ],
    notes: {
      29: {
        summary: '震荡市交易频次过高（44 笔），磨损明显。10 月起减少日内频繁换手，每周交易不超过 10 笔。',
        tags: [
          { label: '过度交易', hue: 'coral' },
          { label: '风控复盘', hue: 'periwinkle' },
        ],
      },
    },
    holdingsTotalValue: '1,098,400',
    holdingsTotalPnl: '+¥55,800',
    holdingsTotalPnlPct: 5.35,
    positions: [
      { symbol: '600519', name: '贵州茅台', qty: 200, avgCost: 1522.0, lastPrice: 1598.0, marketValue: '319,600', pnl: '+¥15,200', pnlPct: 4.99, weight: 29.1 },
      { symbol: '300750', name: '宁德时代', qty: 1000, avgCost: 236.0, lastPrice: 244.5, marketValue: '244,500', pnl: '+¥8,500', pnlPct: 3.6, weight: 22.3 },
      { symbol: '600900', name: '长江电力', qty: 7000, avgCost: 27.4, lastPrice: 28.6, marketValue: '200,200', pnl: '+¥8,400', pnlPct: 4.38, weight: 18.2 },
      { symbol: '600036', name: '招商银行', qty: 4500, avgCost: 39.8, lastPrice: 37.2, marketValue: '167,400', pnl: '-¥11,700', pnlPct: -6.53, weight: 15.2 },
      { symbol: '000858', name: '五粮液', qty: 1200, avgCost: 133.6, lastPrice: 138.9, marketValue: '166,700', pnl: '+¥6,360', pnlPct: 3.97, weight: 15.2 },
    ],
    goal: {
      title: '年度收益目标',
      saved: 145780,
      target: 240000,
      monthlyPlan: '月均需 +¥31,400',
      eta: '剩余 3 个月',
    },
  },
]

function formatSignedCurrency(value: number) {
  if (value === 0) return '¥0'
  return `${value > 0 ? '+' : '-'}¥${Math.abs(value).toLocaleString('zh-CN')}`
}

export function FinancePnlJournalBlock({
  title = '交易复盘',
  subtitle,
  months = DEFAULT_MONTHS,
  defaultMonthId,
  onSelectDay,
  onSelectSymbol,
  onSaveNote,
  className,
  ...props
}: FinancePnlJournalBlockProps) {
  const toast = useToast()
  const safeMonths = months.length > 0 ? months : DEFAULT_MONTHS
  const [monthId, setMonthId] = React.useState(defaultMonthId ?? safeMonths[0].id)
  const activeMonthIndex = Math.max(
    0,
    safeMonths.findIndex((m) => m.id === monthId),
  )
  const activeMonth = safeMonths[activeMonthIndex] ?? safeMonths[0]

  const latestDay = React.useMemo(
    () => activeMonth.days[activeMonth.days.length - 1],
    [activeMonth],
  )
  const [selectedDay, setSelectedDay] = React.useState<PnlCalendarDay | undefined>(latestDay)
  const [savedNotes, setSavedNotes] = React.useState<Record<string, string>>({})

  React.useEffect(() => {
    setSelectedDay(activeMonth.days[activeMonth.days.length - 1])
  }, [activeMonth])

  const noteKey = selectedDay ? `${activeMonth.id}-${selectedDay.day}` : ''
  const defaultDayNote = selectedDay ? activeMonth.notes[selectedDay.day]?.summary ?? '' : ''
  const [draftNote, setDraftNote] = React.useState(savedNotes[noteKey] ?? defaultDayNote)

  React.useEffect(() => {
    setDraftNote(savedNotes[noteKey] ?? defaultDayNote)
  }, [noteKey, defaultDayNote, savedNotes])

  const switchMonthByOffset = (delta: number) => {
    const next = safeMonths[activeMonthIndex + delta]
    if (!next) return
    setMonthId(next.id)
  }

  const handleSelectDay = (day: PnlCalendarDay) => {
    setSelectedDay(day)
    onSelectDay?.(day, activeMonth.id)
    toast({
      title: `${activeMonth.shortLabel} ${day.day} 日 · ${formatSignedCurrency(day.pnl)}`,
      description: day.label,
      status: day.pnl > 0 ? 'normal' : day.pnl < 0 ? 'warning' : 'info',
    })
  }

  const handleSelectSymbol = (symbol: string) => {
    onSelectSymbol?.(symbol)
    const found = activeMonth.positions.find((p) => p.symbol === symbol)
    toast({
      title: found ? `${found.name} (${found.symbol})` : symbol,
      description: found ? `市值 ¥${found.marketValue} · 浮动盈亏 ${found.pnl}` : undefined,
      status: 'info',
    })
  }

  const handleSaveNote = () => {
    if (!noteKey || !selectedDay) return
    const note = draftNote.trim()
    setSavedNotes((prev) => ({ ...prev, [noteKey]: note }))
    onSaveNote?.(note, selectedDay, activeMonth.id)
    toast({
      title: '复盘笔记已保存',
      description: `${activeMonth.label} ${selectedDay?.day ?? ''} 日`,
      status: 'normal',
    })
  }

  const whiteTheme = TILE_THEMES.white
  const selectedDayTrend = selectedDay ? trendFromNumber(selectedDay.pnl) : 'flat'
  const selectedDayColors = trendColors(selectedDayTrend, whiteTheme)
  const monthTrendColors = trendColors(activeMonth.totalTrend, whiteTheme)
  const drawdownColors = trendColors('down', whiteTheme)
  const selectedDayTags = selectedDay ? activeMonth.notes[selectedDay.day]?.tags ?? [] : []

  const resolvedSubtitle =
    subtitle ??
    `${activeMonth.label} · ${activeMonth.tradeCount} 笔成交 · 累计 ${activeMonth.totalPnl}`

  return (
    <section
      data-slot="finance-pnl-journal-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold tracking-tight text-glaze-n900">
            {title}
          </h2>
          <p className="mt-0.5 mb-0 text-sm text-glaze-n600">{resolvedSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1">
            <Button
              variant="secondary"
              size="icon"
              aria-label="上一个月"
              disabled={activeMonthIndex >= safeMonths.length - 1}
              onClick={() => switchMonthByOffset(1)}
              className="h-9 w-9"
            >
              <CaretLeftIcon className="rtl:-scale-x-100" size={15} weight="bold" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              aria-label="下一个月"
              disabled={activeMonthIndex <= 0}
              onClick={() => switchMonthByOffset(-1)}
              className="h-9 w-9"
            >
              <CaretRightIcon className="rtl:-scale-x-100" size={15} weight="bold" />
            </Button>
          </div>

          <SegmentedControl
            aria-label="切换复盘月份"
            size="sm"
            value={activeMonth.id}
            onValueChange={setMonthId}
            options={safeMonths.map((m) => ({ value: m.id, label: m.shortLabel }))}
          />
        </div>
      </div>

      <Grid>
        <Tile tone="white" size="s" className="justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-glaze-n600">月度胜率</span>
            <ChartLineUpIcon size={18} weight="bold" style={{ color: monthTrendColors.ink }} />
          </div>
          <div className="font-glaze-display text-4xl leading-none font-bold tracking-tight tabular-nums">
            {activeMonth.winRate}
          </div>
          <div className="flex items-center justify-between gap-2 text-xs font-medium tabular-nums">
            <span style={{ color: TREND_HUES.up[700] }}>盈 {activeMonth.winDays} 天</span>
            <span style={{ color: TREND_HUES.down[700] }}>亏 {activeMonth.lossDays} 天</span>
          </div>
        </Tile>

        <Tile tone="white" size="s" className="justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-glaze-n600">最大回撤</span>
            <TrendDownIcon size={18} weight="bold" style={{ color: drawdownColors.ink }} />
          </div>
          <div
            className="font-glaze-display text-4xl leading-none font-bold tracking-tight tabular-nums"
            style={{ color: drawdownColors.ink }}
          >
            <bdi dir="ltr">{activeMonth.maxDrawdown}</bdi>
          </div>
          <span className="truncate text-xs text-glaze-n600">
            {activeMonth.maxDrawdownNote}
          </span>
        </Tile>

        <Tile tone="periwinkle" size="s" className="justify-between gap-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium text-(--tile-soft)">夏普比率</span>
            <ScalesIcon size={18} weight="duotone" className="text-(--tile-accent)" />
          </div>
          <div className="font-glaze-display text-4xl leading-none font-bold tracking-tight tabular-nums">
            {activeMonth.sharpeRatio}
          </div>
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-(--tile-soft) tabular-nums">
            <span>盈亏比 {activeMonth.profitFactor}</span>
            <span>{activeMonth.tradeCount} 笔</span>
          </div>
        </Tile>

        <SavingsGoalCard
          title={activeMonth.goal.title}
          saved={activeMonth.goal.saved}
          target={activeMonth.goal.target}
          monthlyPlan={activeMonth.goal.monthlyPlan}
          eta={activeMonth.goal.eta}
          hue="sky"
          tone="sky"
          size="s"
        />

        <PnlCalendarCard
          key={activeMonth.id}
          title="每日盈亏日历"
          monthLabel={activeMonth.label}
          month={activeMonth.id}
          totalPnl={activeMonth.totalPnl}
          totalTrend={activeMonth.totalTrend}
          winRate={activeMonth.winRate}
          days={activeMonth.days}
          onSelectDay={handleSelectDay}
          size="l"
          tone="white"
        />

        <HoldingsCard
          title="当前持仓盈亏"
          totalValue={activeMonth.holdingsTotalValue}
          totalPnl={activeMonth.holdingsTotalPnl}
          totalPnlPct={activeMonth.holdingsTotalPnlPct}
          positions={activeMonth.positions}
          onSelect={handleSelectSymbol}
          size="l"
          tone="white"
        />

        <Tile tone="white" size="f" className="gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 font-glaze-display text-base font-semibold text-glaze-n900">
                <NotebookIcon size={18} weight="duotone" className="text-glaze-periwinkle-500" />
                <span>
                  {selectedDay
                    ? `${activeMonth.shortLabel} ${selectedDay.day} 日复盘笔记`
                    : '交易复盘笔记'}
                </span>
              </span>
              {selectedDay && (
                <span
                  className="rounded-full px-2.5 py-0.5 font-glaze-mono text-xs font-medium tabular-nums"
                  style={{
                    backgroundColor: selectedDayColors.pillBg,
                    color: selectedDayColors.ink,
                  }}
                >
                  <bdi dir="ltr">{formatSignedCurrency(selectedDay.pnl)}</bdi>
                </span>
              )}
              {selectedDay?.label && (
                <span className="text-xs text-glaze-n600">{selectedDay.label}</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {selectedDayTags.map((tag) => (
                <HueTag key={tag.label} hue={tag.hue} size="sm">
                  {tag.label}
                </HueTag>
              ))}
              <Button size="sm" onClick={handleSaveNote}>
                <CheckIcon size={14} weight="bold" />
                <span>保存笔记</span>
              </Button>
            </div>
          </div>

          <Textarea
            value={draftNote}
            onChange={(e) => setDraftNote(e.target.value)}
            placeholder="记录当日买卖逻辑、仓位变化与需要改进的细节…"
            className="min-h-20"
          />
        </Tile>
      </Grid>
    </section>
  )
}
