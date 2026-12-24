import * as React from 'react'
import { HoldButton } from '@/components/ui/hold-button'
import { HueTag } from '@/components/ui/hue-tag'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function HoldButtonDemo() {
  const [count, setCount] = React.useState(0)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <HoldButton variant="danger" duration={900} onConfirm={() => setCount((c) => c + 1)}>
        长按销毁节点
      </HoldButton>
      <HoldButton variant="primary" duration={800} onConfirm={() => setCount((c) => c + 1)}>
        {(status) => (status === 'holding' ? '继续按住…' : status === 'idle' ? '长按提交发布' : undefined)}
      </HoldButton>
      {count > 0 && <HueTag hue="mint" size="sm">已确认 {count} 次</HueTag>}
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <HoldButtonDemo />,
    code: `import { HoldButton } from '@/components/ui/hold-button'

export function Example() {
  return (
    <HoldButton variant="danger" duration={900} onConfirm={() => console.log('confirmed')}>
      长按销毁节点
    </HoldButton>
  )
}`,
  },
  examples: [
    {
      id: 'variants-and-sizes',
      title: '样式与尺寸',
      description: 'variant 支持 primary、danger、secondary；size 支持 sm、md、lg。',
      render: () => (
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <HoldButton variant="primary">长按发布</HoldButton>
            <HoldButton variant="danger">长按清空缓存</HoldButton>
            <HoldButton variant="secondary">长按切换主备</HoldButton>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <HoldButton size="sm" variant="secondary">小尺寸</HoldButton>
            <HoldButton size="md" variant="secondary">默认尺寸</HoldButton>
            <HoldButton size="lg" variant="secondary">大尺寸</HoldButton>
          </div>
        </div>
      ),
      code: `import { HoldButton } from '@/components/ui/hold-button'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <HoldButton variant="primary" size="sm">长按发布</HoldButton>
      <HoldButton variant="danger" size="md">长按清空缓存</HoldButton>
      <HoldButton variant="secondary" size="lg">长按切换主备</HoldButton>
    </div>
  )
}`,
    },
    {
      id: 'labels-and-disabled',
      title: '时长、过程文案与禁用',
      description: 'children 传函数，按状态返回文字，返回 undefined 用默认；duration 设置所需毫秒数。',
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <HoldButton variant="danger" duration={1500}>
            {(status) =>
              status === 'holding' ? '保持按住 1.5 秒…' : status === 'confirmed' ? '节点已释放' : '长按释放实例'
            }
          </HoldButton>
          <HoldButton variant="primary" disabled>
            无操作权限
          </HoldButton>
        </div>
      ),
      code: `import { HoldButton } from '@/components/ui/hold-button'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <HoldButton variant="danger" duration={1500}>
        {(status) =>
          status === 'holding' ? '保持按住 1.5 秒…' : status === 'confirmed' ? '节点已释放' : '长按释放实例'
        }
      </HoldButton>
      <HoldButton variant="primary" disabled>
        无操作权限
      </HoldButton>
    </div>
  )
}`,
    },
  ],
}

export default demo
