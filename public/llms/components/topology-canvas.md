# TopologyCanvas

> Zoomable, pannable topology canvas with automatic layout and upstream/downstream highlighting.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/topology-canvas
```

- **Registry JSON**: `/r/topology-canvas.json`
- **Import Path**: `@/components/ui/topology-canvas`
- **Exports**: `TopologyCanvas`
- **NPM Dependencies**: `@xyflow/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`, `@glaze/topology`, `@glaze/topology-edge`, `@glaze/topology-group`, `@glaze/topology-node`

## When to Use & Alternatives

- Pannable, zoomable node-and-edge topology canvas for microservice dependencies, cloud architecture, or data pipelines (with elkjs auto-layout)

| Alternative | When to Choose It Instead |
| --- | --- |
| [SankeyChart](/llms/components/sankey-chart.md) | Proportional flow volumes between stages rather than interactive node graphs |
| [TreeView](/llms/components/tree-view.md) | Pure hierarchical lists without a 2D connected canvas |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `Tab / Shift + Tab` | Move focus between nodes, edges, and toolbar controls |
| `Enter / Space` | Select or deselect the focused node or edge |
| `Enter` | In the search field, jump to the next matching node |
| `Shift + Enter` | In the search field, jump to the previous matching node |
| `Esc` | Clear the selection. In a nonempty search field, clear the query first |

## API Reference

### TopologyCanvas

Extends: `Omit<
    ReactFlowProps<TopologyFlowNode, TopologyFlowEdge>,
    'nodes' | 'edges' | 'onSelectionChange'
  >`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `nodes` | `TopologyFlowNode[]` | — | Topology nodes (including optional `topologyGroup` parent containers) |
| `edges` | `TopologyFlowEdge[]` | — | Topology links connecting nodes |
| `direction?` | `TopologyDirection` | — | Active layout direction controlling port handle placement |
| `animateFlow?` | `boolean` | — | Toggle animated directional traffic flow on edges |
| `density?` | `'compact' \| 'detailed'` | — | Default visual density for device/service nodes |
| `selection?` | `TopologySelection \| null` | — | Controlled selection (node or edge) |
| `onSelectionChange?` | `(selection: TopologySelection \| null) => void` | — | Callback fired when selection changes |
| `traceOnSelect?` | `boolean` | — | Automatically trace and highlight upstream/downstream paths on selection |
| `traceDirection?` | `'both' \| 'upstream' \| 'downstream'` | — | Direction of path tracing when an item is selected |
| `highlight?` | `TopologyHighlight \| null` | — | Highlights the given nodes and edges and dims the rest; takes precedence over upstream/downstream tracing after selection; accepts the result of `findTopologyPath` directly |
| `focusOnSelect?` | `boolean` | — | Pans the viewport to the selected node when it is out of view |
| `collapsibleGroups?` | `boolean` | — | Shows a collapse button on group headers |
| `collapsedGroupIds?` | `string[]` | — | Collapsed groups (controlled) |
| `defaultCollapsedGroupIds?` | `string[]` | — | Groups collapsed initially |
| `onCollapsedGroupIdsChange?` | `(groupIds: string[]) => void` | — | Fired when a group is collapsed or expanded |
| `searchQuery?` | `string` | — | Optional search keyword dimming non-matching nodes |
| `statusFilter?` | `'all' \| Status` | — | Optional status filter ('all' | Status) dimming non-matching nodes |
| `nodeStatusOverrides?` | `Map<string, Status>` | — | External status overrides for nodes (e.g. fault impact simulation) |
| `edgeStatusOverrides?` | `Map<string, Status>` | — | External status overrides for edges |
| `showGrid?` | `boolean` | — | Show subtle Glaze dot grid background |
| `surface?` | `'canvas' \| 'transparent'` | — | Canvas surface mode ('canvas' uses var(--glaze-canvas), 'transparent' blends inside a Tile) |
| `draggable?` | `boolean` | — | Allow dragging nodes to adjust layout temporarily |
| `autoLayout?` | `boolean` | — | Automatically compute collision-free compound layout with Eclipse Layout Kernel (`elkjs`) |
| `layoutOptions?` | `Omit<TopologyLayoutOptions, 'direction' \| 'density'>` | — | Fine-grained ELK layout spacing & algorithm options when `autoLayout` is enabled |
| `fitViewKey?` | `string \| number` | — | Automatically re-fit viewport when `fitViewKey` changes |
| `className?` | `string` | — | Goes on the canvas container; change size, corner radius and background here; the container fills its parent by default |
| `nodeTypes?` | `ReactFlowProps<TopologyFlowNode, TopologyFlowEdge>['nodeTypes']` | — | Custom node types, merged with the built-in `topologyNode` and `topologyGroup`; same names replace the built-ins. Auto layout reads each node's rendered size; `width` / `height` can be set as a first-frame estimate |
| `edgeTypes?` | `ReactFlowProps<TopologyFlowNode, TopologyFlowEdge>['edgeTypes']` | — | Custom edge types, merged with the built-in `topologyEdge`; same names replace the built-in edge |
| `children?` | `React.ReactNode` | — | Floating overlay children (`TopologyToolbar`, `TopologyLegend`, `TopologyMinimap`, etc.) |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-surface` | Canvas background mode (canvas | transparent) |
| `data-direction` | Current layout direction (LR | TB) |

### CSS Variables

- `--glaze-canvas`

## Source Code

```tsx
import * as React from 'react'
import {
  Background,
  BackgroundVariant,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  useReactFlowStoreApi,
  useUpdateNodeInternals,
  type FitViewOptions,
  type NodeMouseHandler,
  type EdgeMouseHandler,
  type OnNodesChange,
  type ReactFlowProps,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import { cn } from 'cn'
import { TopologyEdge } from '@/components/ui/topology-edge'
import { TopologyGroup } from '@/components/ui/topology-group'
import { TopologyNode } from '@/components/ui/topology-node'
import type { Status } from '@/lib/tokens'
import {
  TopologyViewContext,
  collapseTopologyGroups,
  collectTopologyAncestorIds,
  collectTopologyDescendantNodes,
  isTopologyGroupNode,
  matchTopologyNodes,
  sortTopologyNodesParentFirst,
  summarizeTopologyStatus,
  traceTopologyPath,
  useTopologyLayout,
  type TopologyDirection,
  type TopologyFlowEdge,
  type TopologyFlowNode,
  type TopologyHighlight,
  type TopologyLayoutOptions,
  type TopologyMeasuredSize,
  type TopologySelection,
  type TopologyStatusSummary,
  type TopologyViewContextValue,
} from '@/lib/topology'

const GLAZE_NODE_TYPES = {
  topologyNode: TopologyNode,
  topologyGroup: TopologyGroup,
} as const

const GLAZE_EDGE_TYPES = {
  topologyEdge: TopologyEdge,
} as const

// In xyflow 13 numeric padding is in pixels; write percentages for proportional padding
const DEFAULT_FIT_VIEW_OPTIONS: FitViewOptions = {
  padding: '7%',
  duration: 280,
}

export interface TopologyCanvasProps
  extends Omit<
    ReactFlowProps<TopologyFlowNode, TopologyFlowEdge>,
    'nodes' | 'edges' | 'onSelectionChange'
  > {
  /** Topology nodes (including optional `topologyGroup` parent containers) */
  nodes: TopologyFlowNode[]
  /** Topology links connecting nodes */
  edges: TopologyFlowEdge[]
  /** Active layout direction controlling port handle placement */
  direction?: TopologyDirection
  /** Toggle animated directional traffic flow on edges */
  animateFlow?: boolean
  /** Default visual density for device/service nodes */
  density?: 'compact' | 'detailed'
  /** Controlled selection (node or edge) */
  selection?: TopologySelection | null
  /** Callback fired when selection changes */
  onSelectionChange?: (selection: TopologySelection | null) => void
  /** Automatically trace and highlight upstream/downstream paths on selection */
  traceOnSelect?: boolean
  /** Direction of path tracing when an item is selected */
  traceDirection?: 'both' | 'upstream' | 'downstream'
  /** Highlights the given nodes and edges and dims the rest; takes precedence over upstream/downstream tracing after selection; accepts the result of `findTopologyPath` directly */
  highlight?: TopologyHighlight | null
  /** Pans the viewport to the selected node when it is out of view */
  focusOnSelect?: boolean
  /** Shows a collapse button on group headers */
  collapsibleGroups?: boolean
  /** Collapsed groups (controlled) */
  collapsedGroupIds?: string[]
  /** Groups collapsed initially */
  defaultCollapsedGroupIds?: string[]
  /** Fired when a group is collapsed or expanded */
  onCollapsedGroupIdsChange?: (groupIds: string[]) => void
  /** Optional search keyword dimming non-matching nodes */
  searchQuery?: string
  /** Optional status filter ('all' | Status) dimming non-matching nodes */
  statusFilter?: 'all' | Status
  /** External status overrides for nodes (e.g. fault impact simulation) */
  nodeStatusOverrides?: Map<string, Status>
  /** External status overrides for edges */
  edgeStatusOverrides?: Map<string, Status>
  /** Show subtle Glaze dot grid background */
  showGrid?: boolean
  /** Canvas surface mode ('canvas' uses var(--glaze-canvas), 'transparent' blends inside a Tile) */
  surface?: 'canvas' | 'transparent'
  /** Allow dragging nodes to adjust layout temporarily */
  draggable?: boolean
  /** Automatically compute collision-free compound layout with Eclipse Layout Kernel (`elkjs`) */
  autoLayout?: boolean
  /** Fine-grained ELK layout spacing & algorithm options when `autoLayout` is enabled */
  layoutOptions?: Omit<TopologyLayoutOptions, 'direction' | 'density'>
  /** Automatically re-fit viewport when `fitViewKey` changes */
  fitViewKey?: string | number
  /** Goes on the canvas container; change size, corner radius and background here; the container fills its parent by default */
  className?: string
  /** Custom node types, merged with the built-in `topologyNode` and `topologyGroup`; same names replace the built-ins. Auto layout reads each node's rendered size; `width` / `height` can be set as a first-frame estimate */
  nodeTypes?: ReactFlowProps<TopologyFlowNode, TopologyFlowEdge>['nodeTypes']
  /** Custom edge types, merged with the built-in `topologyEdge`; same names replace the built-in edge */
  edgeTypes?: ReactFlowProps<TopologyFlowNode, TopologyFlowEdge>['edgeTypes']
  /** Floating overlay children (`TopologyToolbar`, `TopologyLegend`, `TopologyMinimap`, etc.) */
  children?: React.ReactNode
}

const EMPTY_IDS: string[] = []

function TopologyCanvasInner({
  nodes: allNodes,
  edges: allEdges,
  direction = 'LR',
  animateFlow = true,
  density = 'detailed',
  selection: controlledSelection,
  onSelectionChange,
  traceOnSelect = true,
  traceDirection = 'both',
  highlight,
  focusOnSelect = true,
  collapsibleGroups = true,
  collapsedGroupIds: controlledCollapsedIds,
  defaultCollapsedGroupIds,
  onCollapsedGroupIdsChange,
  searchQuery = '',
  statusFilter = 'all',
  nodeStatusOverrides,
  edgeStatusOverrides,
  showGrid = true,
  surface = 'canvas',
  draggable = false,
  autoLayout = true,
  layoutOptions,
  fitViewKey,
  fitViewOptions,
  className,
  nodeTypes,
  edgeTypes,
  onNodesChange: externalOnNodesChange,
  onNodeClick,
  onEdgeClick,
  onPaneClick,
  onKeyDown,
  children,
  ...rest
}: TopologyCanvasProps) {
  const mergedNodeTypes = React.useMemo(
    () => (nodeTypes ? { ...GLAZE_NODE_TYPES, ...nodeTypes } : GLAZE_NODE_TYPES),
    [nodeTypes],
  )
  const mergedEdgeTypes = React.useMemo(
    () => (edgeTypes ? { ...GLAZE_EDGE_TYPES, ...edgeTypes } : GLAZE_EDGE_TYPES),
    [edgeTypes],
  )
  const { fitView, getInternalNode, setCenter } = useReactFlow()
  const storeApi = useReactFlowStoreApi()
  const updateNodeInternals = useUpdateNodeInternals()

  const [uncontrolledCollapsedIds, setUncontrolledCollapsedIds] = React.useState<string[]>(
    defaultCollapsedGroupIds ?? EMPTY_IDS,
  )
  const collapsedIds = controlledCollapsedIds ?? uncontrolledCollapsedIds
  const collapsedKey = collapsibleGroups ? collapsedIds.join('|') : ''
  const collapsedSet = React.useMemo(
    () => new Set(collapsedKey ? collapsedKey.split('|') : []),
    [collapsedKey],
  )

  // The graph actually shown after collapsing groups: layout, tracing and rendering below are all based on it
  const {
    nodes,
    edges,
    collapsedInto,
  } = React.useMemo(
    () => collapseTopologyGroups(allNodes, allEdges, collapsedSet),
    [allNodes, allEdges, collapsedSet],
  )

  const setCollapsedGroupIds = React.useCallback(
    (next: string[]) => {
      if (controlledCollapsedIds === undefined) setUncontrolledCollapsedIds(next)
      onCollapsedGroupIdsChange?.(next)
    },
    [controlledCollapsedIds, onCollapsedGroupIdsChange],
  )

  const leafIds = React.useMemo(
    () => nodes.filter((n) => !isTopologyGroupNode(n)).map((n) => n.id),
    [nodes],
  )
  const leafIdSet = React.useMemo(() => new Set(leafIds), [leafIds])
  const allNodeIdSet = React.useMemo(() => new Set(nodes.map((n) => n.id)), [nodes])
  const leafIdsKey = React.useMemo(() => leafIds.join('|'), [leafIds])

  // Real DOM sizes reported by React Flow's ResizeObserver (all nodes for RF reconciliation,
  // leaf nodes only fed back into ELK auto-layout).
  const [measuredById, setMeasuredById] = React.useState<Map<string, TopologyMeasuredSize>>(
    () => new Map(),
  )
  const [leafMeasuredSizes, setLeafMeasuredSizes] = React.useState<
    Map<string, TopologyMeasuredSize>
  >(() => new Map())
  const [dragPositions, setDragPositions] = React.useState<
    Map<string, { x: number; y: number }>
  >(() => new Map())

  // Prune stale measurements & drag offsets when the node set changes
  React.useEffect(() => {
    setMeasuredById((prev) => {
      let changed = false
      for (const id of prev.keys()) {
        if (!allNodeIdSet.has(id)) {
          changed = true
          break
        }
      }
      if (!changed) return prev
      const next = new Map<string, TopologyMeasuredSize>()
      for (const [id, size] of prev) {
        if (allNodeIdSet.has(id)) next.set(id, size)
      }
      return next
    })
    setLeafMeasuredSizes((prev) => {
      let changed = false
      for (const id of prev.keys()) {
        if (!leafIdSet.has(id)) {
          changed = true
          break
        }
      }
      if (!changed) return prev
      const next = new Map<string, TopologyMeasuredSize>()
      for (const [id, size] of prev) {
        if (leafIdSet.has(id)) next.set(id, size)
      }
      return next
    })
  }, [allNodeIdSet, leafIdSet])

  const {
    nodes: resolvedNodes,
    isLayouting,
    layoutVersion,
  } = useTopologyLayout(nodes, edges, {
    enabled: autoLayout,
    direction,
    density,
    measuredSizes: leafMeasuredSizes,
    ...layoutOptions,
  })

  // Clear temporary drag offsets whenever a new auto-layout pass completes
  React.useEffect(() => {
    if (!autoLayout || layoutVersion === 0) return
    setDragPositions((prev) => (prev.size === 0 ? prev : new Map()))
  }, [autoLayout, layoutVersion])

  const allLeafNodesMeasured = React.useMemo(
    () => leafIds.length === 0 || leafIds.every((id) => leafMeasuredSizes.has(id)),
    [leafIds, leafMeasuredSizes],
  )

  // Safety fallback for hidden/0x0/test containers where ResizeObserver may not fire
  const [measureFallbackReady, setMeasureFallbackReady] = React.useState(false)
  React.useEffect(() => {
    if (!autoLayout || allLeafNodesMeasured) {
      setMeasureFallbackReady(false)
      return
    }
    const timer = window.setTimeout(() => setMeasureFallbackReady(true), 160)
    return () => window.clearTimeout(timer)
  }, [autoLayout, allLeafNodesMeasured, leafIdsKey])

  const isLayoutReady =
    !autoLayout || (layoutVersion > 0 && !isLayouting && (allLeafNodesMeasured || measureFallbackReady))

  const [isRevealed, setIsRevealed] = React.useState(!autoLayout)

  // Controlled node list sent to React Flow: preserves real `measured` boxes + user drag overrides
  const renderedNodes = React.useMemo(() => {
    const base = autoLayout ? resolvedNodes : sortTopologyNodesParentFirst(nodes)
    return base.map((n): TopologyFlowNode => {
      const measured = measuredById.get(n.id)
      const dragged = draggable ? dragPositions.get(n.id) : undefined
      if (!measured && !dragged) return n
      return {
        ...n,
        ...(dragged ? { position: dragged } : {}),
        ...(measured ? { measured } : {}),
      }
    })
  }, [autoLayout, resolvedNodes, nodes, measuredById, dragPositions, draggable])

  const handleNodesChange: OnNodesChange<TopologyFlowNode> = React.useCallback(
    (changes) => {
      const dimChanges = changes.getByType('dimensions')
      if (dimChanges.length > 0) {
        setMeasuredById((prev) => {
          let next: Map<string, TopologyMeasuredSize> | null = null
          for (const ch of dimChanges) {
            const w = ch.dimensions?.width
            const h = ch.dimensions?.height
            if (!w || !h || w <= 0 || h <= 0) continue
            const width = Math.ceil(w)
            const height = Math.ceil(h)
            const existing = prev.get(ch.id)
            if (existing && existing.width === width && existing.height === height) continue
            next ??= new Map(prev)
            next.set(ch.id, { width, height })
          }
          return next ?? prev
        })

        setLeafMeasuredSizes((prev) => {
          let next: Map<string, TopologyMeasuredSize> | null = null
          for (const ch of dimChanges) {
            if (!leafIdSet.has(ch.id)) continue
            const w = ch.dimensions?.width
            const h = ch.dimensions?.height
            if (!w || !h || w <= 0 || h <= 0) continue
            const width = Math.ceil(w)
            const height = Math.ceil(h)
            const existing = prev.get(ch.id)
            if (existing && existing.width === width && existing.height === height) continue
            next ??= new Map(prev)
            next.set(ch.id, { width, height })
          }
          return next ?? prev
        })
      }

      if (draggable) {
        const posChanges = changes.getByType('position')
        if (posChanges.length > 0) {
          setDragPositions((prev) => {
            let next: Map<string, { x: number; y: number }> | null = null
            for (const ch of posChanges) {
              if (!ch.position) continue
              const existing = prev.get(ch.id)
              if (existing && existing.x === ch.position.x && existing.y === ch.position.y) continue
              next ??= new Map(prev)
              next.set(ch.id, ch.position)
            }
            return next ?? prev
          })
        }
      }

      externalOnNodesChange?.(changes)
    },
    [leafIdSet, draggable, externalOnNodesChange],
  )

  const [uncontrolledSelection, setUncontrolledSelection] =
    React.useState<TopologySelection | null>(null)

  const selection =
    controlledSelection !== undefined ? controlledSelection : uncontrolledSelection

  // Guard against mobile WebKit/Chrome delayed ghost-clicks landing on a node
  // directly behind a floating TopologyInspector right after it unmounts.
  const prevSelectionRef = React.useRef<TopologySelection | null>(selection)
  const lastDismissedAtRef = React.useRef(0)
  React.useEffect(() => {
    if (prevSelectionRef.current !== null && selection === null) {
      lastDismissedAtRef.current = performance.now()
    }
    prevSelectionRef.current = selection
  }, [selection])

  const selectItem = React.useCallback(
    (next: TopologySelection | null) => {
      if (next === null && selection !== null) {
        lastDismissedAtRef.current = performance.now()
      }
      if (controlledSelection === undefined) {
        setUncontrolledSelection(next)
      }
      onSelectionChange?.(next)
    },
    [controlledSelection, onSelectionChange, selection],
  )

  const effectiveNodeOverrides = React.useMemo(
    () => nodeStatusOverrides ?? new Map<string, Status>(),
    [nodeStatusOverrides],
  )
  const effectiveEdgeOverrides = React.useMemo(
    () => edgeStatusOverrides ?? new Map<string, Status>(),
    [edgeStatusOverrides],
  )

  const groupSummaries = React.useMemo(() => {
    const summaries = new Map<string, TopologyStatusSummary>()
    for (const n of allNodes) {
      if (!isTopologyGroupNode(n)) continue
      summaries.set(
        n.id,
        summarizeTopologyStatus(collectTopologyDescendantNodes(n.id, allNodes), effectiveNodeOverrides),
      )
    }
    return summaries
  }, [allNodes, effectiveNodeOverrides])

  // Highlight priority: search and status filter > externally passed highlight > upstream/downstream tracing after selection
  const { hasActiveHighlight, highlightedNodeIds, highlightedEdgeIds, matchedNodeIds } =
    React.useMemo(() => {
      const hasFilter = searchQuery.trim().length > 0 || statusFilter !== 'all'
      const allNodeMap = new Map<string, TopologyFlowNode>(allNodes.map((n) => [n.id, n]))
      // When a node is inside a collapsed group, light up the group standing in for it, and keep all enclosing groups
      const withContainers = (ids: Iterable<string>) => {
        const result = new Set<string>()
        for (const id of ids) {
          result.add(collapsedInto.get(id) ?? id)
          for (const ancestorId of collectTopologyAncestorIds(id, allNodeMap)) {
            result.add(ancestorId)
          }
        }
        return result
      }

      if (hasFilter) {
        const matched = matchTopologyNodes(allNodes, {
          query: searchQuery,
          status: statusFilter,
          statusOverrides: effectiveNodeOverrides,
        })
        const matchedNodes = withContainers(matched)
        const matchedEdges = new Set<string>()
        for (const e of edges) {
          if (matchedNodes.has(e.source) && matchedNodes.has(e.target)) matchedEdges.add(e.id)
        }
        return {
          hasActiveHighlight: true,
          highlightedNodeIds: matchedNodes,
          highlightedEdgeIds: matchedEdges,
          matchedNodeIds: matched,
        }
      }

      if (highlight) {
        return {
          hasActiveHighlight: true,
          highlightedNodeIds: withContainers(highlight.nodeIds),
          highlightedEdgeIds: new Set(highlight.edgeIds),
          matchedNodeIds: null,
        }
      }

      if (selection && traceOnSelect) {
        const focus =
          selection.type === 'node'
            ? { type: 'node' as const, id: collapsedInto.get(selection.id) ?? selection.id }
            : selection
        const traced = traceTopologyPath(nodes, edges, focus, traceDirection)
        return {
          hasActiveHighlight: traced.nodeIds.size > 0 || traced.edgeIds.size > 0,
          highlightedNodeIds: traced.nodeIds,
          highlightedEdgeIds: traced.edgeIds,
          matchedNodeIds: null,
        }
      }

      return {
        hasActiveHighlight: false,
        highlightedNodeIds: new Set<string>(),
        highlightedEdgeIds: new Set<string>(),
        matchedNodeIds: null,
      }
    }, [
      allNodes,
      nodes,
      edges,
      collapsedInto,
      selection,
      traceOnSelect,
      traceDirection,
      highlight,
      searchQuery,
      statusFilter,
      effectiveNodeOverrides,
    ])

  // Keep React Flow's cached handle coordinates synchronized when layout direction, density,
  // or ELK positions change (required whenever <Handle position={...} /> switches LR <-> TB).
  React.useEffect(() => {
    if (allNodeIdSet.size === 0) return
    const raf = window.requestAnimationFrame(() => {
      updateNodeInternals([...allNodeIdSet])
    })
    return () => window.cancelAnimationFrame(raf)
  }, [direction, density, layoutVersion, allNodeIdSet, updateNodeInternals])

  const fitOptionsRef = React.useRef<FitViewOptions>(DEFAULT_FIT_VIEW_OPTIONS)
  fitOptionsRef.current = fitViewOptions
    ? { ...DEFAULT_FIT_VIEW_OPTIONS, ...fitViewOptions }
    : DEFAULT_FIT_VIEW_OPTIONS

  const fitToView = React.useCallback(() => {
    void fitView(fitOptionsRef.current)
  }, [fitView])

  // Fit viewport cleanly once measured layout completes (instant on initial reveal, animated later)
  const hasFittedOnceRef = React.useRef(false)
  React.useEffect(() => {
    if (!isLayoutReady) return
    let raf2 = 0
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        const isFirstFit = !hasFittedOnceRef.current
        hasFittedOnceRef.current = true
        void fitView(
          isFirstFit ? { ...fitOptionsRef.current, duration: 0 } : fitOptionsRef.current,
        )
        setIsRevealed(true)
      })
    })
    return () => {
      window.cancelAnimationFrame(raf1)
      window.cancelAnimationFrame(raf2)
    }
  }, [fitViewKey, direction, layoutVersion, isLayoutReady, fitView])

  const collapsedIntoRef = React.useRef(collapsedInto)
  collapsedIntoRef.current = collapsedInto

  const focusNode = React.useCallback(
    (nodeId: string) => {
      const target = getInternalNode(collapsedIntoRef.current.get(nodeId) ?? nodeId)
      if (!target) return
      const nodeWidth = target.measured.width ?? target.width ?? 0
      const nodeHeight = target.measured.height ?? target.height ?? 0
      const { x, y } = target.internals.positionAbsolute
      const {
        transform: [offsetX, offsetY, zoom],
        width,
        height,
      } = storeApi.viewportStore.getState()

      const left = x * zoom + offsetX
      const top = y * zoom + offsetY
      const right = left + nodeWidth * zoom
      const bottom = top + nodeHeight * zoom
      const margin = 16
      const fits = nodeWidth * zoom <= width - margin * 2 && nodeHeight * zoom <= height - margin * 2
      const visible = fits
        ? left >= margin && top >= margin && right <= width - margin && bottom <= height - margin
        : right > 0 && bottom > 0 && left < width && top < height
      if (visible) return

      void setCenter(x + nodeWidth / 2, y + nodeHeight / 2, { zoom, duration: 280 })
    },
    [getInternalNode, setCenter, storeApi],
  )

  const revealRef = React.useRef({ allNodes, collapsedIds, setCollapsedGroupIds })
  revealRef.current = { allNodes, collapsedIds, setCollapsedGroupIds }

  // A node appears on the canvas only after its group expands; auto layout refits the view, with manual layout the viewport must be moved there explicitly
  const pendingFocusRef = React.useRef<string | null>(null)
  React.useEffect(() => {
    const id = pendingFocusRef.current
    if (!id || collapsedInto.has(id)) return
    pendingFocusRef.current = null
    if (autoLayout) return
    const raf = window.requestAnimationFrame(() => focusNode(id))
    return () => window.cancelAnimationFrame(raf)
  }, [collapsedInto, autoLayout, focusNode])

  // When the selection changes (jump from the details panel, search focus): expand the group if the node is in a collapsed one, and pan to it if it's out of view
  const focusedSelectionRef = React.useRef(selection)
  React.useEffect(() => {
    const prev = focusedSelectionRef.current
    focusedSelectionRef.current = selection
    if (!selection || selection.type !== 'node') return
    if (prev?.type === 'node' && prev.id === selection.id) return

    if (collapsedIntoRef.current.has(selection.id)) {
      const reveal = revealRef.current
      const ancestors = new Set(
        collectTopologyAncestorIds(
          selection.id,
          new Map(reveal.allNodes.map((n) => [n.id, n])),
        ),
      )
      pendingFocusRef.current = selection.id
      reveal.setCollapsedGroupIds(reveal.collapsedIds.filter((id) => !ancestors.has(id)))
      return
    }

    if (!focusOnSelect || !isRevealed) return
    const raf = window.requestAnimationFrame(() => focusNode(selection.id))
    return () => window.cancelAnimationFrame(raf)
  }, [selection, focusOnSelect, isRevealed, focusNode])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)
    if (event.defaultPrevented) return

    if (event.key === 'Escape') {
      if (selection) selectItem(null)
      return
    }
    if (event.key !== 'Enter' && event.key !== ' ') return

    // Only handle focus on the node or edge itself; buttons inside respond as usual
    const target = event.target as HTMLElement
    const id = target.dataset.id
    if (!id) return
    const type = target.classList.contains('react-flow__node')
      ? 'node'
      : target.classList.contains('react-flow__edge')
        ? 'edge'
        : null
    if (!type) return
    event.preventDefault()
    selectItem(selection?.type === type && selection.id === id ? null : { type, id })
  }

  const handleNodeClick: NodeMouseHandler<TopologyFlowNode> = React.useCallback(
    (event, node) => {
      onNodeClick?.(event, node)
      if (performance.now() - lastDismissedAtRef.current < 360) return
      selectItem(
        selection?.type === 'node' && selection.id === node.id
          ? null
          : { type: 'node', id: node.id },
      )
    },
    [selectItem, selection, onNodeClick],
  )

  const handleEdgeClick: EdgeMouseHandler<TopologyFlowEdge> = React.useCallback(
    (event, edge) => {
      onEdgeClick?.(event, edge)
      if (performance.now() - lastDismissedAtRef.current < 360) return
      selectItem(
        selection?.type === 'edge' && selection.id === edge.id
          ? null
          : { type: 'edge', id: edge.id },
      )
    },
    [selectItem, selection, onEdgeClick],
  )

  const handlePaneClick = React.useCallback(
    (event: React.MouseEvent) => {
      onPaneClick?.(event)
      if (selection) selectItem(null)
    },
    [selection, selectItem, onPaneClick],
  )

  const ctxValue = React.useMemo<TopologyViewContextValue>(
    () => ({
      direction,
      animateFlow,
      density,
      selection,
      hasActiveHighlight,
      highlightedNodeIds,
      highlightedEdgeIds,
      nodeStatusOverrides: effectiveNodeOverrides,
      edgeStatusOverrides: effectiveEdgeOverrides,
      selectItem,
      matchedNodeIds,
      collapsedGroupIds: collapsedSet,
      groupSummaries,
      collapsibleGroups,
      setCollapsedGroupIds,
      focusNode,
      fitView: fitToView,
    }),
    [
      direction,
      animateFlow,
      density,
      selection,
      hasActiveHighlight,
      highlightedNodeIds,
      highlightedEdgeIds,
      effectiveNodeOverrides,
      effectiveEdgeOverrides,
      selectItem,
      matchedNodeIds,
      collapsedSet,
      groupSummaries,
      collapsibleGroups,
      setCollapsedGroupIds,
      focusNode,
      fitToView,
    ],
  )

  // React Flow derives SVG pattern and description ids from this; the default repeats on every canvas
  const flowId = React.useId()

  return (
    <TopologyViewContext.Provider value={ctxValue}>
      <div
        data-slot="topology-canvas"
        data-surface={surface}
        data-direction={direction}
        className={cn(
          'glaze-topology relative h-full w-full overflow-hidden',
          surface === 'canvas' ? 'bg-glaze-canvas' : 'bg-transparent',
          className,
        )}
      >
        <ReactFlow<TopologyFlowNode, TopologyFlowEdge>
          id={flowId}
          nodes={renderedNodes}
          edges={edges}
          nodeTypes={mergedNodeTypes}
          edgeTypes={mergedEdgeTypes}
          onNodesChange={handleNodesChange}
          onNodeClick={handleNodeClick}
          onEdgeClick={handleEdgeClick}
          onPaneClick={handlePaneClick}
          onKeyDown={handleKeyDown}
          nodesDraggable={draggable}
          nodesConnectable={false}
          elementsSelectable
          deleteKeyCode={null}
          fitView
          fitViewOptions={fitOptionsRef.current}
          minZoom={0.2}
          maxZoom={1.75}
          proOptions={{ hideAttribution: true }}
          className={cn(
            'transition-opacity duration-150',
            autoLayout && !isRevealed ? 'opacity-0' : 'opacity-100',
          )}
          {...rest}
        >
          {showGrid && (
            <Background
              id={flowId}
              variant={BackgroundVariant.Dots}
              gap={22}
              size={1.4}
              color="var(--glaze-n300)"
            />
          )}
          {children}
        </ReactFlow>
      </div>
    </TopologyViewContext.Provider>
  )
}

/**
 * Glaze Topology & Architecture Canvas powered by `@xyflow/react`.
 * Wraps `ReactFlowProvider`, Glaze custom node/group/edge types, path-trace highlighting,
 * search/status filtering, and fault-impact overrides.
 */
export function TopologyCanvas(props: TopologyCanvasProps) {
  return (
    <ReactFlowProvider>
      <TopologyCanvasInner {...props} />
    </ReactFlowProvider>
  )
}
```
