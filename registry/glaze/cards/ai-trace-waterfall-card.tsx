import * as React from 'react'
import { cn } from 'cn'
import {
  AiTraceAxis,
  AiTraceDuration,
  AiTraceHeader,
  AiTraceInspector,
  AiTraceLegend,
  AiTraceSpan,
  AiTraceSummary,
  AiTraceTitle,
  AiTraceWaterfall,
  type AiTraceSpanKind,
  type AiTraceSpanStatus,
} from '@/components/ui/ai-trace-waterfall'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, glass } from '@/lib/tokens'

export interface AiTraceWaterfallCardProps extends CardTileProps {
  /** Card title */
  title: string
  /** Total run duration scale (ms) */
  totalMs: number
  /** Execution spans */
  spans: AiTraceSpanItem[]
  /** Selected span ID (controlled) */
  selectedId?: string
  /** Default selected span ID (uncontrolled) */
  defaultSelectedId?: string
  /** Called when a span is selected */
  onSelectSpan?: (id: string) => void
}

export interface AiTraceSpanItem {
  /** Unique span ID */
  id: string
  /** Span name */
  label: string
  /** Span type */
  kind?: AiTraceSpanKind
  /** Nesting depth (0 is top level) */
  depth?: number
  /** Start offset (ms) */
  startMs: number
  /** Duration (ms) */
  durationMs: number
  /** Untraced wait gap before the span (ms) */
  gapBeforeMs?: number
  /** Execution status */
  status?: AiTraceSpanStatus
  /** Extra metric on the right (e.g. tokens or cost) */
  meta?: string
  /** Description shown in the bottom detail bar when selected */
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
        value={selectedSpan?.id}
        onValueChange={handleSelect}
        className="flex-1"
        style={!theme.dark && theme.id !== 'white' ? { backgroundColor: glass(0.6) } : undefined}
      >
        <AiTraceHeader>
          <AiTraceTitle>{title}</AiTraceTitle>
          <AiTraceSummary>
            {`${spans.length} 个阶段`}
            <AiTraceDuration />
          </AiTraceSummary>
        </AiTraceHeader>
        <AiTraceAxis />
        <div className="flex flex-col">
          {spans.map((span) => (
            <AiTraceSpan
              key={span.id}
              value={span.id}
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
