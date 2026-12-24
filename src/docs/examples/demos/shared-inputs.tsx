import * as React from 'react'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export const ALL_HUES = [
  'accent',
  'sky',
  'mint',
  'peach',
  'lilac',
  'rose',
  'lemon',
  'aqua',
  'periwinkle',
  'coral',
] as const

export function RadioHeroDemo() {
  const [val, setVal] = React.useState('balanced')
  return (
    <RadioGroup value={val} onValueChange={(v) => setVal(String(v))}>
      {[
        { value: 'eco', label: '节能模式', description: '夜间自动降低后台同步频率' },
        { value: 'balanced', label: '均衡模式', description: '性能与能耗自动平衡（推荐）' },
        { value: 'turbo', label: '极速模式', description: '满载算力，响应延迟最低' },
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
  )
}

export function RadioCardDemo() {
  const [plan, setPlan] = React.useState('pro')
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <RadioGroup value={plan} onValueChange={(v) => setPlan(String(v))}>
        {[
          { value: 'starter', label: '入门版 · 免费', description: '3 个边缘节点' },
          { value: 'pro', label: '专业版 · ¥99 / 月', description: '不限节点，自动异地备份' },
          { value: 'enterprise', label: '企业版 · 私有化部署', description: '专属集群，7×24 小时支持' },
        ].map((item) => (
          <label
            key={item.value}
            className="flex w-full cursor-pointer items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 select-none transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-glaze-n150 has-data-checked:bg-glaze-accent-100/65 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500 has-data-checked:ring-inset"
          >
            <Radio value={item.value} />
            <span className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-glaze-n900">{item.label}</span>
              <span className="text-xs text-glaze-n600">{item.description}</span>
            </span>
          </label>
        ))}
      </RadioGroup>
    </div>
  )
}
