import * as React from 'react'
import { SunburstChart, type SunburstNode } from '@/components/ui/sunburst-chart'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const EXPENSE_RINGS = [
  {
    name: '居住',
    children: [
      { name: '房租', value: 4200 },
      { name: '水电', value: 460 },
      { name: '物业', value: 320 },
    ],
  },
  {
    name: '餐饮',
    children: [
      { name: '买菜', value: 1500 },
      { name: '外卖', value: 980 },
    ],
  },
  {
    name: '出行',
    children: [
      { name: '地铁', value: 360 },
      { name: '打车', value: 520 },
    ],
  },
  {
    name: '娱乐',
    children: [
      { name: '电影', value: 240 },
      { name: '健身', value: 600 },
    ],
  },
]

const sunburstTotal = (node: SunburstNode): number =>
  node.children?.reduce((sum, child) => sum + sunburstTotal(child), 0) ?? node.value ?? 0

function SelectableSunburstDemo() {
  const [node, setNode] = React.useState<SunburstNode>(EXPENSE_RINGS[0]!)
  return (
    <SunburstChart
      data={EXPENSE_RINGS}
      centerValue={`¥${sunburstTotal(node).toLocaleString('en-US')}`}
      centerLabel={node.name}
      onNodeClick={setNode}
    />
  )
}

const EXPENSE_RINGS_CODE = `const data: SunburstNode[] = [
  {
    name: '居住',
    children: [
      { name: '房租', value: 4200 },
      { name: '水电', value: 460 },
      { name: '物业', value: 320 },
    ],
  },
  {
    name: '餐饮',
    children: [
      { name: '买菜', value: 1500 },
      { name: '外卖', value: 980 },
    ],
  },
  {
    name: '出行',
    children: [
      { name: '地铁', value: 360 },
      { name: '打车', value: 520 },
    ],
  },
  {
    name: '娱乐',
    children: [
      { name: '电影', value: 240 },
      { name: '健身', value: 600 },
    ],
  },
]`

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    render: () => (
      <SunburstChart
        data={EXPENSE_RINGS}
        centerValue="¥9,180"
        centerLabel="本月支出"
        valueFormatter={(v) => `¥${Number(v).toLocaleString('en-US')}`}
      />
    ),
    code: `import { SunburstChart, type SunburstNode } from '@/components/ui/sunburst-chart'

${EXPENSE_RINGS_CODE}

export function Example() {
  return (
    <SunburstChart
      data={data}
      centerValue="¥9,180"
      centerLabel="本月支出"
      valueFormatter={(v) => \`¥\${Number(v).toLocaleString('en-US')}\`}
    />
  )
}`,
  },
  examples: [
    {
      id: 'three-levels',
      title: '三层结构',
      description: 'hue 设在哪一层，下面几层就沿用它的色系。',
      align: 'start',
      render: () => (
        <SunburstChart
          className="h-88"
          innerRadius={34}
          data={[
            {
              name: '东区',
              hue: 'accent',
              children: [
                { name: '上海', children: [{ name: '徐汇', value: 42 }, { name: '浦东', value: 58 }] },
                { name: '杭州', children: [{ name: '西湖', value: 36 }, { name: '滨江', value: 28 }] },
              ],
            },
            {
              name: '南区',
              hue: 'aqua',
              children: [
                { name: '深圳', children: [{ name: '南山', value: 46 }, { name: '福田', value: 30 }] },
                { name: '广州', value: 40 },
              ],
            },
            { name: '北区', hue: 'peach', children: [{ name: '北京', value: 62 }, { name: '天津', value: 24 }] },
          ]}
        />
      ),
      code: `import { SunburstChart } from '@/components/ui/sunburst-chart'

export function Example() {
  return (
    <SunburstChart
      className="h-88"
      innerRadius={34}
      data={[
        {
          name: '东区',
          hue: 'accent',
          children: [
            { name: '上海', children: [{ name: '徐汇', value: 42 }, { name: '浦东', value: 58 }] },
            { name: '杭州', children: [{ name: '西湖', value: 36 }, { name: '滨江', value: 28 }] },
          ],
        },
        {
          name: '南区',
          hue: 'aqua',
          children: [
            { name: '深圳', children: [{ name: '南山', value: 46 }, { name: '福田', value: 30 }] },
            { name: '广州', value: 40 },
          ],
        },
        { name: '北区', hue: 'peach', children: [{ name: '北京', value: 62 }, { name: '天津', value: 24 }] },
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
        <SunburstChart
          className="aspect-auto h-64 w-full"
          data={EXPENSE_RINGS}
          startAngle={0}
          endAngle={180}
        />
      ),
      code: `import { SunburstChart, type SunburstNode } from '@/components/ui/sunburst-chart'

${EXPENSE_RINGS_CODE}

export function Example() {
  return (
    <SunburstChart
      className="aspect-auto h-64 w-full"
      data={data}
      startAngle={0}
      endAngle={180}
    />
  )
}`,
    },
    {
      id: 'dark-sunburst',
      title: '深色背景',
      align: 'start',
      surface: 'dark',
      render: () => (
        <SunburstChart tone="ink" data={EXPENSE_RINGS} centerLabel="支出" />
      ),
      code: `import { SunburstChart, type SunburstNode } from '@/components/ui/sunburst-chart'

${EXPENSE_RINGS_CODE}

export function Example() {
  return (
    <SunburstChart tone="ink" data={data} centerLabel="支出" />
  )
}`,
    },
    {
      id: 'selectable',
      title: '点击选中',
      description: 'onNodeClick 返回点中的扇区。',
      align: 'start',
      render: () => <SelectableSunburstDemo />,
      code: `import * as React from 'react'
import { SunburstChart, type SunburstNode } from '@/components/ui/sunburst-chart'

${EXPENSE_RINGS_CODE}

const total = (node: SunburstNode): number =>
  node.children?.reduce((sum, child) => sum + total(child), 0) ?? node.value ?? 0

export function Example() {
  const [node, setNode] = React.useState<SunburstNode>(data[0]!)
  return (
    <SunburstChart
      data={data}
      centerValue={\`¥\${total(node).toLocaleString('en-US')}\`}
      centerLabel={node.name}
      onNodeClick={setNode}
    />
  )
}`,
    },
  ],
}

export default demo
