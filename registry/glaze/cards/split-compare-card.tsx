import { useDirection } from '@base-ui/react/direction-provider'
import { HueTag } from '@/components/ui/hue-tag'
import { cn } from 'cn'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type Status, type TileTone } from '@/lib/tokens'

export interface SplitComparePane {
  badge: string
  badgeHue: Hue
  title: string
  status?: Status
  statusLabel?: string
  metrics: { label: string; value: string }[]
  snippet?: string
}

export interface SplitCompareCardProps extends CardTileProps<'f'> {
  /** Heading of the card */
  title?: string
  /** Note opposite the heading; omit to hide it */
  subtitle?: string
  /** Content of the left pane */
  left: SplitComparePane
  /** Content of the right pane */
  right: SplitComparePane
  /** Card background */
  tone?: TileTone
}

function PaneContent({ pane }: { pane: SplitComparePane }) {
  const direction = useDirection()
  return (
    <div dir={direction} className="flex h-full flex-col justify-between gap-3 rounded-inner bg-glaze-n25 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HueTag hue={pane.badgeHue} size="sm">
            {pane.badge}
          </HueTag>
          <span className="font-glaze-display text-base font-semibold text-glaze-n900">
            {pane.title}
          </span>
        </div>
        {pane.status && pane.statusLabel && (
          <StatusPill status={pane.status} size="sm">{pane.statusLabel}</StatusPill>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {pane.metrics.map((m) => (
          <div key={m.label} className="rounded-item bg-glaze-n0 px-3 py-2">
            <div className="text-xs text-glaze-n500">{m.label}</div>
            <div className="mt-0.5 font-glaze-display text-base font-semibold tabular-nums text-glaze-n900">
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {pane.snippet && (
        <pre dir="ltr" className="m-0 overflow-x-auto glaze-on-dark rounded-item bg-glaze-ink px-3 py-2.5 font-glaze-mono text-xs leading-relaxed text-glaze-n0/90">
          {pane.snippet}
        </pre>
      )}
    </div>
  )
}

export function SplitCompareCard({
  title = '版本对比',
  subtitle,
  left,
  right,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: SplitCompareCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile size={size} tone={tone} className={cn('gap-4', className)} data-slot="split-compare-card" {...props}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="font-glaze-display text-xl font-semibold">{title}</div>
        {subtitle && (
          <span className="text-xs" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        )}
      </div>

      <div className="h-60 w-full">
        <ResizablePanelGroup dir="ltr" orientation="horizontal">
          <ResizablePanel defaultSize="50%" minSize="28%">
            <PaneContent pane={left} />
          </ResizablePanel>
          <ResizableHandle withHandle variant="gap" hue="periwinkle" />
          <ResizablePanel defaultSize="50%" minSize="28%">
            <PaneContent pane={right} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </Tile>
  )
}
