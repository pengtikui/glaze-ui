import * as React from 'react'
import type { Edge, Node } from '@xyflow/react'
import type { ElkExtendedEdge, ElkNode, LayoutOptions } from 'elkjs/lib/elk.bundled.js'
import type { Hue, Status, TileTone } from '@/lib/tokens'

/**
 * Built-in semantic device & architecture node kinds covering both
 * Cloud/Microservice architectures and Physical/Enterprise/Homelab networks.
 */
export type TopologyNodeKind =
  | 'internet'
  | 'cdn'
  | 'firewall'
  | 'gateway'
  | 'load-balancer'
  | 'router'
  | 'switch'
  | 'ap'
  | 'service'
  | 'cluster'
  | 'database'
  | 'cache'
  | 'queue'
  | 'storage'
  | 'server'
  | 'nas'
  | 'client'
  | 'iot'
  | 'dns'
  | 'vpn'
  | 'function'
  | 'container'
  | 'model'
  | 'user'
  | 'external'
  | 'camera'

/**
 * Semantic container kinds for logical/physical grouping boundaries.
 */
export type TopologyGroupKind = 'vpc' | 'az' | 'subnet' | 'cluster' | 'vlan' | 'rack' | 'zone'

/**
 * Layout direction for automatic hierarchical/layered arrangement.
 */
export type TopologyDirection = 'LR' | 'TB'

export interface TopologyMetric {
  label: string
  value: string
  status?: Status
}

export interface TopologyTag {
  label: string
  hue: Hue
}

export interface TopologyEvent {
  id: string
  time: string
  message: string
  status: Status
}

export interface TopologyNodeData extends Record<string, unknown> {
  /** Primary display title */
  label: string
  /** Secondary subtitle (e.g. IP, CIDR, version, instance spec) */
  subtitle?: string
  /** Semantic device / architecture kind used for default icon & hue */
  kind?: TopologyNodeKind
  /** Accent hue for ItemIcon & highlight ring */
  hue?: Hue
  /** Optional card surface tone (defaults to 'white') */
  tone?: TileTone
  /** Live health status */
  status?: Status
  /** Custom status badge text */
  statusLabel?: string
  /** Short technical badge (e.g. '10GbE', 'v2.4', 'Primary') */
  badge?: string
  /** Network address / endpoint (e.g. '10.20.0.14', 'alb-prod-01') */
  address?: string
  /** Zone / region / rack location metadata */
  location?: string
  /** Logical layer label (e.g. 'Edge access', 'Core routing', 'Data layer') */
  layer?: string
  /** Compact inline telemetry metrics displayed on the node and inspector */
  metrics?: TopologyMetric[]
  /** Optional sparkline time-series values shown in TopologyInspector */
  series?: number[]
  /** Label for the sparkline metric in TopologyInspector */
  seriesLabel?: string
  /** Unit suffix for the sparkline metric */
  seriesUnit?: string
  /** Small Glaze HueTag chips */
  tags?: TopologyTag[]
  /** Recent observability events / alerts */
  events?: TopologyEvent[]
  /** Human-readable description for inspector details */
  description?: string
  /** Visual density override ('compact' | 'detailed') */
  density?: 'compact' | 'detailed'
  /** Optional custom icon element overriding the built-in kind icon */
  icon?: React.ReactNode
  /** Number of unhandled alerts; shown in the card's top-right corner when greater than 0 */
  alerts?: number
}

export interface TopologyGroupData extends Record<string, unknown> {
  /** Group display title */
  label: string
  /** Secondary CIDR / VLAN / AZ subtitle */
  subtitle?: string
  /** Container kind */
  kind?: TopologyGroupKind
  /** Short badge (e.g. 'VPC', 'AZ-A', 'VLAN 20') */
  badge?: string
  /** Soft Glaze hue family */
  hue?: Hue
  /** Aggregate group health status */
  status?: Status
  /** Summary text (e.g. '4/4 online') */
  summary?: string
}

export interface TopologyEdgeData extends Record<string, unknown> {
  /** Primary edge pill label (e.g. '10GbE · 0.6ms', 'gRPC · 1.2k rps') */
  label?: string
  /** Protocol or link type (e.g. 'HTTPS', 'gRPC', 'SFP+ 10G', 'BGP') */
  protocol?: string
  /** Current throughput / bandwidth */
  bandwidth?: string
  /** Round-trip latency */
  latency?: string
  /** Packet loss or error rate */
  loss?: string
  /** Link utilization percentage (0-100) */
  utilization?: number
  /** Link health status */
  status?: Status
  /** Whether to render flowing traffic animation */
  animated?: boolean
  /** Draws an arrow at the target end, true by default; set false for undirected links such as physical cabling */
  arrow?: boolean
  /** Bidirectional link: arrows at both ends, traffic animation flows both ways */
  bidirectional?: boolean
  /** Line type: step, bezier curve or straight line */
  curve?: 'smoothstep' | 'bezier' | 'straight'
  /** Render static dashed line (e.g. backup / standby / logical link) */
  dashed?: boolean
  /** Optional sparkline throughput history for inspector */
  series?: number[]
  /** Optional notes displayed in inspector */
  description?: string
}

/**
 * The built-in node type name is `topologyNode`. Give a custom node a new name (e.g. `'service'`) and
 * register it in `nodeTypes` on `TopologyCanvas`; its data is still `TopologyNodeData`, so tracing, filtering and the inspector keep working.
 */
export type TopologyNodeItem<TType extends string = string> = Node<TopologyNodeData, TType>
export type TopologyGroupItem = Node<TopologyGroupData, 'topologyGroup'>
export type TopologyFlowNode = TopologyNodeItem | TopologyGroupItem
/** The built-in edge type name is `topologyEdge`; register custom edges the same way in `edgeTypes`. */
export type TopologyFlowEdge<TType extends string = string> = Edge<TopologyEdgeData, TType>

export interface TopologyTraceResult {
  /** Highlighted node IDs (includes focus node or edge endpoints + traversed hops) */
  nodeIds: Set<string>
  /** Highlighted edge IDs */
  edgeIds: Set<string>
  /** Direct and transitive upstream node IDs */
  upstreamNodeIds: string[]
  /** Direct and transitive downstream node IDs */
  downstreamNodeIds: string[]
}

export interface TopologyFaultImpact {
  /** Map of affected node ID -> effective status ('error' for outage, 'warning' for degraded) */
  nodeStatuses: Map<string, Status>
  /** Map of affected edge ID -> effective status */
  edgeStatuses: Map<string, Status>
  /** Count of impacted downstream nodes (excluding original fault sources) */
  impactedCount: number
}

export const TOPOLOGY_KIND_META: Record<
  TopologyNodeKind,
  { label: string; defaultHue: Hue }
> = {
  internet: { label: '公网入口', defaultHue: 'sky' },
  cdn: { label: '边缘 CDN / WAF', defaultHue: 'aqua' },
  firewall: { label: '防火墙', defaultHue: 'coral' },
  gateway: { label: '网关', defaultHue: 'periwinkle' },
  'load-balancer': { label: '负载均衡', defaultHue: 'sky' },
  router: { label: '路由器', defaultHue: 'sky' },
  switch: { label: '交换机', defaultHue: 'aqua' },
  ap: { label: '无线 AP', defaultHue: 'mint' },
  service: { label: '业务服务', defaultHue: 'periwinkle' },
  cluster: { label: '计算集群', defaultHue: 'lilac' },
  database: { label: '数据库', defaultHue: 'peach' },
  cache: { label: '缓存', defaultHue: 'rose' },
  queue: { label: '消息队列', defaultHue: 'lilac' },
  storage: { label: '对象存储', defaultHue: 'lemon' },
  server: { label: '物理主机', defaultHue: 'periwinkle' },
  nas: { label: '存储 NAS', defaultHue: 'peach' },
  client: { label: '终端设备', defaultHue: 'mint' },
  iot: { label: 'IoT 设备', defaultHue: 'aqua' },
  dns: { label: '域名解析', defaultHue: 'aqua' },
  vpn: { label: 'VPN 隧道', defaultHue: 'lilac' },
  function: { label: '函数计算', defaultHue: 'lemon' },
  container: { label: '容器', defaultHue: 'sky' },
  model: { label: '模型服务', defaultHue: 'lilac' },
  user: { label: '用户', defaultHue: 'mint' },
  external: { label: '第三方服务', defaultHue: 'rose' },
  camera: { label: '摄像头', defaultHue: 'peach' },
}

export const TOPOLOGY_GROUP_META: Record<
  TopologyGroupKind,
  { label: string; defaultHue: Hue }
> = {
  vpc: { label: 'VPC 专有网络', defaultHue: 'sky' },
  az: { label: '可用区', defaultHue: 'periwinkle' },
  subnet: { label: '子网', defaultHue: 'aqua' },
  cluster: { label: '集群', defaultHue: 'lilac' },
  vlan: { label: 'VLAN 网段', defaultHue: 'mint' },
  rack: { label: '机柜', defaultHue: 'peach' },
  zone: { label: '安全区', defaultHue: 'sky' },
}

/**
 * Type guard to distinguish group container nodes from standard device/service nodes.
 */
export function isTopologyGroupNode(node: TopologyFlowNode): node is TopologyGroupItem {
  return node.type === 'topologyGroup'
}

/**
 * Collect all ancestor group IDs for a given node (supports multi-level nested groups).
 */
export function collectTopologyAncestorIds(
  nodeId: string,
  nodeMap: ReadonlyMap<string, TopologyFlowNode>,
): string[] {
  const ancestors: string[] = []
  const visited = new Set<string>([nodeId])
  let curr = nodeMap.get(nodeId)
  while (curr?.parentId && !visited.has(curr.parentId)) {
    const parent = nodeMap.get(curr.parentId)
    if (!parent) break
    visited.add(parent.id)
    ancestors.push(parent.id)
    curr = parent
  }
  return ancestors
}

/**
 * Collect all descendant nodes inside a group (supports multi-level nested groups).
 */
export function collectTopologyDescendantNodes(
  groupId: string,
  nodes: readonly TopologyFlowNode[],
): TopologyFlowNode[] {
  const childrenByParent = new Map<string, TopologyFlowNode[]>()
  for (const n of nodes) {
    if (!n.parentId) continue
    const list = childrenByParent.get(n.parentId) ?? []
    list.push(n)
    childrenByParent.set(n.parentId, list)
  }

  const descendants: TopologyFlowNode[] = []
  const visited = new Set<string>([groupId])
  const queue = [...(childrenByParent.get(groupId) ?? [])]
  while (queue.length > 0) {
    const curr = queue.shift()!
    if (visited.has(curr.id)) continue
    visited.add(curr.id)
    descendants.push(curr)
    for (const child of childrenByParent.get(curr.id) ?? []) {
      if (!visited.has(child.id)) queue.push(child)
    }
  }
  return descendants
}

/**
 * Order nodes in depth-first parent-before-child order (required by React Flow for
 * compound & multi-level nested group containers) while preserving sibling order.
 */
export function sortTopologyNodesParentFirst(
  nodes: readonly TopologyFlowNode[],
): TopologyFlowNode[] {
  if (nodes.length <= 1) return [...nodes]

  const nodeMap = new Map<string, TopologyFlowNode>(nodes.map((n) => [n.id, n]))
  const childrenByParent = new Map<string, TopologyFlowNode[]>()

  for (const n of nodes) {
    const parentKey = n.parentId && nodeMap.has(n.parentId) ? n.parentId : '__root__'
    const list = childrenByParent.get(parentKey) ?? []
    list.push(n)
    childrenByParent.set(parentKey, list)
  }

  const ordered: TopologyFlowNode[] = []
  const visited = new Set<string>()
  const visit = (node: TopologyFlowNode) => {
    if (visited.has(node.id)) return
    visited.add(node.id)
    ordered.push(node)
    for (const child of childrenByParent.get(node.id) ?? []) {
      visit(child)
    }
  }

  for (const root of childrenByParent.get('__root__') ?? []) {
    visit(root)
  }
  // Fallback for any nodes caught in a malformed parent cycle
  for (const n of nodes) {
    if (!visited.has(n.id)) visit(n)
  }

  return ordered
}

/**
 * Trace upstream and/or downstream connected paths from a selected node or edge.
 */
export function traceTopologyPath(
  nodes: TopologyFlowNode[],
  edges: TopologyFlowEdge[],
  focus: { type: 'node' | 'edge'; id: string } | null,
  direction: 'both' | 'upstream' | 'downstream' = 'both',
): TopologyTraceResult {
  const nodeIds = new Set<string>()
  const edgeIds = new Set<string>()
  const upstreamSet = new Set<string>()
  const downstreamSet = new Set<string>()

  if (!focus) {
    return { nodeIds, edgeIds, upstreamNodeIds: [], downstreamNodeIds: [] }
  }

  const incoming = new Map<string, TopologyFlowEdge[]>()
  const outgoing = new Map<string, TopologyFlowEdge[]>()
  const nodeMap = new Map<string, TopologyFlowNode>()

  for (const n of nodes) {
    nodeMap.set(n.id, n)
  }
  for (const e of edges) {
    const outList = outgoing.get(e.source) ?? []
    outList.push(e)
    outgoing.set(e.source, outList)

    const inList = incoming.get(e.target) ?? []
    inList.push(e)
    incoming.set(e.target, inList)
  }

  const walkUpstream = (startId: string) => {
    const queue = [startId]
    const visited = new Set<string>([startId])
    while (queue.length > 0) {
      const curr = queue.shift()!
      for (const edge of incoming.get(curr) ?? []) {
        edgeIds.add(edge.id)
        nodeIds.add(edge.source)
        upstreamSet.add(edge.source)
        if (!visited.has(edge.source)) {
          visited.add(edge.source)
          queue.push(edge.source)
        }
      }
    }
  }

  const walkDownstream = (startId: string) => {
    const queue = [startId]
    const visited = new Set<string>([startId])
    while (queue.length > 0) {
      const curr = queue.shift()!
      for (const edge of outgoing.get(curr) ?? []) {
        edgeIds.add(edge.id)
        nodeIds.add(edge.target)
        downstreamSet.add(edge.target)
        if (!visited.has(edge.target)) {
          visited.add(edge.target)
          queue.push(edge.target)
        }
      }
    }
  }

  if (focus.type === 'edge') {
    const edge = edges.find((e) => e.id === focus.id)
    if (edge) {
      edgeIds.add(edge.id)
      nodeIds.add(edge.source)
      nodeIds.add(edge.target)
      upstreamSet.add(edge.source)
      downstreamSet.add(edge.target)
      if (direction === 'both' || direction === 'upstream') walkUpstream(edge.source)
      if (direction === 'both' || direction === 'downstream') walkDownstream(edge.target)
    }
  } else {
    const targetNode = nodeMap.get(focus.id)
    if (targetNode) {
      nodeIds.add(targetNode.id)
      // If a group node is focused, include all descendants (nested groups & leaf nodes)
      if (isTopologyGroupNode(targetNode)) {
        const descendants = collectTopologyDescendantNodes(targetNode.id, nodes)
        for (const child of descendants) {
          nodeIds.add(child.id)
          if (!isTopologyGroupNode(child)) {
            if (direction === 'both' || direction === 'upstream') walkUpstream(child.id)
            if (direction === 'both' || direction === 'downstream') walkDownstream(child.id)
          }
        }
      } else {
        if (direction === 'both' || direction === 'upstream') walkUpstream(targetNode.id)
        if (direction === 'both' || direction === 'downstream') walkDownstream(targetNode.id)
      }
    }
  }

  // Keep all ancestor group containers visible when any descendant is highlighted
  for (const id of [...nodeIds]) {
    for (const ancestorId of collectTopologyAncestorIds(id, nodeMap)) {
      nodeIds.add(ancestorId)
    }
  }

  return {
    nodeIds,
    edgeIds,
    upstreamNodeIds: [...upstreamSet],
    downstreamNodeIds: [...downstreamSet],
  }
}

/**
 * Simulate cascading fault impact from one or more failed nodes.
 * - Direct fault sources become 'error'.
 * - Downstream nodes with ALL upstream links failed become 'error';
 *   nodes that still have an alternate healthy upstream link degrade to 'warning'.
 */
export function computeFaultImpact(
  nodes: TopologyFlowNode[],
  edges: TopologyFlowEdge[],
  failedNodeIds: string[],
): TopologyFaultImpact {
  const nodeStatuses = new Map<string, Status>()
  const edgeStatuses = new Map<string, Status>()

  if (failedNodeIds.length === 0) {
    return { nodeStatuses, edgeStatuses, impactedCount: 0 }
  }

  const incoming = new Map<string, TopologyFlowEdge[]>()
  const outgoing = new Map<string, TopologyFlowEdge[]>()

  for (const e of edges) {
    const outList = outgoing.get(e.source) ?? []
    outList.push(e)
    outgoing.set(e.source, outList)

    const inList = incoming.get(e.target) ?? []
    inList.push(e)
    incoming.set(e.target, inList)
  }

  const failedSet = new Set(failedNodeIds)
  for (const id of failedSet) {
    nodeStatuses.set(id, 'error')
  }

  // Propagate iteratively until steady state (handles multi-hop DAG & redundant paths)
  let changed = true
  let guard = 0
  while (changed && guard < nodes.length + 4) {
    changed = false
    guard += 1

    for (const edge of edges) {
      const srcStatus = nodeStatuses.get(edge.source)
      const tgtStatus = nodeStatuses.get(edge.target)
      const nextEdgeStatus: Status | undefined =
        srcStatus === 'error' || tgtStatus === 'error'
          ? 'error'
          : srcStatus === 'warning' || tgtStatus === 'warning'
            ? 'warning'
            : undefined

      if (nextEdgeStatus && edgeStatuses.get(edge.id) !== nextEdgeStatus) {
        edgeStatuses.set(edge.id, nextEdgeStatus)
        changed = true
      }
    }

    for (const node of nodes) {
      if (isTopologyGroupNode(node) || failedSet.has(node.id)) continue
      const inEdges = incoming.get(node.id) ?? []
      if (inEdges.length === 0) continue

      const errorCount = inEdges.filter((e) => nodeStatuses.get(e.source) === 'error').length
      const warnCount = inEdges.filter((e) => nodeStatuses.get(e.source) === 'warning').length

      let nextStatus: Status | undefined
      if (errorCount === inEdges.length) {
        nextStatus = 'error'
      } else if (errorCount > 0 || warnCount > 0) {
        nextStatus = 'warning'
      }

      if (nextStatus && nodeStatuses.get(node.id) !== nextStatus) {
        nodeStatuses.set(node.id, nextStatus)
        changed = true
      }
    }
  }

  // Update group statuses bottom-up across all descendant leaf nodes (supports nested groups)
  for (const node of nodes) {
    if (!isTopologyGroupNode(node)) continue
    const descendants = collectTopologyDescendantNodes(node.id, nodes).filter(
      (n) => !isTopologyGroupNode(n),
    )
    if (descendants.some((c) => nodeStatuses.get(c.id) === 'error')) {
      nodeStatuses.set(node.id, 'error')
    } else if (descendants.some((c) => nodeStatuses.get(c.id) === 'warning')) {
      nodeStatuses.set(node.id, 'warning')
    }
  }

  let impactedCount = 0
  for (const [id, st] of nodeStatuses.entries()) {
    if (!failedSet.has(id) && (st === 'error' || st === 'warning')) {
      const n = nodes.find((item) => item.id === id)
      if (n && !isTopologyGroupNode(n)) impactedCount += 1
    }
  }

  return { nodeStatuses, edgeStatuses, impactedCount }
}

export interface TopologyHighlight {
  /** Nodes to highlight */
  nodeIds: readonly string[]
  /** Edges to highlight */
  edgeIds: readonly string[]
}

/**
 * Path with the fewest hops between two nodes, returned in order from start to end; null when unreachable.
 * The result can be passed directly to `highlight` on `TopologyCanvas`.
 */
export function findTopologyPath(
  edges: readonly TopologyFlowEdge[],
  fromId: string,
  toId: string,
  { directed = true }: { /** Only follows edge direction; set false for undirected graphs such as physical networks */ directed?: boolean } = {},
): TopologyHighlight | null {
  if (fromId === toId) return { nodeIds: [fromId], edgeIds: [] }

  const adjacency = new Map<string, Array<{ edgeId: string; peer: string }>>()
  const link = (from: string, edgeId: string, peer: string) => {
    const list = adjacency.get(from) ?? []
    list.push({ edgeId, peer })
    adjacency.set(from, list)
  }
  for (const e of edges) {
    link(e.source, e.id, e.target)
    if (!directed || e.data?.bidirectional) link(e.target, e.id, e.source)
  }

  const cameFrom = new Map<string, { edgeId: string; prev: string }>()
  const visited = new Set<string>([fromId])
  const queue = [fromId]
  while (queue.length > 0) {
    const curr = queue.shift()!
    if (curr === toId) break
    for (const { edgeId, peer } of adjacency.get(curr) ?? []) {
      if (visited.has(peer)) continue
      visited.add(peer)
      cameFrom.set(peer, { edgeId, prev: curr })
      queue.push(peer)
    }
  }

  if (!cameFrom.has(toId)) return null

  const nodeIds = [toId]
  const edgeIds: string[] = []
  let cursor = toId
  while (cursor !== fromId) {
    const step = cameFrom.get(cursor)!
    edgeIds.unshift(step.edgeId)
    nodeIds.unshift(step.prev)
    cursor = step.prev
  }
  return { nodeIds, edgeIds }
}

export type TopologyStatusSummary = Record<Status, number> & {
  /** Total number of nodes, excluding groups */
  total: number
}

/**
 * Counts nodes by health status, excluding groups themselves. Pass failure simulation results as `statusOverrides`.
 */
export function summarizeTopologyStatus(
  nodes: readonly TopologyFlowNode[],
  statusOverrides?: ReadonlyMap<string, Status>,
): TopologyStatusSummary {
  const summary: TopologyStatusSummary = {
    total: 0,
    normal: 0,
    info: 0,
    warning: 0,
    error: 0,
    disabled: 0,
  }
  for (const n of nodes) {
    if (isTopologyGroupNode(n)) continue
    summary.total += 1
    summary[statusOverrides?.get(n.id) ?? n.data.status ?? 'normal'] += 1
  }
  return summary
}

/**
 * Filters nodes by keyword and health status; returns matching node IDs (excluding groups) in `nodes` order.
 * Keywords match name, subtitle, address, tags and layer.
 */
export function matchTopologyNodes(
  nodes: readonly TopologyFlowNode[],
  {
    query = '',
    status = 'all',
    statusOverrides,
  }: {
    query?: string
    status?: 'all' | Status
    statusOverrides?: ReadonlyMap<string, Status>
  } = {},
): string[] {
  const keyword = query.trim().toLowerCase()
  const matched: string[] = []
  for (const n of nodes) {
    if (isTopologyGroupNode(n)) continue
    if (status !== 'all' && (statusOverrides?.get(n.id) ?? n.data.status ?? 'normal') !== status) {
      continue
    }
    if (keyword) {
      const text =
        `${n.data.label} ${n.data.subtitle ?? ''} ${n.data.address ?? ''} ${n.data.badge ?? ''} ${n.data.layer ?? ''}`.toLowerCase()
      if (!text.includes(keyword)) continue
    }
    matched.push(n.id)
  }
  return matched
}

/** Size of a collapsed group on the canvas */
export const TOPOLOGY_COLLAPSED_GROUP_SIZE = { width: 264, height: 76 } as const

const STATUS_SEVERITY: Record<Status, number> = {
  disabled: 0,
  normal: 1,
  info: 2,
  warning: 3,
  error: 4,
}

export interface TopologyCollapseResult {
  /** Nodes still shown after collapsing */
  nodes: TopologyFlowNode[]
  /** Edges after collapsing: endpoints inside collapsed groups reconnect to the group, and multiple edges between the same pair merge into one */
  edges: TopologyFlowEdge[]
  /** Collapsed node ID → ID of the group shown in its place */
  collapsedInto: Map<string, string>
}

/**
 * Collapses the given groups: nodes inside are hidden and edges into or out of the group reconnect to the group itself.
 * `TopologyCanvas` already uses this internally, so just pass `collapsedGroupIds`; call it directly only when wiring React Flow yourself.
 */
export function collapseTopologyGroups(
  nodes: TopologyFlowNode[],
  edges: TopologyFlowEdge[],
  collapsedGroupIds: ReadonlySet<string>,
): TopologyCollapseResult {
  const collapsedInto = new Map<string, string>()
  if (collapsedGroupIds.size === 0) return { nodes, edges, collapsedInto }

  const nodeMap = new Map<string, TopologyFlowNode>(nodes.map((n) => [n.id, n]))
  for (const n of nodes) {
    // When nested, the outermost collapsed group wins
    const ancestors = collectTopologyAncestorIds(n.id, nodeMap)
    for (let i = ancestors.length - 1; i >= 0; i -= 1) {
      if (collapsedGroupIds.has(ancestors[i])) {
        collapsedInto.set(n.id, ancestors[i])
        break
      }
    }
  }
  if (collapsedInto.size === 0 && ![...collapsedGroupIds].some((id) => nodeMap.has(id))) {
    return { nodes, edges, collapsedInto }
  }

  const visibleNodes: TopologyFlowNode[] = []
  for (const n of nodes) {
    if (collapsedInto.has(n.id)) continue
    if (isTopologyGroupNode(n) && collapsedGroupIds.has(n.id)) {
      visibleNodes.push({
        ...n,
        ...TOPOLOGY_COLLAPSED_GROUP_SIZE,
        style: { ...n.style, ...TOPOLOGY_COLLAPSED_GROUP_SIZE },
      })
    } else {
      visibleNodes.push(n)
    }
  }

  const merged = new Map<string, { edge: TopologyFlowEdge; count: number }>()
  const visibleEdges: TopologyFlowEdge[] = []
  for (const e of edges) {
    const source = collapsedInto.get(e.source) ?? e.source
    const target = collapsedInto.get(e.target) ?? e.target
    if (source === e.source && target === e.target) {
      visibleEdges.push(e)
      continue
    }
    // Both ends are inside the same collapsed group
    if (source === target) continue

    const key = `${source}>${target}`
    const existing = merged.get(key)
    if (!existing) {
      const rewired: TopologyFlowEdge = { ...e, source, target }
      merged.set(key, { edge: rewired, count: 1 })
      visibleEdges.push(rewired)
      continue
    }

    existing.count += 1
    const prevStatus = existing.edge.data?.status ?? 'normal'
    const nextStatus = e.data?.status ?? 'normal'
    existing.edge.data = {
      ...existing.edge.data,
      label: `${existing.count} 条链路`,
      status: STATUS_SEVERITY[nextStatus] > STATUS_SEVERITY[prevStatus] ? nextStatus : prevStatus,
      animated: (existing.edge.data?.animated ?? true) || (e.data?.animated ?? true),
      dashed: Boolean(existing.edge.data?.dashed && e.data?.dashed),
    }
  }

  return { nodes: visibleNodes, edges: visibleEdges, collapsedInto }
}

export interface TopologyMeasuredSize {
  width: number
  height: number
}

export interface TopologyLayoutOptions {
  /** Layout flow orientation ('LR' left-to-right or 'TB' top-to-bottom) */
  direction?: TopologyDirection
  /** Node card density used to estimate unmeasured node dimensions */
  density?: 'compact' | 'detailed'
  /** ELK algorithm (defaults to 'layered', ideal for architecture & network hierarchies) */
  algorithm?: 'layered' | 'mrtree' | 'stress' | 'force'
  /** Gap between consecutive layers / ranks in px */
  rankGap?: number
  /** Gap between sibling nodes in the same layer in px */
  siblingGap?: number
  /** Edge-to-node separation in px */
  edgeNodeGap?: number
  /** Group container internal padding [top, right, bottom, left] */
  groupPadding?: [number, number, number, number]
  /** Optional raw ELK layout options merged into the root graph */
  elkOptions?: LayoutOptions
}

// ELK is ~1.5 MB of JavaScript: load it on the first auto-layout instead of with every
// module that merely imports topology types or helpers.
let elkInstance: Promise<{ layout: (graph: ElkNode) => Promise<ElkNode> }> | undefined

function loadElk() {
  elkInstance ??= import('elkjs/lib/elk.bundled.js').then(({ default: ELK }) => new ELK())
  return elkInstance
}

/**
 * Resolve a leaf node's rendered box for auto-layout.
 * Priority:
 * 1. Real DOM measurement (`node.measured`, ground truth once mounted in React Flow)
 * 2. Explicit `node.width` / `node.height` (pre-measurement hint for custom node types)
 * 3. Numeric `style.width` / `style.height`
 * 4. Built-in `TopologyNodeCard` geometry estimate matching actual CSS padding & line heights
 */
export function estimateTopologyNodeSize(
  node: TopologyNodeItem,
  defaultDensity: 'compact' | 'detailed' = 'detailed',
): TopologyMeasuredSize {
  if (
    node.measured?.width &&
    node.measured?.height &&
    node.measured.width > 0 &&
    node.measured.height > 0
  ) {
    return {
      width: Math.ceil(node.measured.width),
      height: Math.ceil(node.measured.height),
    }
  }

  if (node.width && node.height && node.width > 0 && node.height > 0) {
    return { width: Math.ceil(node.width), height: Math.ceil(node.height) }
  }

  const density = node.data.density ?? defaultDensity
  const isCompact = density === 'compact'
  const width =
    typeof node.width === 'number' && node.width > 0
      ? Math.ceil(node.width)
      : typeof node.style?.width === 'number' && node.style.width > 0
        ? Math.ceil(node.style.width)
        : isCompact
          ? 196
          : 228

  if (typeof node.height === 'number' && node.height > 0) {
    return { width, height: Math.ceil(node.height) }
  }

  if (typeof node.style?.height === 'number' && node.style.height > 0) {
    return { width, height: Math.ceil(node.style.height) }
  }

  const hasMetrics = !isCompact && Boolean(node.data.metrics && node.data.metrics.length > 0)
  const hasFooter = Boolean(
    node.data.badge ||
      node.data.statusLabel ||
      (node.data.tags && node.data.tags.length > 0) ||
      node.data.status === 'error' ||
      node.data.status === 'warning',
  )

  // Matches TopologyNodeCard CSS box:
  // - compact:  p-3 (24) + header (34) = 58;  footer = gap-2 (8) + pill/badge (22) = 30
  // - detailed: p-3.5 (28) + header (40) = 68; metrics = gap-2.5 (10) + box (50) = 60;
  //             footer = gap-2.5 (10) + pill/badge (22) = 32
  if (isCompact) {
    return {
      width,
      height: 58 + (hasFooter ? 30 : 0),
    }
  }

  return {
    width,
    height: 68 + (hasMetrics ? 60 : 0) + (hasFooter ? 32 : 0),
  }
}

/**
 * Industry-standard compound graph auto-layout powered by Eclipse Layout Kernel (`elkjs`).
 * - Natively handles nested group containers (`VPC` / `AZ` / `Subnet` / `VLAN`) with zero overlap
 * - Minimizes edge crossings and enforces orthogonal edge separation
 * - Supports seamless `'LR'` (left-to-right) and `'TB'` (top-to-bottom) orientation switching
 */
export async function layoutTopologyGraph(
  nodes: TopologyFlowNode[],
  edges: TopologyFlowEdge[],
  options: TopologyLayoutOptions = {},
): Promise<TopologyFlowNode[]> {
  if (nodes.length === 0) return []

  const {
    direction = 'LR',
    density = 'detailed',
    algorithm = 'layered',
    rankGap = direction === 'LR' ? 140 : 88,
    siblingGap = 24,
    edgeNodeGap = 24,
    groupPadding = [72, 24, 24, 24],
    elkOptions,
  } = options

  const [padTop, padRight, padBottom, padLeft] = groupPadding
  const groupPaddingStr = `[top=${padTop},left=${padLeft},bottom=${padBottom},right=${padRight}]`

  const elkDirection = direction === 'LR' ? 'RIGHT' : 'DOWN'
  const nodeMap = new Map<string, TopologyFlowNode>(nodes.map((n) => [n.id, n]))
  const childrenByParent = new Map<string, TopologyFlowNode[]>()

  for (const n of nodes) {
    const parentKey = n.parentId && nodeMap.has(n.parentId) ? n.parentId : '__root__'
    const list = childrenByParent.get(parentKey) ?? []
    list.push(n)
    childrenByParent.set(parentKey, list)
  }

  const buildElkNode = (node: TopologyFlowNode): ElkNode => {
    if (isTopologyGroupNode(node)) {
      const childNodes = childrenByParent.get(node.id) ?? []
      return {
        id: node.id,
        layoutOptions: {
          'elk.algorithm': algorithm,
          'elk.direction': elkDirection,
          'elk.padding': groupPaddingStr,
          'elk.spacing.nodeNode': String(siblingGap),
          'elk.layered.spacing.nodeNodeBetweenLayers': String(rankGap),
          'elk.spacing.edgeNode': String(edgeNodeGap),
          'elk.spacing.edgeEdge': '20',
          'elk.layered.crossingMinimization.strategy': 'LAYER_SWEEP',
          'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX',
        },
        children: childNodes.map(buildElkNode),
        ...(childNodes.length === 0
          ? { width: node.width ?? 280, height: node.height ?? 180 }
          : {}),
      }
    }

    const { width, height } = estimateTopologyNodeSize(node, density)
    return {
      id: node.id,
      width,
      height,
    }
  }

  const elkEdges: ElkExtendedEdge[] = edges
    .filter((e) => nodeMap.has(e.source) && nodeMap.has(e.target) && e.source !== e.target)
    .map((e) => ({
      id: e.id,
      sources: [e.source],
      targets: [e.target],
    }))

  const elkGraph: ElkNode = {
    id: 'glaze-topology-root',
    layoutOptions: {
      'elk.algorithm': algorithm,
      'elk.direction': elkDirection,
      'elk.hierarchyHandling': 'INCLUDE_CHILDREN',
      'elk.edgeRouting': 'ORTHOGONAL',
      'elk.layered.spacing.nodeNodeBetweenLayers': String(rankGap),
      'elk.spacing.nodeNode': String(siblingGap),
      'elk.spacing.edgeNode': String(edgeNodeGap),
      'elk.spacing.edgeEdge': '20',
      'elk.layered.spacing.edgeNodeBetweenLayers': String(Math.max(24, edgeNodeGap)),
      'elk.layered.crossingMinimization.strategy': 'LAYER_SWEEP',
      'elk.layered.nodePlacement.strategy': 'NETWORK_SIMPLEX',
      'elk.layered.considerModelOrder.strategy': 'NODES_AND_EDGES',
      'elk.padding': '[top=24,left=24,bottom=24,right=24]',
      ...elkOptions,
    },
    children: (childrenByParent.get('__root__') ?? []).map(buildElkNode),
    edges: elkEdges,
  }

  const elk = await loadElk()
  const laidOutRoot = await elk.layout(elkGraph)

  // Pre-order flatten ensures parent group nodes always precede their children (required by React Flow)
  const result: TopologyFlowNode[] = []
  const walk = (elkNode: ElkNode) => {
    for (const child of elkNode.children ?? []) {
      const orig = nodeMap.get(child.id)
      if (!orig) continue

      if (isTopologyGroupNode(orig)) {
        const width = Math.round(child.width ?? 280)
        const height = Math.round(child.height ?? 180)
        result.push({
          ...orig,
          position: {
            x: Math.round(child.x ?? 0),
            y: Math.round(child.y ?? 0),
          },
          width,
          height,
          style: {
            ...orig.style,
            width,
            height,
          },
        })
        walk(child)
      } else {
        result.push({
          ...orig,
          position: {
            x: Math.round(child.x ?? 0),
            y: Math.round(child.y ?? 0),
          },
        })
      }
    }
  }

  walk(laidOutRoot)
  return result
}

/**
 * Compute a stable structural + size key for a topology graph so React hooks re-run ELK
 * whenever topology, hierarchy, edges, direction, density, or node sizes actually change.
 */
export function getTopologyStructureKey(
  nodes: TopologyFlowNode[],
  edges: TopologyFlowEdge[],
  direction: TopologyDirection,
  density: 'compact' | 'detailed',
  measuredSizes?: ReadonlyMap<string, TopologyMeasuredSize>,
): string {
  const nKey = nodes
    .map((n) => {
      if (isTopologyGroupNode(n)) {
        return `g:${n.id}:${n.parentId ?? ''}:${n.width ?? ''}x${n.height ?? ''}`
      }
      const measured = measuredSizes?.get(n.id)
      const resolved = measured
        ? { width: Math.ceil(measured.width), height: Math.ceil(measured.height) }
        : estimateTopologyNodeSize(n, density)
      return `n:${n.id}:${n.type ?? ''}:${n.parentId ?? ''}:${resolved.width}x${resolved.height}`
    })
    .join('|')
  const eKey = edges.map((e) => `${e.id}:${e.source}>${e.target}`).join('|')
  return `${direction}::${density}::${nKey}::${eKey}`
}

function getLayoutOptionsKey(
  options: Omit<TopologyLayoutOptions, 'direction' | 'density'>,
): string {
  const { algorithm, rankGap, siblingGap, edgeNodeGap, groupPadding, elkOptions } = options
  return JSON.stringify({
    algorithm: algorithm ?? 'layered',
    rankGap: rankGap ?? null,
    siblingGap: siblingGap ?? null,
    edgeNodeGap: edgeNodeGap ?? null,
    groupPadding: groupPadding ?? null,
    elkOptions: elkOptions ?? null,
  })
}

export interface UseTopologyLayoutOptions extends TopologyLayoutOptions {
  /** Enable automatic ELK layout (defaults to true) */
  enabled?: boolean
  /** Optional map of real DOM-measured leaf node dimensions (from React Flow ResizeObserver) */
  measuredSizes?: ReadonlyMap<string, TopologyMeasuredSize>
}

/**
 * React hook that runs `layoutTopologyGraph` (ELK) asynchronously whenever the graph
 * structure, layout options, direction, density, or measured node dimensions change,
 * while preserving fresh node data updates.
 */
export function useTopologyLayout(
  nodes: TopologyFlowNode[],
  edges: TopologyFlowEdge[],
  options: UseTopologyLayoutOptions = {},
): { nodes: TopologyFlowNode[]; isLayouting: boolean; layoutVersion: number; layoutKey: string } {
  const {
    enabled = true,
    direction = 'LR',
    density = 'detailed',
    measuredSizes,
    ...restOpts
  } = options

  const structureKey = React.useMemo(
    () => getTopologyStructureKey(nodes, edges, direction, density, measuredSizes),
    [nodes, edges, direction, density, measuredSizes],
  )
  const optionsKey = getLayoutOptionsKey(restOpts)
  const targetKey = `${structureKey}@@${optionsKey}`

  const [layoutState, setLayoutState] = React.useState<{
    positions: Map<string, { position: { x: number; y: number }; width?: number; height?: number }>
    version: number
    completedKey: string
  }>(() => ({
    positions: new Map(),
    version: 0,
    completedKey: '',
  }))
  const [isLayouting, setIsLayouting] = React.useState(enabled)

  const latestNodesRef = React.useRef(nodes)
  const latestEdgesRef = React.useRef(edges)
  const latestOptsRef = React.useRef(restOpts)
  const latestMeasuredRef = React.useRef(measuredSizes)
  latestNodesRef.current = nodes
  latestEdgesRef.current = edges
  latestOptsRef.current = restOpts
  latestMeasuredRef.current = measuredSizes

  React.useEffect(() => {
    if (!enabled) {
      setIsLayouting(false)
      return
    }

    let cancelled = false
    setIsLayouting(true)

    const measuredMap = latestMeasuredRef.current
    const inputNodes: TopologyFlowNode[] = measuredMap?.size
      ? latestNodesRef.current.map((n) => {
          if (isTopologyGroupNode(n)) return n
          const m = measuredMap.get(n.id)
          return m ? { ...n, measured: m } : n
        })
      : latestNodesRef.current

    layoutTopologyGraph(inputNodes, latestEdgesRef.current, {
      direction,
      density,
      ...latestOptsRef.current,
    })
      .then((laidOut) => {
        if (cancelled) return
        const nextMap = new Map<
          string,
          { position: { x: number; y: number }; width?: number; height?: number }
        >()
        for (const item of laidOut) {
          nextMap.set(item.id, {
            position: item.position,
            width: typeof item.style?.width === 'number' ? item.style.width : undefined,
            height: typeof item.style?.height === 'number' ? item.style.height : undefined,
          })
        }
        setLayoutState((prev) => ({
          positions: nextMap,
          version: prev.version + 1,
          completedKey: targetKey,
        }))
        setIsLayouting(false)
      })
      .catch(() => {
        if (!cancelled) setIsLayouting(false)
      })

    return () => {
      cancelled = true
    }
  }, [enabled, targetKey, direction, density])

  const mergedNodes = React.useMemo(() => {
    const ordered = sortTopologyNodesParentFirst(nodes)
    if (!enabled || layoutState.positions.size === 0) return ordered

    return ordered.map((n): TopologyFlowNode => {
      const box = layoutState.positions.get(n.id)
      if (!box) return n
      if (isTopologyGroupNode(n)) {
        return {
          ...n,
          position: box.position,
          ...(box.width !== undefined ? { width: box.width } : {}),
          ...(box.height !== undefined ? { height: box.height } : {}),
          style: {
            ...n.style,
            ...(box.width !== undefined ? { width: box.width } : {}),
            ...(box.height !== undefined ? { height: box.height } : {}),
          },
        }
      }
      return { ...n, position: box.position }
    })
  }, [enabled, nodes, layoutState.positions])

  return {
    nodes: mergedNodes,
    isLayouting,
    layoutVersion: layoutState.version,
    layoutKey: layoutState.completedKey,
  }
}

export interface TopologySelection {
  type: 'node' | 'edge'
  id: string
}

export interface TopologyViewContextValue {
  /** Current layout orientation ('LR' | 'TB') controlling handle positions */
  direction: TopologyDirection
  /** Global toggle for animated flow dashes on edges */
  animateFlow: boolean
  /** Default visual density for topology nodes */
  density: 'compact' | 'detailed'
  /** Active node or edge selection */
  selection: TopologySelection | null
  /** Whether a path trace or search filter is currently dimming unrelated elements */
  hasActiveHighlight: boolean
  /** Highlighted node IDs (active trace / search match) */
  highlightedNodeIds: Set<string>
  /** Highlighted edge IDs (active trace) */
  highlightedEdgeIds: Set<string>
  /** Effective status overrides (e.g. from fault impact simulation) */
  nodeStatusOverrides: Map<string, Status>
  /** Effective edge status overrides (e.g. from fault impact simulation) */
  edgeStatusOverrides: Map<string, Status>
  /** Select a node or edge programmatically */
  selectItem: (selection: TopologySelection | null) => void
  /** Node IDs matched by search or status filter, in node order; null when no filter is active */
  matchedNodeIds: readonly string[] | null
  /** Collapsed groups */
  collapsedGroupIds: ReadonlySet<string>
  /** Node count per status in each group, including nodes in nested groups */
  groupSummaries: ReadonlyMap<string, TopologyStatusSummary>
  /** Whether the group can be collapsed */
  collapsibleGroups: boolean
  /** Collapses or expands groups; the passed list replaces the current set of collapsed groups */
  setCollapsedGroupIds: (groupIds: string[]) => void
  /** Pans the viewport to the node when it's out of view; to its group when the node is inside a collapsed group */
  focusNode: (nodeId: string) => void
  /** Fits the view using the canvas `fitViewOptions` */
  fitView: () => void
}

export const TopologyViewContext = React.createContext<TopologyViewContextValue>({
  direction: 'LR',
  animateFlow: true,
  density: 'detailed',
  selection: null,
  hasActiveHighlight: false,
  highlightedNodeIds: new Set<string>(),
  highlightedEdgeIds: new Set<string>(),
  nodeStatusOverrides: new Map<string, Status>(),
  edgeStatusOverrides: new Map<string, Status>(),
  selectItem: () => {},
  matchedNodeIds: null,
  collapsedGroupIds: new Set<string>(),
  groupSummaries: new Map<string, TopologyStatusSummary>(),
  collapsibleGroups: false,
  setCollapsedGroupIds: () => {},
  focusNode: () => {},
  fitView: () => {},
})

export function useTopologyView() {
  return React.useContext(TopologyViewContext)
}

