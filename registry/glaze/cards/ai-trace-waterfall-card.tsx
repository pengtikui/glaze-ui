import * as React from 'react'
import { cn } from 'cn'
import {
  AiTraceAxis,
  AiTraceHeader,
  AiTraceInspector,
  AiTraceLegend,
  AiTraceSpan,
  AiTraceWaterfall,
  type AiTraceSpanKind,
  type AiTraceSpanStatus,
} from '@/components/ui/ai-trace-waterfall'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, glass } from '@/lib/tokens'

export interface AiTraceWaterfallCardProps extends CardTileProps {
  /** 卡片标题 */
  title: string
  /** 本次运行总时长标尺（毫秒） */
  totalMs: number
  /** 执行跨度列表 */
  spans: AiTraceSpanItem[]
  /** 当前选中的跨度 ID（受控） */
  selectedId?: string
  /** 默认选中的跨度 ID（非受控） */
  defaultSelectedId?: string
  /** 选中跨度回调 */
  onSelectSpan?: (id: string) => void
}

export interface AiTraceSpanItem {
  /** 跨度唯一标识 */
  id: string
  /** 跨度名称 */
  label: string
  /** 跨度类型 */
  kind?: AiTraceSpanKind
  /** 嵌套层级（0 为顶层） */
  depth?: number
  /** 起始偏移（毫秒） */
  startMs: number
  /** 持续耗时（毫秒） */
  durationMs: number
  /** 前置未追踪等待间隙（毫秒） */
  gapBeforeMs?: number
  /** 执行状态 */
  status?: AiTraceSpanStatus
  /** 右侧附加指标（如 Token 或费用） */
  meta?: string
  /** 选中后在底部详情栏展示的说明 */
  detail?: string
}

function formatMs(ms: number) {
  return ms >= 1000 ? `${(ms / 1000).toFixed(2)}s` : `${Math.round(ms)}ms`
}

export function AiTraceWaterfallCard({
  title,
  totalMs,
  spans,
  selectedId: controlledSelectedId,
  defaultSelectedId,
  onSelectSpan,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: AiTraceWaterfallCardProps) {
  const theme = TILE_THEMES[tone]
  const [uncontrolledId, setUncontrolledId] = React.useState<string | undefined>(
    () => defaultSelectedId ?? spans[0]?.id,
  )

  const activeId = controlledSelectedId !== undefined ? controlledSelectedId : uncontrolledId
  const selectedSpan = spans.find((s) => s.id === activeId) ?? spans[0]

  const handleSelect = React.useCallback(
    (id: string) => {
      if (controlledSelectedId === undefined) setUncontrolledId(id)
      onSelectSpan?.(id)
    },
    [controlledSelectedId, onSelectSpan],
  )

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="ai-trace-waterfall-card"
      className={cn('justify-start gap-3', className)}
      {...props}
    >
      <AiTraceWaterfall
        totalMs={totalMs}
        selectedSpanId={selectedSpan?.id}
        onSelectSpan={handleSelect}
        className="flex-1"
        style={!theme.dark && theme.id !== 'white' ? { backgroundColor: glass(0.6) } : undefined}
      >
        <AiTraceHeader title={title} meta={`${spans.length} 个阶段`} />
        <AiTraceAxis />
        <div className="flex flex-col">
          {spans.map((span) => (
            <AiTraceSpan
              key={span.id}
              id={span.id}
              label={span.label}
              kind={span.kind}
              depth={span.depth}
              startMs={span.startMs}
              durationMs={span.durationMs}
              gapBeforeMs={span.gapBeforeMs}
              status={span.status}
              meta={span.meta}
            />
          ))}
        </div>
        {selectedSpan && (
          <AiTraceInspector>
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="truncate font-semibold"
                style={{ color: theme.dark ? theme.onInk : theme.ink }}
              >
                {selectedSpan.label}
              </span>
              {selectedSpan.detail && (
                <span className="truncate opacity-80">{selectedSpan.detail}</span>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-2.5 font-glaze-mono opacity-80 tabular-nums">
              <span>起点 {formatMs(selectedSpan.startMs)}</span>
              <span>耗时 {formatMs(selectedSpan.durationMs)}</span>
              {selectedSpan.meta && <span>{selectedSpan.meta}</span>}
            </div>
          </AiTraceInspector>
        )}
        <AiTraceLegend />
      </AiTraceWaterfall>
    </Tile>
  )
}
