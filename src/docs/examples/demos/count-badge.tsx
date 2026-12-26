import * as React from 'react'
import { BellIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { CountBadge } from '@/components/ui/count-badge'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function CountBadgeInteractiveDemo() {
  const [count, setCount] = React.useState(7)
  const display = count > 99 ? '99+' : count
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2 rounded-control bg-glaze-n25 px-4 py-2">
        <BellIcon size={16} weight="bold" className="text-glaze-n900" />
        <span className="text-sm font-medium">未读消息</span>
        <CountBadge count={display} hue="coral" />
      </div>
      <div className="flex items-center gap-1.5">
        <Button size="sm" variant="secondary" onClick={() => setCount((c) => Math.max(0, c - 1))}>
          <bdi dir="ltr">-1</bdi>
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setCount((c) => c + 1)}>
          <bdi dir="ltr">+1</bdi>
        </Button>
        <Button size="sm" variant="soft" onClick={() => setCount(120)}>
          设为 120
        </Button>
      </div>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex flex-wrap items-center gap-3">
        <CountBadge count={3} hue="coral" />
        <CountBadge count={18} hue="accent" />
        <CountBadge count={99} hue="mint" />
        <CountBadge count="99+" hue="sky" />
        <CountBadge count={12} hue="ink" />
        <CountBadge count={5} hue="neutral" />
      </div>
    ),
    code: `import { CountBadge } from '@/components/ui/count-badge'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <CountBadge count={3} hue="coral" />
      <CountBadge count="99+" hue="sky" />
      <CountBadge count={12} hue="ink" />
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'interactive-counter',
      title: '动态计数',
      description: '超过 99 时自己传字符串 "99+"。',
      minHeight: 150,
      render: () => <CountBadgeInteractiveDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { CountBadge } from '@/components/ui/count-badge'

export function Example() {
  const [count, setCount] = React.useState(7)
  return (
    <div className="flex items-center gap-3">
      <CountBadge count={count > 99 ? '99+' : count} hue="coral" />
      <Button size="sm" variant="secondary" onClick={() => setCount((c) => c + 1)}><bdi dir="ltr">+1</bdi></Button>
    </div>
  )
}`,
    },
    {
      id: 'in-navigation',
      title: '列表计数',
      minHeight: 160,
      render: () => (
        <div className="flex w-full max-w-xs flex-col gap-1.5">
          {[
            { label: '告警事件', count: 4, hue: 'coral' as const },
            { label: '待审批工单', count: 16, hue: 'accent' as const },
            { label: '已归档快照', count: '99+', hue: 'neutral' as const },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between rounded-control bg-glaze-n25 px-4 py-2.5 text-sm font-medium"
            >
              <span>{row.label}</span>
              <CountBadge count={row.count} hue={row.hue} />
            </div>
          ))}
        </div>
      ),
      code: `import { CountBadge } from '@/components/ui/count-badge'

export function Example() {
  return (
    <div className="flex items-center justify-between rounded-control bg-glaze-n25 px-4 py-2.5">
      <span className="text-sm font-medium">待审批工单</span>
      <CountBadge count={16} hue="accent" />
    </div>
  )
}`,
    },
  ],
}

export default demo
