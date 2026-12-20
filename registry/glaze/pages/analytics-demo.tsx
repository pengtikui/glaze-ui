import * as React from 'react'
import { BudgetMeterCard } from '@/components/cards/budget-meter-card'
import { ComposedChartCard } from '@/components/cards/composed-chart-card'
import { DistributionBarCard } from '@/components/cards/distribution-bar-card'
import { FunnelCard } from '@/components/cards/funnel-card'
import { GroupedBarChartCard } from '@/components/cards/grouped-bar-chart-card'
import { InteractiveAnalyticsCard } from '@/components/cards/interactive-analytics-card'
import { KpiStripCard } from '@/components/cards/kpi-strip-card'
import { LeaderboardCard } from '@/components/cards/leaderboard-card'
import { LineTrendCard } from '@/components/cards/line-trend-card'
import { MetricComparisonTableCard } from '@/components/cards/metric-comparison-table-card'
import { MultiMetricCard } from '@/components/cards/multi-metric-card'
import { PricingPlansCard } from '@/components/cards/pricing-plans-card'
import { QuoteCard } from '@/components/cards/quote-card'
import { RatingCard } from '@/components/cards/rating-card'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useToast } from '@/components/ui/toast'

const QUARTER_OPTIONS = [
  { value: '2026-q4', label: '2026 Q4 实时' },
  { value: '2026-q3', label: '2026 Q3 结账' },
  { value: '2026-q2', label: '2026 Q2 结账' },
]

export function AnalyticsDemoPage() {
  const toast = useToast()
  const [quarter, setQuarter] = React.useState('2026-q4')

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="m-0 font-glaze-display text-[32px] leading-[36px] font-bold text-glaze-sky-900 sm:text-[38px] sm:leading-[46px]">
            经营总览
          </h1>
          <p className="m-0 text-[15px] leading-[24px] text-glaze-n700">
            ARR ¥1,840 万 · 净留存率 124% · 企业版续费率 96%
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-42.5">
            <Select
              items={QUARTER_OPTIONS}
              value={quarter}
              onValueChange={(v) => v && setQuarter(v)}
            >
              <SelectTrigger surface="white">
                <SelectValue placeholder="请选择" />
              </SelectTrigger>
              <SelectContent>
                {QUARTER_OPTIONS.map((o) => (
                  <SelectItem key={o.value} value={o.value}>
                    {o.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            variant="primary"
            onClick={() => toast({ title: '报表已导出', description: `${quarter}.pdf`, status: 'normal' })}
          >
            导出报表
          </Button>
        </div>
      </header>

      <Grid>
        <KpiStripCard
          tone="white"
          metrics={[
            { label: '月度经常性收入', value: '¥153.4万', delta: '+18.4%', status: 'normal', sub: '目标达成率 109%' },
            { label: '付费企业客户', value: '1,284', delta: '+64 家', status: 'normal', sub: '本月新增 72 · 流失 8' },
            { label: '净留存率', value: '124.2%', delta: '+3.1%', status: 'info', sub: '大客户增购强劲' },
            { label: '获客回本周期', value: '7.4 月', delta: '-0.8 月', status: 'normal', sub: '优于行业中位数 11 月' },
          ]}
        />

        <InteractiveAnalyticsCard
          tone="white"
          title="月度 ARR 趋势"
          summaries={[
            { label: '本季净增 ARR', value: '¥428万', delta: '+24.6%', status: 'normal' },
            { label: '增购贡献占比', value: '38.2%', delta: '+4.1%', status: 'info' },
            { label: '月度流失率', value: '0.84%', delta: '-0.3%', status: 'normal' },
          ]}
          xKey="month"
          referenceLine={{ y: 140, label: '月度目标' }}
          data={[
            { month: '7月', newArr: 112, expansion: 44 },
            { month: '8月', newArr: 124, expansion: 51 },
            { month: '9月', newArr: 118, expansion: 56 },
            { month: '10月', newArr: 138, expansion: 64 },
            { month: '11月', newArr: 152, expansion: 72 },
            { month: '12月', newArr: 168, expansion: 84 },
          ]}
          series={[
            { dataKey: 'newArr', label: '新签 ARR', hue: 'periwinkle', unit: '万' },
            { dataKey: 'expansion', label: '客户增购', hue: 'aqua', unit: '万' },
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
            { type: 'bar', dataKey: 'enterprise', label: '企业订阅', hue: 'periwinkle', yAxisId: 'left', stackId: 's', unit: '万' },
            { type: 'bar', dataKey: 'selfServe', label: '自助订阅', hue: 'sky', yAxisId: 'left', stackId: 's', unit: '万' },
            { type: 'line', dataKey: 'margin', label: '毛利率', hue: 'coral', yAxisId: 'right', unit: '%' },
          ]}
        />

        <DistributionBarCard
          size="l"
          tone="white"
          title="收入构成"
          total="¥462.8万"
          delta="环比 +21.6%"
          segments={[
            { name: '企业年度订阅', amount: '¥248.0万', percent: 54, hue: 'periwinkle' },
            { name: '专业版自助订阅', amount: '¥116.4万', percent: 25, hue: 'aqua' },
            { name: '私有化部署授权', amount: '¥64.2万', percent: 14, hue: 'peach' },
            { name: '增值 API 用量包', amount: '¥34.2万', percent: 7, hue: 'rose' },
          ]}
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

        <FunnelCard
          tone="periwinkle"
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
            { name: '星尘科技', initials: '星', hue: 'periwinkle', score: '¥42.0万', sub: '企业版 · 300 席' },
            { name: '蔚蓝能源', initials: '蔚', hue: 'sky', score: '¥36.5万', sub: '私有化集群' },
            { name: '清风医疗', initials: '清', hue: 'mint', score: '¥28.0万', sub: '企业版 · 180 席' },
            { name: '极光物流', initials: '极', hue: 'peach', score: '¥21.8万', sub: '专业版升级' },
            { name: '云帆零售', initials: '云', hue: 'rose', score: '¥18.4万', sub: 'API 年度包' },
          ]}
        />

        <LineTrendCard
          tone="mint"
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
            { name: '现金流入', current: '¥153万', hue: 'mint' },
            { name: '运营成本', current: '¥84万', hue: 'peach' },
          ]}
          series={[
            { dataKey: 'inflow', label: '现金流入', hue: 'mint', strokeWidth: 2.5 },
            { dataKey: 'cost', label: '运营成本', hue: 'peach', strokeWidth: 2.5, dashed: true },
          ]}
        />

        <BudgetMeterCard
          tone="sky"
          label="Q4 投放预算"
          spent={384000}
          budget={500000}
          categories={[
            { name: '内容营销', amount: '¥16.2万', hue: 'sky' },
            { name: '开发者活动', amount: '¥12.8万', hue: 'lilac' },
            { name: '搜索投放', amount: '¥9.4万', hue: 'peach' },
          ]}
        />

        <RatingCard
          tone="lemon"
          label="客户满意度"
          score="4.92"
          reviews="1,420 份问卷"
        />

        <QuoteCard
          tone="sky-dark"
          symbol="USD / CNY"
          price="7.214"
          changePct="-0.18%"
          trend="down"
          range="结汇参考价"
        />

        <MultiMetricCard
          tone="white"
          items={[
            { label: '日活跃团队', value: '3,412', delta: '+12%', bars: [34, 42, 38, 48, 55, 62], hue: 'sky' },
            { label: '试用转付费', value: '12.6%', delta: '+1.8%', bars: [8, 9, 10, 11, 11, 13], hue: 'mint' },
            { label: '工单首响', value: '6.2m', delta: '-24%', bars: [12, 11, 9, 8, 7, 6], hue: 'aqua' },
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
              hue: 'sky',
              features: ['最多 20 名协作成员', '10 个工作区', '基础 API 与 Webhook'],
            },
            {
              id: 'pro',
              name: '专业版',
              price: '¥899',
              period: '/ 月起',
              badge: '最受欢迎',
              hue: 'periwinkle',
              highlighted: true,
              features: ['无限协作成员与工作区', '高级分析与权限审计', '7×12 小时技术支持'],
            },
            {
              id: 'enterprise',
              name: '企业版',
              price: '定制',
              period: '年度授权',
              hue: 'aqua',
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
    </div>
  )
}
