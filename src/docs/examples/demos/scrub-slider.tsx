import * as React from 'react'
import { CornersOutIcon, CubeIcon, DropIcon } from '@phosphor-icons/react'
import {
  ScrubSlider,
  ScrubSliderGroup,
  ScrubSliderInput,
  ScrubSliderLabel,
  ScrubSliderTicks,
  ScrubSliderValue,
} from '@/components/ui/scrub-slider'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ScrubSliderHeroDemo() {
  return (
    <ScrubSliderGroup className="max-w-xs">
      <ScrubSlider defaultValue={0.7} min={0} max={2} step={0.1}>
        <ScrubSliderLabel>随机性</ScrubSliderLabel>
        <ScrubSliderInput />
      </ScrubSlider>
      <ScrubSlider defaultValue={0.95} min={0} max={1} step={0.05} format={{ style: 'percent' }}>
        <ScrubSliderLabel>采样范围</ScrubSliderLabel>
        <ScrubSliderInput />
      </ScrubSlider>
      <ScrubSlider defaultValue={2048} min={256} max={8192} step={256}>
        <ScrubSliderLabel>最长回复</ScrubSliderLabel>
        <ScrubSliderInput />
      </ScrubSlider>
    </ScrubSliderGroup>
  )
}

function ScrubSliderPreviewDemo() {
  const [radius, setRadius] = React.useState(24)
  const [rotation, setRotation] = React.useState(-6)
  const [opacity, setOpacity] = React.useState(0.9)

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-6">
      <div
        className="size-32 bg-glaze-aqua-300"
        style={{ borderRadius: radius, rotate: `${rotation}deg`, opacity }}
      />
      <ScrubSliderGroup hue="aqua" size="sm">
        <ScrubSlider value={radius} onValueChange={setRadius} min={0} max={64}>
          <ScrubSliderLabel>
            <CornersOutIcon size={14} />
            圆角
          </ScrubSliderLabel>
          <ScrubSliderInput />
        </ScrubSlider>
        <ScrubSlider
          value={rotation}
          onValueChange={setRotation}
          min={-45}
          max={45}
          format={{ style: 'unit', unit: 'degree' }}
        >
          <ScrubSliderLabel>
            <CubeIcon size={14} />
            旋转
          </ScrubSliderLabel>
          <ScrubSliderInput />
        </ScrubSlider>
        <ScrubSlider value={opacity} onValueChange={setOpacity} min={0} max={1} step={0.01} format={{ style: 'percent' }}>
          <ScrubSliderLabel>
            <DropIcon size={14} />
            不透明度
          </ScrubSliderLabel>
          <ScrubSliderInput />
        </ScrubSlider>
      </ScrubSliderGroup>
    </div>
  )
}

function ScrubSliderTicksDemo() {
  return (
    <ScrubSlider
      defaultValue={45}
      min={0}
      max={120}
      step={15}
      locale="zh-CN"
      format={{ style: 'unit', unit: 'minute', unitDisplay: 'long' }}
      className="max-w-xs"
    >
      <ScrubSliderLabel>专注时长</ScrubSliderLabel>
      <ScrubSliderInput />
      <ScrubSliderTicks count={8} />
    </ScrubSlider>
  )
}

function ScrubSliderDisabledDemo() {
  return (
    <ScrubSlider disabled defaultValue={60} className="max-w-xs">
      <ScrubSliderLabel>音量</ScrubSliderLabel>
      <ScrubSliderValue />
    </ScrubSlider>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    minHeight: 240,
    render: () => <ScrubSliderHeroDemo />,
    code: `import {
  ScrubSlider,
  ScrubSliderGroup,
  ScrubSliderInput,
  ScrubSliderLabel,
} from '@/components/ui/scrub-slider'

export function Example() {
  return (
    <ScrubSliderGroup className="max-w-xs">
      <ScrubSlider defaultValue={0.7} min={0} max={2} step={0.1}>
        <ScrubSliderLabel>随机性</ScrubSliderLabel>
        <ScrubSliderInput />
      </ScrubSlider>
      <ScrubSlider defaultValue={0.95} min={0} max={1} step={0.05} format={{ style: 'percent' }}>
        <ScrubSliderLabel>采样范围</ScrubSliderLabel>
        <ScrubSliderInput />
      </ScrubSlider>
      <ScrubSlider defaultValue={2048} min={256} max={8192} step={256}>
        <ScrubSliderLabel>最长回复</ScrubSliderLabel>
        <ScrubSliderInput />
      </ScrubSlider>
    </ScrubSliderGroup>
  )
}`,
  },
  examples: [
    {
      id: 'preview',
      title: '边拖边看',
      minHeight: 340,
      render: () => <ScrubSliderPreviewDemo />,
      code: `import * as React from 'react'
import { CornersOutIcon, CubeIcon, DropIcon } from '@phosphor-icons/react'
import { ScrubSlider, ScrubSliderGroup, ScrubSliderInput, ScrubSliderLabel } from '@/components/ui/scrub-slider'

export function Example() {
  const [radius, setRadius] = React.useState(24)
  const [rotation, setRotation] = React.useState(-6)
  const [opacity, setOpacity] = React.useState(0.9)

  return (
    <div className="flex w-full max-w-xs flex-col items-center gap-6">
      <div
        className="size-32 bg-glaze-aqua-300"
        style={{ borderRadius: radius, rotate: \`\${rotation}deg\`, opacity }}
      />
      <ScrubSliderGroup hue="aqua" size="sm">
        <ScrubSlider value={radius} onValueChange={setRadius} min={0} max={64}>
          <ScrubSliderLabel>
            <CornersOutIcon size={14} />
            圆角
          </ScrubSliderLabel>
          <ScrubSliderInput />
        </ScrubSlider>
        <ScrubSlider
          value={rotation}
          onValueChange={setRotation}
          min={-45}
          max={45}
          format={{ style: 'unit', unit: 'degree' }}
        >
          <ScrubSliderLabel>
            <CubeIcon size={14} />
            旋转
          </ScrubSliderLabel>
          <ScrubSliderInput />
        </ScrubSlider>
        <ScrubSlider value={opacity} onValueChange={setOpacity} min={0} max={1} step={0.01} format={{ style: 'percent' }}>
          <ScrubSliderLabel>
            <DropIcon size={14} />
            不透明度
          </ScrubSliderLabel>
          <ScrubSliderInput />
        </ScrubSlider>
      </ScrubSliderGroup>
    </div>
  )
}`,
    },
    {
      id: 'ticks',
      title: '刻度',
      description: 'ScrubSliderTicks 在底边画等分线，这里一格是 15 分钟；单位由 format 设定。',
      minHeight: 160,
      render: () => <ScrubSliderTicksDemo />,
      code: `import { ScrubSlider, ScrubSliderInput, ScrubSliderLabel, ScrubSliderTicks } from '@/components/ui/scrub-slider'

export function Example() {
  return (
    <ScrubSlider
      defaultValue={45}
      min={0}
      max={120}
      step={15}
      locale="zh-CN"
      format={{ style: 'unit', unit: 'minute', unitDisplay: 'long' }}
      className="max-w-xs"
    >
      <ScrubSliderLabel>专注时长</ScrubSliderLabel>
      <ScrubSliderInput />
      <ScrubSliderTicks count={8} />
    </ScrubSlider>
  )
}`,
    },
    {
      id: 'disabled',
      title: '禁用',
      minHeight: 140,
      render: () => <ScrubSliderDisabledDemo />,
      code: `import { ScrubSlider, ScrubSliderLabel, ScrubSliderValue } from '@/components/ui/scrub-slider'

export function Example() {
  return (
    <ScrubSlider disabled defaultValue={60} className="max-w-xs">
      <ScrubSliderLabel>音量</ScrubSliderLabel>
      <ScrubSliderValue />
    </ScrubSlider>
  )
}`,
    },
  ],
}

export default demo
