import * as React from 'react'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyLegend,
  TopologyToolbar,
  TopologyToolbarCollapseToggle,
  TopologyToolbarSeparator,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
import { StatusPill } from '@/components/ui/status-pill'
import { computeFaultImpact, findTopologyPath, type TopologySelection } from '@/lib/topology'
import {
  SAMPLE_NODES,
  SAMPLE_EDGES,
  SAMPLE_GRAPH_CODE,
  ORDER_NODES,
  ORDER_EDGES,
  ORDER_GRAPH_CODE,
} from './shared-topology'
import type { ComponentDemoGroup } from '@/docs/examples/types'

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

const COLLAPSE_CODE = `import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyToolbar,
  TopologyToolbarCollapseToggle,
  TopologyToolbarSeparator,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

${ORDER_GRAPH_CODE}

export function Example() {
  return (
    <div className="h-[380px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={nodes}
        edges={edges}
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
}`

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

const PATH_CODE = `import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import { findTopologyPath, type TopologyFlowEdge, type TopologyFlowNode } from '@/lib/topology'

${ORDER_GRAPH_CODE}

const targets = [
  { value: 'o-redis', label: '库存缓存' },
  { value: 'o-mq', label: '订单事件' },
  { value: 'o-pay', label: '支付渠道' },
]

export function Example() {
  const [target, setTarget] = React.useState('o-redis')
  // 跳数最少的路径；走不通时返回 null，画布不做高亮
  const path = React.useMemo(() => findTopologyPath(edges, 'o-gw', target), [target])

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <SegmentedControl size="sm" value={target} onValueChange={setTarget} options={targets} />
      <div className="h-[360px] w-full overflow-hidden rounded-inner">
        <TopologyCanvas
          nodes={nodes}
          edges={edges}
          density="compact"
          highlight={path}
          traceOnSelect={false}
        />
      </div>
    </div>
  )
}`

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

const FAULT_CODE = `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import { computeFaultImpact, type TopologyFlowEdge, type TopologyFlowNode } from '@/lib/topology'

${ORDER_GRAPH_CODE}

export function Example() {
  const [failed, setFailed] = React.useState(false)
  const impact = React.useMemo(
    () => computeFaultImpact(nodes, edges, failed ? ['o-order'] : []),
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
          nodes={nodes}
          edges={edges}
          density="compact"
          nodeStatusOverrides={impact.nodeStatuses}
          edgeStatusOverrides={impact.edgeStatuses}
        />
      </div>
    </div>
  )
}`

function TraceDirectionDemo() {
  const [traceDirection, setTraceDirection] = React.useState<'both' | 'upstream' | 'downstream'>('downstream')
  const [selection, setSelection] = React.useState<TopologySelection | null>({ type: 'node', id: 'o-order' })

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <SegmentedControl
        size="sm"
        value={traceDirection}
        onValueChange={(v) => setTraceDirection(v as 'both' | 'upstream' | 'downstream')}
        options={[
          { value: 'both', label: '双向链路' },
          { value: 'upstream', label: '仅上游' },
          { value: 'downstream', label: '仅下游' },
        ]}
      />
      <div className="h-[340px] w-full overflow-hidden rounded-inner">
        <TopologyCanvas
          nodes={ORDER_NODES}
          edges={ORDER_EDGES}
          density="compact"
          traceDirection={traceDirection}
          selection={selection}
          onSelectionChange={setSelection}
        />
      </div>
    </div>
  )
}

function LayoutAndDraggableDemo() {
  const [algorithm, setAlgorithm] = React.useState<'layered' | 'mrtree'>('layered')
  return (
    <div className="flex w-full flex-col items-start gap-3">
      <SegmentedControl
        size="sm"
        value={algorithm}
        onValueChange={(v) => setAlgorithm(v as 'layered' | 'mrtree')}
        options={[
          { value: 'layered', label: '分层布局 (layered)' },
          { value: 'mrtree', label: '树形布局 (mrtree)' },
        ]}
      />
      <Tile tone="white" className="h-[340px] w-full overflow-hidden p-0">
        <TopologyCanvas
          nodes={SAMPLE_NODES}
          edges={SAMPLE_EDGES}
          density="compact"
          surface="transparent"
          showGrid={false}
          draggable
          layoutOptions={{ algorithm, rankGap: 72 }}
          fitViewKey={algorithm}
        />
      </Tile>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    surface: 'canvas',
    align: 'start',
    minHeight: 360,
    code: `import * as React from 'react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import { TopologyLegend } from '@/components/ui/topology-controls'
import type { TopologyFlowEdge, TopologyFlowNode, TopologySelection } from '@/lib/topology'

${SAMPLE_GRAPH_CODE}

export function Example() {
  const [selection, setSelection] = React.useState<TopologySelection | null>({
    type: 'node',
    id: 'n-api',
  })
  return (
    <div className="h-[340px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={nodes}
        edges={edges}
        density="compact"
        selection={selection}
        onSelectionChange={setSelection}
      >
        <TopologyLegend position="top-left" />
      </TopologyCanvas>
    </div>
  )
}`,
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
    {
      id: 'trace-direction',
      title: '链路追踪方向',
      description: 'traceDirection 控制点击节点时高亮上游、下游还是双向链路。',
      minHeight: 400,
      align: 'start',
      surface: 'canvas',
      render: () => <TraceDirectionDemo />,
      code: `import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import type { TopologyFlowEdge, TopologyFlowNode, TopologySelection } from '@/lib/topology'

${ORDER_GRAPH_CODE}

export function Example() {
  const [traceDirection, setTraceDirection] = React.useState<'both' | 'upstream' | 'downstream'>('downstream')
  const [selection, setSelection] = React.useState<TopologySelection | null>({ type: 'node', id: 'o-order' })

  return (
    <div className="flex w-full flex-col items-start gap-3">
      <SegmentedControl
        size="sm"
        value={traceDirection}
        onValueChange={setTraceDirection}
        options={[
          { value: 'both', label: '双向链路' },
          { value: 'upstream', label: '仅上游' },
          { value: 'downstream', label: '仅下游' },
        ]}
      />
      <div className="h-[340px] w-full overflow-hidden rounded-inner">
        <TopologyCanvas
          nodes={nodes}
          edges={edges}
          density="compact"
          traceDirection={traceDirection}
          selection={selection}
          onSelectionChange={setSelection}
        />
      </div>
    </div>
  )
}`,
    },
    {
      id: 'layout-and-draggable',
      title: '布局算法、无网格透明底与拖拽',
      description: 'layoutOptions.algorithm 切换布局算法；surface="transparent" 与 showGrid={false} 融入白色 Tile，draggable 允许自由拖动节点。',
      minHeight: 400,
      align: 'start',
      surface: 'canvas',
      render: () => <LayoutAndDraggableDemo />,
      code: `import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

${SAMPLE_GRAPH_CODE}

export function Example() {
  const [algorithm, setAlgorithm] = React.useState<'layered' | 'mrtree'>('layered')
  return (
    <div className="flex w-full flex-col items-start gap-3">
      <SegmentedControl
        size="sm"
        value={algorithm}
        onValueChange={setAlgorithm}
        options={[
          { value: 'layered', label: '分层布局 (layered)' },
          { value: 'mrtree', label: '树形布局 (mrtree)' },
        ]}
      />
      <Tile tone="white" className="h-[340px] w-full overflow-hidden p-0">
        <TopologyCanvas
          nodes={nodes}
          edges={edges}
          density="compact"
          surface="transparent"
          showGrid={false}
          draggable
          layoutOptions={{ algorithm, rankGap: 72 }}
          fitViewKey={algorithm}
        />
      </Tile>
    </div>
  )
}`,
    },
  ],
}

export default demo
