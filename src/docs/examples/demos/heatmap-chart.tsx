import { HeatmapChart } from '@/components/ui/heatmap-chart'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <HeatmapChart
        rows={5}
        columns={14}
        rowLabels={['周一', '周二', '周三', '周四', '周五']}
        axisLabels={['08 时', '12 时', '16 时', '20 时']}
        showLegend
        values={[
          1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 0,
          0, 1, 2, 3, 4, 4, 2, 1, 2, 3, 4, 2, 1, 1,
          1, 2, 4, 4, 3, 2, 1, 3, 4, 3, 2, 1, 1, 0,
          0, 2, 3, 3, 2, 1, 2, 3, 4, 4, 3, 2, 1, 0,
          1, 3, 4, 3, 2, 1, 1, 2, 2, 3, 2, 1, 0, 0,
        ]}
      />
    ),
    code: `import { HeatmapChart } from '@/components/ui/heatmap-chart'

export function Example() {
  return (
    <HeatmapChart
      rows={5}
      columns={14}
      rowLabels={['周一', '周二', '周三', '周四', '周五']}
      axisLabels={['08 时', '12 时', '16 时', '20 时']}
      showLegend
      values={[1, 2, 3, 4, 3, 2, 1, 2, 3, 4, 3, 2, 1, 0]}
    />
  )
}`,
  },
  examples: [
    {
      id: 'custom-tooltip-and-scale',
      title: '连续数值自动分档与自定义提示',
      description: '不传 hue 时使用内置多色阶；values 传真实连续数值会自动分 4 档，cellTooltip 自定义单元格悬浮提示。',
      align: 'start',
      render: () => (
        <HeatmapChart
          rows={4}
          columns={12}
          rowLabels={['华东', '华北', '华南', '海外']}
          axisLabels={['00:00', '06:00', '12:00', '18:00']}
          showLegend
          cellTooltip={({ row, col, value }) => `${['华东', '华北', '华南', '海外'][row]} · ${String(col * 2).padStart(2, '0')}:00 · ${value} req/s`}
          values={[
            80, 120, 260, 480, 620, 810, 920, 740, 560, 410, 220, 110,
            60, 95, 210, 390, 540, 760, 840, 680, 490, 320, 180, 90,
            40, 70, 180, 310, 460, 650, 710, 580, 420, 290, 150, 80,
            110, 180, 340, 520, 480, 390, 420, 610, 780, 640, 390, 190,
          ]}
        />
      ),
      code: `import { HeatmapChart } from '@/components/ui/heatmap-chart'

export function Example() {
  const regions = ['华东', '华北', '华南', '海外']
  return (
    <HeatmapChart
      rows={4}
      columns={12}
      rowLabels={regions}
      axisLabels={['00:00', '06:00', '12:00', '18:00']}
      showLegend
      cellTooltip={({ row, col, value }) => \`\${regions[row]} · \${col * 2}:00 · \${value} req/s\`}
      values={[80, 120, 260, 480, 620, 810, 920, 740, 560, 410, 220, 110]}
    />
  )
}`,
    },
    {
      id: 'dark-heatmap',
      title: '深色背景',
      align: 'start',
      surface: 'dark',
      render: () => (
        <HeatmapChart
          rows={4}
          columns={12}
          tone="ink"
          rowLabels={['周一', '周二', '周三', '周四']}
          axisLabels={['上午', '午间', '下午', '晚间']}
          showLegend
          values={[
            0, 1, 2, 3, 4, 3, 2, 1, 2, 3, 2, 0,
            1, 2, 3, 4, 4, 3, 2, 2, 3, 4, 1, 1,
            0, 1, 3, 4, 3, 2, 1, 2, 4, 3, 2, 0,
            1, 2, 2, 3, 4, 4, 3, 2, 3, 2, 1, 0,
          ]}
        />
      ),
      code: `import { HeatmapChart } from '@/components/ui/heatmap-chart'

export function Example() {
  return (
    <HeatmapChart
      rows={4}
      columns={12}
      tone="ink"
      rowLabels={['周一', '周二', '周三', '周四']}
      showLegend
      values={[0, 1, 2, 3, 4, 3, 2, 1, 2, 3, 2, 0]}
    />
  )
}`,
    },
  ],
}

export default demo
