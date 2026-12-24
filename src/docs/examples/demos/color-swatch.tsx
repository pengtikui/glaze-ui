import * as React from 'react'
import { ColorSwatch, ColorSwatchGroup } from '@/components/ui/color-swatch'
import { HueTag } from '@/components/ui/hue-tag'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ColorSwatchDemo() {
  const [hue, setHue] = React.useState('periwinkle')
  return (
    <div className="flex flex-col items-center gap-3">
      <ColorSwatchGroup value={hue} onValueChange={setHue} />
      <HueTag hue={hue as Parameters<typeof HueTag>[0]['hue']} size="sm">
        {hue}
      </HueTag>
    </div>
  )
}

function ColorSwatchCustomDemo() {
  const [selected, setSelected] = React.useState('#3B82F6')
  const presets = [
    { value: '#3B82F6', label: '品牌蓝' },
    { value: '#10B981', label: '翡翠绿' },
    { value: '#F59E0B', label: '琥珀黄' },
    { value: '#EC4899', label: '玫红' },
    { value: '#6366F1', label: '靛蓝' },
  ]
  return (
    <div className="flex flex-col items-center gap-3">
      <ColorSwatchGroup value={selected} onValueChange={setSelected} size="lg">
        {presets.map((item) => (
          <ColorSwatch key={item.value} value={item.value} color={item.value} aria-label={item.label} />
        ))}
      </ColorSwatchGroup>
      <span className="font-glaze-mono text-xs text-glaze-n600">选中色值：{selected}</span>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <ColorSwatchDemo />,
    code: `import * as React from 'react'
import { ColorSwatchGroup } from '@/components/ui/color-swatch'

export function Example() {
  const [hue, setHue] = React.useState('periwinkle')
  return <ColorSwatchGroup value={hue} onValueChange={setHue} />
}`,
  },
  examples: [
    {
      id: 'sizes-and-subset',
      title: '尺寸与限定色系',
      description: 'size 支持 sm、md、lg；传 hues 限定可选色系子集，defaultValue 非受控使用。',
      render: () => (
        <div className="flex flex-col items-center gap-4">
          <ColorSwatchGroup size="sm" defaultValue="sky" hues={['sky', 'mint', 'peach', 'coral']} />
          <ColorSwatchGroup size="md" defaultValue="mint" hues={['sky', 'mint', 'peach', 'coral']} />
          <ColorSwatchGroup size="lg" defaultValue="peach" hues={['sky', 'mint', 'peach', 'coral']} />
        </div>
      ),
      code: `import { ColorSwatchGroup } from '@/components/ui/color-swatch'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ColorSwatchGroup size="sm" defaultValue="sky" hues={['sky', 'mint', 'peach', 'coral']} />
      <ColorSwatchGroup size="md" defaultValue="mint" hues={['sky', 'mint', 'peach', 'coral']} />
      <ColorSwatchGroup size="lg" defaultValue="peach" hues={['sky', 'mint', 'peach', 'coral']} />
    </div>
  )
}`,
    },
    {
      id: 'custom-swatches',
      title: '自定义色值组合',
      description: '在 ColorSwatchGroup 内组合 ColorSwatch，传入任意 CSS 色值作为选项。',
      render: () => <ColorSwatchCustomDemo />,
      code: `import * as React from 'react'
import { ColorSwatch, ColorSwatchGroup } from '@/components/ui/color-swatch'

const PRESETS = [
  { value: '#3B82F6', label: '品牌蓝' },
  { value: '#10B981', label: '翡翠绿' },
  { value: '#F59E0B', label: '琥珀黄' },
  { value: '#EC4899', label: '玫红' },
]

export function Example() {
  const [selected, setSelected] = React.useState('#3B82F6')
  return (
    <ColorSwatchGroup value={selected} onValueChange={setSelected} size="lg">
      {PRESETS.map((item) => (
        <ColorSwatch key={item.value} value={item.value} color={item.value} aria-label={item.label} />
      ))}
    </ColorSwatchGroup>
  )
}`,
    },
  ],
}

export default demo
