import * as React from 'react'
import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function MeterInteractiveDemo() {
  const [load, setLoad] = React.useState(62)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Meter value={load}>
        <MeterLabel>内存占用</MeterLabel>
        <MeterValue>{`${load}%`}</MeterValue>
      </Meter>
      <Slider
        value={load}
        onValueChange={(v) => setLoad(Number(v))}
        min={0}
        max={100}
      >
        <div className="flex items-center justify-between">
          <SliderLabel>模拟负载</SliderLabel>
          <SliderValue>{([value]) => `${value}%`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex w-full max-w-md flex-col gap-4">
        <Meter value={42}>
          <MeterLabel>正常负载</MeterLabel>
          <MeterValue>42%</MeterValue>
        </Meter>
        <Meter value={78}>
          <MeterLabel>警戒水位</MeterLabel>
          <MeterValue>78%</MeterValue>
        </Meter>
        <Meter value={94}>
          <MeterLabel>临界告警</MeterLabel>
          <MeterValue>94%</MeterValue>
        </Meter>
      </div>
    ),
    code: `import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Meter value={42}>
        <MeterLabel>正常负载</MeterLabel>
        <MeterValue>42%</MeterValue>
      </Meter>
      <Meter value={78}>
        <MeterLabel>警戒水位</MeterLabel>
        <MeterValue>78%</MeterValue>
      </Meter>
      <Meter value={94}>
        <MeterLabel>临界告警</MeterLabel>
        <MeterValue>94%</MeterValue>
      </Meter>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'interactive-threshold',
      title: '阈值变色',
      description: '默认 hue="auto"，颜色随数值变化。',
      render: () => <MeterInteractiveDemo />,
      code: `import * as React from 'react'
import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  const [load, setLoad] = React.useState(62)
  return (
    <div className="flex flex-col gap-4">
      <Meter value={load}>
        <MeterLabel>内存占用</MeterLabel>
        <MeterValue>{\`\${load}%\`}</MeterValue>
      </Meter>
      <Slider value={load} onValueChange={(v) => setLoad(Number(v))}>
        <div className="flex items-center justify-between">
          <SliderLabel>模拟负载</SliderLabel>
          <SliderValue>{([value]) => \`\${value}%\`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
    </div>
  )
}`,
    },
    {
      id: 'custom-range-and-hue',
      title: '范围与颜色',
      render: () => (
        <div className="flex w-full max-w-md flex-col gap-4">
          <Meter value={680} min={0} max={1024} hue="accent">
            <MeterLabel>对象存储配额</MeterLabel>
            <MeterValue>680 / 1,024 GB</MeterValue>
          </Meter>
          <Meter value={36} min={0} max={64} hue="aqua">
            <MeterLabel>活跃线程</MeterLabel>
            <MeterValue>36 / 64</MeterValue>
          </Meter>
        </div>
      ),
      code: `import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Meter value={680} min={0} max={1024} hue="accent">
        <MeterLabel>对象存储配额</MeterLabel>
        <MeterValue>680 / 1,024 GB</MeterValue>
      </Meter>
      <Meter value={36} min={0} max={64} hue="aqua">
        <MeterLabel>活跃线程</MeterLabel>
        <MeterValue>36 / 64</MeterValue>
      </Meter>
    </div>
  )
}`,
    },
    {
      id: 'auto-value-and-min',
      title: '自动百分比与非零下限',
      description: 'MeterValue 不传 children 时自动格式化百分比，也可传函数；min 支持设置非零下限。',
      render: () => (
        <div className="flex w-full max-w-md flex-col gap-4">
          <Meter value={58}>
            <MeterLabel>磁盘 IOPS 利用率</MeterLabel>
            <MeterValue />
          </Meter>
          <Meter value={74} min={30} max={95}>
            <MeterLabel>GPU 核心温度</MeterLabel>
            <MeterValue>{(_formatted, v) => `${v}°C（30–95°C）`}</MeterValue>
          </Meter>
        </div>
      ),
      code: `import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Meter value={58}>
        <MeterLabel>磁盘 IOPS 利用率</MeterLabel>
        <MeterValue />
      </Meter>
      <Meter value={74} min={30} max={95}>
        <MeterLabel>GPU 核心温度</MeterLabel>
        <MeterValue>{(_formatted, v) => \`\${v}°C（30–95°C）\`}</MeterValue>
      </Meter>
    </div>
  )
}`,
    },
  ],
}

export default demo
