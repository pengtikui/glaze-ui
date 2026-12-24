import { StatusPill } from '@/components/ui/status-pill'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex flex-wrap items-center gap-2.5">
        <StatusPill status="normal">运行正常</StatusPill>
        <StatusPill status="warning">容量偏高</StatusPill>
        <StatusPill status="error">节点离线</StatusPill>
        <StatusPill status="info">构建部署中</StatusPill>
        <StatusPill status="disabled">已停用</StatusPill>
      </div>
    ),
    code: `import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusPill status="normal">运行正常</StatusPill>
      <StatusPill status="warning">容量偏高</StatusPill>
      <StatusPill status="error">节点离线</StatusPill>
      <StatusPill status="info">构建部署中</StatusPill>
      <StatusPill status="disabled">已停用</StatusPill>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'sizes',
      title: '尺寸',
      minHeight: 150,
      render: () => (
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <StatusPill size="sm" status="normal">在线</StatusPill>
            <StatusPill size="sm" status="warning">排队中</StatusPill>
            <StatusPill size="sm" status="error">失败</StatusPill>
            <StatusPill size="sm" status="info">同步中</StatusPill>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <StatusPill size="md" status="normal">在线</StatusPill>
            <StatusPill size="md" status="warning">排队中</StatusPill>
            <StatusPill size="md" status="error">失败</StatusPill>
            <StatusPill size="md" status="info">同步中</StatusPill>
          </div>
        </div>
      ),
      code: `import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <StatusPill size="sm" status="normal">在线</StatusPill>
      <StatusPill size="md" status="normal">在线</StatusPill>
    </div>
  )
}`,
    },
    {
      id: 'without-dot',
      title: '圆点与文案',
      description: 'showDot={false} 隐藏圆点；不传 label 时显示默认文案。',
      minHeight: 150,
      render: () => (
        <div className="flex flex-wrap items-center gap-2.5">
          <StatusPill status="normal" showDot={false}>SLA 99.99%</StatusPill>
          <StatusPill status="info" showDot={false}>v2.4.0-rc1</StatusPill>
          <StatusPill status="warning" showDot={false}>仅剩 3 天</StatusPill>
          <StatusPill status="normal" />
          <StatusPill status="error" />
        </div>
      ),
      code: `import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusPill status="normal" showDot={false}>SLA 99.99%</StatusPill>
      <StatusPill status="info" showDot={false}>v2.4.0-rc1</StatusPill>
      <StatusPill status="normal" />
    </div>
  )
}`,
    },
  ],
}

export default demo
