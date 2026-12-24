import * as React from 'react'
import {
  TopologyGroupBadge,
  TopologyGroupCollapseTrigger,
  TopologyGroupContent,
  TopologyGroupDescription,
  TopologyGroupHeader,
  TopologyGroupSummary,
  TopologyGroupSurface,
  TopologyGroupTitle,
} from '@/components/ui/topology-group'
import {
  TopologyNodeCard,
  TopologyNodeDescription,
  TopologyNodeHeader,
  TopologyNodeIcon,
  TopologyNodeStatusDot,
  TopologyNodeTitle,
} from '@/components/ui/topology-node'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function GroupCollapseDemo() {
  const [collapsed, setCollapsed] = React.useState(true)
  return (
    <TopologyGroupSurface kind="subnet" hue="peach" collapsed={collapsed} className="h-auto w-[264px]">
      <TopologyGroupHeader>
        <TopologyGroupCollapseTrigger onClick={() => setCollapsed((v) => !v)} />
        <TopologyGroupBadge />
        <TopologyGroupTitle>数据层</TopologyGroupTitle>
        <TopologyGroupDescription>10.20.3.0/24</TopologyGroupDescription>
        <TopologyGroupSummary>3 个节点</TopologyGroupSummary>
      </TopologyGroupHeader>
      {!collapsed && (
        <TopologyGroupContent className="flex flex-col gap-2">
          {[
            { label: '订单库', subtitle: 'PostgreSQL 16', kind: 'database' as const },
            { label: '库存缓存', subtitle: 'Redis · 6 分片', kind: 'cache' as const },
            { label: '订单事件', subtitle: 'Kafka · 24 分区', kind: 'queue' as const },
          ].map((item) => (
            <TopologyNodeCard key={item.label} kind={item.kind} density="compact" className="w-full">
              <TopologyNodeHeader>
                <TopologyNodeIcon />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <TopologyNodeTitle>{item.label}</TopologyNodeTitle>
                    <TopologyNodeStatusDot />
                  </div>
                  <TopologyNodeDescription>{item.subtitle}</TopologyNodeDescription>
                </div>
              </TopologyNodeHeader>
            </TopologyNodeCard>
          ))}
        </TopologyGroupContent>
      )}
    </TopologyGroupSurface>
  )
}

const GROUP_COLLAPSE_CODE = `import * as React from 'react'
import {
  TopologyGroupBadge,
  TopologyGroupCollapseTrigger,
  TopologyGroupContent,
  TopologyGroupDescription,
  TopologyGroupHeader,
  TopologyGroupSummary,
  TopologyGroupSurface,
  TopologyGroupTitle,
} from '@/components/ui/topology-group'
import {
  TopologyNodeCard,
  TopologyNodeDescription,
  TopologyNodeHeader,
  TopologyNodeIcon,
  TopologyNodeStatusDot,
  TopologyNodeTitle,
} from '@/components/ui/topology-node'
import type { TopologyNodeKind } from '@/lib/topology'

const items: { label: string; subtitle: string; kind: TopologyNodeKind }[] = [
  { label: '订单库', subtitle: 'PostgreSQL 16', kind: 'database' },
  { label: '库存缓存', subtitle: 'Redis · 6 分片', kind: 'cache' },
  { label: '订单事件', subtitle: 'Kafka · 24 分区', kind: 'queue' },
]

export function Example() {
  const [collapsed, setCollapsed] = React.useState(true)
  return (
    <TopologyGroupSurface kind="subnet" hue="peach" collapsed={collapsed} className="h-auto w-[264px]">
      <TopologyGroupHeader>
        <TopologyGroupCollapseTrigger onClick={() => setCollapsed((v) => !v)} />
        <TopologyGroupBadge />
        <TopologyGroupTitle>数据层</TopologyGroupTitle>
        <TopologyGroupDescription>10.20.3.0/24</TopologyGroupDescription>
        <TopologyGroupSummary>3 个节点</TopologyGroupSummary>
      </TopologyGroupHeader>
      {!collapsed && (
        <TopologyGroupContent className="flex flex-col gap-2">
          {items.map((item) => (
            <TopologyNodeCard key={item.label} kind={item.kind} density="compact" className="w-full">
              <TopologyNodeHeader>
                <TopologyNodeIcon />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <TopologyNodeTitle>{item.label}</TopologyNodeTitle>
                    <TopologyNodeStatusDot />
                  </div>
                  <TopologyNodeDescription>{item.subtitle}</TopologyNodeDescription>
                </div>
              </TopologyNodeHeader>
            </TopologyNodeCard>
          ))}
        </TopologyGroupContent>
      )}
    </TopologyGroupSurface>
  )
}`

function GroupDemo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
      <TopologyGroupSurface kind="az" hue="accent" className="min-h-[168px]">
        <TopologyGroupHeader>
          <TopologyGroupBadge>AZ-A</TopologyGroupBadge>
          <TopologyGroupTitle>可用区 AZ-A · 核心区</TopologyGroupTitle>
          <TopologyGroupDescription>10.20.1.0/24</TopologyGroupDescription>
          <TopologyGroupSummary>4 节点在线</TopologyGroupSummary>
        </TopologyGroupHeader>
        <TopologyGroupContent>
          <TopologyNodeCard kind="service" hue="accent" density="compact" className="w-full">
            <TopologyNodeHeader>
              <TopologyNodeIcon />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <TopologyNodeTitle>Auth Service</TopologyNodeTitle>
                  <TopologyNodeStatusDot />
                </div>
                <TopologyNodeDescription>k8s · 6 pods</TopologyNodeDescription>
              </div>
            </TopologyNodeHeader>
          </TopologyNodeCard>
        </TopologyGroupContent>
      </TopologyGroupSurface>

      <TopologyGroupSurface kind="vlan" hue="peach" status="warning" className="min-h-[168px]">
        <TopologyGroupHeader>
          <TopologyGroupBadge>VLAN 20</TopologyGroupBadge>
          <TopologyGroupTitle>服务器网</TopologyGroupTitle>
          <TopologyGroupDescription>192.168.20.0/24</TopologyGroupDescription>
          <TopologyGroupSummary>1 节点告警</TopologyGroupSummary>
        </TopologyGroupHeader>
        <TopologyGroupContent>
          <TopologyNodeCard
            kind="nas"
            hue="peach"
            status="warning"
            density="compact"
            className="w-full"
          >
            <TopologyNodeHeader>
              <TopologyNodeIcon />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <TopologyNodeTitle>主存储 NAS</TopologyNodeTitle>
                  <TopologyNodeStatusDot />
                </div>
                <TopologyNodeDescription>192.168.20.20 · 49°C</TopologyNodeDescription>
              </div>
            </TopologyNodeHeader>
          </TopologyNodeCard>
        </TopologyGroupContent>
      </TopologyGroupSurface>
    </div>
  )
}

const GROUP_CODE = `import {
  TopologyGroupBadge,
  TopologyGroupContent,
  TopologyGroupDescription,
  TopologyGroupHeader,
  TopologyGroupSummary,
  TopologyGroupSurface,
  TopologyGroupTitle,
} from '@/components/ui/topology-group'
import {
  TopologyNodeCard,
  TopologyNodeDescription,
  TopologyNodeHeader,
  TopologyNodeIcon,
  TopologyNodeStatusDot,
  TopologyNodeTitle,
} from '@/components/ui/topology-node'

export function Example() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
      <TopologyGroupSurface kind="az" hue="accent" className="min-h-[168px]">
        <TopologyGroupHeader>
          <TopologyGroupBadge>AZ-A</TopologyGroupBadge>
          <TopologyGroupTitle>可用区 AZ-A · 核心区</TopologyGroupTitle>
          <TopologyGroupDescription>10.20.1.0/24</TopologyGroupDescription>
          <TopologyGroupSummary>4 节点在线</TopologyGroupSummary>
        </TopologyGroupHeader>
        <TopologyGroupContent>
          <TopologyNodeCard kind="service" hue="accent" density="compact" className="w-full">
            <TopologyNodeHeader>
              <TopologyNodeIcon />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <TopologyNodeTitle>Auth Service</TopologyNodeTitle>
                  <TopologyNodeStatusDot />
                </div>
                <TopologyNodeDescription>k8s · 6 pods</TopologyNodeDescription>
              </div>
            </TopologyNodeHeader>
          </TopologyNodeCard>
        </TopologyGroupContent>
      </TopologyGroupSurface>

      <TopologyGroupSurface kind="vlan" hue="peach" status="warning" className="min-h-[168px]">
        <TopologyGroupHeader>
          <TopologyGroupBadge>VLAN 20</TopologyGroupBadge>
          <TopologyGroupTitle>服务器网</TopologyGroupTitle>
          <TopologyGroupDescription>192.168.20.0/24</TopologyGroupDescription>
          <TopologyGroupSummary>1 节点告警</TopologyGroupSummary>
        </TopologyGroupHeader>
        <TopologyGroupContent>
          <TopologyNodeCard kind="nas" hue="peach" status="warning" density="compact" className="w-full">
            <TopologyNodeHeader>
              <TopologyNodeIcon />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <TopologyNodeTitle>主存储 NAS</TopologyNodeTitle>
                  <TopologyNodeStatusDot />
                </div>
                <TopologyNodeDescription>192.168.20.20 · 49°C</TopologyNodeDescription>
              </div>
            </TopologyNodeHeader>
          </TopologyNodeCard>
        </TopologyGroupContent>
      </TopologyGroupSurface>
    </div>
  )
}`

const demo: ComponentDemoGroup = {
  hero: {
    surface: 'canvas',
    align: 'center',
    minHeight: 240,
    code: GROUP_CODE,
    render: () => <GroupDemo />,
  },
  examples: [
    {
      id: 'collapse',
      title: '收起',
      minHeight: 320,
      align: 'center',
      surface: 'canvas',
      code: GROUP_COLLAPSE_CODE,
      render: () => <GroupCollapseDemo />,
    },
    {
      id: 'states-and-defaults',
      title: '故障、选中、弱化与默认摘要',
      description: 'TopologyGroupBadge 和 TopologyGroupSummary 不传 children 时自动按 kind / status 生成默认文案。',
      minHeight: 200,
      align: 'center',
      surface: 'canvas',
      render: () => (
        <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          <TopologyGroupSurface kind="cluster" status="error" selected className="min-h-32">
            <TopologyGroupHeader>
              <TopologyGroupBadge />
              <TopologyGroupTitle>华南推理集群</TopologyGroupTitle>
              <TopologyGroupSummary />
            </TopologyGroupHeader>
          </TopologyGroupSurface>
          <TopologyGroupSurface kind="rack" hue="aqua" dimmed className="min-h-32">
            <TopologyGroupHeader>
              <TopologyGroupBadge />
              <TopologyGroupTitle>A03 备用机柜</TopologyGroupTitle>
              <TopologyGroupSummary />
            </TopologyGroupHeader>
          </TopologyGroupSurface>
        </div>
      ),
      code: `import {
  TopologyGroupBadge,
  TopologyGroupHeader,
  TopologyGroupSummary,
  TopologyGroupSurface,
  TopologyGroupTitle,
} from '@/components/ui/topology-group'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <TopologyGroupSurface kind="cluster" status="error" selected className="min-h-32">
        <TopologyGroupHeader>
          <TopologyGroupBadge />
          <TopologyGroupTitle>华南推理集群</TopologyGroupTitle>
          <TopologyGroupSummary />
        </TopologyGroupHeader>
      </TopologyGroupSurface>
      <TopologyGroupSurface kind="rack" hue="aqua" dimmed className="min-h-32">
        <TopologyGroupHeader>
          <TopologyGroupBadge />
          <TopologyGroupTitle>A03 备用机柜</TopologyGroupTitle>
          <TopologyGroupSummary />
        </TopologyGroupHeader>
      </TopologyGroupSurface>
    </div>
  )
}`,
    },
  ],
}

export default demo
