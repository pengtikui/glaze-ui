import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Radio } from '@/components/ui/radio'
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
      <label className="flex items-start gap-2.5">
        <Radio value="eco" />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">节能模式</span>
          <span className="text-xs text-glaze-n600">降低同步频率</span>
        </span>
      </label>
      <label className="flex items-start gap-2.5">
        <Radio value="balanced" />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">均衡模式</span>
          <span className="text-xs text-glaze-n600">性能与能耗平衡</span>
        </span>
      </label>
    </RadioGroup>
  )
}`,
  },
  examples: [
    {
      id: 'cards',
      title: '卡片样式',
      render: () => <RadioCardDemo />,
      code: `import * as React from 'react'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  const [plan, setPlan] = React.useState('pro')
  return (
    <RadioGroup value={plan} onValueChange={(v) => setPlan(String(v))}>
      {[
        { value: 'starter', label: '入门版', description: '3 个边缘节点' },
        { value: 'pro', label: '专业版', description: '不限节点，自动异地备份' },
      ].map((item) => (
        <label
          key={item.value}
          className="flex items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500"
        >
          <Radio value={item.value} />
          <span className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">{item.label}</span>
            <span className="text-xs text-glaze-n600">{item.description}</span>
          </span>
        </label>
      ))}
    </RadioGroup>
  )
}`,
    },
    {
      id: 'with-fieldset',
      title: '分组标题',
      render: () => (
        <FieldSet className="w-full max-w-sm">
          <FieldLegend>更新通道</FieldLegend>
          <RadioGroup defaultValue="stable" name="channel">
            {[
              { value: 'stable', label: '稳定版', description: '只推送完成全量测试的版本' },
              { value: 'canary', label: '测试版', description: '最早用到新功能' },
            ].map((item) => (
              <label key={item.value} className="flex cursor-pointer items-start gap-2.5 select-none">
                <Radio value={item.value} />
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-glaze-n900">{item.label}</span>
                  <span className="text-xs text-glaze-n600">{item.description}</span>
                </span>
              </label>
            ))}
          </RadioGroup>
        </FieldSet>
      ),
      code: `import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <FieldSet>
      <FieldLegend>更新通道</FieldLegend>
      <RadioGroup defaultValue="stable" name="channel">
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Radio value="stable" />
          稳定版
        </label>
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Radio value="canary" />
          测试版
        </label>
      </RadioGroup>
    </FieldSet>
  )
}`,
    },
    {
      id: 'disabled-group',
      title: '整组禁用与横排',
      minHeight: 140,
      render: () => (
        <RadioGroup defaultValue="cn-sh" disabled className="flex-row flex-wrap gap-5">
          <label className="flex items-center gap-2 text-sm font-medium text-glaze-n900">
            <Radio value="cn-sh" />
            华东（上海）
          </label>
          <label className="flex items-center gap-2 text-sm font-medium text-glaze-n900">
            <Radio value="cn-bj" />
            华北（北京）
          </label>
          <label className="flex items-center gap-2 text-sm font-medium text-glaze-n900">
            <Radio value="ap-sg" />
            新加坡
          </label>
        </RadioGroup>
      ),
      code: `import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="cn-sh" disabled className="flex-row gap-5">
      <label className="flex items-center gap-2 text-sm font-medium">
        <Radio value="cn-sh" />
        华东（上海）
      </label>
      <label className="flex items-center gap-2 text-sm font-medium">
        <Radio value="cn-bj" />
        华北（北京）
      </label>
    </RadioGroup>
  )
}`,
    },
  ],
}

export default demo
