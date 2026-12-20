import * as React from 'react'
import { ArrowClockwise, Power, TerminalWindow } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { ItemIcon } from '@/components/ui/item-icon'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyLegend,
  TopologyMinimap,
  TopologyToolbar,
  TopologyToolbarButton,
  TopologyToolbarCollapseToggle,
  TopologyToolbarDensityToggle,
  TopologyToolbarDirectionToggle,
  TopologyToolbarFlowToggle,
  TopologyToolbarGroup,
  TopologyToolbarSearch,
  TopologyToolbarSeparator,
  TopologyToolbarStatusFilter,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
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
import { TopologyInspector } from '@/components/ui/topology-inspector'
import {
  TopologyNodeBadge,
  TopologyNodeCard,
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
import type { Status } from '@/lib/tokens'
import {
  TOPOLOGY_KIND_META,
  computeFaultImpact,
  findTopologyPath,
  type TopologyDirection,
  type TopologyFlowEdge,
  type TopologyFlowNode,
  type TopologyNodeKind,
  type TopologySelection,
} from '@/lib/topology'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const SAMPLE_NODES: TopologyFlowNode[] = [
  {
    id: 'g-prod',
    type: 'topologyGroup',
    position: { x: 290, y: 20 },
    style: { width: 516, height: 274 },
    data: {
      label: 'VPC 生产区 · AZ-A',
      subtitle: '10.20.1.0/24',
      kind: 'vpc',
      badge: 'VPC',
      hue: 'periwinkle',
      summary: '3 节点在线',
    },
  },
  {
    id: 'n-gw',
    type: 'topologyNode',
    position: { x: 20, y: 112 },
    data: {
      label: 'API Gateway',
      subtitle: '10.20.0.10 · TLS 1.3',
      kind: 'gateway',
      tone: 'sky-dark',
      hue: 'sky',
      status: 'normal',
      badge: 'HA ×2',
      metrics: [
        { label: 'QPS', value: '12.4k' },
        { label: 'P99', value: '14ms' },
      ],
      series: [11, 12, 13, 14, 15, 13, 14, 15, 14, 13, 14, 14],
      seriesLabel: '网关 P99 延迟',
      seriesUnit: 'ms',
    },
  },
  {
    id: 'n-api',
    type: 'topologyNode',
    parentId: 'g-prod',
    extent: 'parent',
    position: { x: 20, y: 92 },
    data: {
      label: 'Order Service',
      subtitle: 'k8s · 8 pods',
      kind: 'service',
      hue: 'periwinkle',
      status: 'warning',
      statusLabel: '延迟偏高',
      badge: 'v4.2',
      metrics: [
        { label: 'CPU', value: '74%', status: 'warning' },
        { label: 'P95', value: '62ms', status: 'warning' },
      ],
      series: [42, 46, 51, 54, 59, 61, 65, 62, 63, 60, 61, 62],
      seriesLabel: 'P95 延迟',
      seriesUnit: 'ms',
      events: [
        { id: 'ev1', time: '14:22:10', message: '连接池水位超过 80%，已触发自动扩容', status: 'warning' },
      ],
    },
  },
  {
    id: 'n-redis',
    type: 'topologyNode',
    parentId: 'g-prod',
    extent: 'parent',
    position: { x: 274, y: 54 },
    data: {
      label: 'Redis Cluster',
      subtitle: '6 shards · 0.4ms',
      kind: 'cache',
      hue: 'rose',
      status: 'normal',
      metrics: [
        { label: '命中率', value: '98.4%' },
        { label: '内存', value: '52%' },
      ],
    },
  },
  {
    id: 'n-pg',
    type: 'topologyNode',
    parentId: 'g-prod',
    extent: 'parent',
    position: { x: 274, y: 164 },
    data: {
      label: 'PostgreSQL Primary',
      subtitle: '16vCPU · NVMe',
      kind: 'database',
      hue: 'peach',
      status: 'normal',
      metrics: [
        { label: 'IOPS', value: '12.1k' },
        { label: '连接', value: '284/500' },
      ],
    },
  },
]

const SAMPLE_EDGES: TopologyFlowEdge[] = [
  {
    id: 'e-gw-api',
    source: 'n-gw',
    target: 'n-api',
    type: 'topologyEdge',
    data: { label: 'gRPC · 62ms', protocol: 'gRPC mTLS', bandwidth: '4.8k rps', latency: '62ms', status: 'warning' },
  },
  {
    id: 'e-api-redis',
    source: 'n-api',
    target: 'n-redis',
    type: 'topologyEdge',
    data: { label: '0.4ms', protocol: 'RESP TLS', bandwidth: '16k ops/s', latency: '0.4ms', status: 'normal' },
  },
  {
    id: 'e-api-pg',
    source: 'n-api',
    target: 'n-pg',
    type: 'topologyEdge',
    data: { label: 'SQL · 11ms', protocol: 'PG SSL', bandwidth: '2.4k qps', latency: '11ms', status: 'normal' },
  },
]

function CanvasInteractiveDemo() {
  const [selection, setSelection] = React.useState<TopologySelection | null>({
    type: 'node',
    id: 'n-api',
  })
  return (
    <div className="h-[340px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={SAMPLE_NODES}
        edges={SAMPLE_EDGES}
        density="compact"
        selection={selection}
        onSelectionChange={setSelection}
      >
        <TopologyLegend position="top-left" />
      </TopologyCanvas>
    </div>
  )
}

function ControlsInteractiveDemo() {
  const [direction, setDirection] = React.useState<TopologyDirection>('LR')
  const [animateFlow, setAnimateFlow] = React.useState(true)
  const [searchQuery, setSearchQuery] = React.useState('')
  const [statusFilter, setStatusFilter] = React.useState<'all' | Status>('all')

  return (
    <div className="h-[460px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={SAMPLE_NODES}
        edges={SAMPLE_EDGES}
        direction={direction}
        animateFlow={animateFlow}
        density="compact"
        searchQuery={searchQuery}
        statusFilter={statusFilter}
        fitViewKey={direction}
      >
        <TopologyLegend position="top-left" />
        <TopologyToolbar position="bottom-center">
          <TopologyToolbarSearch
            value={searchQuery}
            onValueChange={setSearchQuery}
            className="w-26 sm:w-26"
          />
          <TopologyToolbarStatusFilter value={statusFilter} onValueChange={setStatusFilter} />
          <TopologyToolbarGroup>
            <TopologyToolbarDirectionToggle size="icon" onDirectionChange={setDirection} />
            <TopologyToolbarFlowToggle size="icon" onAnimateFlowChange={setAnimateFlow} />
          </TopologyToolbarGroup>
          <TopologyToolbarSeparator />
          <TopologyToolbarZoom />
        </TopologyToolbar>
        <TopologyMinimap
          position="top-right"
          style={{ width: 128, height: 78 }}
          className="hidden sm:block"
        />
      </TopologyCanvas>
    </div>
  )
}

// 下单链路：两个分组，用于折叠、路径和故障示例
const ORDER_NODES: TopologyFlowNode[] = [
  {
    id: 'o-app',
    type: 'topologyGroup',
    position: { x: 0, y: 0 },
    data: { label: '应用层', subtitle: '10.20.1.0/24', kind: 'subnet', hue: 'periwinkle' },
  },
  {
    id: 'o-data',
    type: 'topologyGroup',
    position: { x: 0, y: 0 },
    data: { label: '数据层', subtitle: '10.20.3.0/24', kind: 'subnet', hue: 'peach' },
  },
  {
    id: 'o-gw',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: 'API 网关', subtitle: '10.20.0.10', kind: 'gateway', hue: 'sky' },
  },
  {
    id: 'o-order',
    type: 'topologyNode',
    parentId: 'o-app',
    position: { x: 0, y: 0 },
    data: { label: '订单服务', subtitle: '8 个实例', kind: 'service', status: 'warning', alerts: 3 },
  },
  {
    id: 'o-stock',
    type: 'topologyNode',
    parentId: 'o-app',
    position: { x: 0, y: 0 },
    data: { label: '库存服务', subtitle: '4 个实例', kind: 'service', hue: 'mint' },
  },
  {
    id: 'o-pg',
    type: 'topologyNode',
    parentId: 'o-data',
    position: { x: 0, y: 0 },
    data: { label: '订单库', subtitle: 'PostgreSQL 16', kind: 'database' },
  },
  {
    id: 'o-redis',
    type: 'topologyNode',
    parentId: 'o-data',
    position: { x: 0, y: 0 },
    data: { label: '库存缓存', subtitle: 'Redis · 6 分片', kind: 'cache' },
  },
  {
    id: 'o-mq',
    type: 'topologyNode',
    parentId: 'o-data',
    position: { x: 0, y: 0 },
    data: { label: '订单事件', subtitle: 'Kafka · 24 分区', kind: 'queue' },
  },
  {
    id: 'o-pay',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: '支付渠道', subtitle: '微信 · 支付宝', kind: 'external' },
  },
]

const ORDER_EDGES: TopologyFlowEdge[] = [
  { id: 'oe-1', source: 'o-gw', target: 'o-order', type: 'topologyEdge', data: { label: '62ms', status: 'warning' } },
  { id: 'oe-2', source: 'o-gw', target: 'o-stock', type: 'topologyEdge', data: { label: '8ms' } },
  { id: 'oe-3', source: 'o-order', target: 'o-pg', type: 'topologyEdge', data: { label: '11ms' } },
  { id: 'oe-4', source: 'o-stock', target: 'o-redis', type: 'topologyEdge', data: { label: '0.4ms' } },
  { id: 'oe-5', source: 'o-order', target: 'o-mq', type: 'topologyEdge', data: { label: '4.6k/s', dashed: true } },
  { id: 'oe-6', source: 'o-order', target: 'o-pay', type: 'topologyEdge', data: { label: '回调', bidirectional: true } },
]

function CollapseDemo() {
  return (
    <div className="h-[380px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={ORDER_NODES}
        edges={ORDER_EDGES}
        density="compact"
        defaultCollapsedGroupIds={['o-data']}
      >
        <TopologyToolbar position="bottom-right">
          <TopologyToolbarCollapseToggle />
          <TopologyToolbarSeparator />
          <TopologyToolbarZoom />
        </TopologyToolbar>
      </TopologyCanvas>
    </div>
  )
}

const COLLAPSE_CODE = `<TopologyCanvas
  nodes={nodes}
  edges={edges}
  density="compact"
  defaultCollapsedGroupIds={['data']}
>
  <TopologyToolbar position="bottom-right">
    <TopologyToolbarCollapseToggle />
    <TopologyToolbarSeparator />
    <TopologyToolbarZoom />
  </TopologyToolbar>
</TopologyCanvas>`

const PATH_TARGETS = [
  { value: 'o-redis', label: '库存缓存' },
  { value: 'o-mq', label: '订单事件' },
  { value: 'o-pay', label: '支付渠道' },
]

function PathDemo() {
  const [target, setTarget] = React.useState('o-redis')
  const path = React.useMemo(() => findTopologyPath(ORDER_EDGES, 'o-gw', target), [target])

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <SegmentedControl size="sm" value={target} onValueChange={setTarget} options={PATH_TARGETS} />
      <div className="h-[360px] w-full overflow-hidden rounded-inner">
        <TopologyCanvas
          nodes={ORDER_NODES}
          edges={ORDER_EDGES}
          density="compact"
          highlight={path}
          traceOnSelect={false}
        />
      </div>
    </div>
  )
}

const PATH_CODE = `const [target, setTarget] = React.useState('redis')
// 跳数最少的路径；走不通时返回 null，画布不做高亮
const path = React.useMemo(() => findTopologyPath(edges, 'gateway', target), [target])

<TopologyCanvas nodes={nodes} edges={edges} highlight={path} traceOnSelect={false} />`

function FaultDemo() {
  const [failed, setFailed] = React.useState(false)
  const impact = React.useMemo(
    () => computeFaultImpact(ORDER_NODES, ORDER_EDGES, failed ? ['o-order'] : []),
    [failed],
  )

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <div className="flex items-center gap-3">
        <Button
          size="sm"
          variant={failed ? 'secondary' : 'danger'}
          onClick={() => setFailed((v) => !v)}
        >
          {failed ? '恢复' : '让订单服务故障'}
        </Button>
        {failed && (
          <StatusPill status="error" size="sm">
            影响 {impact.impactedCount} 个下游节点
          </StatusPill>
        )}
      </div>
      <div className="h-[360px] w-full overflow-hidden rounded-inner">
        <TopologyCanvas
          nodes={ORDER_NODES}
          edges={ORDER_EDGES}
          density="compact"
          nodeStatusOverrides={impact.nodeStatuses}
          edgeStatusOverrides={impact.edgeStatuses}
        />
      </div>
    </div>
  )
}

const FAULT_CODE = `const impact = React.useMemo(
  () => computeFaultImpact(nodes, edges, failed ? ['order'] : []),
  [failed],
)

<TopologyCanvas
  nodes={nodes}
  edges={edges}
  nodeStatusOverrides={impact.nodeStatuses}
  edgeStatusOverrides={impact.edgeStatuses}
/>`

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
            <ArrowClockwise size={15} />
          </TopologyToolbarButton>
          <TopologyToolbarButton tooltip="查看日志" aria-label="查看日志">
            <TerminalWindow size={15} />
          </TopologyToolbarButton>
          <TopologyToolbarButton tooltip="下线" aria-label="下线">
            <Power size={15} />
          </TopologyToolbarButton>
        </TopologyNodeToolbar>
      </TopologyCanvas>
    </div>
  )
}

const NODE_TOOLBAR_CODE = `<TopologyCanvas nodes={nodes} edges={edges} selection={selection} onSelectionChange={setSelection}>
  {/* 直接放在画布里，跟随当前选中的节点 */}
  <TopologyNodeToolbar>
    <TopologyToolbarButton tooltip="重启" aria-label="重启">
      <ArrowClockwise size={15} />
    </TopologyToolbarButton>
    <TopologyToolbarButton tooltip="查看日志" aria-label="查看日志">
      <TerminalWindow size={15} />
    </TopologyToolbarButton>
    <TopologyToolbarButton tooltip="下线" aria-label="下线">
      <Power size={15} />
    </TopologyToolbarButton>
  </TopologyNodeToolbar>
</TopologyCanvas>

// 节点右上角的数字角标来自 data.alerts
{ id: 'order', type: 'topologyNode', position, data: { label: '订单服务', status: 'warning', alerts: 3 } }`

function KindsDemo() {
  return (
    <div className="grid w-full max-w-3xl grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
      {(Object.keys(TOPOLOGY_KIND_META) as TopologyNodeKind[]).map((kind) => (
        <div key={kind} className="flex items-center gap-2.5 rounded-inner bg-glaze-n0 p-2.5">
          <ItemIcon hue={TOPOLOGY_KIND_META[kind].defaultHue} size="sm" className="shrink-0">
            <TopologyKindIcon kind={kind} size={16} />
          </ItemIcon>
          <div className="min-w-0">
            <div className="truncate text-[12px] leading-4 font-semibold text-glaze-n900">
              {TOPOLOGY_KIND_META[kind].label}
            </div>
            <div className="truncate font-glaze-mono text-[12px] leading-4 text-glaze-n600">
              {kind}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

const KINDS_CODE = `// kind 决定默认图标和颜色，hue 和 icon 可以单独覆盖
{ id: 'notify', type: 'topologyNode', position, data: { label: '发货通知', kind: 'function' } }
{ id: 'pay', type: 'topologyNode', position, data: { label: '支付渠道', kind: 'external', hue: 'mint' } }

// 在别处单独用图标
<TopologyKindIcon kind="model" size={18} />`

const LINK_NODES: TopologyFlowNode[] = [
  { id: 'l-gw', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'API 网关', kind: 'gateway', hue: 'sky' } },
  { id: 'l-pg', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '主库', kind: 'database' } },
  { id: 'l-replica', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '只读副本', kind: 'database', hue: 'aqua' } },
  { id: 'l-sw', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '核心交换机', kind: 'switch' } },
  { id: 'l-nas', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '存储', kind: 'nas' } },
  { id: 'l-ap', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '二楼 AP', kind: 'ap' } },
  { id: 'l-cam', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '门口摄像头', kind: 'camera' } },
]

const LINK_EDGES: TopologyFlowEdge[] = [
  { id: 'le-1', source: 'l-gw', target: 'l-pg', type: 'topologyEdge', data: { label: '单向' } },
  { id: 'le-2', source: 'l-pg', target: 'l-replica', type: 'topologyEdge', data: { label: '双向同步', bidirectional: true } },
  { id: 'le-3', source: 'l-sw', target: 'l-nas', type: 'topologyEdge', data: { label: '10GbE', arrow: false, curve: 'straight' } },
  { id: 'le-4', source: 'l-sw', target: 'l-ap', type: 'topologyEdge', data: { label: '2.5GbE', arrow: false, curve: 'straight' } },
  { id: 'le-5', source: 'l-sw', target: 'l-cam', type: 'topologyEdge', data: { label: 'PoE', arrow: false, curve: 'straight', animated: false } },
]

function EdgeDirectionDemo() {
  return (
    <div className="h-[340px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={LINK_NODES} edges={LINK_EDGES} density="compact" />
    </div>
  )
}

const EDGE_DIRECTION_CODE = `const edges: TopologyFlowEdge[] = [
  // 默认在目标端画箭头
  { id: 'e1', source: 'gw', target: 'pg', type: 'topologyEdge', data: { label: '单向' } },
  { id: 'e2', source: 'pg', target: 'replica', type: 'topologyEdge', data: { label: '双向同步', bidirectional: true } },
  // 网线这类没有方向的链路去掉箭头
  { id: 'e3', source: 'sw', target: 'nas', type: 'topologyEdge', data: { label: '10GbE', arrow: false, curve: 'straight' } },
  { id: 'e4', source: 'sw', target: 'cam', type: 'topologyEdge', data: { label: 'PoE', arrow: false, curve: 'straight', animated: false } },
]`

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

const GROUP_COLLAPSE_CODE = `const [collapsed, setCollapsed] = React.useState(true)

<TopologyGroupSurface kind="subnet" hue="peach" collapsed={collapsed} className="h-auto w-[264px]">
  <TopologyGroupHeader>
    <TopologyGroupCollapseTrigger onClick={() => setCollapsed((v) => !v)} />
    <TopologyGroupBadge />
    <TopologyGroupTitle>数据层</TopologyGroupTitle>
    <TopologyGroupDescription>10.20.3.0/24</TopologyGroupDescription>
    <TopologyGroupSummary>3 个节点</TopologyGroupSummary>
  </TopologyGroupHeader>
  {!collapsed && <TopologyGroupContent>{/* 节点 */}</TopologyGroupContent>}
</TopologyGroupSurface>`

function ViewControlsDemo() {
  const [density, setDensity] = React.useState<'compact' | 'detailed'>('compact')
  return (
    <div className="h-[400px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={SAMPLE_NODES} edges={SAMPLE_EDGES} density={density}>
        <TopologyToolbar position="bottom-center">
          <TopologyToolbarGroup>
            <TopologyToolbarDensityToggle onDensityChange={setDensity} />
            <TopologyToolbarCollapseToggle />
          </TopologyToolbarGroup>
          <TopologyToolbarSeparator />
          <TopologyToolbarZoom />
        </TopologyToolbar>
      </TopologyCanvas>
    </div>
  )
}

const VIEW_CONTROLS_CODE = `const [density, setDensity] = React.useState<'compact' | 'detailed'>('compact')

<TopologyCanvas nodes={nodes} edges={edges} density={density}>
  <TopologyToolbar position="bottom-center">
    <TopologyToolbarGroup>
      <TopologyToolbarDensityToggle onDensityChange={setDensity} />
      <TopologyToolbarCollapseToggle />
    </TopologyToolbarGroup>
    <TopologyToolbarSeparator />
    <TopologyToolbarZoom />
  </TopologyToolbar>
</TopologyCanvas>`

function EdgeStatesDemo() {
  const nodes: TopologyFlowNode[] = [
    {
      id: 's1',
      type: 'topologyNode',
      position: { x: 20, y: 20 },
      data: { label: '核心路由器', subtitle: '192.168.1.1', kind: 'router', hue: 'sky', density: 'compact' },
    },
    {
      id: 't1',
      type: 'topologyNode',
      position: { x: 330, y: 20 },
      data: { label: '汇聚交换机', subtitle: 'SFP+ 正常', kind: 'switch', hue: 'aqua', density: 'compact' },
    },
    {
      id: 's2',
      type: 'topologyNode',
      position: { x: 20, y: 120 },
      data: { label: '订单服务', subtitle: 'AZ-A', kind: 'service', hue: 'periwinkle', density: 'compact' },
    },
    {
      id: 't2',
      type: 'topologyNode',
      position: { x: 330, y: 120 },
      data: { label: '主数据库', subtitle: '写延迟偏高', kind: 'database', hue: 'peach', status: 'warning', density: 'compact' },
    },
    {
      id: 's3',
      type: 'topologyNode',
      position: { x: 20, y: 220 },
      data: { label: '电信备线 WAN2', subtitle: '热备通道', kind: 'internet', hue: 'mint', density: 'compact' },
    },
    {
      id: 't3',
      type: 'topologyNode',
      position: { x: 330, y: 220 },
      data: { label: '边界防火墙', subtitle: '故障中断', kind: 'firewall', hue: 'coral', status: 'error', density: 'compact' },
    },
  ]

  const edges: TopologyFlowEdge[] = [
    { id: 'ed-1', source: 's1', target: 't1', type: 'topologyEdge', data: { label: '10GbE · 0.2ms', status: 'normal', animated: true } },
    { id: 'ed-2', source: 's2', target: 't2', type: 'topologyEdge', data: { label: 'SQL · 68ms', status: 'warning', curve: 'bezier', animated: true } },
    { id: 'ed-3', source: 's3', target: 't3', type: 'topologyEdge', data: { label: '丢包 100%', status: 'error', dashed: true, animated: true } },
  ]

  return (
    <div className="h-[320px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={nodes} edges={edges} density="compact" />
    </div>
  )
}

function InspectorInteractiveDemo() {
  const [selection, setSelection] = React.useState<TopologySelection>({ type: 'node', id: 'n-api' })
  return (
    <div className="flex w-full justify-center">
      <TopologyInspector
        nodes={SAMPLE_NODES}
        edges={SAMPLE_EDGES}
        selection={selection}
        onSelect={setSelection}
      />
    </div>
  )
}

function NodeCardsDemo() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-4">
      <TopologyNodeCard kind="gateway" tone="sky-dark" hue="sky">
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

      <TopologyNodeCard kind="service" hue="periwinkle" status="warning" selected>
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

const NODE_CARDS_CODE = `<TopologyNodeCard kind="gateway" tone="sky-dark" hue="sky">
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

<TopologyNodeCard kind="service" hue="periwinkle" status="warning" selected>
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
    <StatusPill status="warning" size="sm">延迟偏高</StatusPill>
  </TopologyNodeFooter>
</TopologyNodeCard>`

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
    data: { label: '订单服务', subtitle: 'k8s · 8 pods', kind: 'service', hue: 'periwinkle', status: 'warning', metrics: [{ label: 'CPU', value: '74%', status: 'warning' }] },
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

const CUSTOM_NODE_CODE = `function ServiceNode({ id, data, selected }: TopologyNodeProps) {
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
          <TopologyNodeBadge>{metric.label} {metric.value}</TopologyNodeBadge>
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
  { id: 'web', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '商城前端', kind: 'client' } },
  // 尺寸和内置卡片不同，写上 width / height，自动布局按它排
  { id: 'order', type: 'service', position: { x: 0, y: 0 }, width: 176, height: 88, data: { label: '订单服务', kind: 'service' } },
]

<TopologyCanvas nodes={nodes} edges={edges} nodeTypes={nodeTypes} />`

function GroupDemo() {
  return (
    <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
      <TopologyGroupSurface kind="az" hue="periwinkle" className="min-h-[168px]">
        <TopologyGroupHeader>
          <TopologyGroupBadge>AZ-A</TopologyGroupBadge>
          <TopologyGroupTitle>可用区 AZ-A · 核心区</TopologyGroupTitle>
          <TopologyGroupDescription>10.20.1.0/24</TopologyGroupDescription>
          <TopologyGroupSummary>4 节点在线</TopologyGroupSummary>
        </TopologyGroupHeader>
        <TopologyGroupContent>
          <TopologyNodeCard kind="service" hue="periwinkle" density="compact" className="w-full">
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

const GROUP_CODE = `<TopologyGroupSurface kind="az" hue="periwinkle" className="min-h-[168px]">
  <TopologyGroupHeader>
    <TopologyGroupBadge>AZ-A</TopologyGroupBadge>
    <TopologyGroupTitle>可用区 AZ-A · 核心区</TopologyGroupTitle>
    <TopologyGroupDescription>10.20.1.0/24</TopologyGroupDescription>
    <TopologyGroupSummary>4 节点在线</TopologyGroupSummary>
  </TopologyGroupHeader>
  <TopologyGroupContent>
    <TopologyNodeCard kind="service" hue="periwinkle" density="compact" className="w-full">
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
</TopologyGroupSurface>`

export const TOPOLOGY_DEMOS: Record<string, ComponentDemoGroup> = {
  'topology-canvas': {
    hero: {
      surface: 'canvas',
      align: 'start',
      minHeight: 360,
      code: `<TopologyCanvas
  nodes={nodes}
  edges={edges}
  density="compact"
  selection={selection}
  onSelectionChange={setSelection}
>
  <TopologyLegend position="top-left" />
</TopologyCanvas>`,
      render: () => <CanvasInteractiveDemo />,
    },
    examples: [
      {
        id: 'collapse',
        title: '收起分组',
        minHeight: 400,
        align: 'start',
        surface: 'canvas',
        code: COLLAPSE_CODE,
        render: () => <CollapseDemo />,
      },
      {
        id: 'path',
        title: '高亮两点间的路径',
        minHeight: 420,
        align: 'start',
        surface: 'canvas',
        code: PATH_CODE,
        render: () => <PathDemo />,
      },
      {
        id: 'fault',
        title: '故障影响范围',
        description: '下游节点的上游全部故障时标为故障，还有其它可用上游时标为降级。',
        minHeight: 420,
        align: 'start',
        surface: 'canvas',
        code: FAULT_CODE,
        render: () => <FaultDemo />,
      },
    ],
  },
  'topology-node': {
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
    ],
  },
  'topology-group': {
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
    ],
  },
  'topology-edge': {
    hero: {
      surface: 'canvas',
      align: 'start',
      minHeight: 340,
      code: `<TopologyCanvas nodes={nodes} edges={[
  { id: 'e1', source: 's1', target: 't1', type: 'topologyEdge', data: { label: '10GbE · 0.2ms', status: 'normal', animated: true } },
  { id: 'e2', source: 's2', target: 't2', type: 'topologyEdge', data: { label: 'SQL · 68ms', status: 'warning', curve: 'bezier' } },
  { id: 'e3', source: 's3', target: 't3', type: 'topologyEdge', data: { label: '丢包 100%', status: 'error', dashed: true } },
]} />`,
      render: () => <EdgeStatesDemo />,
    },
    examples: [
      {
        id: 'direction',
        title: '方向和线型',
        minHeight: 360,
        align: 'start',
        surface: 'canvas',
        code: EDGE_DIRECTION_CODE,
        render: () => <EdgeDirectionDemo />,
      },
    ],
  },
  'topology-controls': {
    hero: {
      surface: 'canvas',
      align: 'start',
      minHeight: 460,
      code: `<TopologyCanvas nodes={nodes} edges={edges} direction={direction} animateFlow={animateFlow}>
  <TopologyLegend position="top-left" />
  <TopologyToolbar position="bottom-center">
    <TopologyToolbarSearch value={searchQuery} onValueChange={setSearchQuery} />
    <TopologyToolbarStatusFilter value={statusFilter} onValueChange={setStatusFilter} />
    <TopologyToolbarGroup>
      <TopologyToolbarDirectionToggle size="icon" onDirectionChange={setDirection} />
      <TopologyToolbarFlowToggle size="icon" onAnimateFlowChange={setAnimateFlow} />
    </TopologyToolbarGroup>
    <TopologyToolbarSeparator />
    <TopologyToolbarZoom />
  </TopologyToolbar>
  <TopologyMinimap position="top-right" style={{ width: 128, height: 78 }} />
</TopologyCanvas>`,
      render: () => <ControlsInteractiveDemo />,
    },
    examples: [
      {
        id: 'view',
        title: '密度和分组',
        minHeight: 420,
        align: 'start',
        surface: 'canvas',
        code: VIEW_CONTROLS_CODE,
        render: () => <ViewControlsDemo />,
      },
    ],
  },
  'topology-inspector': {
    hero: {
      surface: 'canvas',
      align: 'center',
      minHeight: 460,
      code: `<TopologyInspector
  nodes={nodes}
  edges={edges}
  selection={selection}
  onSelect={setSelection}
/>`,
      render: () => <InspectorInteractiveDemo />,
    },
    examples: [],
  },
}
