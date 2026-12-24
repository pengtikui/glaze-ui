import * as React from 'react'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import {
  TopologyInspector,
  TopologyInspectorBody,
  TopologyInspectorClose,
  TopologyInspectorContent,
  TopologyInspectorDescription,
  TopologyInspectorFooter,
  TopologyInspectorHeader,
  TopologyInspectorItem,
  TopologyInspectorLabel,
  TopologyInspectorMetric,
  TopologyInspectorMetrics,
  TopologyInspectorSection,
  TopologyInspectorTitle,
} from '@/components/ui/topology-inspector'
import { StatusPill } from '@/components/ui/status-pill'
import { computeFaultImpact, type TopologySelection } from '@/lib/topology'
import { SAMPLE_NODES, SAMPLE_EDGES, SAMPLE_GRAPH_CODE } from './shared-topology'
import type { ComponentDemoGroup } from '@/docs/examples/types'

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

function InspectorViewsFaultDemo() {
  const [tab, setTab] = React.useState<'node' | 'group' | 'edge'>('node')
  const [faulted, setFaulted] = React.useState(false)
  const [closed, setClosed] = React.useState(false)

  const selection: TopologySelection | null = closed
    ? null
    : tab === 'node'
      ? { type: 'node', id: 'n-api' }
      : tab === 'group'
        ? { type: 'node', id: 'g-prod' }
        : { type: 'edge', id: 'e-gw-api' }

  const impact = React.useMemo(
    () => computeFaultImpact(SAMPLE_NODES, SAMPLE_EDGES, faulted ? ['n-api'] : []),
    [faulted],
  )

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <SegmentedControl
          size="sm"
          value={tab}
          onValueChange={(v) => {
            setClosed(false)
            setTab(v as 'node' | 'group' | 'edge')
          }}
          options={[
            { value: 'node', label: '节点详情' },
            { value: 'group', label: '分组详情' },
            { value: 'edge', label: '连线详情' },
          ]}
        />
        {closed && (
          <Button size="sm" variant="secondary" onClick={() => setClosed(false)}>
            重新打开面板
          </Button>
        )}
      </div>
      <TopologyInspector
        nodes={SAMPLE_NODES}
        edges={SAMPLE_EDGES}
        selection={selection}
        onClose={() => setClosed(true)}
        onSelect={(next) => {
          setClosed(false)
          setTab(next.type === 'edge' ? 'edge' : next.id === 'g-prod' ? 'group' : 'node')
        }}
        nodeStatusOverrides={impact.nodeStatuses}
        edgeStatusOverrides={impact.edgeStatuses}
        faultInjected={faulted}
        onToggleFault={() => setFaulted((v) => !v)}
        footerActions={
          <Button size="sm" variant="secondary">查看日志</Button>
        }
      />
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    surface: 'canvas',
    align: 'center',
    minHeight: 460,
    code: `import * as React from 'react'
import { TopologyInspector } from '@/components/ui/topology-inspector'
import type { TopologyFlowEdge, TopologyFlowNode, TopologySelection } from '@/lib/topology'

${SAMPLE_GRAPH_CODE}

export function Example() {
  const [selection, setSelection] = React.useState<TopologySelection>({ type: 'node', id: 'n-api' })
  return <TopologyInspector nodes={nodes} edges={edges} selection={selection} onSelect={setSelection} />
}`,
    render: () => <InspectorInteractiveDemo />,
  },
  examples: [
    {
      id: 'views-and-fault',
      title: '节点 / 分组 / 连线视图与故障注入',
      description: '根据 selection 自动切换详情视图；传入 onToggleFault、onClose 与 footerActions 开启故障模拟与自定义操作。',
      minHeight: 500,
      align: 'center',
      surface: 'canvas',
      render: () => <InspectorViewsFaultDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { TopologyInspector } from '@/components/ui/topology-inspector'
import {
  computeFaultImpact,
  type TopologyFlowEdge,
  type TopologyFlowNode,
  type TopologySelection,
} from '@/lib/topology'

${SAMPLE_GRAPH_CODE}

export function Example() {
  const [tab, setTab] = React.useState<'node' | 'group' | 'edge'>('node')
  const [faulted, setFaulted] = React.useState(false)
  const [closed, setClosed] = React.useState(false)

  const selection: TopologySelection | null = closed
    ? null
    : tab === 'node'
      ? { type: 'node', id: 'n-api' }
      : tab === 'group'
        ? { type: 'node', id: 'g-prod' }
        : { type: 'edge', id: 'e-gw-api' }

  const impact = React.useMemo(
    () => computeFaultImpact(nodes, edges, faulted ? ['n-api'] : []),
    [faulted],
  )

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <SegmentedControl
          size="sm"
          value={tab}
          onValueChange={(next) => {
            setClosed(false)
            setTab(next)
          }}
          options={[
            { value: 'node', label: '节点详情' },
            { value: 'group', label: '分组详情' },
            { value: 'edge', label: '连线详情' },
          ]}
        />
        {closed && (
          <Button size="sm" variant="secondary" onClick={() => setClosed(false)}>
            重新打开面板
          </Button>
        )}
      </div>
      <TopologyInspector
        nodes={nodes}
        edges={edges}
        selection={selection}
        onClose={() => setClosed(true)}
        onSelect={(next) => {
          setClosed(false)
          setTab(next.type === 'edge' ? 'edge' : next.id === 'g-prod' ? 'group' : 'node')
        }}
        nodeStatusOverrides={impact.nodeStatuses}
        edgeStatusOverrides={impact.edgeStatuses}
        faultInjected={faulted}
        onToggleFault={() => setFaulted((v) => !v)}
        footerActions={
          <Button size="sm" variant="secondary">查看日志</Button>
        }
      />
    </div>
  )
}`,
    },
    {
      id: 'custom-composition',
      title: '组合式自定义详情面板',
      description: '使用 TopologyInspectorContent、Header、Metrics、Section、Item、Footer 等子部件搭建专属面板。',
      minHeight: 360,
      align: 'center',
      surface: 'canvas',
      render: () => (
        <TopologyInspectorContent>
          <TopologyInspectorHeader>
            <div className="min-w-0">
              <TopologyInspectorTitle>edge-gateway-01</TopologyInspectorTitle>
              <TopologyInspectorDescription>10.20.0.10 · TLS 1.3 · 华东 AZ-A</TopologyInspectorDescription>
            </div>
            <TopologyInspectorClose />
          </TopologyInspectorHeader>
          <TopologyInspectorBody>
            <TopologyInspectorSection>
              <TopologyInspectorLabel>核心指标</TopologyInspectorLabel>
              <TopologyInspectorMetrics>
                <TopologyInspectorMetric label="QPS" value="12.4k" />
                <TopologyInspectorMetric label="P99 延迟" value="14ms" status="normal" />
                <TopologyInspectorMetric label="错误率" value="0.02%" status="normal" />
                <TopologyInspectorMetric label="CPU 水位" value="78%" status="warning" />
              </TopologyInspectorMetrics>
            </TopologyInspectorSection>
            <TopologyInspectorSection>
              <TopologyInspectorLabel>下游依赖</TopologyInspectorLabel>
              <TopologyInspectorItem>
                <span className="font-medium">Order Service</span>
                <StatusPill status="warning" size="sm">62ms</StatusPill>
              </TopologyInspectorItem>
              <TopologyInspectorItem>
                <span className="font-medium">Auth Core</span>
                <StatusPill status="normal" size="sm">11ms</StatusPill>
              </TopologyInspectorItem>
            </TopologyInspectorSection>
          </TopologyInspectorBody>
          <TopologyInspectorFooter>
            <Button size="sm" variant="secondary">导出诊断</Button>
            <Button size="sm" variant="primary">重启实例</Button>
          </TopologyInspectorFooter>
        </TopologyInspectorContent>
      ),
      code: `import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import {
  TopologyInspectorBody,
  TopologyInspectorClose,
  TopologyInspectorContent,
  TopologyInspectorDescription,
  TopologyInspectorFooter,
  TopologyInspectorHeader,
  TopologyInspectorItem,
  TopologyInspectorLabel,
  TopologyInspectorMetric,
  TopologyInspectorMetrics,
  TopologyInspectorSection,
  TopologyInspectorTitle,
} from '@/components/ui/topology-inspector'

export function Example() {
  return (
    <TopologyInspectorContent>
      <TopologyInspectorHeader>
        <div className="min-w-0">
          <TopologyInspectorTitle>edge-gateway-01</TopologyInspectorTitle>
          <TopologyInspectorDescription>10.20.0.10 · TLS 1.3</TopologyInspectorDescription>
        </div>
        <TopologyInspectorClose />
      </TopologyInspectorHeader>
      <TopologyInspectorBody>
        <TopologyInspectorSection>
          <TopologyInspectorLabel>核心指标</TopologyInspectorLabel>
          <TopologyInspectorMetrics>
            <TopologyInspectorMetric label="QPS" value="12.4k" />
            <TopologyInspectorMetric label="CPU 水位" value="78%" status="warning" />
          </TopologyInspectorMetrics>
        </TopologyInspectorSection>
        <TopologyInspectorSection>
          <TopologyInspectorLabel>下游依赖</TopologyInspectorLabel>
          <TopologyInspectorItem>
            <span>Order Service</span>
            <StatusPill status="warning" size="sm">62ms</StatusPill>
          </TopologyInspectorItem>
        </TopologyInspectorSection>
      </TopologyInspectorBody>
      <TopologyInspectorFooter>
        <Button size="sm" variant="secondary">导出诊断</Button>
        <Button size="sm" variant="primary">重启实例</Button>
      </TopologyInspectorFooter>
    </TopologyInspectorContent>
  )
}`,
    },
  ],
}

export default demo
