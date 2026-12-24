import * as React from 'react'
import { PieChart } from '@/components/ui/pie-chart'
import {
  PIE_DATA,
  PIE_DATA_CODE,
} from './shared-charts'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function SelectableDonut() {
  const [active, setActive] = React.useState(1)
  const item = PIE_DATA[active]!
  return (
    <PieChart
      data={PIE_DATA}
      activeIndex={active}
      onSliceClick={(_, index) => setActive(index)}
      centerValue={item.value}
      centerLabel={item.name}
    />
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2">
        <PieChart className="h-52.5" centerValue="1,120万" centerLabel="总营收" data={PIE_DATA} />
        <PieChart className="h-52.5" variant="pie" data={PIE_DATA} />
      </div>
    ),
    code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      centerValue="1,120万"
      centerLabel="总营收"
      data={[
        { name: '企业订阅', value: 540, color: 'var(--glaze-accent-700)' },
        { name: '自助版', value: 280, color: 'var(--glaze-accent-500)' },
      ]}
    />
  )
}`,
  },
  examples: [
    {
      id: 'legend-and-format',
      title: '图例与数值格式',
      align: 'start',
      render: () => (
        <PieChart
          className="h-65"
          centerValue="100%"
          centerLabel="资源分配"
          paddingAngle={4}
          cornerRadius={8}
          showLegend
          valueFormatter={(v) => `¥${v} 万`}
          data={PIE_DATA}
        />
      ),
      code: `import { PieChart } from '@/components/ui/pie-chart'

${PIE_DATA_CODE}

export function Example() {
  return (
    <PieChart
      centerValue="100%"
      centerLabel="资源分配"
      paddingAngle={4}
      cornerRadius={8}
      showLegend
      valueFormatter={(v) => \`¥\${v} 万\`}
      data={data}
    />
  )
}`,
    },
    {
      id: 'dark-donut',
      title: '深色背景',
      align: 'start',
      surface: 'dark',
      render: () => (
        <PieChart
          className="h-60"
          tone="ink"
          centerValue="1,120万"
          centerLabel="年度 ARR"
          showLegend
          data={PIE_DATA}
        />
      ),
      code: `import { PieChart } from '@/components/ui/pie-chart'

${PIE_DATA_CODE}

export function Example() {
  return <PieChart tone="ink" centerValue="1,120万" centerLabel="年度 ARR" showLegend data={data} />
}`,
    },
    {
      id: 'ring-thickness',
      title: '细环比例与自动配色',
      description: '调整 innerRadius 与 outerRadius 控制环宽；数据项不传 hue 时按内置分类色板自动配色。',
      align: 'start',
      render: () => (
        <PieChart
          className="h-60"
          innerRadius="78%"
          outerRadius="92%"
          paddingAngle={2}
          centerValue="4 项"
          centerLabel="存储分布"
          showLegend
          data={[
            { name: '冷归档', value: 420 },
            { name: '热对象', value: 310 },
            { name: '数据库快照', value: 185 },
            { name: '日志索引', value: 95 },
          ]}
        />
      ),
      code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      innerRadius="78%"
      outerRadius="92%"
      paddingAngle={2}
      centerValue="4 项"
      centerLabel="存储分布"
      showLegend
      data={[
        { name: '冷归档', value: 420 },
        { name: '热对象', value: 310 },
        { name: '数据库快照', value: 185 },
        { name: '日志索引', value: 95 },
      ]}
    />
  )
}`,
    },
    {
      id: 'outside-labels',
      title: '外侧标签',
      align: 'start',
      render: () => (
        <PieChart className="h-64" data={PIE_DATA} variant="pie" labels="outside" />
      ),
      code: `import { PieChart } from '@/components/ui/pie-chart'

${PIE_DATA_CODE}

export function Example() {
  return (
    <PieChart className="h-64" data={data} variant="pie" labels="outside" />
  )
}`,
    },
    {
      id: 'inside-labels',
      title: '内侧占比',
      description: '小于 6% 的扇区不显示文字。',
      align: 'start',
      render: () => (
        <PieChart
          data={[
            { name: '微信', value: 46, hue: 'mint' },
            { name: '支付宝', value: 34, hue: 'sky' },
            { name: '银行卡', value: 15, hue: 'accent' },
            { name: '其他', value: 5, hue: 'rose' },
          ]}
          labels="inside"
          showLegend
        />
      ),
      code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      data={[
        { name: '微信', value: 46, hue: 'mint' },
        { name: '支付宝', value: 34, hue: 'sky' },
        { name: '银行卡', value: 15, hue: 'accent' },
        { name: '其他', value: 5, hue: 'rose' },
      ]}
      labels="inside"
      showLegend
    />
  )
}`,
    },
    {
      id: 'two-rings',
      title: '双层环形',
      description: 'outerData 画第二圈，常用来拆分内圈的每一项。',
      align: 'start',
      render: () => (
        <PieChart
          className="h-64"
          data={[
            { name: '国内', value: 640, hue: 'accent' },
            { name: '海外', value: 360, hue: 'aqua' },
          ]}
          outerData={[
            { name: '华东', value: 310, hue: 'accent' },
            { name: '华南', value: 200, hue: 'accent' },
            { name: '其他地区', value: 130, hue: 'accent' },
            { name: '东南亚', value: 220, hue: 'aqua' },
            { name: '欧美', value: 140, hue: 'aqua' },
          ]}
        />
      ),
      code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      className="h-64"
      data={[
        { name: '国内', value: 640, hue: 'accent' },
        { name: '海外', value: 360, hue: 'aqua' },
      ]}
      outerData={[
        { name: '华东', value: 310, hue: 'accent' },
        { name: '华南', value: 200, hue: 'accent' },
        { name: '其他地区', value: 130, hue: 'accent' },
        { name: '东南亚', value: 220, hue: 'aqua' },
        { name: '欧美', value: 140, hue: 'aqua' },
      ]}
    />
  )
}`,
    },
    {
      id: 'half-circle',
      title: '半圆',
      align: 'start',
      render: () => (
        <PieChart
          className="h-44"
          data={PIE_DATA}
          startAngle={180}
          endAngle={0}
          centerValue="1,120"
          centerLabel="总营收（万）"
        />
      ),
      code: `import { PieChart } from '@/components/ui/pie-chart'

${PIE_DATA_CODE}

export function Example() {
  return (
    <PieChart
      className="h-44"
      data={data}
      startAngle={180}
      endAngle={0}
      centerValue="1,120"
      centerLabel="总营收（万）"
    />
  )
}`,
    },
    {
      id: 'selectable',
      title: '点击选中',
      description: 'activeIndex 放大选中的扇区。',
      align: 'start',
      render: () => (
        <SelectableDonut />
      ),
      code: `import * as React from 'react'
import { PieChart } from '@/components/ui/pie-chart'

${PIE_DATA_CODE}

export function Example() {
  const [active, setActive] = React.useState(1)
  return (
    <PieChart
      data={data}
      activeIndex={active}
      onSliceClick={(_, index) => setActive(index)}
      centerValue={data[active].value}
      centerLabel={data[active].name}
    />
  )
}`,
    },
    {
      id: 'patterns',
      title: '图案填充与最小扇区',
      description: 'minAngle 让占比很小的扇区也看得见。',
      align: 'start',
      render: () => (
        <PieChart
          data={[
            { name: '国内门店', value: 640, hue: 'accent', pattern: 'diagonal' },
            { name: '电商平台', value: 420, hue: 'aqua', pattern: 'dots' },
            { name: '海外门店', value: 160, hue: 'peach', pattern: 'crosshatch' },
            { name: '员工内购', value: 6, hue: 'coral' },
          ]}
          variant="pie"
          minAngle={6}
          showLegend
        />
      ),
      code: `import { PieChart } from '@/components/ui/pie-chart'

export function Example() {
  return (
    <PieChart
      data={[
        { name: '国内门店', value: 640, hue: 'accent', pattern: 'diagonal' },
        { name: '电商平台', value: 420, hue: 'aqua', pattern: 'dots' },
        { name: '海外门店', value: 160, hue: 'peach', pattern: 'crosshatch' },
        { name: '员工内购', value: 6, hue: 'coral' },
      ]}
      variant="pie"
      minAngle={6}
      showLegend
    />
  )
}`,
    },
  ],
}

export default demo
