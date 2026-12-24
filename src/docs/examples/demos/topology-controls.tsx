import * as React from 'react'
import { LightningIcon } from '@phosphor-icons/react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyLegend,
  TopologyLegendItem,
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
import type { Status } from '@/lib/tokens'
import type { TopologyDirection } from '@/lib/topology'
import { SAMPLE_NODES, SAMPLE_EDGES, SAMPLE_GRAPH_CODE } from './shared-topology'
import type { ComponentDemoGroup } from '@/docs/examples/types'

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

const VIEW_CONTROLS_CODE = `import * as React from 'react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyToolbar,
  TopologyToolbarCollapseToggle,
  TopologyToolbarDensityToggle,
  TopologyToolbarGroup,
  TopologyToolbarSeparator,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

${SAMPLE_GRAPH_CODE}

export function Example() {
  const [density, setDensity] = React.useState<'compact' | 'detailed'>('compact')
  return (
    <div className="h-[400px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas nodes={nodes} edges={edges} density={density}>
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
}`

function CustomLegendControlsDemo() {
  const [direction, setDirection] = React.useState<TopologyDirection>('LR')
  const [animateFlow, setAnimateFlow] = React.useState(true)
  return (
    <div className="h-[360px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={SAMPLE_NODES}
        edges={SAMPLE_EDGES}
        direction={direction}
        animateFlow={animateFlow}
        density="compact"
        fitViewKey={direction}
      >
        <TopologyLegend position="top-left">
          <TopologyLegendItem status="normal">主链路</TopologyLegendItem>
          <TopologyLegendItem status="warning">延迟告警</TopologyLegendItem>
          <TopologyLegendItem color="var(--glaze-accent-500)" dashed>异步复制</TopologyLegendItem>
        </TopologyLegend>
        <TopologyToolbar position="bottom-center">
          <TopologyToolbarGroup>
            <TopologyToolbarDirectionToggle size="sm" onDirectionChange={setDirection} />
            <TopologyToolbarFlowToggle size="sm" onAnimateFlowChange={setAnimateFlow} />
          </TopologyToolbarGroup>
          <TopologyToolbarSeparator />
          <TopologyToolbarButton tooltip="触发巡检" aria-label="触发巡检">
            <LightningIcon size={15} weight="bold" />
          </TopologyToolbarButton>
          <TopologyToolbarSeparator />
          <TopologyToolbarZoom />
        </TopologyToolbar>
      </TopologyCanvas>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    surface: 'canvas',
    align: 'start',
    minHeight: 460,
    code: `import * as React from 'react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyLegend,
  TopologyMinimap,
  TopologyToolbar,
  TopologyToolbarDirectionToggle,
  TopologyToolbarFlowToggle,
  TopologyToolbarGroup,
  TopologyToolbarSearch,
  TopologyToolbarSeparator,
  TopologyToolbarStatusFilter,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
import type { Status } from '@/lib/tokens'
import type { TopologyDirection, TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

${SAMPLE_GRAPH_CODE}

export function Example() {
  const [direction, setDirection] = React.useState<TopologyDirection>('LR')
  const [animateFlow, setAnimateFlow] = React.useState(true)
  const [searchQuery, setSearchQuery] = React.useState('')
  const [statusFilter, setStatusFilter] = React.useState<'all' | Status>('all')

  return (
    <div className="h-[460px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={nodes}
        edges={edges}
        direction={direction}
        animateFlow={animateFlow}
        density="compact"
        searchQuery={searchQuery}
        statusFilter={statusFilter}
        fitViewKey={direction}
      >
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
      </TopologyCanvas>
    </div>
  )
}`,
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
    {
      id: 'custom-legend-and-buttons',
      title: '自定义图例与带文字工具按钮',
      description: 'TopologyLegendItem 支持 status、自定义 color 与 dashed 虚线；方向/流向按钮设 size="sm" 显示文字，TopologyToolbarButton 支持 tooltip。',
      minHeight: 380,
      align: 'start',
      surface: 'canvas',
      render: () => <CustomLegendControlsDemo />,
      code: `import * as React from 'react'
import { LightningIcon } from '@phosphor-icons/react'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyLegend,
  TopologyLegendItem,
  TopologyToolbar,
  TopologyToolbarButton,
  TopologyToolbarDirectionToggle,
  TopologyToolbarFlowToggle,
  TopologyToolbarGroup,
  TopologyToolbarSeparator,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
import type { TopologyDirection, TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

${SAMPLE_GRAPH_CODE}

export function Example() {
  const [direction, setDirection] = React.useState<TopologyDirection>('LR')
  const [animateFlow, setAnimateFlow] = React.useState(true)
  return (
    <div className="h-[360px] w-full overflow-hidden rounded-inner">
      <TopologyCanvas
        nodes={nodes}
        edges={edges}
        direction={direction}
        animateFlow={animateFlow}
        density="compact"
        fitViewKey={direction}
      >
        <TopologyLegend position="top-left">
          <TopologyLegendItem status="normal">主链路</TopologyLegendItem>
          <TopologyLegendItem status="warning">延迟告警</TopologyLegendItem>
          <TopologyLegendItem color="var(--glaze-accent-500)" dashed>异步复制</TopologyLegendItem>
        </TopologyLegend>
        <TopologyToolbar position="bottom-center">
          <TopologyToolbarGroup>
            <TopologyToolbarDirectionToggle size="sm" onDirectionChange={setDirection} />
            <TopologyToolbarFlowToggle size="sm" onAnimateFlowChange={setAnimateFlow} />
          </TopologyToolbarGroup>
          <TopologyToolbarSeparator />
          <TopologyToolbarButton tooltip="触发巡检" aria-label="触发巡检">
            <LightningIcon size={15} weight="bold" />
          </TopologyToolbarButton>
          <TopologyToolbarSeparator />
          <TopologyToolbarZoom />
        </TopologyToolbar>
      </TopologyCanvas>
    </div>
  )
}`,
    },
  ],
}

export default demo
