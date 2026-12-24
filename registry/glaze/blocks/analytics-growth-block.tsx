import * as React from 'react'
import { cn } from 'cn'
import { CohortRetentionCard, type CohortRetentionRow } from '@/components/cards/cohort-retention-card'
import { ExperimentCard, type ExperimentVariant } from '@/components/cards/experiment-card'
import { FunnelCard } from '@/components/cards/funnel-card'
import { GeoRegionCard, type GeoRegionItem } from '@/components/cards/geo-region-card'
import { SparkMetricCard } from '@/components/cards/spark-metric-card'
import { Grid } from '@/components/ui/grid'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export interface AnalyticsGrowthBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Optional subtitle (metric basis or time period) */
  subtitle?: string
  /** Time range selected at first */
  defaultRange?: GrowthRangeKey
  /** Datasets per time range; a range left out shows the sample data */
  dataByRange?: Partial<Record<GrowthRangeKey, GrowthRangeDataset>>
  /** Ranges whose experiment is rolled out; pass it with onShippedRangesChange to control it */
  shippedRanges?: GrowthRangeKey[]
  /** Ranges whose experiment is already rolled out when the block manages the list itself */
  defaultShippedRanges?: GrowthRangeKey[]
  /** Called with the next list when the experiment of the current range is rolled out */
  onShippedRangesChange?: (ranges: GrowthRangeKey[], eventDetails: AnalyticsGrowthBlockChangeEventDetails) => void
  /** Called with the selected range when the time range changes */
  onRangeChange?: (range: GrowthRangeKey) => void
  /** Called with the winning variant id and the range when the rollout button is pressed */
  onShipExperiment?: (variantId: string, range: GrowthRangeKey) => void
}

export type AnalyticsGrowthBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export type GrowthRangeKey = '30d' | '90d' | '180d'

export interface GrowthRangeDataset {
  /** New activated users value */
  activatedValue: string
  /** New activated users change */
  activatedDelta: string
  /** New activations trend points */
  activatedPoints: number[]
  /** Retention rate value */
  retentionValue: string
  /** Retention rate change */
  retentionDelta: string
  /** Retention rate trend points */
  retentionPoints: number[]
  /** Paid conversion rate value */
  conversionValue: string
  /** Paid conversion rate change */
  conversionDelta: string
  /** Paid conversion trend points */
  conversionPoints: number[]
  /** Net revenue retention (NRR) value */
  nrrValue: string
  /** NRR change */
  nrrDelta: string
  /** NRR trend points */
  nrrPoints: number[]
  /** Key experiment title */
  experimentTitle: string
  /** Experiment confidence */
  experimentConfidence: string
  /** Experiment lift */
  experimentUplift: string
  /** Experiment variants */
  experimentVariants: ExperimentVariant[]
  /** Conversion funnel steps */
  funnelSteps: { label: string; count: string; pct: number }[]
  /** Regional summary value */
  geoTotal: string
  /** Regional breakdown */
  geoRegions: GeoRegionItem[]
  /** Cohort period columns */
  cohortHeaders: string[]
  /** Cohort retention rows */
  cohortRows: CohortRetentionRow[]
}

const DEFAULT_GROWTH_DATA: Record<GrowthRangeKey, GrowthRangeDataset> = {
  '30d': {
    activatedValue: '18.4',
    activatedDelta: '+14.2%',
    activatedPoints: [11.2, 12.6, 13.8, 14.5, 16.1, 17.3, 18.4],
    retentionValue: '64.8',
    retentionDelta: '+3.1%',
    retentionPoints: [59, 60.5, 61.2, 62.8, 63.4, 64.1, 64.8],
    conversionValue: '6.9',
    conversionDelta: '+0.8%',
    conversionPoints: [5.4, 5.8, 6.1, 6.0, 6.4, 6.7, 6.9],
    nrrValue: '118',
    nrrDelta: '+2.4%',
    nrrPoints: [112, 113, 114, 115, 116, 117, 118],
    experimentTitle: '引导页模板一键导入',
    experimentConfidence: '98.2%',
    experimentUplift: '+14.6%',
    experimentVariants: [
      { id: 'v-a', name: '对照组 · 空白画布', rate: '28.4%', percent: 58, samples: '9.2k 样本', hue: 'sky' },
      { id: 'v-b', name: '实验组 · 行业模板直达', rate: '32.5%', percent: 84, samples: '9.3k 样本', winner: true, hue: 'mint' },
    ],
    funnelSteps: [
      { label: '官网访问', count: '142.0k', pct: 100 },
      { label: '完成注册', count: '26.8k', pct: 68 },
      { label: '创建工作区', count: '18.4k', pct: 48 },
      { label: '邀请 2+ 成员', count: '9.1k', pct: 29 },
      { label: '转付费订阅', count: '1.85k', pct: 14 },
    ],
    geoTotal: '18,420',
    geoRegions: [
      { code: 'CN-E', name: '华东区', value: '6,820', percent: 37, delta: '+16.2%', hue: 'periwinkle' },
      { code: 'CN-N', name: '华北区', value: '4,240', percent: 23, delta: '+11.4%', hue: 'sky' },
      { code: 'CN-S', name: '华南区', value: '3,680', percent: 20, delta: '+14.8%', hue: 'mint' },
      { code: 'APAC', name: '亚太出海', value: '2,210', percent: 12, delta: '+24.5%', hue: 'aqua' },
      { code: 'EU', name: '欧洲区', value: '1,470', percent: 8, delta: '+9.1%', hue: 'peach' },
    ],
    cohortHeaders: ['第 0 周', '第 1 周', '第 2 周', '第 3 周', '第 4 周'],
    cohortRows: [
      { cohort: '11 月 W1', size: 4120, values: [100, 74, 66, 61, 58] },
      { cohort: '11 月 W2', size: 4480, values: [100, 76, 69, 64, null] },
      { cohort: '11 月 W3', size: 4790, values: [100, 79, 71, null, null] },
      { cohort: '11 月 W4', size: 5030, values: [100, 81, null, null, null] },
    ],
  },
  '90d': {
    activatedValue: '52.6',
    activatedDelta: '+21.8%',
    activatedPoints: [31, 35, 38, 42, 46, 49, 52.6],
    retentionValue: '68.2',
    retentionDelta: '+4.6%',
    retentionPoints: [61.4, 62.9, 64.0, 65.2, 66.5, 67.3, 68.2],
    conversionValue: '7.4',
    conversionDelta: '+1.2%',
    conversionPoints: [5.8, 6.1, 6.4, 6.7, 7.0, 7.2, 7.4],
    nrrValue: '124',
    nrrDelta: '+5.1%',
    nrrPoints: [115, 117, 119, 120, 121, 123, 124],
    experimentTitle: '结算页年付阶梯折扣',
    experimentConfidence: '99.1%',
    experimentUplift: '+18.4%',
    experimentVariants: [
      { id: 'v-a', name: '对照组 · 统一 85 折', rate: '5.84%', percent: 62, samples: '24.6k 样本', hue: 'sky' },
      { id: 'v-b', name: '实验组 · 席位阶梯返现', rate: '6.92%', percent: 88, samples: '24.8k 样本', winner: true, hue: 'mint' },
    ],
    funnelSteps: [
      { label: '官网访问', count: '418.0k', pct: 100 },
      { label: '完成注册', count: '79.4k', pct: 70 },
      { label: '创建工作区', count: '52.6k', pct: 50 },
      { label: '邀请 2+ 成员', count: '28.9k', pct: 32 },
      { label: '转付费订阅', count: '5.88k', pct: 16 },
    ],
    geoTotal: '52,640',
    geoRegions: [
      { code: 'CN-E', name: '华东区', value: '18,950', percent: 36, delta: '+22.4%', hue: 'periwinkle' },
      { code: 'CN-N', name: '华北区', value: '12,110', percent: 23, delta: '+17.8%', hue: 'sky' },
      { code: 'CN-S', name: '华南区', value: '10,530', percent: 20, delta: '+19.5%', hue: 'mint' },
      { code: 'APAC', name: '亚太出海', value: '6,840', percent: 13, delta: '+34.2%', hue: 'aqua' },
      { code: 'EU', name: '欧洲区', value: '4,210', percent: 8, delta: '+15.0%', hue: 'peach' },
    ],
    cohortHeaders: ['第 0 月', '第 1 月', '第 2 月', '第 3 月', '第 4 月', '第 5 月'],
    cohortRows: [
      { cohort: '2026-07', size: 14200, values: [100, 74, 68, 64, 61, 59] },
      { cohort: '2026-08', size: 15850, values: [100, 76, 70, 66, 63, null] },
      { cohort: '2026-09', size: 17120, values: [100, 78, 72, 68, null, null] },
      { cohort: '2026-10', size: 18460, values: [100, 80, 74, null, null, null] },
      { cohort: '2026-11', size: 19620, values: [100, 82, null, null, null, null] },
    ],
  },
  '180d': {
    activatedValue: '108.9',
    activatedDelta: '+36.5%',
    activatedPoints: [58, 66, 74, 83, 91, 99, 108.9],
    retentionValue: '71.5',
    retentionDelta: '+6.8%',
    retentionPoints: [63, 64.8, 66.2, 67.9, 69.1, 70.4, 71.5],
    conversionValue: '8.1',
    conversionDelta: '+1.9%',
    conversionPoints: [5.9, 6.4, 6.8, 7.1, 7.5, 7.8, 8.1],
    nrrValue: '129',
    nrrDelta: '+8.4%',
    nrrPoints: [116, 118, 121, 123, 125, 127, 129],
    experimentTitle: '团队版自动扩容提醒',
    experimentConfidence: '99.6%',
    experimentUplift: '+22.1%',
    experimentVariants: [
      { id: 'v-a', name: '对照组 · 邮件通知', rate: '9.10%', percent: 54, samples: '48.2k 样本', hue: 'sky' },
      { id: 'v-b', name: '实验组 · 应用内一键升级', rate: '11.12%', percent: 91, samples: '48.5k 样本', winner: true, hue: 'mint' },
    ],
    funnelSteps: [
      { label: '官网访问', count: '864.0k', pct: 100 },
      { label: '完成注册', count: '164.2k', pct: 72 },
      { label: '创建工作区', count: '108.9k', pct: 54 },
      { label: '邀请 2+ 成员', count: '61.4k', pct: 35 },
      { label: '转付费订阅', count: '13.3k', pct: 18 },
    ],
    geoTotal: '108,920',
    geoRegions: [
      { code: 'CN-E', name: '华东区', value: '38,120', percent: 35, delta: '+34.8%', hue: 'periwinkle' },
      { code: 'CN-N', name: '华北区', value: '23,960', percent: 22, delta: '+28.2%', hue: 'sky' },
      { code: 'CN-S', name: '华南区', value: '21,780', percent: 20, delta: '+31.6%', hue: 'mint' },
      { code: 'APAC', name: '亚太出海', value: '15,250', percent: 14, delta: '+52.0%', hue: 'aqua' },
      { code: 'EU', name: '欧洲区', value: '9,810', percent: 9, delta: '+26.4%', hue: 'peach' },
    ],
    cohortHeaders: ['M0', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6'],
    cohortRows: [
      { cohort: '2026 Q1', size: 28400, values: [100, 76, 71, 67, 64, 62, 60] },
      { cohort: '2026 Q2', size: 34900, values: [100, 79, 73, 69, 67, 65, null] },
      { cohort: '2026 Q3', size: 42100, values: [100, 81, 76, 72, null, null, null] },
      { cohort: '2026 Q4', size: 48600, values: [100, 84, null, null, null, null, null] },
    ],
  },
}

const DEFAULT_SHIPPED_RANGES: GrowthRangeKey[] = []

const RANGE_LABELS: Record<GrowthRangeKey, string> = {
  '30d': '近 30 天',
  '90d': '近 90 天',
  '180d': '近 180 天',
}

export function AnalyticsGrowthBlock({
  title = '增长与留存分析',
  subtitle,
  defaultRange = '90d',
  dataByRange,
  shippedRanges: shippedRangesProp,
  defaultShippedRanges = DEFAULT_SHIPPED_RANGES,
  onShippedRangesChange,
  onRangeChange,
  onShipExperiment,
  className,
  ...props
}: AnalyticsGrowthBlockProps) {
  const toast = useToast()
  const [range, setRange] = React.useState<GrowthRangeKey>(defaultRange)
  const [shippedRanges, setShippedRanges] = useControllableState<GrowthRangeKey[], AnalyticsGrowthBlockChangeEventDetails>(
    shippedRangesProp,
    defaultShippedRanges,
    onShippedRangesChange,
  )

  const dataset = dataByRange?.[range] ?? DEFAULT_GROWTH_DATA[range]
  const isShipped = shippedRanges.includes(range)

  const handleRangeChange = (next: GrowthRangeKey) => {
    setRange(next)
    onRangeChange?.(next)
  }

  const handleShip = (variantId: string) => {
    if (!setShippedRanges([...shippedRanges, range], createChangeEventDetails('item-press'))) return
    const winner = dataset.experimentVariants.find((v) => v.id === variantId)
    toast({
      title: '实验已全量发布',
      description: `${dataset.experimentTitle} · ${winner?.name ?? variantId}`,
      status: 'normal',
    })
    onShipExperiment?.(variantId, range)
  }

  return (
    <section
      data-slot="analytics-growth-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">
            {title}
          </h2>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n700">{subtitle}</p>
          )}
        </div>

        <SegmentedControl<GrowthRangeKey>
          size="sm"
          value={range}
          onValueChange={handleRangeChange}
          options={[
            { value: '30d', label: '30 天' },
            { value: '90d', label: '90 天' },
            { value: '180d', label: '180 天' },
          ]}
        />
      </div>

      <Grid>
        <SparkMetricCard
          size="s"
          tone="sky"
          label="新增激活"
          value={dataset.activatedValue}
          unit="k"
          delta={dataset.activatedDelta}
          points={dataset.activatedPoints}
        />

        <SparkMetricCard
          size="s"
          tone="mint"
          label="次月留存"
          value={dataset.retentionValue}
          unit="%"
          delta={dataset.retentionDelta}
          points={dataset.retentionPoints}
        />

        <ExperimentCard
          size="w"
          tone="white"
          title={dataset.experimentTitle}
          status={isShipped ? 'info' : 'normal'}
          statusLabel={isShipped ? '已全量' : '已显著'}
          confidence={dataset.experimentConfidence}
          uplift={dataset.experimentUplift}
          variants={dataset.experimentVariants}
          shipLabel={isShipped ? '已发布' : '全量发布'}
          onShip={isShipped ? undefined : handleShip}
        />

        <FunnelCard
          size="t"
          tone="periwinkle"
          title={`转化漏斗 · ${RANGE_LABELS[range]}`}
          steps={dataset.funnelSteps}
        />

        <GeoRegionCard
          size="l"
          tone="white"
          title="区域激活分布"
          subtitle={RANGE_LABELS[range]}
          totalValue={dataset.geoTotal}
          unit="个工作区"
          regions={dataset.geoRegions}
          onSelect={(code) => {
            const target = dataset.geoRegions.find((r) => r.code === code)
            if (target) {
              toast({
                title: `${target.name}（${target.code}）`,
                description: `${target.value} 个工作区 · 占比 ${target.percent}%`,
                status: 'info',
              })
            }
          }}
        />

        <SparkMetricCard
          size="s"
          tone="white"
          variant="bar"
          label="付费转化率"
          value={dataset.conversionValue}
          unit="%"
          delta={dataset.conversionDelta}
          points={dataset.conversionPoints}
        />

        <SparkMetricCard
          size="s"
          tone="sky-dark"
          variant="line"
          label="净收入留存"
          value={dataset.nrrValue}
          unit="%"
          delta={dataset.nrrDelta}
          points={dataset.nrrPoints}
        />

        <CohortRetentionCard
          size="f"
          tone="white"
          title="留存同期群"
          subtitle={`${RANGE_LABELS[range]} · 按激活批次统计`}
          headers={dataset.cohortHeaders}
          rows={dataset.cohortRows}
          hue="periwinkle"
        />
      </Grid>
    </section>
  )
}
