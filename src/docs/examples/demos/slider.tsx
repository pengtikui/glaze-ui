import * as React from 'react'
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderMark,
  SliderMarks,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@/components/ui/slider'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const EFFORT_MARKS = [
  { value: 0, label: '快速' },
  { value: 1, label: '均衡' },
  { value: 2, label: '深度' },
  { value: 3, label: '极限' },
] as const

function SliderMarksDemo() {
  const [level, setLevel] = React.useState(1)
  return (
    <div className="w-full max-w-sm">
      <Slider
        value={level}
        onValueChange={(v) => setLevel(typeof v === 'number' ? v : (v[0] ?? 1))}
        min={0}
        max={3}
        step={1}
      >
        <div className="flex items-center justify-between">
          <SliderLabel>推理强度</SliderLabel>
          <span className="font-glaze-mono text-sm font-medium text-glaze-n900">
            {EFFORT_MARKS[level]?.label}
          </span>
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb />
          </SliderTrack>
        </SliderControl>
        <SliderMarks>
          {EFFORT_MARKS.map((mark) => (
            <SliderMark
              key={mark.value}
              active={level === mark.value}
              onClick={() => setLevel(mark.value)}
            >
              {mark.label}
            </SliderMark>
          ))}
        </SliderMarks>
      </Slider>
    </div>
  )
}

function SliderHeroDemo() {
  const [val, setVal] = React.useState(68)
  const [range, setRange] = React.useState<[number, number]>([25, 78])
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Slider value={val} onValueChange={(v) => setVal(Number(v))}>
        <div className="flex items-center justify-between">
          <SliderLabel>亮度</SliderLabel>
          <SliderValue>{([value]) => `${value}%`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
      <Slider
        value={range}
        onValueChange={(v) => Array.isArray(v) && setRange([v[0], v[1]])}
      >
        <div className="flex items-center justify-between">
          <SliderLabel>告警阈值</SliderLabel>
          <SliderValue>{(values) => values.map((v) => `${v}%`).join(' – ')}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
    </div>
  )
}

function SliderInteractiveRadiusDemo() {
  const [radius, setRadius] = React.useState(24)
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-5">
      <div
        className="flex h-20 w-full items-center justify-center bg-glaze-accent-100 font-glaze-display text-base font-semibold text-glaze-accent-900 transition-[border-radius] duration-150"
        style={{ borderRadius: radius }}
      >
        {radius}px
      </div>
      <Slider
        value={radius}
        onValueChange={(v) => setRadius(Number(v))}
        min={4}
        max={36}
        step={2}
      >
        <div className="flex items-center justify-between">
          <SliderLabel>圆角</SliderLabel>
          <SliderValue>{([value]) => `${value}px`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <SliderHeroDemo />,
    code: `import * as React from 'react'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  const [val, setVal] = React.useState(68)
  const [range, setRange] = React.useState<[number, number]>([25, 78])
  return (
    <div className="flex flex-col gap-5">
      <Slider value={val} onValueChange={(v) => setVal(Number(v))}>
        <div className="flex items-center justify-between">
          <SliderLabel>亮度</SliderLabel>
          <SliderValue>{([value]) => \`\${value}%\`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
      <Slider value={range} onValueChange={(v) => Array.isArray(v) && setRange([v[0], v[1]])}>
        <div className="flex items-center justify-between">
          <SliderLabel>告警阈值</SliderLabel>
          <SliderValue>{(values) => values.map((v) => \`\${v}%\`).join(' – ')}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'live-preview',
      title: '联动预览',
      render: () => <SliderInteractiveRadiusDemo />,
      code: `import * as React from 'react'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  const [radius, setRadius] = React.useState(24)
  return (
    <Slider
      value={radius}
      onValueChange={(v) => setRadius(Number(v))}
      min={4}
      max={36}
      step={2}
    >
      <div className="flex items-center justify-between">
        <SliderLabel>圆角</SliderLabel>
        <SliderValue>{([value]) => \`\${value}px\`}</SliderValue>
      </div>
      <SliderControl />
    </Slider>
  )
}`,
    },
    {
      id: 'hues-and-disabled',
      title: '颜色与禁用',
      render: () => (
        <div className="flex w-full max-w-sm flex-col gap-4">
          <Slider defaultValue={82} hue="mint">
            <div className="flex items-center justify-between">
              <SliderLabel>音量</SliderLabel>
              <SliderValue>{([value]) => `${value}%`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
          <Slider defaultValue={54} hue="coral">
            <SliderLabel>对比度</SliderLabel>
            <SliderControl />
          </Slider>
          <Slider defaultValue={40} hue="ink" disabled>
            <div className="flex items-center justify-between">
              <SliderLabel>配额上限</SliderLabel>
              <SliderValue>{([value]) => `${value}%`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
        </div>
      ),
      code: `import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Slider defaultValue={82} hue="mint">
        <div className="flex items-center justify-between">
          <SliderLabel>音量</SliderLabel>
          <SliderValue>{([value]) => \`\${value}%\`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
      <Slider defaultValue={54} hue="coral">
        <SliderLabel>对比度</SliderLabel>
        <SliderControl />
      </Slider>
      <Slider defaultValue={40} disabled>
        <SliderLabel>配额上限</SliderLabel>
        <SliderControl />
      </Slider>
    </div>
  )
}`,
    },
    {
      id: 'custom-parts',
      title: '自定义轨道与拇指',
      description: '给 SliderControl 传 children，各部件用 className 改样式。',
      minHeight: 150,
      render: () => (
        <Slider defaultValue={[20, 65]} className="max-w-sm">
          <div className="flex items-center justify-between">
            <SliderLabel>价格区间</SliderLabel>
            <SliderValue>{(values) => values.map((v) => `¥${v}`).join(' – ')}</SliderValue>
          </div>
          <SliderControl className="h-8">
            <SliderTrack className="h-3">
              <SliderIndicator />
              <SliderThumb index={0} className="h-6 w-6 bg-glaze-n0 border-glaze-accent-500" />
              <SliderThumb index={1} className="h-6 w-6 bg-glaze-n0 border-glaze-accent-500" />
            </SliderTrack>
          </SliderControl>
        </Slider>
      ),
      code: `import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@/components/ui/slider'

export function Example() {
  return (
    <Slider defaultValue={[20, 65]}>
      <div className="flex items-center justify-between">
        <SliderLabel>价格区间</SliderLabel>
        <SliderValue>{(values) => values.map((v) => \`¥\${v}\`).join(' – ')}</SliderValue>
      </div>
      <SliderControl className="h-8">
        <SliderTrack className="h-3">
          <SliderIndicator />
          <SliderThumb index={0} className="h-6 w-6 bg-glaze-n0 border-glaze-accent-500" />
          <SliderThumb index={1} className="h-6 w-6 bg-glaze-n0 border-glaze-accent-500" />
        </SliderTrack>
      </SliderControl>
    </Slider>
  )
}`,
    },
    {
      id: 'slider-marks',
      title: '档位刻度',
      description: 'SliderMarks 与 SliderMark 在轨道下方放离散档位，点击直接切换。',
      minHeight: 160,
      render: () => <SliderMarksDemo />,
      code: `import * as React from 'react'
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderMark,
  SliderMarks,
  SliderThumb,
  SliderTrack,
} from '@/components/ui/slider'

const MARKS = ['快速', '均衡', '深度', '极限']

export function Example() {
  const [level, setLevel] = React.useState(1)
  return (
    <Slider value={level} onValueChange={(v) => setLevel(Number(v))} min={0} max={3} step={1}>
      <SliderLabel>推理强度</SliderLabel>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb />
        </SliderTrack>
      </SliderControl>
      <SliderMarks>
        {MARKS.map((label, i) => (
          <SliderMark key={label} active={level === i} onClick={() => setLevel(i)}>
            {label}
          </SliderMark>
        ))}
      </SliderMarks>
    </Slider>
  )
}`,
    },
  ],
}

export default demo
