import * as React from 'react'
import { DownloadSimple } from '@phosphor-icons/react'
import { cn } from 'cn'
import { KpiStripCard } from '@/components/cards/kpi-strip-card'
import { SankeyFlowCard } from '@/components/cards/sankey-flow-card'
import { TreemapCard } from '@/components/cards/treemap-card'
import { WaterfallChartCard } from '@/components/cards/waterfall-chart-card'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import type { SankeyLinkData, SankeyNodeData } from '@/components/ui/sankey-chart'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useToast } from '@/components/ui/toast'
import type { TreemapNode } from '@/components/ui/treemap-chart'
import type { WaterfallItem } from '@/components/ui/waterfall-chart'
import { HUE_PALETTES, TREND_STATUS, type Status } from '@/lib/tokens'

export interface AnalyticsFinancialReportBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Optional subtitle (fiscal year and currency basis) */
  subtitle?: string
  /** Fiscal year label */
  fiscalYear?: string
  /** Quarter selected by default */
  defaultQuarter?: FinancialQuarter
  /** Financial report datasets overridden per quarter */
  dataByQuarter?: Partial<Record<FinancialQuarter, FinancialQuarterDataset>>
  /** Called when the quarter changes */
  onQuarterChange?: (quarter: FinancialQuarter) => void
  /** Called when the export report button is clicked */
  onExport?: (quarter: FinancialQuarter) => void
}

export type FinancialQuarter = 'Q1' | 'Q2' | 'Q3' | 'Q4'

export interface FinancialQuarterDataset {
  /** The 4 key financial metrics at the top */
  kpis: { label: string; value: string; delta: string; status: Status; sub?: string }[]
  /** Profit bridge change description */
  waterfallDelta: string
  /** Profit bridge status semantics */
  waterfallStatus: Status
  /** Profit bridge waterfall chart data */
  waterfall: WaterfallItem[]
  /** Displayed total of costs and expenses */
  costTotal: string
  /** Cost breakdown treemap data */
  costs: TreemapNode[]
  /** Revenue flow summary label */
  sankeyTotalLabel: string
  /** Sankey chart nodes */
  sankeyNodes: SankeyNodeData[]
  /** Sankey chart links */
  sankeyLinks: SankeyLinkData[]
}

const COST_NODE_COLOR = 'var(--glaze-n300)'

const SANKEY_NODES: SankeyNodeData[] = [
  { name: '企业订阅', color: HUE_PALETTES.accent[700] },
  { name: '用量计费', color: HUE_PALETTES.accent[500] },
  { name: '专业服务', color: HUE_PALETTES.accent[300] },
  { name: '总营收', color: HUE_PALETTES.accent[500] },
  { name: '营业成本', color: COST_NODE_COLOR },
  { name: '毛利', color: HUE_PALETTES.accent[700] },
  { name: '研发费用', color: COST_NODE_COLOR },
  { name: '销售市场', color: COST_NODE_COLOR },
  { name: '管理费用', color: COST_NODE_COLOR },
  { name: '营业利润', color: HUE_PALETTES.accent[500] },
]

function buildQuarterDataset(params: {
  subRev: number
  usageRev: number
  serviceRev: number
  cogs: number
  rd: number
  sm: number
  ga: number
  fcf: number
  revDelta: string
  marginDelta: string
  profitDelta: string
  fcfDelta: string
  revTrend: 'up' | 'down'
  marginTrend: 'up' | 'down'
  profitTrend: 'up' | 'down'
  fcfTrend: 'up' | 'down'
}): FinancialQuarterDataset {
  const totalRev = params.subRev + params.usageRev + params.serviceRev
  const grossProfit = totalRev - params.cogs
  const grossMargin = ((grossProfit / totalRev) * 100).toFixed(1)
  const operatingProfit = grossProfit - params.rd - params.sm - params.ga
  const operatingMargin = ((operatingProfit / totalRev) * 100).toFixed(1)
  const totalCost = params.cogs + params.rd + params.sm + params.ga
  const cloudCost = Math.round(params.cogs * 0.68)
  const opsCost = params.cogs - cloudCost
  const adminCost = Math.round(params.ga * 0.62)
  const legalCost = params.ga - adminCost

  return {
    kpis: [
      {
        label: '营业收入',
        value: `¥${totalRev.toLocaleString()}万`,
        delta: params.revDelta,
        status: TREND_STATUS[params.revTrend],
        sub: `订阅占比 ${Math.round((params.subRev / totalRev) * 100)}%`,
      },
      {
        label: '毛利率',
        value: `${grossMargin}%`,
        delta: params.marginDelta,
        status: TREND_STATUS[params.marginTrend],
        sub: `毛利 ¥${grossProfit.toLocaleString()}万`,
      },
      {
        label: '营业利润',
        value: `¥${operatingProfit.toLocaleString()}万`,
        delta: params.profitDelta,
        status: TREND_STATUS[params.profitTrend],
        sub: `利润率 ${operatingMargin}%`,
      },
      {
        label: '自由现金流',
        value: `¥${params.fcf.toLocaleString()}万`,
        delta: params.fcfDelta,
        status: TREND_STATUS[params.fcfTrend],
        sub: '经营现金净额扣除资本开支',
      },
    ],
    waterfallDelta: `营业利润率 ${operatingMargin}%`,
    waterfallStatus: TREND_STATUS[params.profitTrend],
    waterfall: [
      { label: '企业订阅', value: params.subRev },
      { label: '用量服务', value: params.usageRev + params.serviceRev },
      { label: '营业成本', value: -params.cogs },
      { label: '研发费用', value: -params.rd },
      { label: '销售市场', value: -params.sm },
      { label: '管理费用', value: -params.ga },
      { label: '营业利润', isTotal: true },
    ],
    costTotal: `¥${totalCost.toLocaleString()}万`,
    costs: [
      { name: '研发人力', size: params.rd, color: HUE_PALETTES.accent[700] },
      { name: '销售市场', size: params.sm, color: HUE_PALETTES.accent[500] },
      { name: '云基础设施', size: cloudCost, hue: 'accent' },
      { name: '交付与运维', size: opsCost, hue: 'accent' },
      { name: '行政与法务', size: adminCost, hue: 'accent' },
      { name: '办公与合规', size: legalCost, hue: 'accent' },
    ],
    sankeyTotalLabel: `总营收 ¥${totalRev.toLocaleString()}万`,
    sankeyNodes: SANKEY_NODES,
    sankeyLinks: [
      { source: 0, target: 3, value: params.subRev },
      { source: 1, target: 3, value: params.usageRev },
      { source: 2, target: 3, value: params.serviceRev },
      { source: 3, target: 4, value: params.cogs },
      { source: 3, target: 5, value: grossProfit },
      { source: 5, target: 6, value: params.rd },
      { source: 5, target: 7, value: params.sm },
      { source: 5, target: 8, value: params.ga },
      { source: 5, target: 9, value: operatingProfit },
    ],
  }
}

const DEFAULT_FINANCIAL_DATA: Record<FinancialQuarter, FinancialQuarterDataset> = {
  Q1: buildQuarterDataset({
    subRev: 2680,
    usageRev: 890,
    serviceRev: 390,
    cogs: 980,
    rd: 1120,
    sm: 840,
    ga: 380,
    fcf: 710,
    revDelta: '+16.4%',
    marginDelta: '+0.9pt',
    profitDelta: '+19.2%',
    fcfDelta: '+14.8%',
    revTrend: 'up',
    marginTrend: 'up',
    profitTrend: 'up',
    fcfTrend: 'up',
  }),
  Q2: buildQuarterDataset({
    subRev: 2940,
    usageRev: 1020,
    serviceRev: 420,
    cogs: 1050,
    rd: 1180,
    sm: 910,
    ga: 400,
    fcf: 920,
    revDelta: '+19.8%',
    marginDelta: '+1.2pt',
    profitDelta: '+24.5%',
    fcfDelta: '+21.0%',
    revTrend: 'up',
    marginTrend: 'up',
    profitTrend: 'up',
    fcfTrend: 'up',
  }),
  Q3: buildQuarterDataset({
    subRev: 3240,
    usageRev: 1180,
    serviceRev: 460,
    cogs: 1120,
    rd: 1240,
    sm: 960,
    ga: 420,
    fcf: 1280,
    revDelta: '+23.1%',
    marginDelta: '+1.6pt',
    profitDelta: '+31.4%',
    fcfDelta: '+28.6%',
    revTrend: 'up',
    marginTrend: 'up',
    profitTrend: 'up',
    fcfTrend: 'up',
  }),
  Q4: buildQuarterDataset({
    subRev: 3680,
    usageRev: 1360,
    serviceRev: 520,
    cogs: 1240,
    rd: 1320,
    sm: 1120,
    ga: 460,
    fcf: 1590,
    revDelta: '+27.4%',
    marginDelta: '+1.9pt',
    profitDelta: '+36.8%',
    fcfDelta: '+33.2%',
    revTrend: 'up',
    marginTrend: 'up',
    profitTrend: 'up',
    fcfTrend: 'up',
  }),
}

export function AnalyticsFinancialReportBlock({
  title = '季度财务报表',
  subtitle,
  fiscalYear = '2026 财年',
  defaultQuarter = 'Q3',
  dataByQuarter,
  onQuarterChange,
  onExport,
  className,
  ...props
}: AnalyticsFinancialReportBlockProps) {
  const toast = useToast()
  const [quarter, setQuarter] = React.useState<FinancialQuarter>(defaultQuarter)

  const dataset = dataByQuarter?.[quarter] ?? DEFAULT_FINANCIAL_DATA[quarter]

  const handleQuarterChange = (next: FinancialQuarter) => {
    setQuarter(next)
    onQuarterChange?.(next)
  }

  const handleExport = () => {
    toast({
      title: '财务报表已导出',
      description: `${fiscalYear} ${quarter} · PDF 与明细表`,
      status: 'normal',
    })
    onExport?.(quarter)
  }

  return (
    <section
      data-slot="analytics-financial-report-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">
            {title}
          </h2>
          {subtitle && (
            <p className="m-0 mt-1 text-sm text-glaze-n700">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl<FinancialQuarter>
            size="sm"
            value={quarter}
            onValueChange={handleQuarterChange}
            options={[
              { value: 'Q1', label: 'Q1' },
              { value: 'Q2', label: 'Q2' },
              { value: 'Q3', label: 'Q3' },
              { value: 'Q4', label: 'Q4' },
            ]}
          />
          <Button variant="primary" size="sm" onClick={handleExport}>
            <DownloadSimple size={15} weight="bold" />
            <span>导出报表</span>
          </Button>
        </div>
      </div>

      <Grid>
        <KpiStripCard size="f" tone="white" metrics={dataset.kpis} />

        <WaterfallChartCard
          size="l"
          tone="white"
          title="利润桥分析"
          subtitle={`${fiscalYear} ${quarter} · 单位：万元`}
          delta={dataset.waterfallDelta}
          deltaStatus={dataset.waterfallStatus}
          data={dataset.waterfall}
          yTickFormatter={(v) => `${Number(v)}`}
          valueFormatter={(v, kind) =>
            kind === 'total' ? `¥${v}万` : v > 0 ? `+${v}` : `${v}`
          }
        />

        <TreemapCard
          size="l"
          tone="white"
          title="成本与费用构成"
          subtitle={`${fiscalYear} ${quarter} · 总支出拆解`}
          total={dataset.costTotal}
          data={dataset.costs}
          valueFormatter={(v) => `¥${Number(v).toLocaleString()}万`}
        />

        <SankeyFlowCard
          size="f"
          tone="white"
          title="收入流向与利润分配"
          subtitle={`${fiscalYear} ${quarter} · 业务线至营业利润`}
          totalLabel={dataset.sankeyTotalLabel}
          nodes={dataset.sankeyNodes}
          links={dataset.sankeyLinks}
          valueFormatter={(v) => `¥${Number(v).toLocaleString()}万`}
        />
      </Grid>
    </section>
  )
}
