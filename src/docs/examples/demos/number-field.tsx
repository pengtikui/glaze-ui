import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
  NumberFieldScrubArea,
  NumberFieldUnit,
} from '@/components/ui/number-field'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function NumberFieldControlledDemo() {
  const [replicas, setReplicas] = React.useState<number | null>(3)
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <NumberField
        value={replicas}
        onValueChange={setReplicas}
        min={1}
        max={16}
        step={1}
      >
        <NumberFieldScrubArea>
          <NumberFieldLabel>副本数</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldUnit>台</NumberFieldUnit>
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <div className="flex items-center justify-between text-xs text-glaze-n500">
        <span>预估并发：{(replicas ?? 0) * 2500} req/s</span>
        <Button size="sm" variant="ghost" onClick={() => setReplicas(3)}>
          重置
        </Button>
      </div>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="w-full max-w-xs">
        <NumberField defaultValue={24} min={16} max={32}>
          <NumberFieldGroup>
            <NumberFieldDecrement />
            <NumberFieldInput aria-label="温度" />
            <NumberFieldUnit>°C</NumberFieldUnit>
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
      </div>
    ),
    code: `import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldUnit,
} from '@/components/ui/number-field'

export function Example() {
  return (
    <NumberField defaultValue={24} min={16} max={32}>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput aria-label="温度" />
        <NumberFieldUnit>°C</NumberFieldUnit>
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}`,
  },
  examples: [
    {
      id: 'scrub-and-controlled',
      title: '拖拽微调',
      description: '标签放进 NumberFieldScrubArea，按住左右拖动就能调整数值。',
      render: () => <NumberFieldControlledDemo />,
      code: `import * as React from 'react'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
  NumberFieldScrubArea,
  NumberFieldUnit,
} from '@/components/ui/number-field'

export function Example() {
  const [replicas, setReplicas] = React.useState<number | null>(3)
  return (
    <NumberField
      value={replicas}
      onValueChange={setReplicas}
      min={1}
      max={16}
    >
      <NumberFieldScrubArea>
        <NumberFieldLabel>副本数</NumberFieldLabel>
      </NumberFieldScrubArea>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldUnit>台</NumberFieldUnit>
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}`,
    },
    {
      id: 'formatting-steps',
      title: '格式与步长',
      description: 'format 接受 Intl.NumberFormatOptions；step / smallStep 设置步长。',
      render: () => (
        <div className="flex w-full max-w-md flex-wrap items-end justify-center gap-4">
          <NumberField
            defaultValue={1200}
            min={0}
            step={100}
            format={{ style: 'currency', currency: 'CNY', maximumFractionDigits: 0 }}
          >
            <NumberFieldScrubArea>
              <NumberFieldLabel>月度预算</NumberFieldLabel>
            </NumberFieldScrubArea>
            <NumberFieldGroup />
          </NumberField>
          <NumberField
            defaultValue={0.75}
            min={0}
            max={1}
            step={0.05}
            smallStep={0.01}
            format={{ style: 'percent' }}
          >
            <NumberFieldScrubArea>
              <NumberFieldLabel>缩放比例</NumberFieldLabel>
            </NumberFieldScrubArea>
            <NumberFieldGroup />
          </NumberField>
        </div>
      ),
      code: `import {
  NumberField,
  NumberFieldGroup,
  NumberFieldLabel,
  NumberFieldScrubArea,
} from '@/components/ui/number-field'

export function Example() {
  return (
    <div className="flex flex-wrap gap-4">
      <NumberField
        defaultValue={1200}
        step={100}
        format={{ style: 'currency', currency: 'CNY', maximumFractionDigits: 0 }}
      >
        <NumberFieldScrubArea>
          <NumberFieldLabel>月度预算</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup />
      </NumberField>
      <NumberField
        defaultValue={0.75}
        min={0}
        max={1}
        step={0.05}
        format={{ style: 'percent' }}
      >
        <NumberFieldScrubArea>
          <NumberFieldLabel>缩放比例</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup />
      </NumberField>
    </div>
  )
}`,
    },
    {
      id: 'surface-disabled',
      title: '背景与禁用',
      surface: 'canvas',
      minHeight: 160,
      render: () => (
        <div className="flex flex-wrap items-end justify-center gap-4">
          <NumberField defaultValue={128} step={16}>
            <NumberFieldScrubArea>
              <NumberFieldLabel>最大连接数</NumberFieldLabel>
            </NumberFieldScrubArea>
            <NumberFieldGroup surface="white" />
          </NumberField>
          <NumberField defaultValue={64} disabled>
            <NumberFieldScrubArea>
              <NumberFieldLabel>配额</NumberFieldLabel>
            </NumberFieldScrubArea>
            <NumberFieldGroup surface="white" />
          </NumberField>
        </div>
      ),
      code: `import {
  NumberField,
  NumberFieldGroup,
  NumberFieldLabel,
  NumberFieldScrubArea,
} from '@/components/ui/number-field'

export function Example() {
  return (
    <div className="flex gap-4">
      <NumberField defaultValue={128} step={16}>
        <NumberFieldScrubArea>
          <NumberFieldLabel>最大连接数</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup surface="white" />
      </NumberField>
      <NumberField defaultValue={64} disabled>
        <NumberFieldScrubArea>
          <NumberFieldLabel>配额</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup surface="white" />
      </NumberField>
    </div>
  )
}`,
    },
    {
      id: 'composition',
      title: '组合写法',
      description: '用 NumberField、NumberFieldScrubArea、NumberFieldGroup 等子部件自由排布标签与加减按钮。',
      render: () => (
        <NumberField defaultValue={512} min={64} max={4096} step={64} className="w-56">
          <div className="flex items-center justify-between">
            <NumberFieldScrubArea>
              <NumberFieldLabel>内存配额</NumberFieldLabel>
            </NumberFieldScrubArea>
            <span className="text-xs text-glaze-n500">拖动标签可调</span>
          </div>
          <NumberFieldGroup>
            <NumberFieldDecrement />
            <div className="flex min-w-0 flex-1 items-center justify-center gap-1 px-2">
              <NumberFieldInput />
              <NumberFieldUnit>MB</NumberFieldUnit>
            </div>
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
      ),
      code: `import {
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
  NumberField,
  NumberFieldScrubArea,
  NumberFieldUnit,
} from '@/components/ui/number-field'

export function Example() {
  return (
    <NumberField defaultValue={512} min={64} max={4096} step={64} className="w-56">
      <div className="flex items-center justify-between">
        <NumberFieldScrubArea>
          <NumberFieldLabel>内存配额</NumberFieldLabel>
        </NumberFieldScrubArea>
        <span className="text-xs text-glaze-n500">拖动标签可调</span>
      </div>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1 px-2">
          <NumberFieldInput />
          <NumberFieldUnit>MB</NumberFieldUnit>
        </div>
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}`,
    },
  ],
}

export default demo
