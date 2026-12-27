import * as React from 'react'
import { Textarea } from '@/components/ui/textarea'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function TextareaControlledDemo() {
  const [text, setText] = React.useState('修复订单导出超时，列表页加载更快了。')
  const max = 140
  const remaining = max - text.length
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Textarea aria-label="备注"
        rows={3}
        maxLength={max}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="更新说明"
      />
      <div className="flex items-center justify-end text-xs">
        <span className={remaining < 20 ? 'font-medium text-glaze-coral-700' : 'font-medium text-glaze-n600'}>
          {text.length} / {max}
        </span>
      </div>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="w-full max-w-md">
        <Textarea aria-label="备注" rows={4} placeholder="输入备注" />
      </div>
    ),
    code: `import { Textarea } from '@/components/ui/textarea'

export function Example() {
  return <Textarea aria-label="备注" rows={4} placeholder="输入备注" />
}`,
  },
  examples: [
    {
      id: 'white-surface',
      title: '白色背景',
      description: '放在页面背景或彩色卡片上时用 surface="white"。',
      surface: 'canvas',
      minHeight: 170,
      render: () => (
        <div className="w-full max-w-md">
          <Textarea aria-label="备注" surface="white" rows={3} placeholder="输入备注" />
        </div>
      ),
      code: `import { Textarea } from '@/components/ui/textarea'

export function Example() {
  return <Textarea aria-label="备注" surface="white" rows={3} placeholder="输入备注" />
}`,
    },
    {
      id: 'auto-grow',
      title: '自动增高',
      description: '高度随内容增加，到 320px 后滚动；用 max-h-* 改上限，rows 改起始高度。',
      minHeight: 210,
      render: () => (
        <div className="w-full max-w-md">
          <Textarea aria-label="备注"
            className="max-h-40"
            defaultValue={'周三例会\n1. 华东仓补货\n2. 退货流程\n3. 新人培训\n4. 十二月排班'}
          />
        </div>
      ),
      code: `import { Textarea } from '@/components/ui/textarea'

export function Example() {
  return <Textarea aria-label="备注" className="max-h-40" placeholder="输入会议记录" />
}`,
    },
    {
      id: 'controlled-counter',
      title: '字数统计',
      render: () => <TextareaControlledDemo />,
      code: `import * as React from 'react'
import { Textarea } from '@/components/ui/textarea'

export function Example() {
  const [text, setText] = React.useState('')
  return (
    <div className="flex flex-col gap-2">
      <Textarea aria-label="备注" rows={3} maxLength={140} value={text} onChange={(e) => setText(e.target.value)} />
      <span className="text-end text-xs text-glaze-n600">{text.length} / 140</span>
    </div>
  )
}`,
    },
    {
      id: 'disabled-readonly',
      title: '禁用与只读',
      minHeight: 170,
      render: () => (
        <div className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
          <Textarea aria-label="备注" rows={3} disabled defaultValue="该记录已归档。" />
          <Textarea aria-label="备注" rows={3} readOnly defaultValue="cn-sh-edge-01 / 4C8G / TLS 1.3" />
        </div>
      ),
      code: `import { Textarea } from '@/components/ui/textarea'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Textarea aria-label="备注" rows={3} disabled defaultValue="该记录已归档。" />
      <Textarea aria-label="备注" rows={3} readOnly defaultValue="cn-sh-edge-01 / 4C8G / TLS 1.3" />
    </div>
  )
}`,
    },
  ],
}

export default demo
