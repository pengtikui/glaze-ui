import * as React from 'react'
import { CornersOut, Cube, Drop } from '@phosphor-icons/react'
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerHue,
  ColorPickerInput,
  ColorPickerPanel,
  ColorPickerSwatches,
  ColorPickerTrigger,
} from '@/components/ui/color-picker'
import { Field, FieldLabel } from '@/components/ui/field'
import {
  ScrubSlider,
  ScrubSliderGroup,
  ScrubSliderInput,
  ScrubSliderLabel,
  ScrubSliderTicks,
  ScrubSliderValue,
} from '@/components/ui/scrub-slider'
import { StatusPill } from '@/components/ui/status-pill'
import { getContrastRatio } from '@/lib/color'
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
            <CornersOut size={14} />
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
            <Cube size={14} />
            旋转
          </ScrubSliderLabel>
          <ScrubSliderInput />
        </ScrubSlider>
        <ScrubSlider value={opacity} onValueChange={setOpacity} min={0} max={1} step={0.01} format={{ style: 'percent' }}>
          <ScrubSliderLabel>
            <Drop size={14} />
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

function ColorPickerHeroDemo() {
  const [color, setColor] = React.useState('#7E84EB')

  return (
    <ColorPicker value={color} onValueChange={setColor}>
      <ColorPickerPanel className="w-72" />
    </ColorPicker>
  )
}

function ColorPickerPopoverDemo() {
  return (
    <Field className="max-w-44">
      <FieldLabel>品牌色</FieldLabel>
      <ColorPicker name="brand" defaultValue="#04A69D">
        <ColorPickerTrigger />
        <ColorPickerContent>
          <ColorPickerArea />
          <ColorPickerHue />
          <ColorPickerInput />
          <ColorPickerSwatches />
        </ColorPickerContent>
      </ColorPicker>
    </Field>
  )
}

function ColorPickerAlphaDemo() {
  const [color, setColor] = React.useState('rgb(212 113 82 / 0.6)')

  return (
    <div className="flex w-72 flex-col gap-3">
      <ColorPicker alpha format="rgb" value={color} onValueChange={setColor}>
        <ColorPickerPanel />
      </ColorPicker>
      <code className="font-glaze-mono text-xs text-glaze-n600">{color}</code>
    </div>
  )
}

function ColorPickerContrastDemo() {
  const [text, setText] = React.useState('#FFFFFF')
  const [background, setBackground] = React.useState('#4949A1')
  const ratio = getContrastRatio(text, background)

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <div
        className="flex w-full items-center justify-between rounded-inner px-5 py-4 text-base font-medium"
        style={{ color: text, backgroundColor: background }}
      >
        立即预订
        <StatusPill status={ratio >= 4.5 ? 'normal' : 'warning'} size="sm">
          {ratio.toFixed(1)}
        </StatusPill>
      </div>
      <div className="flex gap-2">
        <ColorPicker value={text} onValueChange={setText}>
          <ColorPickerTrigger aria-label="文字颜色" />
          <ColorPickerContent />
        </ColorPicker>
        <ColorPicker value={background} onValueChange={setBackground}>
          <ColorPickerTrigger aria-label="底色" />
          <ColorPickerContent align="end" />
        </ColorPicker>
      </div>
    </div>
  )
}

export const PICKERS_DEMOS: Record<string, ComponentDemoGroup> = {
  'scrub-slider': {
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
import { CornersOut, Cube, Drop } from '@phosphor-icons/react'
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
            <CornersOut size={14} />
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
            <Cube size={14} />
            旋转
          </ScrubSliderLabel>
          <ScrubSliderInput />
        </ScrubSlider>
        <ScrubSlider value={opacity} onValueChange={setOpacity} min={0} max={1} step={0.01} format={{ style: 'percent' }}>
          <ScrubSliderLabel>
            <Drop size={14} />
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
  },
  'color-picker': {
    hero: {
      minHeight: 420,
      render: () => <ColorPickerHeroDemo />,
      code: `import * as React from 'react'
import { ColorPicker, ColorPickerPanel } from '@/components/ui/color-picker'

export function Example() {
  const [color, setColor] = React.useState('#7E84EB')

  return (
    <ColorPicker value={color} onValueChange={setColor}>
      <ColorPickerPanel className="w-72" />
    </ColorPicker>
  )
}`,
    },
    examples: [
      {
        id: 'popover',
        title: '点击打开',
        description: '换成 ColorPickerTrigger 和 ColorPickerContent，操作项放在弹层里。',
        minHeight: 160,
        render: () => <ColorPickerPopoverDemo />,
        code: `import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerContent,
  ColorPickerHue,
  ColorPickerInput,
  ColorPickerSwatches,
  ColorPickerTrigger,
} from '@/components/ui/color-picker'
import { Field, FieldLabel } from '@/components/ui/field'

export function Example() {
  return (
    <Field className="max-w-44">
      <FieldLabel>品牌色</FieldLabel>
      <ColorPicker name="brand" defaultValue="#04A69D">
        <ColorPickerTrigger />
        <ColorPickerContent>
          <ColorPickerArea />
          <ColorPickerHue />
          <ColorPickerInput />
          <ColorPickerSwatches />
        </ColorPickerContent>
      </ColorPicker>
    </Field>
  )
}`,
      },
      {
        id: 'alpha',
        title: '透明度',
        description: '加上 alpha 可以选半透明颜色，format 决定值的写法。',
        minHeight: 440,
        render: () => <ColorPickerAlphaDemo />,
        code: `import * as React from 'react'
import { ColorPicker, ColorPickerPanel } from '@/components/ui/color-picker'

export function Example() {
  const [color, setColor] = React.useState('rgb(212 113 82 / 0.6)')

  return (
    <div className="flex w-72 flex-col gap-3">
      <ColorPicker alpha format="rgb" value={color} onValueChange={setColor}>
        <ColorPickerPanel />
      </ColorPicker>
      <code className="font-glaze-mono text-xs text-glaze-n600">{color}</code>
    </div>
  )
}`,
      },
      {
        id: 'contrast',
        title: '检查对比度',
        description: 'getContrastRatio 算出文字和底色的对比度，正文不低于 4.5。',
        minHeight: 180,
        render: () => <ColorPickerContrastDemo />,
        code: `import * as React from 'react'
import { ColorPicker, ColorPickerContent, ColorPickerTrigger } from '@/components/ui/color-picker'
import { StatusPill } from '@/components/ui/status-pill'
import { getContrastRatio } from '@/lib/color'

export function Example() {
  const [text, setText] = React.useState('#FFFFFF')
  const [background, setBackground] = React.useState('#4949A1')
  const ratio = getContrastRatio(text, background)

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <div
        className="flex w-full items-center justify-between rounded-inner px-5 py-4 text-base font-medium"
        style={{ color: text, backgroundColor: background }}
      >
        立即预订
        <StatusPill status={ratio >= 4.5 ? 'normal' : 'warning'} size="sm">
          {ratio.toFixed(1)}
        </StatusPill>
      </div>
      <div className="flex gap-2">
        <ColorPicker value={text} onValueChange={setText}>
          <ColorPickerTrigger aria-label="文字颜色" />
          <ColorPickerContent />
        </ColorPicker>
        <ColorPicker value={background} onValueChange={setBackground}>
          <ColorPickerTrigger aria-label="底色" />
          <ColorPickerContent align="end" />
        </ColorPicker>
      </div>
    </div>
  )
}`,
      },
    ],
  },
}
