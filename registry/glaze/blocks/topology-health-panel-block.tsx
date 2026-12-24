import * as React from 'react'
import { cn } from 'cn'
import { NodeHealthChainCard } from '@/components/cards/node-health-chain-card'
import { StatusCard } from '@/components/cards/status-card'
import { UptimeStripCard } from '@/components/cards/uptime-strip-card'
import { Button } from '@/components/ui/button'
import { Tile } from '@/components/ui/tile'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyLegend,
  TopologyToolbar,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Status } from '@/lib/tokens'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

export interface TopologyHealthPanelBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title (optional; shows a header bar when set) */
  title?: string
  /** Subtitle (cluster or region status) */
  subtitle?: string
  /** Topology nodes */
  nodes?: TopologyFlowNode[]
  /** Topology edges */
  edges?: TopologyFlowEdge[]
  /** Target node ID for fault injection drills */
  faultTargetNodeId?: string
  /** Target service name for fault injection drills */
  faultTargetLabel?: string
  /** Whether the fault drill is running; pass it together with onFaultInjectedChange to control it */
  faultInjected?: boolean
  /** Whether fault injection is initially active */
  defaultFaultInjected?: boolean
  /** Service name in the bottom uptime bar */
  uptimeService?: string
  /** Uptime percentage text at the bottom */
  uptimePct?: string
  /** Daily uptime status for the last 30 days */
  uptimeDays?: ('ok' | 'warn' | 'down')[]
  /** Called with the next state when the fault drill is toggled */
  onFaultInjectedChange?: (injected: boolean, eventDetails: TopologyHealthPanelBlockChangeEventDetails) => void
}

export type TopologyHealthPanelBlockChangeEventDetails = ChangeEventDetails<'item-press'>

const DEFAULT_NODES: TopologyFlowNode[] = [
  {
    id: 'edge',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: 'Edge Gateway', subtitle: '48.2k req/s', kind: 'gateway', hue: 'sky', status: 'normal' },
  },
  {
    id: 'auth',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: 'Auth Service', subtitle: 'P99 8ms', kind: 'service', hue: 'periwinkle', status: 'normal' },
  },
  {
    id: 'api',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: 'Core API', subtitle: 'P99 18ms', kind: 'service', hue: 'mint', status: 'normal' },
  },
  {
    id: 'pg',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: 'Postgres Primary', subtitle: 'CPU 44%', kind: 'database', hue: 'aqua', status: 'normal' },
  },
  {
    id: 'redis',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: { label: 'Redis Cache', subtitle: '命中 99.1%', kind: 'cache', hue: 'peach', status: 'normal' },
  },
]

const DEFAULT_EDGES: TopologyFlowEdge[] = [
  { id: 'e1', source: 'edge', target: 'auth', type: 'topologyEdge', data: { label: 'gRPC · 4ms', status: 'normal', animated: true } },
  { id: 'e2', source: 'edge', target: 'api', type: 'topologyEdge', data: { label: 'HTTP/3 · 9ms', status: 'normal', animated: true } },
  { id: 'e3', source: 'api', target: 'pg', type: 'topologyEdge', data: { label: 'SQL · 6ms', status: 'normal', animated: true } },
  { id: 'e4', source: 'api', target: 'redis', type: 'topologyEdge', data: { label: 'RESP · 1ms', status: 'normal', animated: true } },
]

const DEFAULT_SLA_30: ('ok' | 'warn' | 'down')[] = Array.from({ length: 30 }, (_, i) =>
  i === 19 ? 'warn' : 'ok',
)

export function TopologyHealthPanelBlock({
  title,
  subtitle,
  nodes = DEFAULT_NODES,
  edges = DEFAULT_EDGES,
  faultTargetNodeId = 'redis',
  faultTargetLabel = 'Redis',
  faultInjected: faultInjectedProp,
  defaultFaultInjected = false,
  uptimeService = 'Core API 与 Edge Gateway · 近 30 天可用性',
  uptimePct = '99.97%',
  uptimeDays = DEFAULT_SLA_30,
  onFaultInjectedChange,
  className,
  ...props
}: TopologyHealthPanelBlockProps) {
  const toast = useToast()
  const [faultInjected, setFaultInjected] = useControllableState<boolean, TopologyHealthPanelBlockChangeEventDetails>(
    faultInjectedProp,
    defaultFaultInjected,
    onFaultInjectedChange,
  )

  return (
    <section
      data-slot="topology-health-panel-block"
      className={cn('flex flex-col gap-4', className)}
      {...props}
    >
      {(title || subtitle) && (
        <div>
          {title && (
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n700">{subtitle}</p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        <StatusCard
          tone={faultInjected ? 'coral' : 'mint'}
          label="生产环境"
          statusText={faultInjected ? '缓存降级' : '运行正常'}
          description={faultInjected ? '已切换为只读回源' : `${nodes.length} 个服务 · 0 丢包`}
          status={faultInjected ? 'warning' : 'normal'}
        />
        <NodeHealthChainCard
          tone="white"
          title="交易链路"
          summaryStatus={faultInjected ? 'warning' : 'normal'}
          summaryLabel={faultInjected ? '回源 32ms' : '端到端 14ms'}
          nodes={[
            { id: 'n1', label: 'Edge', kind: 'gateway', hue: 'sky', status: 'normal', latency: '4ms' },
            { id: 'n2', label: 'Core API', kind: 'service', hue: 'mint', status: 'normal', latency: '9ms' },
            {
              id: 'n3',
              label: faultTargetLabel,
              kind: 'cache',
              hue: 'peach',
              status: faultInjected ? 'warning' : 'normal',
              latency: faultInjected ? '18ms' : '1ms',
            },
          ]}
        />
        <Tile tone="sky-dark" className="justify-between gap-3">
          <span className="text-sm leading-5 font-medium text-(--tile-soft)">故障演练</span>
          <div className="font-glaze-display text-xl leading-7 font-semibold text-(--tile-ink)">
            {faultInjected ? `${faultTargetLabel} 延迟中` : '未开始'}
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={(event) => {
              const next = !faultInjected
              if (!setFaultInjected(next, createChangeEventDetails('item-press', event)) || onFaultInjectedChange) return
              toast({
                title: next ? `已注入 ${faultTargetLabel} 延迟` : '已恢复',
                status: next ? 'warning' : 'normal',
              })
            }}
          >
            {faultInjected ? '恢复' : '注入延迟'}
          </Button>
        </Tile>
      </div>

      <Tile tone="white" className="h-[380px] gap-2 p-4">
        <TopologyCanvas
          nodes={nodes}
          edges={edges}
          nodeStatusOverrides={
            faultInjected ? new Map<string, Status>([[faultTargetNodeId, 'warning']]) : undefined
          }
          autoLayout
          direction="LR"
          surface="canvas"
          className="h-full w-full rounded-inner"
        >
          <TopologyToolbar>
            <TopologyToolbarZoom />
          </TopologyToolbar>
          <TopologyLegend />
        </TopologyCanvas>
      </Tile>

      <UptimeStripCard
        tone="white"
        service={uptimeService}
        uptimePct={uptimePct}
        days={uptimeDays}
      />
    </section>
  )
}
