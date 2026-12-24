import { RadarChart } from '@/components/ui/radar-chart'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const RADAR_DATA = [
  { skill: '响应速度', current: 92, benchmark: 76 },
  { skill: '解决率', current: 96, benchmark: 70 },
  { skill: '满意度', current: 88, benchmark: 72 },
  { skill: '专业度', current: 94, benchmark: 78 },
  { skill: '沟通', current: 90, benchmark: 80 },
  { skill: '合规', current: 95, benchmark: 68 },
]

const RADAR_DATA_CODE = `const data = [
  { skill: '响应速度', current: 92, benchmark: 76 },
  { skill: '解决率', current: 96, benchmark: 70 },
  { skill: '满意度', current: 88, benchmark: 72 },
  { skill: '专业度', current: 94, benchmark: 78 },
  { skill: '沟通', current: 90, benchmark: 80 },
  { skill: '合规', current: 95, benchmark: 68 },
]`

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <RadarChart
        angleKey="skill"
        showLegend
        data={RADAR_DATA}
        series={[
          { dataKey: 'current', label: '本季度' },
          { dataKey: 'benchmark', label: '上季度' },
        ]}
      />
    ),
    code: `import { RadarChart } from '@/components/ui/radar-chart'

${RADAR_DATA_CODE}

export function Example() {
  return (
    <RadarChart
      angleKey="skill"
      showLegend
      data={data}
      series={[
        { dataKey: 'current', label: '本季度' },
        { dataKey: 'benchmark', label: '上季度' },
      ]}
    />
  )
}`,
  },
  examples: [
    {
      id: 'circle-grid',
      title: '圆形网格',
      align: 'start',
      render: () => (
        <RadarChart
          angleKey="skill"
          gridType="circle"
          showRadiusAxis
          data={RADAR_DATA}
          series={[{ dataKey: 'current', label: '综合评分', fillOpacity: 0.28 }]}
        />
      ),
      code: `import { RadarChart } from '@/components/ui/radar-chart'

${RADAR_DATA_CODE}

export function Example() {
  return (
    <RadarChart
      angleKey="skill"
      gridType="circle"
      showRadiusAxis
      data={data}
      series={[{ dataKey: 'current', label: '综合评分', fillOpacity: 0.28 }]}
    />
  )
}`,
    },
    {
      id: 'dark-radar',
      title: '深色背景',
      align: 'start',
      surface: 'dark',
      render: () => (
        <RadarChart
          className="h-65.5"
          tone="ink"
          angleKey="skill"
          showLegend
          data={RADAR_DATA}
          series={[
            { dataKey: 'current', label: '本季度' },
            { dataKey: 'benchmark', label: '上季度' },
          ]}
        />
      ),
      code: `import { RadarChart } from '@/components/ui/radar-chart'

${RADAR_DATA_CODE}

export function Example() {
  return (
    <RadarChart
      tone="ink"
      angleKey="skill"
      showLegend
      data={data}
      series={[{ dataKey: 'current', label: '本季度' }]}
    />
  )
}`,
    },
    {
      id: 'custom-domain-format',
      title: '自定义量程与格式化',
      description: 'domain 覆盖默认 [0, 100] 量程，valueFormatter 定制提示数值。',
      align: 'start',
      render: () => (
        <RadarChart
          angleKey="metric"
          domain={[0, 5]}
          showRadiusAxis
          valueFormatter={(v) => `${v} / 5 分`}
          data={[
            { metric: '稳定性', score: 4.8 },
            { metric: '文档', score: 4.4 },
            { metric: '性能', score: 4.9 },
            { metric: '易用性', score: 4.6 },
            { metric: '扩展性', score: 4.3 },
          ]}
          series={[{ dataKey: 'score', label: '产品评分', strokeWidth: 2.5 }]}
        />
      ),
      code: `import { RadarChart } from '@/components/ui/radar-chart'

export function Example() {
  return (
    <RadarChart
      angleKey="metric"
      domain={[0, 5]}
      showRadiusAxis
      valueFormatter={(v) => \`\${v} / 5 分\`}
      data={[
        { metric: '稳定性', score: 4.8 },
        { metric: '文档', score: 4.4 },
        { metric: '性能', score: 4.9 },
        { metric: '易用性', score: 4.6 },
        { metric: '扩展性', score: 4.3 },
      ]}
      series={[{ dataKey: 'score', label: '产品评分', strokeWidth: 2.5 }]}
    />
  )
}`,
    },
    {
      id: 'outline',
      title: '只画轮廓',
      align: 'start',
      render: () => (
        <RadarChart
          data={RADAR_DATA}
          angleKey="skill"
          showLegend
          series={[
            { dataKey: 'current', label: '本月' },
            { dataKey: 'benchmark', label: '行业基准', fillOpacity: 0, dashed: true, color: 'var(--glaze-n500)' },
          ]}
        />
      ),
      code: `import { RadarChart } from '@/components/ui/radar-chart'

${RADAR_DATA_CODE}

export function Example() {
  return (
    <RadarChart
      data={data}
      angleKey="skill"
      showLegend
      series={[
        { dataKey: 'current', label: '本月' },
        { dataKey: 'benchmark', label: '行业基准', fillOpacity: 0, dashed: true, color: 'var(--glaze-n500)' },
      ]}
    />
  )
}`,
    },
  ],
}

export default demo
