import * as React from 'react'
import {
  AnalyticsFinancialReportBlock,
  type FinancialQuarter,
} from '@/components/blocks/analytics-financial-report-block'
import { AnalyticsGrowthBlock } from '@/components/blocks/analytics-growth-block'
import { BillingUsageBlock } from '@/components/blocks/billing-usage-block'
import { CommerceProductCatalogBlock } from '@/components/blocks/commerce-product-catalog-block'
import { BudgetMeterCard } from '@/components/cards/budget-meter-card'
import { BulletTargetCard } from '@/components/cards/bullet-target-card'
import { ComposedChartCard } from '@/components/cards/composed-chart-card'
import { DistributionBarCard } from '@/components/cards/distribution-bar-card'
import { FunnelCard } from '@/components/cards/funnel-card'
import { GlobeVisitorsCard, type GlobeVisitorsPlace } from '@/components/cards/globe-visitors-card'
import { GroupedBarChartCard } from '@/components/cards/grouped-bar-chart-card'
import { InteractiveAnalyticsCard } from '@/components/cards/interactive-analytics-card'
import { KpiStripCard } from '@/components/cards/kpi-strip-card'
import { LeaderboardCard } from '@/components/cards/leaderboard-card'
import { LineTrendCard } from '@/components/cards/line-trend-card'
import { MetricComparisonTableCard } from '@/components/cards/metric-comparison-table-card'
import { MultiMetricCard } from '@/components/cards/multi-metric-card'
import { NpsScoreCard } from '@/components/cards/nps-score-card'
import { PricingPlansCard } from '@/components/cards/pricing-plans-card'
import { QuoteCard } from '@/components/cards/quote-card'
import { RatingCard } from '@/components/cards/rating-card'
import { SparkMetricCard } from '@/components/cards/spark-metric-card'
import type { BulletItem } from '@/components/ui/bullet-chart'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import {
  QuarterPicker,
  QuarterPickerCalendar,
  QuarterPickerContent,
  QuarterPickerTrigger,
} from '@/components/ui/quarter-picker'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useToast } from '@/components/ui/toast'
import { HUE_PALETTES, type Hue, type Status } from '@/lib/tokens'

type AnalyticsView = 'overview' | 'growth' | 'financial' | 'commerce'
type QuarterKey = '2026-q4' | '2026-q3' | '2026-q2'

interface QuarterSnapshot {
  financialQuarter: FinancialQuarter
  summaryLine: string
  kpis: { label: string; value: string; delta: string; status: Status; sub: string }[]
  arrSummaries: { label: string; value: string; delta: string; status: Status }[]
  arrData: { month: string; newArr: number; expansion: number }[]
  distributionTotal: string
  distributionDelta: string
  distributionSegments: { name: string; amount: string; percent: number; color: string }[]
  budgetLabel: string
  budgetSpent: number
  budgetTotal: number
  budgetCategories: { name: string; amount: string; hue: Hue }[]
  bulletSubtitle: string
  bulletItems: BulletItem[]
  nps: {
    score: number
    delta: string
    responses: number
    promoters: number
    passives: number
    detractors: number
  }
  renewalSpark: { value: string; delta: string; points: number[] }
  seatsSpark: { value: string; delta: string; points: number[] }
}

const QUARTER_START: Record<QuarterKey, Date> = {
  '2026-q4': new Date(2026, 9, 1),
  '2026-q3': new Date(2026, 6, 1),
  '2026-q2': new Date(2026, 3, 1),
}

const QUARTERS = Object.keys(QUARTER_START) as QuarterKey[]

const isSameDay = (first: Date, second: Date) => first.toDateString() === second.toDateString()

const VISITOR_PLACES: GlobeVisitorsPlace[] = [
  { id: 'shanghai', name: '上海', location: [31.23, 121.47], visitors: 1204 },
  { id: 'singapore', name: '新加坡', location: [1.35, 103.82], visitors: 486 },
  { id: 'tokyo', name: '东京', location: [35.68, 139.69], visitors: 352 },
  { id: 'sydney', name: '悉尼', location: [-33.87, 151.21], visitors: 218 },
  { id: 'dubai', name: '迪拜', location: [25.2, 55.27], visitors: 164 },
]

const VIEW_OPTIONS: { value: AnalyticsView; label: string }[] = [
  { value: 'overview', label: '经营总览' },
  { value: 'growth', label: '增长与留存' },
  { value: 'financial', label: '利润与流向' },
  { value: 'commerce', label: '商品与计费' },
]

/** Part-to-whole shades: deep accent, accent, light accent, neutral. */
const MIX_COLORS = [
  HUE_PALETTES.accent[700],
  HUE_PALETTES.accent[500],
  HUE_PALETTES.accent[300],
  'var(--glaze-n300)',
]

const QUARTER_DATA: Record<QuarterKey, QuarterSnapshot> = {
  '2026-q4': {
    financialQuarter: 'Q4',
    summaryLine: 'ARR ¥1,840 万 · 净留存率 124% · 企业版续费率 96%',
    kpis: [
      { label: '月度经常性收入', value: '¥153.4万', delta: '+18.4%', status: 'normal', sub: '目标达成率 109%' },
      { label: '付费企业客户', value: '1,284', delta: '+64 家', status: 'normal', sub: '本月新增 72 · 流失 8' },
      { label: '净留存率', value: '124.2%', delta: '+3.1%', status: 'info', sub: '大客户增购强劲' },
      { label: '获客回本周期', value: '7.4 月', delta: '-0.8 月', status: 'normal', sub: '优于行业中位数 11 月' },
    ],
    arrSummaries: [
      { label: '本季净增 ARR', value: '¥428万', delta: '+24.6%', status: 'normal' },
      { label: '增购贡献占比', value: '38.2%', delta: '+4.1%', status: 'info' },
      { label: '月度流失率', value: '0.84%', delta: '-0.3%', status: 'normal' },
    ],
    arrData: [
      { month: '7月', newArr: 112, expansion: 44 },
      { month: '8月', newArr: 124, expansion: 51 },
      { month: '9月', newArr: 118, expansion: 56 },
      { month: '10月', newArr: 138, expansion: 64 },
      { month: '11月', newArr: 152, expansion: 72 },
      { month: '12月', newArr: 168, expansion: 84 },
    ],
    distributionTotal: '¥462.8万',
    distributionDelta: '环比 +21.6%',
    distributionSegments: [
      { name: '企业年度订阅', amount: '¥248.0万', percent: 54, color: MIX_COLORS[0] },
      { name: '专业版自助订阅', amount: '¥116.4万', percent: 25, color: MIX_COLORS[1] },
      { name: '私有化部署授权', amount: '¥64.2万', percent: 14, color: MIX_COLORS[2] },
      { name: '增值 API 用量包', amount: '¥34.2万', percent: 7, color: MIX_COLORS[3] },
    ],
    budgetLabel: 'Q4 投放预算',
    budgetSpent: 384000,
    budgetTotal: 500000,
    budgetCategories: [
      { name: '内容营销', amount: '¥16.2万', hue: 'accent' },
      { name: '开发者活动', amount: '¥12.8万', hue: 'accent' },
      { name: '搜索投放', amount: '¥9.4万', hue: 'accent' },
    ],
    bulletSubtitle: '2026 Q4 实时进度',
    bulletItems: [
      { label: '季度新签 ARR', value: 428, target: 390, max: 480, ranges: [260, 360, 480], unit: '万' },
      { label: '企业版毛利率', value: 74, target: 72, max: 100, ranges: [55, 70, 100], unit: '%' },
      { label: '大客户增购占比', value: 38, target: 35, max: 50, ranges: [20, 34, 50], unit: '%' },
    ],
    nps: {
      score: 64,
      delta: '+6',
      responses: 1420,
      promoters: 72,
      passives: 20,
      detractors: 8,
    },
    renewalSpark: {
      value: '96.4',
      delta: '+1.2%',
      points: [93.2, 94.0, 94.6, 95.1, 95.8, 96.4],
    },
    seatsSpark: {
      value: '4,860',
      delta: '+22.4%',
      points: [2840, 3120, 3480, 3910, 4320, 4860],
    },
  },
  '2026-q3': {
    financialQuarter: 'Q3',
    summaryLine: 'ARR ¥1,648 万 · 净留存率 121% · 企业版续费率 95%',
    kpis: [
      { label: '月度经常性收入', value: '¥137.3万', delta: '+15.2%', status: 'normal', sub: '目标达成率 104%' },
      { label: '付费企业客户', value: '1,220', delta: '+52 家', status: 'normal', sub: '当季新增 61 · 流失 9' },
      { label: '净留存率', value: '121.1%', delta: '+2.3%', status: 'info', sub: '金融与能源行业扩容' },
      { label: '获客回本周期', value: '8.2 月', delta: '-0.5 月', status: 'normal', sub: '优于行业中位数 11 月' },
    ],
    arrSummaries: [
      { label: '本季净增 ARR', value: '¥364万', delta: '+19.8%', status: 'normal' },
      { label: '增购贡献占比', value: '34.1%', delta: '+2.6%', status: 'info' },
      { label: '月度流失率', value: '0.96%', delta: '-0.18%', status: 'normal' },
    ],
    arrData: [
      { month: '4月', newArr: 98, expansion: 34 },
      { month: '5月', newArr: 104, expansion: 39 },
      { month: '6月', newArr: 109, expansion: 41 },
      { month: '7月', newArr: 112, expansion: 44 },
      { month: '8月', newArr: 124, expansion: 51 },
      { month: '9月', newArr: 118, expansion: 56 },
    ],
    distributionTotal: '¥412.0万',
    distributionDelta: '环比 +12.9%',
    distributionSegments: [
      { name: '企业年度订阅', amount: '¥218.4万', percent: 53, color: MIX_COLORS[0] },
      { name: '专业版自助订阅', amount: '¥107.1万', percent: 26, color: MIX_COLORS[1] },
      { name: '私有化部署授权', amount: '¥57.7万', percent: 14, color: MIX_COLORS[2] },
      { name: '增值 API 用量包', amount: '¥28.8万', percent: 7, color: MIX_COLORS[3] },
    ],
    budgetLabel: 'Q3 投放预算',
    budgetSpent: 432000,
    budgetTotal: 460000,
    budgetCategories: [
      { name: '内容营销', amount: '¥18.4万', hue: 'accent' },
      { name: '开发者活动', amount: '¥14.6万', hue: 'accent' },
      { name: '搜索投放', amount: '¥10.2万', hue: 'accent' },
    ],
    bulletSubtitle: '2026 Q3 结账口径',
    bulletItems: [
      { label: '季度新签 ARR', value: 364, target: 350, max: 440, ranges: [230, 330, 440], unit: '万' },
      { label: '企业版毛利率', value: 71, target: 70, max: 100, ranges: [55, 68, 100], unit: '%' },
      { label: '大客户增购占比', value: 34, target: 32, max: 50, ranges: [20, 32, 50], unit: '%' },
    ],
    nps: {
      score: 58,
      delta: '+4',
      responses: 1285,
      promoters: 68,
      passives: 22,
      detractors: 10,
    },
    renewalSpark: {
      value: '95.2',
      delta: '+0.9%',
      points: [92.8, 93.4, 93.9, 94.3, 94.8, 95.2],
    },
    seatsSpark: {
      value: '3,980',
      delta: '+17.6%',
      points: [2410, 2650, 2920, 3240, 3620, 3980],
    },
  },
  '2026-q2': {
    financialQuarter: 'Q2',
    summaryLine: 'ARR ¥1,460 万 · 净留存率 118% · 企业版续费率 94%',
    kpis: [
      { label: '月度经常性收入', value: '¥121.6万', delta: '+13.8%', status: 'normal', sub: '目标达成率 101%' },
      { label: '付费企业客户', value: '1,168', delta: '+46 家', status: 'normal', sub: '当季新增 56 · 流失 10' },
      { label: '净留存率', value: '118.8%', delta: '+1.9%', status: 'info', sub: '自助升级占比提升' },
      { label: '获客回本周期', value: '8.7 月', delta: '-0.4 月', status: 'normal', sub: '优于行业中位数 11 月' },
    ],
    arrSummaries: [
      { label: '本季净增 ARR', value: '¥312万', delta: '+16.2%', status: 'normal' },
      { label: '增购贡献占比', value: '31.5%', delta: '+1.8%', status: 'info' },
      { label: '月度流失率', value: '1.14%', delta: '-0.12%', status: 'normal' },
    ],
    arrData: [
      { month: '1月', newArr: 84, expansion: 26 },
      { month: '2月', newArr: 89, expansion: 29 },
      { month: '3月', newArr: 94, expansion: 32 },
      { month: '4月', newArr: 98, expansion: 34 },
      { month: '5月', newArr: 104, expansion: 39 },
      { month: '6月', newArr: 109, expansion: 41 },
    ],
    distributionTotal: '¥365.0万',
    distributionDelta: '环比 +17.7%',
    distributionSegments: [
      { name: '企业年度订阅', amount: '¥189.8万', percent: 52, color: MIX_COLORS[0] },
      { name: '专业版自助订阅', amount: '¥98.6万', percent: 27, color: MIX_COLORS[1] },
      { name: '私有化部署授权', amount: '¥51.1万', percent: 14, color: MIX_COLORS[2] },
      { name: '增值 API 用量包', amount: '¥25.5万', percent: 7, color: MIX_COLORS[3] },
    ],
    budgetLabel: 'Q2 投放预算',
    budgetSpent: 396000,
    budgetTotal: 420000,
    budgetCategories: [
      { name: '内容营销', amount: '¥16.8万', hue: 'accent' },
      { name: '开发者活动', amount: '¥13.2万', hue: 'accent' },
      { name: '搜索投放', amount: '¥9.6万', hue: 'accent' },
    ],
    bulletSubtitle: '2026 Q2 结账口径',
    bulletItems: [
      { label: '季度新签 ARR', value: 312, target: 310, max: 400, ranges: [210, 300, 400], unit: '万' },
      { label: '企业版毛利率', value: 69, target: 68, max: 100, ranges: [52, 66, 100], unit: '%' },
      { label: '大客户增购占比', value: 32, target: 30, max: 50, ranges: [18, 30, 50], unit: '%' },
    ],
    nps: {
      score: 54,
      delta: '+3',
      responses: 1104,
      promoters: 65,
      passives: 24,
      detractors: 11,
    },
    renewalSpark: {
      value: '94.3',
      delta: '+0.6%',
      points: [91.9, 92.4, 92.9, 93.4, 93.8, 94.3],
    },
    seatsSpark: {
      value: '3,340',
      delta: '+14.2%',
      points: [2080, 2290, 2540, 2790, 3060, 3340],
    },
  },
}

export function AnalyticsDemoPage() {
  const toast = useToast()
  const [view, setView] = React.useState<AnalyticsView>('overview')
  const [quarter, setQuarter] = React.useState<QuarterKey>('2026-q4')
  const current = QUARTER_DATA[quarter]

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-glaze-n900">
              经营总览
            </h1>
            <p className="m-0 text-base text-glaze-n700">
              {current.summaryLine}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <QuarterPicker
              value={QUARTER_START[quarter]}
              onValueChange={(date) => {
                const next = QUARTERS.find((key) => date && isSameDay(QUARTER_START[key], date))
                if (next) setQuarter(next)
              }}
            >
              <QuarterPickerTrigger surface="white" className="w-50" />
              <QuarterPickerContent>
                <QuarterPickerCalendar disabled={[{ before: QUARTER_START['2026-q2'] }, { after: new Date(2026, 11, 31) }]} />
              </QuarterPickerContent>
            </QuarterPicker>
            <Button
              variant="primary"
              onClick={() =>
                toast({
                  title: '报表已导出',
                  description: `${quarter}-${view}.pdf`,
                  status: 'normal',
                })
              }
            >
              导出报表
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto pb-0.5">
          <SegmentedControl
            aria-label="分析视图切换"
            value={view}
            onValueChange={setView}
            options={VIEW_OPTIONS}
          />
        </div>
      </header>

      {view === 'overview' && (
        <Grid>
          <KpiStripCard tone="white" metrics={current.kpis} />

          <InteractiveAnalyticsCard
            tone="white"
            title="月度 ARR 趋势"
            summaries={current.arrSummaries}
            xKey="month"
            referenceLine={{ y: 140, label: '月度目标' }}
            data={current.arrData}
            series={[
              { dataKey: 'newArr', label: '新签 ARR', unit: '万' },
              { dataKey: 'expansion', label: '客户增购', unit: '万' },
            ]}
          />

          <ComposedChartCard
            tone="white"
            title="营收与毛利率"
            delta="毛利 +3.2pt"
            xKey="q"
            leftYTickFormatter={(v) => `¥${v}万`}
            rightYTickFormatter={(v) => `${v}%`}
            data={[
              { q: 'Q1', enterprise: 210, selfServe: 100, margin: 66 },
              { q: 'Q2', enterprise: 248, selfServe: 117, margin: 69 },
              { q: 'Q3', enterprise: 282, selfServe: 130, margin: 71 },
              { q: 'Q4', enterprise: 318, selfServe: 145, margin: 74 },
            ]}
            series={[
              { type: 'bar', dataKey: 'enterprise', label: '企业订阅', yAxisId: 'left', stackId: 's', unit: '万' },
              { type: 'bar', dataKey: 'selfServe', label: '自助订阅', yAxisId: 'left', stackId: 's', unit: '万' },
              { type: 'line', dataKey: 'margin', label: '毛利率', yAxisId: 'right', unit: '%' },
            ]}
          />

          <GlobeVisitorsCard tone="white" title="官网实时访客" total={2846} places={VISITOR_PLACES} />

          <BulletTargetCard
            tone="white"
            title="季度核心目标"
            subtitle={current.bulletSubtitle}
            items={current.bulletItems}
          />

          <NpsScoreCard
            tone="white"
            title="客户净推荐值"
            score={current.nps.score}
            delta={current.nps.delta}
            responses={current.nps.responses}
            promoters={current.nps.promoters}
            passives={current.nps.passives}
            detractors={current.nps.detractors}
          />

          <GroupedBarChartCard
            tone="white"
            title="季度营收对比（万元）"
            legendA="2026 实际"
            legendB="2025 同期"
            groups={[
              { label: 'Q1', a: 310, b: 230 },
              { label: 'Q2', a: 365, b: 278 },
              { label: 'Q3', a: 412, b: 315 },
              { label: 'Q4', a: 463, b: 350 },
            ]}
          />

          <DistributionBarCard
            tone="white"
            title="收入构成"
            total={current.distributionTotal}
            delta={current.distributionDelta}
            segments={current.distributionSegments}
          />

          <LineTrendCard
            tone="white"
            title="月度现金流入 vs 运营成本"
            xKey="m"
            data={[
              { m: '1月', inflow: 82, cost: 64 },
              { m: '2月', inflow: 95, cost: 68 },
              { m: '3月', inflow: 112, cost: 72 },
              { m: '4月', inflow: 108, cost: 75 },
              { m: '5月', inflow: 134, cost: 79 },
              { m: '6月', inflow: 153, cost: 84 },
            ]}
            legends={[
              { name: '现金流入', current: '¥153万', hue: 'accent' },
              { name: '运营成本', current: '¥84万', hue: 'accent' },
            ]}
            series={[
              { dataKey: 'inflow', label: '现金流入', hue: 'accent', strokeWidth: 2.5 },
              { dataKey: 'cost', label: '运营成本', hue: 'accent', strokeWidth: 2.5, dashed: true },
            ]}
          />

          <FunnelCard
            tone="accent"
            title="线索转化漏斗"
            steps={[
              { label: '官网自然访问', count: '48,200', pct: 100 },
              { label: '注册免费试用', count: '5,420', pct: 64 },
              { label: '激活核心工作流', count: '2,180', pct: 42 },
              { label: '转化付费订阅', count: '684', pct: 24 },
            ]}
          />

          <LeaderboardCard
            tone="white"
            title="大客户成单排行"
            entries={[
              { name: '星尘科技', initials: '星', hue: 'accent', score: '¥42.0万', sub: '企业版 · 300 席' },
              { name: '蔚蓝能源', initials: '蔚', hue: 'accent', score: '¥36.5万', sub: '私有化集群' },
              { name: '清风医疗', initials: '清', hue: 'accent', score: '¥28.0万', sub: '企业版 · 180 席' },
              { name: '极光物流', initials: '极', hue: 'accent', score: '¥21.8万', sub: '专业版升级' },
              { name: '云帆零售', initials: '云', hue: 'accent', score: '¥18.4万', sub: 'API 年度包' },
            ]}
          />

          <BudgetMeterCard
            tone="white"
            label={current.budgetLabel}
            spent={current.budgetSpent}
            budget={current.budgetTotal}
            categories={current.budgetCategories}
          />

          <SparkMetricCard
            tone="accent"
            label="企业版续费率"
            value={current.renewalSpark.value}
            unit="%"
            delta={current.renewalSpark.delta}
            points={current.renewalSpark.points}
            variant="area"
          />

          <SparkMetricCard
            tone="white"
            label="新增付费席位"
            value={current.seatsSpark.value}
            unit="席"
            delta={current.seatsSpark.delta}
            points={current.seatsSpark.points}
            variant="bar"
          />

          <RatingCard
            tone="accent"
            label="客户满意度"
            score="4.92"
            reviews={`${current.nps.responses.toLocaleString()} 份问卷`}
          />

          <QuoteCard
            tone="ink"
            symbol="USD / CNY"
            price="7.214"
            changePct="-0.18%"
            trend="down"
            range="结汇参考价"
          />

          <MultiMetricCard
            tone="white"
            items={[
              { label: '日活跃团队', value: '3,412', delta: '+12%', bars: [34, 42, 38, 48, 55, 62] },
              { label: '试用转付费', value: '12.6%', delta: '+1.8%', bars: [8, 9, 10, 11, 11, 13] },
              { label: '工单首响', value: '6.2m', delta: '-24%', bars: [12, 11, 9, 8, 7, 6] },
            ]}
          />

          <PricingPlansCard
            tone="white"
            onSelect={(id) => toast({ title: `查看方案详情：${id}`, status: 'info' })}
            plans={[
              {
                id: 'starter',
                name: '团队版',
                price: '¥299',
                period: '/ 月起',
                hue: 'accent',
                features: ['最多 20 名协作成员', '10 个工作区', '基础 API 与 Webhook'],
              },
              {
                id: 'pro',
                name: '专业版',
                price: '¥899',
                period: '/ 月起',
                badge: '最受欢迎',
                hue: 'accent',
                highlighted: true,
                features: ['无限协作成员与工作区', '高级分析与权限审计', '7×12 小时技术支持'],
              },
              {
                id: 'enterprise',
                name: '企业版',
                price: '定制',
                period: '年度授权',
                hue: 'accent',
                features: ['私有云 / 离线部署包', 'SSO / SAML 与定制 SLA', '驻场技术支持'],
              },
            ]}
          />

          <MetricComparisonTableCard
            tone="white"
            title="区域对比"
            columns={['华东大区', '华北大区', '华南大区', '海外亚太']}
            rows={[
              { metric: '季度营收达成', values: ['118%', '104%', '109%', '126%'], bestIndex: 3 },
              { metric: '平均客单价', values: ['¥18,400', '¥16,200', '¥14,900', '¥22,600'], bestIndex: 3 },
              { metric: '年度续约率', values: ['96.4%', '94.1%', '93.8%', '95.2%'], bestIndex: 0 },
              { metric: '平均交付周期', values: ['4.2 天', '5.1 天', '4.8 天', '6.0 天'], bestIndex: 0 },
            ]}
          />
        </Grid>
      )}

      {view === 'growth' && <AnalyticsGrowthBlock />}

      {view === 'financial' && (
        <AnalyticsFinancialReportBlock
          key={quarter}
          defaultQuarter={current.financialQuarter}
        />
      )}

      {view === 'commerce' && (
        <div className="flex flex-col gap-8">
          <BillingUsageBlock title="套餐与用量" />
          <CommerceProductCatalogBlock />
        </div>
      )}
    </div>
  )
}
