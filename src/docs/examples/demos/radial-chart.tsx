import { GaugeChart, RadialChart } from '@/components/ui/radial-chart'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <div className="grid w-full grid-cols-1 place-items-center gap-6 sm:grid-cols-2">
        <RadialChart
          className="h-52.5"
          centerValue="86%"
          centerLabel="总达成率"
          data={[
            { name: '可用性', value: 94 },
            { name: '吞吐达成', value: 82 },
            { name: '缓存命中', value: 76 },
          ]}
        />
        <GaugeChart value={78} className="h-52.5 w-37" label="带宽利用率" />
      </div>
    ),
    code: `import { GaugeChart, RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return <GaugeChart value={78} label="带宽利用率" />
}`,
  },
  examples: [
    {
      id: 'gauge-variants',
      title: '仪表盘形态',
      description: 'variant 可选 semicircle（半圆）、ring（整圆）。',
      align: 'start',
      render: () => (
        <div className="grid w-full grid-cols-1 place-items-center gap-4 sm:grid-cols-3">
          <GaugeChart value={92} variant="ring" hue="mint" label="健康度" unit="%" subLabel="极佳" className="h-42.5 w-24" />
          <GaugeChart value={68} variant="ring" label="CPU 负载" unit="%" subLabel="平稳" className="h-42.5 w-24" />
          <GaugeChart value={88} variant="semicircle" hue="coral" label="存储水位" unit="%" subLabel="建议扩容" className="h-42.5 w-37" />
        </div>
      ),
      code: `import { GaugeChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-4">
      <GaugeChart value={92} variant="ring" hue="mint" label="健康度" unit="%" subLabel="极佳" />
      <GaugeChart value={68} variant="ring" label="CPU 负载" unit="%" />
      <GaugeChart value={88} variant="semicircle" hue="coral" label="存储水位" unit="%" />
    </div>
  )
}`,
    },
    {
      id: 'dark-radial',
      title: '深色背景',
      align: 'start',
      surface: 'dark',
      render: () => (
        <RadialChart
          tone="ink"
          centerValue="91%"
          centerLabel="季度 OKR"
          showLegend
          data={[
            { name: '营收', value: 96 },
            { name: '新客户', value: 92 },
            { name: '续约率', value: 85 },
          ]}
        />
      ),
      code: `import { RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <RadialChart
      tone="ink"
      centerValue="91%"
      centerLabel="季度 OKR"
      showLegend
      data={[
        { name: '营收', value: 96 },
        { name: '新客户', value: 92 },
      ]}
    />
  )
}`,
    },
    {
      id: 'custom-arc-and-gauge',
      title: '自定义量程、弧度与仪表盘提示',
      description: 'RadialChart 支持 startAngle / endAngle / max / barSize；GaugeChart 支持 valueText、showTooltip 与深色 tone。',
      align: 'start',
      render: () => (
        <div className="grid w-full grid-cols-1 place-items-center gap-6 sm:grid-cols-2">
          <RadialChart
            className="h-52.5"
            startAngle={225}
            endAngle={-45}
            max={500}
            barSize={10}
            centerValue="384 GB"
            centerLabel="对象存储"
            valueFormatter={(v) => `${v} / 500 GB`}
            data={[
              { name: '华东', value: 410 },
              { name: '华北', value: 360 },
              { name: '海外', value: 240 },
            ]}
          />
          <GaugeChart
            value={742}
            max={850}
            valueText="742"
            subLabel="安全评分优秀"
            label="安全合规分"
            barSize={14}
            showTooltip
            className="h-52.5 w-44"
          />
        </div>
      ),
      code: `import { GaugeChart, RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-6">
      <RadialChart
        startAngle={225}
        endAngle={-45}
        max={500}
        barSize={10}
        centerValue="384 GB"
        centerLabel="对象存储"
        valueFormatter={(v) => \`\${v} / 500 GB\`}
        data={[
          { name: '华东', value: 410 },
          { name: '华北', value: 360 },
        ]}
      />
      <GaugeChart
        value={742}
        max={850}
        valueText="742"
        subLabel="安全评分优秀"
        label="安全合规分"
        barSize={14}
        showTooltip
      />
    </div>
  )
}`,
    },
    {
      id: 'stacked',
      title: '单环堆叠',
      align: 'start',
      render: () => (
        <RadialChart
          stacked
          showLegend
          innerRadius="70%"
          barSize={18}
          centerValue="68%"
          centerLabel="已用"
          data={[
            { name: '照片', value: 34 },
            { name: '应用', value: 22, hue: 'aqua' },
            { name: '系统', value: 12, hue: 'peach' },
          ]}
        />
      ),
      code: `import { RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <RadialChart
      stacked
      showLegend
      innerRadius="70%"
      barSize={18}
      centerValue="68%"
      centerLabel="已用"
      data={[
        { name: '照片', value: 34 },
        { name: '应用', value: 22, hue: 'aqua' },
        { name: '系统', value: 12, hue: 'peach' },
      ]}
    />
  )
}`,
    },
    {
      id: 'labels',
      title: '环上名称',
      align: 'start',
      render: () => (
        <RadialChart
          className="h-64"
          showLabels
          barSize={20}
          startAngle={90}
          endAngle={-180}
          data={[
            { name: '站立', value: 62, hue: 'aqua' },
            { name: '锻炼', value: 78, hue: 'mint' },
            { name: '活动', value: 91, hue: 'coral' },
          ]}
        />
      ),
      code: `import { RadialChart } from '@/components/ui/radial-chart'

export function Example() {
  return (
    <RadialChart
      className="h-64"
      showLabels
      barSize={20}
      startAngle={90}
      endAngle={-180}
      data={[
        { name: '站立', value: 62, hue: 'aqua' },
        { name: '锻炼', value: 78, hue: 'mint' },
        { name: '活动', value: 91, hue: 'coral' },
      ]}
    />
  )
}`,
    },
  ],
}

export default demo
