import { BellIcon } from '@phosphor-icons/react'
import DatabaseIcon from 'kubai-icons-react/icons/database'
import FolderIcon from 'kubai-icons-react/icons/folder'
import SparklesIcon from 'kubai-icons-react/icons/sparkles'
import { Button } from '@/components/ui/button'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <EmptyState>
        <EmptyStateIcon><FolderIcon /></EmptyStateIcon>
        <EmptyStateTitle>还没有文件</EmptyStateTitle>
        <EmptyStateDescription>上传设计稿或新建文件夹开始整理</EmptyStateDescription>
        <EmptyStateActions>
          <Button size="sm">上传文件</Button>
          <Button size="sm" variant="secondary">新建文件夹</Button>
        </EmptyStateActions>
      </EmptyState>
    ),
    code: `import FolderIcon from 'kubai-icons-react/icons/folder'
import { Button } from '@/components/ui/button'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'

export function Example() {
  return (
    <EmptyState>
      <EmptyStateIcon><FolderIcon /></EmptyStateIcon>
      <EmptyStateTitle>还没有文件</EmptyStateTitle>
      <EmptyStateDescription>上传设计稿或新建文件夹开始整理</EmptyStateDescription>
      <EmptyStateActions>
        <Button size="sm">上传文件</Button>
        <Button size="sm" variant="secondary">新建文件夹</Button>
      </EmptyStateActions>
    </EmptyState>
  )
}`,
  },
  examples: [
    {
      id: 'compact-soft',
      title: '紧凑与浅底',
      description: 'size="sm" 适合卡片或表格内；surface="soft" 带柔灰底面。',
      render: () => (
        <EmptyState size="sm" surface="soft" className="max-w-sm">
          <EmptyStateIcon><SparklesIcon /></EmptyStateIcon>
          <EmptyStateTitle>没有匹配的结果</EmptyStateTitle>
          <EmptyStateDescription>换个关键词试试</EmptyStateDescription>
        </EmptyState>
      ),
      code: `import SparklesIcon from 'kubai-icons-react/icons/sparkles'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'

export function Example() {
  return (
    <EmptyState size="sm" surface="soft">
      <EmptyStateIcon><SparklesIcon /></EmptyStateIcon>
      <EmptyStateTitle>没有匹配的结果</EmptyStateTitle>
      <EmptyStateDescription>换个关键词试试</EmptyStateDescription>
    </EmptyState>
  )
}`,
    },
    {
      id: 'large-and-default-icon',
      title: '整页尺寸与自定义图标',
      description: 'size="lg" 用于整页空状态；EmptyStateIcon 留空时显示收件箱图标。',
      render: () => (
        <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          <EmptyState size="lg" surface="soft">
            <EmptyStateIcon hue="mint" className="rounded-full" />
            <EmptyStateTitle>收件箱已清空</EmptyStateTitle>
            <EmptyStateDescription>所有待审批工单均已处理完成</EmptyStateDescription>
          </EmptyState>
          <EmptyState size="md" surface="soft">
            <EmptyStateIcon>
              <BellIcon weight="duotone" />
            </EmptyStateIcon>
            <EmptyStateTitle>暂无告警记录</EmptyStateTitle>
            <EmptyStateDescription>过去 24 小时内各节点运行平稳</EmptyStateDescription>
          </EmptyState>
        </div>
      ),
      code: `import { BellIcon } from '@phosphor-icons/react'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <EmptyState size="lg" surface="soft">
        <EmptyStateIcon hue="mint" className="rounded-full" />
        <EmptyStateTitle>收件箱已清空</EmptyStateTitle>
        <EmptyStateDescription>所有待审批工单均已处理完成</EmptyStateDescription>
      </EmptyState>
      <EmptyState size="md" surface="soft">
        <EmptyStateIcon>
          <BellIcon weight="duotone" />
        </EmptyStateIcon>
        <EmptyStateTitle>暂无告警记录</EmptyStateTitle>
        <EmptyStateDescription>过去 24 小时内各节点运行平稳</EmptyStateDescription>
      </EmptyState>
    </div>
  )
}`,
    },
    {
      id: 'in-tile',
      title: '深色卡片适配',
      surface: 'canvas',
      render: () => (
        <Tile tone="ink" className="w-full max-w-sm">
          <EmptyState size="sm">
            <EmptyStateIcon surface="soft"><DatabaseIcon /></EmptyStateIcon>
            <EmptyStateTitle>尚未接入数据源</EmptyStateTitle>
            <EmptyStateDescription>连接集群后将在此展示实时指标</EmptyStateDescription>
          </EmptyState>
        </Tile>
      ),
      code: `import DatabaseIcon from 'kubai-icons-react/icons/database'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="ink" className="max-w-sm">
      <EmptyState size="sm">
        <EmptyStateIcon surface="soft"><DatabaseIcon /></EmptyStateIcon>
        <EmptyStateTitle>尚未接入数据源</EmptyStateTitle>
        <EmptyStateDescription>连接集群后将在此展示实时指标</EmptyStateDescription>
      </EmptyState>
    </Tile>
  )
}`,
    },
  ],
}

export default demo
