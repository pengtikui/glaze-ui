# TopologyControls (拓扑工具栏)

> 拓扑图的工具栏、图例和缩略图。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/topology-controls
```

- **Registry JSON**: `/r/topology-controls.json`
- **Import Path**: `@/components/ui/topology-controls`
- **Exports**: `TopologyToolbar`, `TopologyToolbarGroup`, `TopologyToolbarSeparator`, `TopologyToolbarButton`, `TopologyToolbarSearch`, `TopologyToolbarStatusFilter`, `TopologyToolbarDirectionToggle`, `TopologyToolbarFlowToggle`, `TopologyToolbarDensityToggle`, `TopologyToolbarCollapseToggle`, `TopologyToolbarZoom`, `TopologyLegend`, `TopologyLegendItem`, `TopologyMinimap`
- **NPM Dependencies**: `@phosphor-icons/react`, `@xyflow/react`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/status-dot`, `@glaze/style`, `@glaze/tokens`, `@glaze/tooltip`, `@glaze/topology`

## API Reference

### TopologyToolbar

Inherits standard Base UI / HTML element props.

### TopologyToolbarGroup

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyToolbarSeparator

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyToolbarButton

Extends: `React.ComponentProps<typeof Button>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tooltip?` | `React.ReactNode` | — | 悬停提示 |

### TopologyToolbarSearch

Extends: `Omit<React.ComponentProps<'input'>, 'value' | 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `string` | `''` | — |
| `onValueChange?` | `(value: string) => void` | — | — |

### TopologyToolbarStatusFilter

Extends: `Omit<React.ComponentProps<'div'>, 'onChange'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `'all' \| Status` | `'all'` | — |
| `onValueChange?` | `(value: 'all' \| Status) => void` | — | — |

### TopologyToolbarDirectionToggle

Extends: `Omit<TopologyToolbarButtonProps, 'children' | 'size'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onDirectionChange?` | `(direction: TopologyDirection) => void` | — | — |
| `size?` | `'sm' \| 'icon'` | `'sm'` | sm 带文字（中屏以上显示），icon 只有图标 |

### TopologyToolbarFlowToggle

Extends: `Omit<TopologyToolbarButtonProps, 'children' | 'size'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onAnimateFlowChange?` | `(animated: boolean) => void` | — | — |
| `size?` | `'sm' \| 'icon'` | `'sm'` | sm 带文字（中屏以上显示），icon 只有图标 |

### TopologyToolbarDensityToggle

Extends: `Omit<TopologyToolbarButtonProps, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onDensityChange?` | `(density: 'compact' \| 'detailed') => void` | — | — |

### TopologyToolbarCollapseToggle

Extends: `Omit<TopologyToolbarButtonProps, 'children'>`

Inherits standard Base UI / HTML element props.

### TopologyToolbarZoom

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### TopologyLegend

Inherits standard Base UI / HTML element props.

### TopologyLegendItem

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status?` | `Status` | — | 用状态圆点做标记 |
| `color?` | `string` | — | 标记颜色，`status` 未传时生效 |
| `dashed?` | `boolean` | `false` | 用虚线做标记，表示备用或逻辑链路 |

### TopologyMinimap

Inherits standard Base UI / HTML element props.

### CSS Variables

- `--glaze-shadow-overlay`

## Source Code

```tsx
import * as React from 'react'
import {
  MiniMap,
  Panel,
  useReactFlow,
  useViewport,
  type MiniMapProps,
  type PanelProps,
} from '@xyflow/react'
import {
  ArrowsDownUp,
  ArrowsInLineVertical,
  ArrowsLeftRight,
  ArrowsOutLineVertical,
  CornersOut,
  MagnifyingGlass,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  Pulse,
  Rows,
  SquaresFour,
  X,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { StatusDot } from '@/components/ui/status-dot'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { HUE_PALETTES, SEMANTIC_TOKENS, type Status } from '@/lib/tokens'
import {
  TOPOLOGY_GROUP_META,
  TOPOLOGY_KIND_META,
  isTopologyGroupNode,
  useTopologyView,
  type TopologyDirection,
  type TopologyFlowNode,
} from '@/lib/topology'

export type TopologyToolbarProps = PanelProps

/**
 * 画布上的浮动工具栏，本身就是 React Flow 的 `Panel`，`position` 默认 `bottom-center`。
 * 里面放 `TopologyToolbarSearch`、`TopologyToolbarStatusFilter`、`TopologyToolbarZoom` 等部件。
 */
export function TopologyToolbar({
  position = 'bottom-center',
  className,
  ...props
}: TopologyToolbarProps) {
  return (
    <Panel
      data-slot="topology-toolbar"
      position={position}
      className={cn(
        '!m-3 flex max-w-[calc(100%-24px)] flex-nowrap items-center gap-1.5 overflow-x-auto rounded-full border border-glaze-n100 bg-glaze-n0 px-2 py-1.5 shadow-glaze-overlay [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
        className,
      )}
      {...props}
    />
  )
}

export function TopologyToolbarGroup({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="topology-toolbar-group"
      className={cn('flex shrink-0 items-center gap-1', className)}
      {...props}
    />
  )
}

export function TopologyToolbarSeparator({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="topology-toolbar-separator"
      role="separator"
      aria-orientation="vertical"
      className={cn('w-px shrink-0 self-stretch bg-glaze-n150', className)}
      {...props}
    />
  )
}

export interface TopologyToolbarButtonProps extends React.ComponentProps<typeof Button> {
  /** 悬停提示 */
  tooltip?: React.ReactNode
}

/** 工具栏里的图标按钮，默认 32px 方形、ghost 样式。 */
export function TopologyToolbarButton({
  tooltip,
  className,
  size = 'icon',
  variant = 'ghost',
  ...props
}: TopologyToolbarButtonProps) {
  const button = (
    <Button
      data-slot="topology-toolbar-button"
      size={size}
      variant={variant}
      className={cn(
        'h-8 shrink-0 whitespace-nowrap',
        size === 'icon' ? 'w-8' : 'px-2.5',
        className,
      )}
      {...props}
    />
  )
  if (!tooltip) return button
  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>{tooltip}</TooltipContent>
    </Tooltip>
  )
}

export interface TopologyToolbarSearchProps
  extends Omit<React.ComponentProps<'input'>, 'value' | 'onChange'> {
  value?: string
  onValueChange?: (value: string) => void
}

/**
 * 搜索框。`className` 和其余属性加在输入框上；有内容时显示命中数和清空按钮，
 * 按 Enter 跳到下一个命中的节点，Shift + Enter 跳到上一个。
 */
export function TopologyToolbarSearch({
  value = '',
  onValueChange,
  className,
  placeholder = '搜索节点或 IP…',
  onKeyDown,
  ...props
}: TopologyToolbarSearchProps) {
  const { matchedNodeIds, selection, selectItem, focusNode } = useTopologyView()
  const hasQuery = value.trim().length > 0
  const matches = hasQuery ? matchedNodeIds : null
  const current =
    matches && selection?.type === 'node' ? matches.indexOf(selection.id) : -1

  const jump = (step: 1 | -1) => {
    if (!matches || matches.length === 0) return
    const next = current === -1 ? (step === 1 ? 0 : matches.length - 1) : current + step
    const id = matches[(next + matches.length) % matches.length]
    selectItem({ type: 'node', id })
    focusNode(id)
  }

  return (
    <div
      data-slot="topology-toolbar-search"
      className="relative flex h-8 shrink-0 items-center rounded-full bg-glaze-n25 pr-1.5 pl-2.5"
    >
      <MagnifyingGlass size={14} className="shrink-0 text-glaze-n500" />
      <input
        type="text"
        value={value}
        onChange={(e) => onValueChange?.(e.target.value)}
        onKeyDown={(e) => {
          onKeyDown?.(e)
          if (e.defaultPrevented) return
          if (e.key === 'Enter') {
            e.preventDefault()
            jump(e.shiftKey ? -1 : 1)
          } else if (e.key === 'Escape' && value) {
            // 先清空搜索，不让画布顺带取消选中
            e.stopPropagation()
            onValueChange?.('')
          }
        }}
        placeholder={placeholder}
        aria-label="搜索拓扑节点"
        className={cn(
          'w-28 bg-transparent px-1.5 text-[12px] text-glaze-n900 placeholder:text-glaze-n500 focus:outline-none sm:w-36',
          className,
        )}
        {...props}
      />
      {matches && (
        <span
          data-slot="topology-toolbar-search-count"
          aria-live="polite"
          className={cn(
            'shrink-0 px-1 font-glaze-mono text-[12px] tabular-nums',
            matches.length === 0 ? 'text-glaze-coral-700' : 'text-glaze-n600',
          )}
        >
          {current === -1 ? matches.length : `${current + 1}/${matches.length}`}
        </span>
      )}
      {value && (
        <button
          type="button"
          onClick={() => onValueChange?.('')}
          aria-label="清空搜索"
          className="flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 hover:bg-glaze-n100 hover:text-glaze-n900"
        >
          <X size={14} weight="bold" />
        </button>
      )}
    </div>
  )
}

const STATUS_FILTER_OPTIONS: Array<{ value: 'all' | Status; label: string }> = [
  { value: 'all', label: '全部' },
  { value: 'normal', label: '正常' },
  { value: 'warning', label: '降级' },
  { value: 'error', label: '故障' },
]

export interface TopologyToolbarStatusFilterProps
  extends Omit<React.ComponentProps<'div'>, 'onChange'> {
  value?: 'all' | Status
  onValueChange?: (value: 'all' | Status) => void
}

/** 按健康状态筛选：全部、正常、降级、故障。 */
export function TopologyToolbarStatusFilter({
  value = 'all',
  onValueChange,
  className,
  ...props
}: TopologyToolbarStatusFilterProps) {
  return (
    <div
      data-slot="topology-toolbar-status-filter"
      className={cn('flex shrink-0 items-center gap-0.5 rounded-full bg-glaze-n25 p-0.5', className)}
      {...props}
    >
      {STATUS_FILTER_OPTIONS.map((opt) => {
        const active = value === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onValueChange?.(opt.value)}
            className={cn(
              'inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[12px] font-semibold whitespace-nowrap transition-colors',
              active
                ? 'bg-glaze-raised text-glaze-n900 shadow-glaze-subtle'
                : 'text-glaze-n700 hover:text-glaze-n900',
            )}
          >
            {opt.value !== 'all' && (
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full"
                style={{ backgroundColor: SEMANTIC_TOKENS[opt.value].dot }}
              />
            )}
            <span>{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export interface TopologyToolbarDirectionToggleProps
  extends Omit<TopologyToolbarButtonProps, 'children' | 'size'> {
  onDirectionChange?: (direction: TopologyDirection) => void
  /** sm 带文字（中屏以上显示），icon 只有图标 */
  size?: 'sm' | 'icon'
}

/** 在横向（LR）和纵向（TB）布局之间切换，当前方向读取自画布。 */
export function TopologyToolbarDirectionToggle({
  onDirectionChange,
  onClick,
  size = 'sm',
  ...props
}: TopologyToolbarDirectionToggleProps) {
  const { direction } = useTopologyView()
  return (
    <TopologyToolbarButton
      data-slot="topology-toolbar-direction-toggle"
      size={size}
      tooltip={direction === 'LR' ? '改为纵向' : '改为横向'}
      aria-label="切换布局方向"
      onClick={(e) => {
        onClick?.(e)
        onDirectionChange?.(direction === 'LR' ? 'TB' : 'LR')
      }}
      {...props}
    >
      {direction === 'LR' ? <ArrowsLeftRight size={15} /> : <ArrowsDownUp size={15} />}
      {size !== 'icon' && (
        <span className="hidden md:inline">{direction === 'LR' ? '横向' : '纵向'}</span>
      )}
    </TopologyToolbarButton>
  )
}

export interface TopologyToolbarFlowToggleProps
  extends Omit<TopologyToolbarButtonProps, 'children' | 'size'> {
  onAnimateFlowChange?: (animated: boolean) => void
  /** sm 带文字（中屏以上显示），icon 只有图标 */
  size?: 'sm' | 'icon'
}

/** 播放或暂停连线上的流量动画，当前状态读取自画布。 */
export function TopologyToolbarFlowToggle({
  onAnimateFlowChange,
  onClick,
  size = 'sm',
  ...props
}: TopologyToolbarFlowToggleProps) {
  const { animateFlow } = useTopologyView()
  return (
    <TopologyToolbarButton
      data-slot="topology-toolbar-flow-toggle"
      size={size}
      variant={animateFlow ? 'soft' : 'ghost'}
      tooltip={animateFlow ? '暂停流量动画' : '播放流量动画'}
      aria-label="切换流量动效"
      aria-pressed={animateFlow}
      onClick={(e) => {
        onClick?.(e)
        onAnimateFlowChange?.(!animateFlow)
      }}
      {...props}
    >
      <Pulse size={15} weight={animateFlow ? 'bold' : 'regular'} />
      {size !== 'icon' && <span className="hidden md:inline">流量</span>}
    </TopologyToolbarButton>
  )
}

export interface TopologyToolbarDensityToggleProps
  extends Omit<TopologyToolbarButtonProps, 'children'> {
  onDensityChange?: (density: 'compact' | 'detailed') => void
}

/** 在详细（带指标）和紧凑两种节点密度之间切换，当前密度读取自画布。 */
export function TopologyToolbarDensityToggle({
  onDensityChange,
  onClick,
  ...props
}: TopologyToolbarDensityToggleProps) {
  const { density } = useTopologyView()
  return (
    <TopologyToolbarButton
      data-slot="topology-toolbar-density-toggle"
      tooltip={density === 'detailed' ? '改为紧凑' : '显示指标'}
      aria-label="切换节点密度"
      onClick={(e) => {
        onClick?.(e)
        onDensityChange?.(density === 'detailed' ? 'compact' : 'detailed')
      }}
      {...props}
    >
      {density === 'detailed' ? <SquaresFour size={15} /> : <Rows size={15} />}
    </TopologyToolbarButton>
  )
}

/** 一次收起或展开全部分组；画布里没有分组时不显示。 */
export function TopologyToolbarCollapseToggle({
  onClick,
  ...props
}: Omit<TopologyToolbarButtonProps, 'children'>) {
  const { groupSummaries, collapsedGroupIds, collapsibleGroups, setCollapsedGroupIds } =
    useTopologyView()
  if (!collapsibleGroups || groupSummaries.size === 0) return null

  const allCollapsed = [...groupSummaries.keys()].every((id) => collapsedGroupIds.has(id))
  return (
    <TopologyToolbarButton
      data-slot="topology-toolbar-collapse-toggle"
      tooltip={allCollapsed ? '展开全部分组' : '收起全部分组'}
      aria-label={allCollapsed ? '展开全部分组' : '收起全部分组'}
      onClick={(e) => {
        onClick?.(e)
        setCollapsedGroupIds(allCollapsed ? [] : [...groupSummaries.keys()])
      }}
      {...props}
    >
      {allCollapsed ? <ArrowsOutLineVertical size={15} /> : <ArrowsInLineVertical size={15} />}
    </TopologyToolbarButton>
  )
}

/** 缩小、当前比例、放大、适应窗口；点比例回到 100%。 */
export function TopologyToolbarZoom({ className, ...props }: React.ComponentProps<'div'>) {
  const { zoomIn, zoomOut, zoomTo } = useReactFlow()
  const { zoom } = useViewport()
  const { fitView } = useTopologyView()
  return (
    <div
      data-slot="topology-toolbar-zoom"
      className={cn('flex shrink-0 items-center gap-0.5', className)}
      {...props}
    >
      <TopologyToolbarButton
        tooltip="缩小"
        aria-label="缩小画布"
        onClick={() => void zoomOut({ duration: 180 })}
      >
        <MagnifyingGlassMinus size={15} />
      </TopologyToolbarButton>
      <TopologyToolbarButton
        size="sm"
        tooltip="恢复 100%"
        aria-label="恢复 100% 缩放"
        className="w-12 px-0 font-glaze-mono text-[12px] tabular-nums"
        onClick={() => void zoomTo(1, { duration: 180 })}
      >
        {Math.round(zoom * 100)}%
      </TopologyToolbarButton>
      <TopologyToolbarButton
        tooltip="放大"
        aria-label="放大画布"
        onClick={() => void zoomIn({ duration: 180 })}
      >
        <MagnifyingGlassPlus size={15} />
      </TopologyToolbarButton>
      <TopologyToolbarButton tooltip="适应窗口" aria-label="适应窗口" onClick={fitView}>
        <CornersOut size={15} />
      </TopologyToolbarButton>
    </div>
  )
}

export type TopologyLegendProps = PanelProps

/**
 * 画布上的图例，本身就是 React Flow 的 `Panel`，`position` 默认 `bottom-left`。
 * 不传 children 时显示正常、降级、故障和备用线路四项。
 */
export function TopologyLegend({
  position = 'bottom-left',
  className,
  children,
  ...props
}: TopologyLegendProps) {
  return (
    <Panel
      data-slot="topology-legend"
      position={position}
      className={cn(
        '!m-3 flex max-w-[calc(100%-24px)] flex-wrap items-center gap-x-3 gap-y-1 rounded-inner border border-glaze-n100 bg-glaze-n0/95 px-3 py-1.5 text-[12px] font-medium text-glaze-n700 shadow-glaze-overlay sm:rounded-full sm:px-3.5 sm:py-2',
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <TopologyLegendItem status="normal">正常</TopologyLegendItem>
          <TopologyLegendItem status="warning">降级</TopologyLegendItem>
          <TopologyLegendItem status="error">故障</TopologyLegendItem>
          <TopologyLegendItem dashed>备用线路</TopologyLegendItem>
        </>
      )}
    </Panel>
  )
}

export interface TopologyLegendItemProps extends React.ComponentProps<'span'> {
  /** 用状态圆点做标记 */
  status?: Status
  /** 标记颜色，`status` 未传时生效 */
  color?: string
  /** 用虚线做标记，表示备用或逻辑链路 */
  dashed?: boolean
}

export function TopologyLegendItem({
  status,
  color,
  dashed = false,
  className,
  children,
  ...props
}: TopologyLegendItemProps) {
  return (
    <span
      data-slot="topology-legend-item"
      className={cn('inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap', className)}
      {...props}
    >
      {dashed ? (
        <span
          className="inline-block w-3.5 shrink-0 border-t-2 border-dashed"
          style={{ borderColor: color ?? 'var(--glaze-n500)' }}
        />
      ) : status ? (
        <StatusDot status={status} size="sm" />
      ) : (
        <span
          className="h-2 w-2 shrink-0 rounded-full"
          style={{ backgroundColor: color ?? 'var(--glaze-periwinkle-500)' }}
        />
      )}
      <span>{children}</span>
    </span>
  )
}

export type TopologyMinimapProps = MiniMapProps<TopologyFlowNode>

/**
 * 缩略图，按节点健康状态和颜色着色。尺寸用 `style={{ width, height }}` 设置（默认 168 × 108），
 * 其余属性透传给 React Flow 的 `MiniMap`。
 */
export function TopologyMinimap({
  position = 'bottom-right',
  className,
  style,
  ...props
}: TopologyMinimapProps) {
  const { nodeStatusOverrides } = useTopologyView()

  return (
    <MiniMap<TopologyFlowNode>
      position={position}
      pannable
      zoomable
      style={{ width: 168, height: 108, ...style }}
      className={cn('!m-3', className)}
      nodeColor={(node) => {
        const override = nodeStatusOverrides.get(node.id)
        if (override === 'error') return 'var(--glaze-coral-500)'
        if (override === 'warning') return 'var(--glaze-peach-500)'

        if (isTopologyGroupNode(node)) {
          const hue = node.data.hue ?? TOPOLOGY_GROUP_META[node.data.kind ?? 'zone'].defaultHue
          return HUE_PALETTES[hue][100]
        }

        const st = node.data.status ?? 'normal'
        if (st === 'error') return 'var(--glaze-coral-500)'
        if (st === 'warning') return 'var(--glaze-peach-500)'
        const hue = node.data.hue ?? TOPOLOGY_KIND_META[node.data.kind ?? 'service'].defaultHue
        return HUE_PALETTES[hue][500]
      }}
      nodeStrokeWidth={0}
      nodeBorderRadius={6}
      maskColor="color-mix(in srgb, var(--glaze-canvas) 72%, transparent)"
      {...props}
    />
  )
}
```
