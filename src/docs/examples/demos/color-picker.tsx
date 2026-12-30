import * as React from 'react'
import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerChannels,
  ColorPickerContent,
  ColorPickerEyeDropper,
  ColorPickerFormat,
  ColorPickerHue,
  ColorPickerInput,
  ColorPickerPanel,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerTrigger,
} from '@/components/ui/color-picker'
import { Field, FieldLabel } from '@/components/ui/field'
import { StatusPill } from '@/components/ui/status-pill'
import { getContrastRatio } from '@/lib/color'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ColorPickerHeroDemo() {
  const [color, setColor] = React.useState('#7C80F8')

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

function ColorPickerChannelsDemo() {
  return (
    <ColorPicker defaultFormat="rgb" defaultValue="#45994C">
      <ColorPickerPanel className="w-72">
        <ColorPickerArea />
        <div className="flex items-center gap-3">
          <ColorPickerEyeDropper />
          <ColorPickerSwatch className="size-8" />
          <ColorPickerHue />
        </div>
        <div className="flex items-start gap-1.5">
          <ColorPickerFormat formats={['rgb', 'hsl', 'oklch', 'hex']} />
          <ColorPickerChannels />
        </div>
      </ColorPickerPanel>
    </ColorPicker>
  )
}

function ColorPickerMixedInputsDemo() {
  return (
    <ColorPicker defaultValue="#7C80F8">
      <ColorPickerPanel className="w-72">
        <ColorPickerArea />
        <ColorPickerHue />
        <ColorPickerInput />
        <ColorPickerChannels format="rgb" />
      </ColorPickerPanel>
    </ColorPicker>
  )
}

function ColorPickerAlphaDemo() {
  const [color, setColor] = React.useState('rgb(212 113 82 / 0.6)')

  return (
    <div className="flex w-72 flex-col gap-3">
      <ColorPicker alpha valueFormat="rgb" value={color} onValueChange={setColor}>
        <ColorPickerPanel />
      </ColorPicker>
      <code dir="ltr" className="font-glaze-mono text-xs text-glaze-n600">{color}</code>
    </div>
  )
}

function ColorPickerContrastDemo() {
  const [text, setText] = React.useState('#FFFFFF')
  const [background, setBackground] = React.useState('#4843B2')
  const ratio = getContrastRatio(text, background)

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <div
        className="flex w-full items-center justify-between rounded-inner px-5 py-4 text-base font-medium"
        style={{ color: text, backgroundColor: background }}
      >
        预订
        <StatusPill status={ratio >= 4.5 ? 'normal' : 'warning'} size="sm">
          {ratio.toFixed(1)}
        </StatusPill>
      </div>
      <div className="flex flex-wrap gap-2">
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

const demo: ComponentDemoGroup = {
  hero: {
    minHeight: 420,
    render: () => <ColorPickerHeroDemo />,
    code: `import * as React from 'react'
import { ColorPicker, ColorPickerPanel } from '@/components/ui/color-picker'

export function Example() {
  const [color, setColor] = React.useState('#7C80F8')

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
      id: 'channels',
      title: '分开输入',
      description: 'ColorPickerChannels 按当前格式给每个数值一个输入框，defaultFormat 定最初显示的格式。',
      minHeight: 400,
      render: () => <ColorPickerChannelsDemo />,
      code: `import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerChannels,
  ColorPickerEyeDropper,
  ColorPickerFormat,
  ColorPickerHue,
  ColorPickerPanel,
  ColorPickerSwatch,
} from '@/components/ui/color-picker'

export function Example() {
  return (
    <ColorPicker defaultFormat="rgb" defaultValue="#45994C">
      <ColorPickerPanel className="w-72">
        <ColorPickerArea />
        <div className="flex items-center gap-3">
          <ColorPickerEyeDropper />
          <ColorPickerSwatch className="size-8" />
          <ColorPickerHue />
        </div>
        <div className="flex items-start gap-1.5">
          <ColorPickerFormat formats={['rgb', 'hsl', 'oklch', 'hex']} />
          <ColorPickerChannels />
        </div>
      </ColorPickerPanel>
    </ColorPicker>
  )
}`,
    },
    {
      id: 'mixed-inputs',
      title: '两种输入框一起用',
      description: 'ColorPickerInput 输入整段色值，ColorPickerChannels 加 format 固定成一种格式。',
      minHeight: 400,
      render: () => <ColorPickerMixedInputsDemo />,
      code: `import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerChannels,
  ColorPickerHue,
  ColorPickerInput,
  ColorPickerPanel,
} from '@/components/ui/color-picker'

export function Example() {
  return (
    <ColorPicker defaultValue="#7C80F8">
      <ColorPickerPanel className="w-72">
        <ColorPickerArea />
        <ColorPickerHue />
        <ColorPickerInput />
        <ColorPickerChannels format="rgb" />
      </ColorPickerPanel>
    </ColorPicker>
  )
}`,
    },
    {
      id: 'alpha',
      title: '透明度',
      description: '加上 alpha 可以选半透明颜色，valueFormat 决定值的写法。',
      minHeight: 440,
      render: () => <ColorPickerAlphaDemo />,
      code: `import * as React from 'react'
import { ColorPicker, ColorPickerPanel } from '@/components/ui/color-picker'

export function Example() {
  const [color, setColor] = React.useState('rgb(212 113 82 / 0.6)')

  return (
    <div className="flex w-72 flex-col gap-3">
      <ColorPicker alpha valueFormat="rgb" value={color} onValueChange={setColor}>
        <ColorPickerPanel />
      </ColorPicker>
      <code dir="ltr" className="font-glaze-mono text-xs text-glaze-n600">{color}</code>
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
  const [background, setBackground] = React.useState('#4843B2')
  const ratio = getContrastRatio(text, background)

  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-4">
      <div
        className="flex w-full items-center justify-between rounded-inner px-5 py-4 text-base font-medium"
        style={{ color: text, backgroundColor: background }}
      >
        预订
        <StatusPill status={ratio >= 4.5 ? 'normal' : 'warning'} size="sm">
          {ratio.toFixed(1)}
        </StatusPill>
      </div>
      <div className="flex flex-wrap gap-2">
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
}

export default demo
