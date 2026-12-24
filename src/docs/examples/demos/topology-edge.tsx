import { BaseEdge, getSmoothStepPath } from '@xyflow/react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyEdgeArrow,
  TopologyEdgeLabel,
  useTopologyEdgeState,
  type TopologyEdgeProps,
} from '@/components/ui/topology-edge'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'
import type { ComponentDemoGroup } from '@/docs/examples/types'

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

const EDGE_DIRECTION_CODE = `import { TopologyCanvas } from '@/components/ui/topology-canvas'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

const nodes: TopologyFlowNode[] = [
  { id: 'l-gw', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: 'API 网关', kind: 'gateway', hue: 'sky' } },
  { id: 'l-pg', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '主库', kind: 'database' } },
  { id: 'l-replica', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '只读副本', kind: 'database', hue: 'aqua' } },
  { id: 'l-sw', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '核心交换机', kind: 'switch' } },
  { id: 'l-nas', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '存储', kind: 'nas' } },
  { id: 'l-ap', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '二楼 AP', kind: 'ap' } },
  { id: 'l-cam', type: 'topologyNode', position: { x: 0, y: 0 }, data: { label: '门口摄像头', kind: 'camera' } },
]

const edges: TopologyFlowEdge[] = [
  // 默认在目标端画箭头
  { id: 'le-1', source: 'l-gw', target: 'l-pg', type: 'topologyEdge', data: { label: '单向' } },
  { id: 'le-2', source: 'l-pg', target: 'l-replica', type: 'topologyEdge', data: { label: '双向同步', bidirectional: true } },
  // 网线这类没有方向的链路去掉箭头
  { id: 'le-3', source: 'l-sw', target: 'l-nas', type: 'topologyEdge', data: { label: '10GbE', arrow: false, curve: 'straight' } },
  { id: 'le-4', source: 'l-sw', target: 'l-ap', type: 'topologyEdge', data: { label: '2.5GbE', arrow: false, curve: 'straight' } },
  { id: 'le-5', source: 'l-sw', target: 'l-cam', type: 'topologyEdge', data: { label: 'PoE', arrow: false, curve: 'straight', animated: false } },
]

export function Example() {
  return (
    <div className="h-[340px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={nodes} edges={edges} density="compact" />
    </div>
  )
}`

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
      data: { label: '订单服务', subtitle: 'AZ-A', kind: 'service', hue: 'accent', density: 'compact' },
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

function CustomBandwidthEdge(props: TopologyEdgeProps) {
  const { id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data, selected } = props
  const state = useTopologyEdgeState(id, { selected, status: data?.status })
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 16,
  })
  const angle = Math.atan2(targetY - sourceY, targetX - sourceX) * (180 / Math.PI)

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: state.stroke,
          strokeWidth: state.selected ? 2.5 : 1.75,
          opacity: state.dimmed ? 0.2 : 1,
          strokeDasharray: state.status === 'disabled' ? '5 5' : undefined,
        }}
      />
      <TopologyEdgeArrow x={targetX} y={targetY} angle={angle} stroke={state.stroke} />
      <TopologyEdgeLabel
        x={labelX}
        y={labelY}
        status={state.status}
        selected={state.selected}
        dimmed={state.dimmed}
      >
        {data?.label ?? data?.bandwidth ?? data?.protocol ?? 'link'}
      </TopologyEdgeLabel>
    </>
  )
}

const CUSTOM_EDGE_TYPES = { customBandwidth: CustomBandwidthEdge }

function CustomEdgeDemo() {
  const nodes: TopologyFlowNode[] = [
    { id: 'ce-a', type: 'topologyNode', position: { x: 20, y: 40 }, data: { label: '入口负载均衡', kind: 'load-balancer', hue: 'sky', density: 'compact' } },
    { id: 'ce-b', type: 'topologyNode', position: { x: 340, y: 20 }, data: { label: '主集群服务', kind: 'service', hue: 'accent', density: 'compact' } },
    { id: 'ce-c', type: 'topologyNode', position: { x: 340, y: 150 }, data: { label: '已停用备库', kind: 'database', status: 'disabled', density: 'compact' } },
  ]
  const edges: TopologyFlowEdge[] = [
    { id: 'ce-1', source: 'ce-a', target: 'ce-b', type: 'customBandwidth', data: { label: '自定义边 · 20GbE', status: 'info' } },
    { id: 'ce-2', source: 'ce-a', target: 'ce-c', type: 'topologyEdge', data: { bandwidth: '10GbE', latency: '4ms', status: 'disabled' } },
  ]
  return (
    <div className="h-[280px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={nodes} edges={edges} edgeTypes={CUSTOM_EDGE_TYPES} density="compact" />
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    surface: 'canvas',
    align: 'start',
    minHeight: 340,
    code: `import { TopologyCanvas } from '@/components/ui/topology-canvas'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

const nodes: TopologyFlowNode[] = [
  { id: 's1', type: 'topologyNode', position: { x: 20, y: 20 }, data: { label: '核心路由器', subtitle: '192.168.1.1', kind: 'router', hue: 'sky' } },
  { id: 't1', type: 'topologyNode', position: { x: 330, y: 20 }, data: { label: '汇聚交换机', subtitle: 'SFP+ 正常', kind: 'switch', hue: 'aqua' } },
  { id: 's2', type: 'topologyNode', position: { x: 20, y: 120 }, data: { label: '订单服务', subtitle: 'AZ-A', kind: 'service', hue: 'accent' } },
  { id: 't2', type: 'topologyNode', position: { x: 330, y: 120 }, data: { label: '主数据库', subtitle: '写延迟偏高', kind: 'database', hue: 'peach', status: 'warning' } },
  { id: 's3', type: 'topologyNode', position: { x: 20, y: 220 }, data: { label: '电信备线 WAN2', subtitle: '热备通道', kind: 'internet', hue: 'mint' } },
  { id: 't3', type: 'topologyNode', position: { x: 330, y: 220 }, data: { label: '边界防火墙', subtitle: '故障中断', kind: 'firewall', hue: 'coral', status: 'error' } },
]

const edges: TopologyFlowEdge[] = [
  { id: 'ed-1', source: 's1', target: 't1', type: 'topologyEdge', data: { label: '10GbE · 0.2ms', status: 'normal', animated: true } },
  { id: 'ed-2', source: 's2', target: 't2', type: 'topologyEdge', data: { label: 'SQL · 68ms', status: 'warning', curve: 'bezier', animated: true } },
  { id: 'ed-3', source: 's3', target: 't3', type: 'topologyEdge', data: { label: '丢包 100%', status: 'error', dashed: true, animated: true } },
]

export function Example() {
  return (
    <div className="h-[320px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={nodes} edges={edges} density="compact" />
    </div>
  )
}`,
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
    {
      id: 'custom-edge-and-disabled',
      title: '自定义连线部件与停用状态',
      description: '组合 useTopologyEdgeState、TopologyEdgeArrow 与 TopologyEdgeLabel 通过 edgeTypes 注册自定义边；省略 label 时自动拼接 bandwidth / latency。',
      minHeight: 300,
      align: 'start',
      surface: 'canvas',
      render: () => <CustomEdgeDemo />,
      code: `import { BaseEdge, getSmoothStepPath } from '@xyflow/react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyEdgeArrow,
  TopologyEdgeLabel,
  useTopologyEdgeState,
  type TopologyEdgeProps,
} from '@/components/ui/topology-edge'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

function CustomBandwidthEdge(props: TopologyEdgeProps) {
  const { id, sourceX, sourceY, targetX, targetY, sourcePosition, targetPosition, data, selected } = props
  const state = useTopologyEdgeState(id, { selected, status: data?.status })
  const [edgePath, labelX, labelY] = getSmoothStepPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
    borderRadius: 16,
  })
  const angle = Math.atan2(targetY - sourceY, targetX - sourceX) * (180 / Math.PI)

  return (
    <>
      <BaseEdge
        id={id}
        path={edgePath}
        style={{
          stroke: state.stroke,
          strokeWidth: state.selected ? 2.5 : 1.75,
          opacity: state.dimmed ? 0.2 : 1,
          strokeDasharray: state.status === 'disabled' ? '5 5' : undefined,
        }}
      />
      <TopologyEdgeArrow x={targetX} y={targetY} angle={angle} stroke={state.stroke} />
      <TopologyEdgeLabel
        x={labelX}
        y={labelY}
        status={state.status}
        selected={state.selected}
        dimmed={state.dimmed}
      >
        {data?.label ?? data?.bandwidth ?? data?.protocol ?? 'link'}
      </TopologyEdgeLabel>
    </>
  )
}

const edgeTypes = { customBandwidth: CustomBandwidthEdge }

const nodes: TopologyFlowNode[] = [
  { id: 'ce-a', type: 'topologyNode', position: { x: 20, y: 40 }, data: { label: '入口负载均衡', kind: 'load-balancer', hue: 'sky' } },
  { id: 'ce-b', type: 'topologyNode', position: { x: 340, y: 20 }, data: { label: '主集群服务', kind: 'service', hue: 'accent' } },
  { id: 'ce-c', type: 'topologyNode', position: { x: 340, y: 150 }, data: { label: '已停用备库', kind: 'database', status: 'disabled' } },
]

const edges: TopologyFlowEdge[] = [
  { id: 'ce-1', source: 'ce-a', target: 'ce-b', type: 'customBandwidth', data: { label: '自定义边 · 20GbE', status: 'info' } },
  { id: 'ce-2', source: 'ce-a', target: 'ce-c', type: 'topologyEdge', data: { bandwidth: '10GbE', latency: '4ms', status: 'disabled' } },
]

export function Example() {
  return (
    <div className="h-[280px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={nodes} edges={edges} edgeTypes={edgeTypes} density="compact" />
    </div>
  )
}`,
    },
  ],
}

export default demo
