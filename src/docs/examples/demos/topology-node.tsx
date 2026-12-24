import * as React from 'react'
import { ArrowClockwiseIcon, LightningIcon, PowerIcon, TerminalWindowIcon } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import { TopologyToolbarButton } from '@/components/ui/topology-controls'
import {
  TopologyNodeBadge,
  TopologyNodeCard,
  TopologyNodeCount,
  TopologyNodeDescription,
  TopologyNodeFooter,
  TopologyNodeHandle,
  TopologyNodeHeader,
  TopologyNodeIcon,
  TopologyNodeMetric,
  TopologyNodeMetrics,
  TopologyNodeStatusDot,
  TopologyNodeTitle,
  TopologyNodeToolbar,
  TopologyKindIcon,
  useTopologyNodeState,
  type TopologyNodeProps,
} from '@/components/ui/topology-node'
import { StatusPill } from '@/components/ui/status-pill'
import {
  TOPOLOGY_KIND_META,
  type TopologyFlowEdge,
  type TopologyFlowNode,
  type TopologyNodeKind,
  type TopologySelection,
} from '@/lib/topology'
import { ORDER_NODES, ORDER_EDGES, ORDER_GRAPH_CODE } from './shared-topology'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function NodeToolbarDemo() {
  const [selection, setSelection] = React.useState<TopologySelection | null>({
    type: 'node',
    id: 'o-order',
  })
  return (
    <div className="h-[380px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={ORDER_NODES}
        edges={ORDER_EDGES}
        density="compact"
        selection={selection}
        onSelectionChange={setSelection}
      >
        <TopologyNodeToolbar>
          <TopologyToolbarButton tooltip="重启" aria-label="重启">
            <ArrowClockwiseIcon size={15} />
          </TopologyToolbarButton>
          <TopologyToolbarButton tooltip="查看日志" aria-label="查看日志">
            <TerminalWindowIcon size={15} />
          </TopologyToolbarButton>
          <TopologyToolbarButton tooltip="下线" aria-label="下线">
            <PowerIcon size={15} />
          </TopologyToolbarButton>
        </TopologyNodeToolbar>
      </TopologyCanvas>
    </div>
  )
}

const NODE_TOOLBAR_CODE = `import * as React from 'react'
import { ArrowClockwiseIcon, PowerIcon, TerminalWindowIcon } from '@phosphor-icons/react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import { TopologyToolbarButton } from '@/components/ui/topology-controls'
import { TopologyNodeToolbar } from '@/components/ui/topology-node'
import type { TopologyFlowEdge, TopologyFlowNode, TopologySelection } from '@/lib/topology'

// 节点右上角的数字角标来自 data.alerts
${ORDER_GRAPH_CODE}

export function Example() {
  const [selection, setSelection] = React.useState<TopologySelection | null>({
    type: 'node',
    id: 'o-order',
  })
  return (
    <div className="h-[380px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={nodes}
        edges={edges}
        density="compact"
        selection={selection}
        onSelectionChange={setSelection}
      >
        {/* 直接放在画布里，跟随当前选中的节点 */}
        <TopologyNodeToolbar>
          <TopologyToolbarButton tooltip="重启" aria-label="重启">
            <ArrowClockwiseIcon size={15} />
          </TopologyToolbarButton>
          <TopologyToolbarButton tooltip="查看日志" aria-label="查看日志">
            <TerminalWindowIcon size={15} />
          </TopologyToolbarButton>
          <TopologyToolbarButton tooltip="下线" aria-label="下线">
            <PowerIcon size={15} />
          </TopologyToolbarButton>
        </TopologyNodeToolbar>
      </TopologyCanvas>
    </div>
  )
}`

function KindsDemo() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {(Object.keys(TOPOLOGY_KIND_META) as TopologyNodeKind[]).map((kind) => (
        <div key={kind} className="flex items-center gap-2.5 rounded-inner bg-glaze-n0 p-2.5">
          <ItemIcon hue={TOPOLOGY_KIND_META[kind].defaultHue} size="sm" className="shrink-0">
            <TopologyKindIcon kind={kind} />
          </ItemIcon>
          <div className="min-w-0">
            <div className="truncate text-xs font-medium text-glaze-n900">
              {TOPOLOGY_KIND_META[kind].label}
            </div>
            <div className="truncate font-glaze-mono text-xs text-glaze-n600">
              {kind}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

const KINDS_CODE = `import { ItemIcon } from '@/components/ui/item-icon'
import { TopologyKindIcon } from '@/components/ui/topology-node'
import { TOPOLOGY_KIND_META, type TopologyNodeKind } from '@/lib/topology'

// kind 决定默认图标和颜色，hue 和 icon 可以单独覆盖
const kinds = Object.keys(TOPOLOGY_KIND_META) as TopologyNodeKind[]

export function Example() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {kinds.map((kind) => (
        <div key={kind} className="flex items-center gap-2.5 rounded-inner bg-glaze-n0 p-2.5">
          {/* 在别处单独用图标 */}
          <ItemIcon hue={TOPOLOGY_KIND_META[kind].defaultHue} size="sm" className="shrink-0">
            <TopologyKindIcon kind={kind} />
          </ItemIcon>
          <div className="min-w-0">
            <div className="truncate text-xs font-medium text-glaze-n900">{TOPOLOGY_KIND_META[kind].label}</div>
            <div className="truncate font-glaze-mono text-xs text-glaze-n600">{kind}</div>
          </div>
        </div>
      ))}
    </div>
  )
}`

function NodeCardsDemo() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-4">
      <TopologyNodeCard kind="gateway" tone="ink" hue="sky">
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>API Gateway</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>10.20.0.10 · TLS 1.3</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
        <TopologyNodeMetrics>
          <TopologyNodeMetric label="QPS" value="12.4k" />
          <TopologyNodeMetric label="P99" value="14ms" />
        </TopologyNodeMetrics>
        <TopologyNodeFooter>
          <TopologyNodeBadge>HA ×2</TopologyNodeBadge>
        </TopologyNodeFooter>
      </TopologyNodeCard>

      <TopologyNodeCard kind="service" hue="accent" status="warning" selected>
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>Order Service</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>k8s · 12 pods</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
        <TopologyNodeMetrics>
          <TopologyNodeMetric label="CPU" value="76%" status="warning" />
          <TopologyNodeMetric label="P95" value="68ms" status="warning" />
        </TopologyNodeMetrics>
        <TopologyNodeFooter>
          <span />
          <StatusPill status="warning" size="sm">
            延迟偏高
          </StatusPill>
        </TopologyNodeFooter>
      </TopologyNodeCard>

      <TopologyNodeCard kind="switch" hue="aqua">
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>核心万兆交换机</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>192.168.10.2 · 8×SFP+</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
        <TopologyNodeMetrics>
          <TopologyNodeMetric label="吞吐" value="11.8G" />
          <TopologyNodeMetric label="温度" value="43°C" />
        </TopologyNodeMetrics>
        <TopologyNodeFooter>
          <TopologyNodeBadge>LACP 20G</TopologyNodeBadge>
        </TopologyNodeFooter>
      </TopologyNodeCard>
    </div>
  )
}

const NODE_CARDS_CODE = `import { StatusPill } from '@/components/ui/status-pill'
import {
  TopologyNodeBadge,
  TopologyNodeCard,
  TopologyNodeDescription,
  TopologyNodeFooter,
  TopologyNodeHeader,
  TopologyNodeIcon,
  TopologyNodeMetric,
  TopologyNodeMetrics,
  TopologyNodeStatusDot,
  TopologyNodeTitle,
} from '@/components/ui/topology-node'

export function Example() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-4">
      <TopologyNodeCard kind="gateway" tone="ink" hue="sky">
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>API Gateway</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>10.20.0.10 · TLS 1.3</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
        <TopologyNodeMetrics>
          <TopologyNodeMetric label="QPS" value="12.4k" />
          <TopologyNodeMetric label="P99" value="14ms" />
        </TopologyNodeMetrics>
        <TopologyNodeFooter>
          <TopologyNodeBadge>HA ×2</TopologyNodeBadge>
        </TopologyNodeFooter>
      </TopologyNodeCard>

      <TopologyNodeCard kind="service" hue="accent" status="warning" selected>
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>Order Service</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>k8s · 12 pods</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
        <TopologyNodeMetrics>
          <TopologyNodeMetric label="CPU" value="76%" status="warning" />
          <TopologyNodeMetric label="P95" value="68ms" status="warning" />
        </TopologyNodeMetrics>
        <TopologyNodeFooter>
          <span />
          <StatusPill status="warning" size="sm">
            延迟偏高
          </StatusPill>
        </TopologyNodeFooter>
      </TopologyNodeCard>

      <TopologyNodeCard kind="switch" hue="aqua">
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>核心万兆交换机</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>192.168.10.2 · 8×SFP+</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
        <TopologyNodeMetrics>
          <TopologyNodeMetric label="吞吐" value="11.8G" />
          <TopologyNodeMetric label="温度" value="43°C" />
        </TopologyNodeMetrics>
        <TopologyNodeFooter>
          <TopologyNodeBadge>LACP 20G</TopologyNodeBadge>
        </TopologyNodeFooter>
      </TopologyNodeCard>
    </div>
  )
}`

const CUSTOM_NODES: TopologyFlowNode[] = [
  {
    id: 'c-web',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: '商城前端', subtitle: 'Next.js · 6 pods', kind: 'client', hue: 'sky', metrics: [{ label: 'P95', value: '180ms' }] },
  },
  {
    id: 'c-order',
    type: 'service',
    position: { x: 0, y: 0 },
    width: 176,
    height: 88,
    data: { label: '订单服务', subtitle: 'k8s · 8 pods', kind: 'service', hue: 'accent', status: 'warning', metrics: [{ label: 'CPU', value: '74%', status: 'warning' }] },
  },
  {
    id: 'c-pay',
    type: 'service',
    position: { x: 0, y: 0 },
    width: 176,
    height: 88,
    data: { label: '支付服务', subtitle: 'k8s · 4 pods', kind: 'service', hue: 'mint', metrics: [{ label: '成功率', value: '99.8%' }] },
  },
  {
    id: 'c-pg',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: '订单库', subtitle: 'PostgreSQL 16', kind: 'database', hue: 'peach', metrics: [{ label: '连接', value: '284/500' }] },
  },
]

const CUSTOM_EDGES: TopologyFlowEdge[] = [
  { id: 'ce-1', source: 'c-web', target: 'c-order', type: 'topologyEdge', data: { label: '1.2k rps' } },
  { id: 'ce-2', source: 'c-order', target: 'c-pay', type: 'topologyEdge', data: { label: 'gRPC', status: 'normal' } },
  { id: 'ce-3', source: 'c-order', target: 'c-pg', type: 'topologyEdge', data: { label: '11ms', status: 'warning' } },
]

function ServiceNode({ id, data, selected }: TopologyNodeProps) {
  const state = useTopologyNodeState(id, { selected, status: data.status })
  const metric = data.metrics?.[0]
  return (
    <TopologyNodeCard
      kind={data.kind}
      hue={data.hue}
      status={state.status}
      selected={state.selected}
      dimmed={state.dimmed}
      density="compact"
      className="w-[176px] cursor-pointer"
    >
      <TopologyNodeHandle type="target" />
      <TopologyNodeHeader className="items-center">
        <TopologyNodeIcon />
        <div className="min-w-0 flex-1">
          <TopologyNodeTitle className="block">{data.label}</TopologyNodeTitle>
          <TopologyNodeDescription>{data.subtitle}</TopologyNodeDescription>
        </div>
      </TopologyNodeHeader>
      {metric && (
        <TopologyNodeFooter>
          <TopologyNodeBadge>
            {metric.label} {metric.value}
          </TopologyNodeBadge>
          <TopologyNodeStatusDot />
        </TopologyNodeFooter>
      )}
      <TopologyNodeHandle type="source" />
    </TopologyNodeCard>
  )
}

const CUSTOM_NODE_TYPES = { service: ServiceNode }

function CustomNodeDemo() {
  return (
    <div className="h-[300px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={CUSTOM_NODES} edges={CUSTOM_EDGES} nodeTypes={CUSTOM_NODE_TYPES} />
    </div>
  )
}

const CUSTOM_NODE_CODE = `import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyNodeBadge,
  TopologyNodeCard,
  TopologyNodeDescription,
  TopologyNodeFooter,
  TopologyNodeHandle,
  TopologyNodeHeader,
  TopologyNodeIcon,
  TopologyNodeStatusDot,
  TopologyNodeTitle,
  useTopologyNodeState,
  type TopologyNodeProps,
} from '@/components/ui/topology-node'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

function ServiceNode({ id, data, selected }: TopologyNodeProps) {
  const state = useTopologyNodeState(id, { selected, status: data.status })
  const metric = data.metrics?.[0]
  return (
    <TopologyNodeCard
      kind={data.kind}
      hue={data.hue}
      status={state.status}
      selected={state.selected}
      dimmed={state.dimmed}
      density="compact"
      className="w-[176px] cursor-pointer"
    >
      <TopologyNodeHandle type="target" />
      <TopologyNodeHeader className="items-center">
        <TopologyNodeIcon />
        <div className="min-w-0 flex-1">
          <TopologyNodeTitle className="block">{data.label}</TopologyNodeTitle>
          <TopologyNodeDescription>{data.subtitle}</TopologyNodeDescription>
        </div>
      </TopologyNodeHeader>
      {metric && (
        <TopologyNodeFooter>
          <TopologyNodeBadge>
            {metric.label} {metric.value}
          </TopologyNodeBadge>
          <TopologyNodeStatusDot />
        </TopologyNodeFooter>
      )}
      <TopologyNodeHandle type="source" />
    </TopologyNodeCard>
  )
}

// 放在组件外，避免每次渲染生成新对象
const nodeTypes = { service: ServiceNode }

const nodes: TopologyFlowNode[] = [
  {
    id: 'c-web',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: '商城前端', subtitle: 'Next.js · 6 pods', kind: 'client', hue: 'sky', metrics: [{ label: 'P95', value: '180ms' }] },
  },
  // 尺寸和内置卡片不同，写上 width / height，自动布局按它排
  {
    id: 'c-order',
    type: 'service',
    position: { x: 0, y: 0 },
    width: 176,
    height: 88,
    data: { label: '订单服务', subtitle: 'k8s · 8 pods', kind: 'service', hue: 'accent', status: 'warning', metrics: [{ label: 'CPU', value: '74%', status: 'warning' }] },
  },
  {
    id: 'c-pay',
    type: 'service',
    position: { x: 0, y: 0 },
    width: 176,
    height: 88,
    data: { label: '支付服务', subtitle: 'k8s · 4 pods', kind: 'service', hue: 'mint', metrics: [{ label: '成功率', value: '99.8%' }] },
  },
  {
    id: 'c-pg',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: '订单库', subtitle: 'PostgreSQL 16', kind: 'database', hue: 'peach', metrics: [{ label: '连接', value: '284/500' }] },
  },
]

const edges: TopologyFlowEdge[] = [
  { id: 'ce-1', source: 'c-web', target: 'c-order', type: 'topologyEdge', data: { label: '1.2k rps' } },
  { id: 'ce-2', source: 'c-order', target: 'c-pay', type: 'topologyEdge', data: { label: 'gRPC', status: 'normal' } },
  { id: 'ce-3', source: 'c-order', target: 'c-pg', type: 'topologyEdge', data: { label: '11ms', status: 'warning' } },
]

export function Example() {
  return (
    <div className="h-[300px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={nodes} edges={edges} nodeTypes={nodeTypes} />
    </div>
  )
}`

const demo: ComponentDemoGroup = {
  hero: {
    surface: 'canvas',
    align: 'center',
    minHeight: 220,
    code: NODE_CARDS_CODE,
    render: () => <NodeCardsDemo />,
  },
  examples: [
    {
      id: 'custom-node',
      title: '自定义节点',
      description: '用部件写节点组件，起一个新类型名在 nodeTypes 里注册，可以和内置节点混用。',
      minHeight: 300,
      align: 'start',
      surface: 'canvas',
      code: CUSTOM_NODE_CODE,
      render: () => <CustomNodeDemo />,
    },
    {
      id: 'toolbar',
      title: '操作条和告警数',
      minHeight: 400,
      align: 'start',
      surface: 'canvas',
      code: NODE_TOOLBAR_CODE,
      render: () => <NodeToolbarDemo />,
    },
    {
      id: 'kinds',
      title: '节点类型',
      minHeight: 320,
      align: 'center',
      surface: 'canvas',
      code: KINDS_CODE,
      render: () => <KindsDemo />,
    },
    {
      id: 'states-and-count',
      title: '异常态、弱化态、自定义图标与告警角标',
      description: '展示 error / disabled 状态、dimmed 弱化、柔彩 tone、TopologyNodeIcon 自定义图标与 TopologyNodeCount 角标。',
      minHeight: 220,
      align: 'center',
      surface: 'canvas',
      render: () => (
        <div className="flex flex-wrap items-start justify-center gap-4">
          <TopologyNodeCard kind="firewall" status="error" density="compact">
            <TopologyNodeCount count={5} />
            <TopologyNodeHeader>
              <TopologyNodeIcon><LightningIcon size={16} weight="bold" /></TopologyNodeIcon>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <TopologyNodeTitle>边界防火墙</TopologyNodeTitle>
                  <TopologyNodeStatusDot />
                </div>
                <TopologyNodeDescription>异常中断 · 5 条告警</TopologyNodeDescription>
              </div>
            </TopologyNodeHeader>
          </TopologyNodeCard>

          <TopologyNodeCard kind="service" tone="accent" hue="accent" density="compact">
            <TopologyNodeHeader>
              <TopologyNodeIcon />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <TopologyNodeTitle>柔彩强调节点</TopologyNodeTitle>
                  <TopologyNodeStatusDot />
                </div>
                <TopologyNodeDescription>tone=&quot;accent&quot;</TopologyNodeDescription>
              </div>
            </TopologyNodeHeader>
          </TopologyNodeCard>

          <TopologyNodeCard kind="database" status="disabled" dimmed density="compact">
            <TopologyNodeHeader>
              <TopologyNodeIcon />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1.5">
                  <TopologyNodeTitle>停用弱化节点</TopologyNodeTitle>
                  <TopologyNodeStatusDot />
                </div>
                <TopologyNodeDescription>status=&quot;disabled&quot; · dimmed</TopologyNodeDescription>
              </div>
            </TopologyNodeHeader>
          </TopologyNodeCard>
        </div>
      ),
      code: `import { LightningIcon } from '@phosphor-icons/react'
import {
  TopologyNodeCard,
  TopologyNodeCount,
  TopologyNodeDescription,
  TopologyNodeHeader,
  TopologyNodeIcon,
  TopologyNodeStatusDot,
  TopologyNodeTitle,
} from '@/components/ui/topology-node'

export function Example() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-4">
      <TopologyNodeCard kind="firewall" status="error" density="compact">
        <TopologyNodeCount count={5} />
        <TopologyNodeHeader>
          <TopologyNodeIcon><LightningIcon size={16} weight="bold" /></TopologyNodeIcon>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>边界防火墙</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>异常中断 · 5 条告警</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
      </TopologyNodeCard>

      <TopologyNodeCard kind="service" tone="accent" hue="accent" density="compact">
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>柔彩强调节点</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>tone=&quot;accent&quot;</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
      </TopologyNodeCard>

      <TopologyNodeCard kind="database" status="disabled" dimmed density="compact">
        <TopologyNodeHeader>
          <TopologyNodeIcon />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-1.5">
              <TopologyNodeTitle>停用弱化节点</TopologyNodeTitle>
              <TopologyNodeStatusDot />
            </div>
            <TopologyNodeDescription>status=&quot;disabled&quot; · dimmed</TopologyNodeDescription>
          </div>
        </TopologyNodeHeader>
      </TopologyNodeCard>
    </div>
  )
}`,
    },
  ],
}

export default demo
