import * as React from 'react'
import { DownloadSimple } from '@phosphor-icons/react'
import { cn } from 'cn'
import { AreaTrendCard } from '@/components/cards/area-trend-card'
import { MetricCard } from '@/components/cards/metric-card'
import { SparkMetricCard } from '@/components/cards/spark-metric-card'
import { StatusCard } from '@/components/cards/status-card'
import { Button } from '@/components/ui/button'
import {
  DatePickerCalendar,
  DatePickerContent,
  DatePickerTrigger,
  DatePickerValue,
  DateRangePicker,
  type DateRange,
} from '@/components/ui/date-picker'
import { Grid } from '@/components/ui/grid'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useToast } from '@/components/ui/toast'

export type DashboardKpiRangeKey = '7d' | '30d' | '90d'

export interface DashboardKpiOverviewBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle (metric basis or data update time) */
  subtitle?: string
  /** Metric data per time window */
  rangeData?: Record<DashboardKpiRangeKey, DashboardKpiRangeData>
  /** Time window selected by default */
  defaultRange?: DashboardKpiRangeKey
  /** Date range selected by default */
  defaultDateRange?: DateRange
  /** Called when the time window changes */
  onRangeChange?: (range: DashboardKpiRangeKey) => void
  /** Called when the date range changes */
  onDateRangeChange?: (range: DateRange | undefined) => void
  /** Called when the export report button is clicked */
  onExport?: (payload: { range: DashboardKpiRangeKey; dateRange?: DateRange }) => void
}

export interface DashboardKpiRangeData {
  /** Cluster status headline */
  statusText: string
  /** Cluster status description */
  statusDesc: string
  /** Recurring revenue value */
  mrr: string
  /** Recurring revenue change */
  mrrDelta: string
  /** Recurring revenue sparkline series */
  mrrPoints: number[]
  /** Active team count */
  activeUsers: string
  /** Throughput summary */
  throughputSummary: string
  /** Throughput area chart series */
  throughputPoints: number[]
  /** Throughput x-axis labels */
  axisLabels: string[]
  /** Conversion rate (percentage value) */
  conversionRate?: string
  /** P99 latency (value in ms) */
  p99Latency?: string
  /** NPS score */
  npsScore?: string
}

const DEFAULT_RANGE_DATA: Record<DashboardKpiRangeKey, DashboardKpiRangeData> = {
  '7d': {
    statusText: '运行稳定',
    statusDesc: '18/18 节点在线 · 零异常',
    mrr: '284.6',
    mrrDelta: '+12.4%',
    mrrPoints: [210, 224, 232, 248, 255, 272, 285],
    activeUsers: '42.8',
    throughputSummary: '48.2 k/s · 峰值 61k',
    throughputPoints: [34, 41, 39, 52, 48, 56, 61, 48],
    axisLabels: ['周一', '周三', '周五', '周日'],
    conversionRate: '6.84',
    p99Latency: '18.4',
    npsScore: '74',
  },
  '30d': {
    statusText: '99.98%',
    statusDesc: '本月 1 次自动扩容',
    mrr: '1,148',
    mrrDelta: '+18.9%',
    mrrPoints: [820, 880, 910, 960, 1020, 1090, 1148],
    activeUsers: '128.4',
    throughputSummary: '52.6 k/s · 月环比 +16%',
    throughputPoints: [38, 44, 49, 46, 55, 58, 52, 64],
    axisLabels: ['W1', 'W2', 'W3', 'W4'],
    conversionRate: '6.84',
    p99Latency: '18.4',
    npsScore: '74',
  },
  '90d': {
    statusText: '99.99%',
    statusDesc: 'SLA 达标 · 季度零 P0 故障',
    mrr: '3,420',
    mrrDelta: '+34.2%',
    mrrPoints: [2100, 2380, 2610, 2890, 3050, 3260, 3420],
    activeUsers: '316.0',
    throughputSummary: '58.4 k/s · 季同比 +42%',
    throughputPoints: [29, 36, 42, 48, 51, 56, 59, 66],
    axisLabels: ['9月', '10月', '11月', '当前'],
    conversionRate: '7.12',
    p99Latency: '17.2',
    npsScore: '76',
  },
}

const DEFAULT_DATE_RANGE: DateRange = {
  from: new Date(2026, 10, 1),
  to: new Date(2026, 10, 29),
}

export function DashboardKpiOverviewBlock({
  title = '核心指标总览',
  subtitle,
  rangeData = DEFAULT_RANGE_DATA,
  defaultRange = '30d',
  defaultDateRange = DEFAULT_DATE_RANGE,
  onRangeChange,
  onDateRangeChange,
  onExport,
  className,
  ...props
}: DashboardKpiOverviewBlockProps) {
  const toast = useToast()
  const [rangeKey, setRangeKey] = React.useState<DashboardKpiRangeKey>(defaultRange)
  const [dateRange, setDateRange] = React.useState<DateRange | undefined>(defaultDateRange)

  const d = rangeData[rangeKey]

  return (
    <section
      data-slot="dashboard-kpi-overview-block"
      className={cn('flex flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="m-0 font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">
            {title}
          </h2>
          {subtitle && (
            <p className="m-0 mt-1 text-[14px] leading-[20px] text-glaze-n700">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl
            size="sm"
            value={rangeKey}
            onValueChange={(next) => {
              setRangeKey(next)
              onRangeChange?.(next)
            }}
            options={[
              { value: '7d', label: '近 7 天' },
              { value: '30d', label: '近 30 天' },
              { value: '90d', label: '近 90 天' },
            ]}
          />

          <DateRangePicker
            value={dateRange}
            onValueChange={(next) => {
              setDateRange(next)
              onDateRangeChange?.(next)
            }}
            formatStr="MM/dd"
            accent="periwinkle"
          >
            <DatePickerTrigger surface="white" size="sm">
              <DatePickerValue placeholder="选择区间" />
            </DatePickerTrigger>
            <DatePickerContent align="end">
              <DatePickerCalendar />
            </DatePickerContent>
          </DateRangePicker>

          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              if (onExport) onExport({ range: rangeKey, dateRange })
              else toast({ title: '报表已导出', status: 'normal' })
            }}
          >
            <DownloadSimple size={15} weight="bold" />
            <span>导出报表</span>
          </Button>
        </div>
      </div>

      <Grid>
        <StatusCard
          label="集群状态"
          statusText={d.statusText}
          description={d.statusDesc}
          status="normal"
          tone="mint"
        />
        <SparkMetricCard
          label="经常性营收"
          value={d.mrr}
          unit="万"
          delta={d.mrrDelta}
          points={d.mrrPoints}
          tone="sky"
        />
        <AreaTrendCard
          title="实时请求吞吐"
          summary={d.throughputSummary}
          points={d.throughputPoints}
          axisLabels={d.axisLabels}
          tone="white"
        />
        <MetricCard label="活跃团队" value={d.activeUsers} unit="k" tone="periwinkle" />
        <MetricCard label="转化率" value={d.conversionRate ?? '6.84'} unit="%" tone="white" />
        <MetricCard label="P99 延迟" value={d.p99Latency ?? '18.4'} unit="ms" tone="white" />
        <MetricCard label="NPS 评分" value={d.npsScore ?? '74'} unit="分" tone="sky-dark" />
      </Grid>
    </section>
  )
}
