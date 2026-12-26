import * as React from 'react'
import { ArrowDownRightIcon, ArrowUpRightIcon, PrinterIcon } from '@phosphor-icons/react'
import { addDays, addMonths, addWeeks, getISOWeek, getQuarter, startOfWeek } from 'date-fns'
import { cn } from 'cn'
import { Bar, CartesianGrid, ComposedChart, Line, XAxis, YAxis } from 'recharts'
import { Button } from '@/components/ui/button'
import {
  ChartContainer,
  chartFill,
  ChartTooltip,
  ChartTooltipContent,
  useChartTheme,
  type ChartConfig,
} from '@/components/ui/chart'
import { MonthPicker, MonthPickerCalendar, MonthPickerContent, MonthPickerTrigger } from '@/components/ui/month-picker'
import { QuarterPicker, QuarterPickerCalendar, QuarterPickerContent, QuarterPickerTrigger } from '@/components/ui/quarter-picker'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { WeekPicker, WeekPickerCalendar, WeekPickerContent, WeekPickerTrigger } from '@/components/ui/week-picker'
import { YearPicker, YearPickerCalendar, YearPickerContent, YearPickerTrigger } from '@/components/ui/year-picker'

export interface DashboardPeriodReportBlockProps extends Omit<React.ComponentProps<'section'>, 'title'> {
  /** Name printed in the masthead */
  company?: string
  /** Period selected at first */
  defaultPeriod?: ReportPeriod
  /** A day inside the period shown at first */
  defaultDate?: Date
  /** Product lines and their share of revenue; shares add up to 1 */
  lines?: { name: string; share: number }[]
  /** Numbers of a period; replace it with your own query */
  getReport?: (period: ReportPeriod, date: Date) => PeriodReport
  /** Currency symbol before every amount */
  currency?: string
  /** Called with the period and a day inside it when the reader picks another period or date */
  onPeriodChange?: (period: ReportPeriod, date: Date) => void
  /** Called with the period and date when the print button is pressed */
  onPrint?: (period: ReportPeriod, date: Date) => void
}

export type ReportPeriod = 'week' | 'month' | 'quarter' | 'year'

export interface PeriodReport {
  /** Revenue of each part of the period, next to the same part of the period before */
  points: { label: string; revenue: number; previous: number }[]
  /** Orders in the period */
  orders: number
  /** Orders in the period before */
  previousOrders: number
}

const PERIODS: { value: ReportPeriod; label: string; report: string; previous: string }[] = [
  { value: 'week', label: '周', report: '周报', previous: '上周' },
  { value: 'month', label: '月', report: '月报', previous: '上月' },
  { value: 'quarter', label: '季', report: '季报', previous: '上季' },
  { value: 'year', label: '年', report: '年报', previous: '去年' },
]

const DEFAULT_LINES = [
  { name: '手冲咖啡', share: 0.34 },
  { name: '奶咖', share: 0.41 },
  { name: '烘焙', share: 0.16 },
  { name: '豆子与器具', share: 0.09 },
]

const WEEKDAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']

const PICKERS = {
  week: [WeekPicker, WeekPickerTrigger, WeekPickerContent, WeekPickerCalendar],
  month: [MonthPicker, MonthPickerTrigger, MonthPickerContent, MonthPickerCalendar],
  quarter: [QuarterPicker, QuarterPickerTrigger, QuarterPickerContent, QuarterPickerCalendar],
  year: [YearPicker, YearPickerTrigger, YearPickerContent, YearPickerCalendar],
} as const

/** Sample revenue of one day: busy weekends, slow growth, and a little noise that stays the same per date */
function dayRevenue(date: Date) {
  const day = Math.floor(date.getTime() / 86_400_000)
  const wave = Math.sin(day * 12.9898) * 43758.5453
  const weekend = date.getDay() === 0 || date.getDay() === 6
  const season = 1 + 0.12 * Math.sin((date.getMonth() / 12) * Math.PI * 2 - 1)
  return Math.round((8200 + (day - 20_000) * 2) * (weekend ? 1.45 : 1) * season * (0.88 + (wave - Math.floor(wave)) * 0.24))
}

function sumDays(from: Date, to: Date) {
  let sum = 0
  for (let date = from; date < to; date = addDays(date, 1)) sum += dayRevenue(date)
  return sum
}

function sampleReport(period: ReportPeriod, date: Date): PeriodReport {
  const year = date.getFullYear()
  const month = date.getMonth()
  const monthPoint = (index: number, back: number) => {
    const from = new Date(year, index, 1)
    return {
      label: `${from.getMonth() + 1} 月`,
      revenue: sumDays(from, addMonths(from, 1)),
      previous: sumDays(addMonths(from, -back), addMonths(from, 1 - back)),
    }
  }
  let points: PeriodReport['points']
  if (period === 'week') {
    const monday = startOfWeek(date, { weekStartsOn: 1 })
    points = WEEKDAYS.map((label, i) => ({
      label,
      revenue: dayRevenue(addDays(monday, i)),
      previous: dayRevenue(addDays(monday, i - 7)),
    }))
  } else if (period === 'month') {
    const first = new Date(year, month, 1)
    points = [0, 1, 2, 3].map((i) => {
      const from = addWeeks(first, i)
      const to = i === 3 ? addMonths(first, 1) : addWeeks(from, 1)
      const before = addWeeks(addMonths(first, -1), i)
      return {
        label: `第 ${i + 1} 周`,
        revenue: sumDays(from, to),
        previous: sumDays(before, i === 3 ? first : addWeeks(before, 1)),
      }
    })
  } else if (period === 'quarter') {
    const first = Math.floor(month / 3) * 3
    points = [0, 1, 2].map((i) => monthPoint(first + i, 3))
  } else {
    points = Array.from({ length: 12 }, (_, i) => monthPoint(i, 12))
  }
  const total = points.reduce((sum, point) => sum + point.revenue, 0)
  const before = points.reduce((sum, point) => sum + point.previous, 0)
  return { points, orders: Math.round(total / 31.6), previousOrders: Math.round(before / 30.9) }
}

const CONFIG: ChartConfig = {
  revenue: { label: '本期', hue: 'accent' },
  previous: { label: '上期', color: 'var(--glaze-n900)' },
}

export function DashboardPeriodReportBlock({
  company = '半山咖啡',
  defaultPeriod = 'month',
  defaultDate = new Date(2026, 10, 18),
  lines = DEFAULT_LINES,
  getReport = sampleReport,
  currency = '¥',
  onPeriodChange,
  onPrint,
  className,
  ...props
}: DashboardPeriodReportBlockProps) {
  const [period, setPeriod] = React.useState<ReportPeriod>(defaultPeriod)
  const [date, setDate] = React.useState(defaultDate)
  const theme = useChartTheme('white')
  const [Picker, PickerTrigger, PickerContent, PickerCalendar] = PICKERS[period]
  const meta = PERIODS.find((item) => item.value === period)!

  const { points, orders, previousOrders } = React.useMemo(() => getReport(period, date), [getReport, period, date])
  const revenue = points.reduce((sum, point) => sum + point.revenue, 0)
  const previous = points.reduce((sum, point) => sum + point.previous, 0)
  const change = previous ? (revenue / previous - 1) * 100 : 0
  const best = points.reduce((top, point) => (point.revenue > top.revenue ? point : top), points[0]!)
  const issue = { week: getISOWeek(date), month: date.getMonth() + 1, quarter: getQuarter(date), year: date.getFullYear() }[period]
  const money = (value: number) => `${currency}${Math.round(value).toLocaleString('en-US')}`
  const signed = (value: number) => `${value >= 0 ? '+' : ''}${value.toFixed(1)}%`

  const facts = [
    { label: '订单', value: orders.toLocaleString('en-US'), change: (orders / previousOrders - 1) * 100 },
    {
      label: '客单价',
      value: `${currency}${(revenue / orders).toFixed(1)}`,
      change: (revenue / orders / (previous / previousOrders) - 1) * 100,
    },
    { label: '最高', value: money(best.revenue), note: best.label },
  ]

  return (
    <section data-slot="dashboard-period-report-block" className={cn('glaze-accent-coral flex flex-col gap-4', className)} {...props}>
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <SegmentedControl
          aria-label="报告周期"
          options={PERIODS.map(({ value, label }) => ({ value, label }))}
          value={period}
          onValueChange={(value) => {
            setPeriod(value)
            onPeriodChange?.(value, date)
          }}
        />
        <Picker
          value={date}
          onValueChange={(value) => {
            if (!value) return
            setDate(value)
            onPeriodChange?.(period, value)
          }}
        >
          <PickerTrigger surface="white" className="w-52" />
          <PickerContent>
            <PickerCalendar />
          </PickerContent>
        </Picker>
        <Button
          variant="secondary"
          className="ms-auto"
          onClick={() => {
            onPrint?.(period, date)
            window.print()
          }}
        >
          <PrinterIcon size={16} />
          打印
        </Button>
      </div>

      <article className="bg-glaze-n0 px-5 py-8 text-glaze-n900 shadow-glaze-subtle sm:px-12 sm:py-12 lg:px-16">
        <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-b-8 border-glaze-n900 pb-5">
          <h3 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight sm:text-6xl">
            {company}
            {meta.report}
          </h3>
          <span className="text-xl tabular-nums">No. {issue}</span>
        </header>

        <Section number="1" title="营业额">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <span className="font-glaze-display text-5xl font-bold tracking-tight text-glaze-accent-700 tabular-nums sm:text-6xl">
              {money(revenue)}
            </span>
            <p className="m-0 max-w-80 text-base">
              比{meta.previous}
              {change >= 0 ? '多' : '少'} {money(Math.abs(revenue - previous))}，{best.label}最高。
              <sup>1</sup>
            </p>
          </div>
          <dl className="m-0 mt-8 grid grid-cols-1 border-t border-glaze-n900 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-3 border-b border-glaze-n150 py-4 sm:flex-col sm:justify-start sm:gap-1 sm:border-b-0">
                <dt className="text-sm text-glaze-n600">{fact.label}</dt>
                <dd className="m-0 flex items-baseline gap-2.5">
                  <span className="text-2xl font-semibold tabular-nums">{fact.value}</span>
                  <span className="flex items-center gap-0.5 text-sm text-glaze-n600 tabular-nums">
                    {fact.change === undefined ? (
                      fact.note
                    ) : (
                      <>
                        {fact.change >= 0 ? <ArrowUpRightIcon size={14} /> : <ArrowDownRightIcon size={14} />}
                        <bdi dir="ltr">{signed(fact.change)}</bdi>
                      </>
                    )}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section number="2" title="走势">
          <ChartContainer config={CONFIG} tone="white" className="aspect-auto h-64 w-full">
            <ComposedChart data={points} margin={{ top: 8, right: 0, bottom: 0, left: 0 }} barCategoryGap="28%">
              <CartesianGrid vertical={false} stroke={theme.gridColor} />
              <XAxis dataKey="label" axisLine={false} tickLine={false} tickMargin={8} tick={{ fill: theme.axisColor }} />
              <YAxis
                axisLine={false}
                tickLine={false}
                width="auto"
                tick={{ fill: theme.axisColor }}
                tickFormatter={(value: number) => `${Math.round(value / 1000)}k`}
              />
              <ChartTooltip cursor={{ fill: theme.cursorFill }} content={<ChartTooltipContent valueFormatter={(value) => money(Number(value))} />} />
              <Bar dataKey="revenue" fill={chartFill('var(--color-revenue)')} maxBarSize={72} />
              <Line dataKey="previous" type="linear" stroke="var(--color-previous)" strokeWidth={2} strokeDasharray="2 4" dot={{ r: 3, strokeDasharray: 'none' }} />
            </ComposedChart>
          </ChartContainer>
          <div className="mt-3 flex gap-6 text-sm text-glaze-n700">
            <span className="flex items-center gap-2">
              <span className="size-3 bg-glaze-accent-500" />
              本期
            </span>
            <span className="flex items-center gap-2">
              <span className="w-5 border-t-2 border-dotted border-glaze-n900" />
              {meta.previous}
            </span>
          </div>
        </Section>

        <Section number="3" title="构成">
          <table className="w-full border-collapse text-sm tabular-nums">
            <tbody>
              {lines.map((line) => (
                <tr key={line.name} className="border-b border-glaze-n150">
                  <th scope="row" className="w-32 py-3 pe-4 text-start font-medium">
                    {line.name}
                    {line === lines.at(-1) && <sup>2</sup>}
                  </th>
                  <td className="hidden py-3 pe-6 sm:table-cell">
                    <span className="block h-3 bg-glaze-accent-300" style={{ width: `${(line.share / Math.max(...lines.map((l) => l.share))) * 100}%` }} />
                  </td>
                  <td className="w-16 py-3 text-end text-glaze-n600">{Math.round(line.share * 100)}%</td>
                  <td className="w-32 py-3 text-end font-medium">{money(revenue * line.share)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        <footer className="mt-10 border-t border-glaze-n900 pt-4 text-xs text-glaze-n600">
          <ol className="m-0 flex list-decimal flex-col gap-1 ps-4">
            <li>营业额为扣除退款后的实收金额。</li>
            <li>包含线上商城的订单。</li>
          </ol>
        </footer>
      </article>
    </section>
  )
}

function Section({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid grid-cols-1 gap-x-8 gap-y-5 pt-10 lg:grid-cols-[9rem_minmax(0,1fr)]">
      <h4 className="m-0 flex items-baseline gap-3 text-xl font-semibold lg:flex-col lg:gap-1">
        <span className="font-glaze-display text-3xl font-bold tracking-tight text-glaze-accent-700">{number}</span>
        {title}
      </h4>
      <div className="min-w-0">{children}</div>
    </section>
  )
}
