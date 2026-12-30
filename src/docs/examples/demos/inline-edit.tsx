import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  InlineEdit,
  InlineEditControls,
  InlineEditInput,
  InlineEditPreview,
} from '@/components/ui/inline-edit'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function InlineEditDemo() {
  const [title, setTitle] = React.useState('华东主集群 · 边缘网关')
  return (
    <div className="flex flex-col items-start gap-2">
      <InlineEdit value={title} onValueCommitted={setTitle} className="font-glaze-display text-xl font-semibold">
        <InlineEditPreview />
        <InlineEditInput />
        <InlineEditControls />
      </InlineEdit>
      <span className="text-sm text-glaze-n600">当前值：{title}</span>
    </div>
  )
}

function InlineEditControlledDemo() {
  const [name, setName] = React.useState('核心交易网关')
  const [editing, setEditing] = React.useState(false)
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <InlineEdit
          value={name}
          onValueCommitted={setName}
          editing={editing}
          onEditingChange={setEditing}
          className="text-base font-semibold"
        >
          <InlineEditPreview />
          <InlineEditInput />
          <InlineEditControls />
        </InlineEdit>
        {!editing && (
          <Button size="sm" variant="secondary" onClick={() => setEditing(true)}>
            重命名
          </Button>
        )}
      </div>
      <InlineEdit defaultValue="只读环境名称" disabled className="text-sm">
        <InlineEditPreview />
        <InlineEditInput />
      </InlineEdit>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <InlineEditDemo />,
    code: `import * as React from 'react'
import {
  InlineEdit,
  InlineEditControls,
  InlineEditInput,
  InlineEditPreview,
} from '@/components/ui/inline-edit'

export function Example() {
  const [title, setTitle] = React.useState('华东主集群 · 边缘网关')
  return (
    <InlineEdit value={title} onValueCommitted={setTitle} className="font-glaze-display text-xl font-semibold">
      <InlineEditPreview />
      <InlineEditInput />
      <InlineEditControls />
    </InlineEdit>
  )
}`,
  },
  examples: [
    {
      id: 'blur-and-placeholder',
      title: '失焦不保存与空值占位',
      description: 'submitOnBlur={false} 时失焦自动还原，需按 Enter 或点保存按钮确认；showIcon={false} 隐藏悬停编辑图标。',
      render: () => (
        <div className="flex flex-col items-start gap-3">
          <InlineEdit defaultValue="生产环境配置" submitOnBlur={false} className="text-base font-semibold">
            <InlineEditPreview />
            <InlineEditInput />
            <InlineEditControls />
          </InlineEdit>
          <InlineEdit placeholder="添加项目备注…" className="text-sm">
            <InlineEditPreview showIcon={false} />
            <InlineEditInput />
          </InlineEdit>
        </div>
      ),
      code: `import {
  InlineEdit,
  InlineEditControls,
  InlineEditInput,
  InlineEditPreview,
} from '@/components/ui/inline-edit'

export function Example() {
  return (
    <div className="flex flex-col items-start gap-3">
      <InlineEdit defaultValue="生产环境配置" submitOnBlur={false}>
        <InlineEditPreview />
        <InlineEditInput />
        <InlineEditControls />
      </InlineEdit>
      <InlineEdit placeholder="添加项目备注…">
        <InlineEditPreview showIcon={false} />
        <InlineEditInput />
      </InlineEdit>
    </div>
  )
}`,
    },
    {
      id: 'controlled-and-disabled',
      title: '受控编辑态与禁用',
      description: '通过 editing 和 onEditingChange 由外部按钮触发编辑；disabled 禁用编辑。',
      render: () => <InlineEditControlledDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  InlineEdit,
  InlineEditControls,
  InlineEditInput,
  InlineEditPreview,
} from '@/components/ui/inline-edit'

export function Example() {
  const [name, setName] = React.useState('核心交易网关')
  const [editing, setEditing] = React.useState(false)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <InlineEdit
        value={name}
        onValueCommitted={setName}
        editing={editing}
        onEditingChange={setEditing}
      >
        <InlineEditPreview />
        <InlineEditInput />
        <InlineEditControls />
      </InlineEdit>
      {!editing && (
        <Button size="sm" variant="secondary" onClick={() => setEditing(true)}>
          重命名
        </Button>
      )}
    </div>
  )
}`,
    },
  ],
}

export default demo
