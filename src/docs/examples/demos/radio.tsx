import { Radio, RadioIndicator } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'
import { RadioHeroDemo, RadioCardDemo } from './shared-inputs'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <RadioHeroDemo />,
    code: `import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="balanced">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="eco" />
        节能模式
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="balanced" />
        均衡模式
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="turbo" />
        极速模式
      </label>
    </RadioGroup>
  )
}`,
  },
  examples: [
    {
      id: 'card-style',
      title: '卡片样式',
      render: () => <RadioCardDemo />,
      code: `import * as React from 'react'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  const [plan, setPlan] = React.useState('pro')
  return (
    <RadioGroup value={plan} onValueChange={(v) => setPlan(String(v))}>
      <label className="flex items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 hover:bg-glaze-n150 has-data-checked:bg-glaze-accent-100/65 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500 has-data-checked:ring-inset">
        <Radio value="starter" />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">入门版 · 免费</span>
          <span className="text-xs text-glaze-n600">3 个边缘节点</span>
        </span>
      </label>
      <label className="flex items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 hover:bg-glaze-n150 has-data-checked:bg-glaze-accent-100/65 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500 has-data-checked:ring-inset">
        <Radio value="pro" />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">专业版 · ¥99 / 月</span>
          <span className="text-xs text-glaze-n600">不限节点，自动异地备份</span>
        </span>
      </label>
    </RadioGroup>
  )
}`,
    },
    {
      id: 'horizontal-and-disabled',
      title: '横排与禁用',
      minHeight: 140,
      render: () => (
        <RadioGroup defaultValue="monthly" className="flex-row flex-wrap gap-5">
          {[
            { value: 'monthly', label: '按月计费' },
            { value: 'yearly', label: '按年计费（省 20%）' },
            { value: 'lifetime', label: '买断授权（已停售）', disabled: true },
          ].map((item) => (
            <label
              key={item.value}
              className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none has-data-disabled:cursor-default"
            >
              <Radio value={item.value} disabled={item.disabled} />
              {item.label}
            </label>
          ))}
        </RadioGroup>
      ),
      code: `import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="monthly" className="flex-row gap-5">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="monthly" />
        按月计费
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="yearly" />
        按年计费
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="lifetime" disabled />
        买断授权
      </label>
    </RadioGroup>
  )
}`,
    },
    {
      id: 'custom-indicator',
      title: '自定义选中指示器',
      description: '传入 RadioIndicator 定制选中圆点颜色或大小。',
      minHeight: 140,
      render: () => (
        <RadioGroup defaultValue="fast" className="flex-row flex-wrap gap-5">
          {[
            { value: 'fast', label: '极速模式' },
            { value: 'safe', label: '稳健模式' },
          ].map((item) => (
            <label key={item.value} className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
              <Radio value={item.value} className="data-checked:bg-glaze-accent-500">
                <RadioIndicator className="h-2 w-2 rounded-full bg-glaze-on-accent" />
              </Radio>
              {item.label}
            </label>
          ))}
        </RadioGroup>
      ),
      code: `import { Radio, RadioIndicator } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="fast" className="flex-row gap-5">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="fast" className="data-checked:bg-glaze-accent-500">
          <RadioIndicator className="h-2 w-2 rounded-full bg-glaze-on-accent" />
        </Radio>
        极速模式
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="safe" className="data-checked:bg-glaze-accent-500">
          <RadioIndicator className="h-2 w-2 rounded-full bg-glaze-on-accent" />
        </Radio>
        稳健模式
      </label>
    </RadioGroup>
  )
}`,
    },
  ],
}

export default demo
