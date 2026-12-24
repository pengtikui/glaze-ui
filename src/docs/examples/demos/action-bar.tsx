import * as React from 'react'
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Button } from '@/components/ui/button'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ActionBarDemo() {
  const [selected, setSelected] = React.useState(3)
  const [mode, setMode] = React.useState<'container' | 'page' | 'inline'>('container')
  const isFloating = mode !== 'inline'

  return (
    <div className="relative flex min-h-48 w-full max-w-xl flex-col justify-between gap-4 rounded-inner bg-glaze-n25 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['container', '容器底部悬浮'],
              ['page', '全页面底部悬浮'],
              ['inline', '行内嵌入'],
            ] as const
          ).map(([value, label]) => (
            <Button
              key={value}
              size="sm"
              variant={mode === value ? 'primary' : 'secondary'}
              onClick={() => {
                setMode(value)
                if (selected === 0) setSelected(3)
              }}
            >
              {label}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <Button size="sm" variant="secondary" onClick={() => setSelected((n) => n + 1)}>
            选中 +1
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setSelected(0)}>
            清空
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2 pb-10">
        {['网关配置 · 华东集群', '慢查询索引迁移脚本', '边缘缓存 SWR 规则'].map((item, idx) => (
          <div
            key={item}
            className="flex items-center justify-between rounded-control bg-glaze-n0 px-3.5 py-2 text-sm text-glaze-n800"
          >
            <span className="font-medium">{item}</span>
            <span className="text-xs text-glaze-n600">
              {idx < selected ? '已选中' : '未选中'}
            </span>
          </div>
        ))}
      </div>

      <ActionBar
        position={isFloating ? 'floating' : 'inline'}
        scope={mode === 'page' ? 'page' : 'container'}
        open={selected > 0}
      >
        <ActionBarCount count={selected} />
        <ActionBarActions>
          <Button size="sm" variant={isFloating ? 'dark-surface' : 'primary'}>
            归档
          </Button>
          <Button size="sm" variant={isFloating ? 'dark-on-coral' : 'danger'}>
            删除
          </Button>
          <ActionBarDismiss onClick={() => setSelected(0)} />
        </ActionBarActions>
      </ActionBar>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <ActionBarDemo />,
    code: `import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="relative min-h-48">
      {/* scope="container" 悬浮于当前 relative 容器底部；scope="page" 悬浮于全页面底部 */}
      <ActionBar position="floating" scope="container" open>
        <ActionBarCount count={3} />
        <ActionBarActions>
          <Button size="sm" variant="dark-surface">归档</Button>
          <Button size="sm" variant="dark-on-coral">删除</Button>
          <ActionBarDismiss onClick={() => {}} />
        </ActionBarActions>
      </ActionBar>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'inline',
      title: '行内嵌入与自定义文案',
      description: 'position="inline" 嵌入文档流；ActionBarCount 与 ActionBarDismiss 支持自定义 children。',
      render: () => (
        <div className="w-full max-w-lg">
          <ActionBar position="inline" open>
            <ActionBarCount count={3}>已勾选 3 台边缘节点</ActionBarCount>
            <ActionBarActions>
              <Button size="sm" variant="primary">批量升级</Button>
              <Button size="sm" variant="danger">下线</Button>
              <ActionBarDismiss>取消选择</ActionBarDismiss>
            </ActionBarActions>
          </ActionBar>
        </div>
      ),
      code: `import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <ActionBar position="inline" open>
      <ActionBarCount count={3}>已勾选 3 台边缘节点</ActionBarCount>
      <ActionBarActions>
        <Button size="sm" variant="primary">批量升级</Button>
        <Button size="sm" variant="danger">下线</Button>
        <ActionBarDismiss>取消选择</ActionBarDismiss>
      </ActionBarActions>
    </ActionBar>
  )
}`,
    },
  ],
}

export default demo
