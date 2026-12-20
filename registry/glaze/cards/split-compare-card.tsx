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

export interface SplitCompareCardProps extends CardTileProps {
  title?: string
  subtitle?: string
  left: SplitComparePane
  right: SplitComparePane
  tone?: TileTone
}

function PaneContent({ pane }: { pane: SplitComparePane }) {
  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-inner bg-glaze-n25 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <HueTag hue={pane.badgeHue} size="sm">
            {pane.badge}
          </HueTag>
          <span className="font-glaze-display text-[15px] font-semibold text-glaze-n900">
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
            <div className="text-[12px] text-glaze-n600">{m.label}</div>
            <div className="mt-0.5 font-glaze-display text-[17px] font-semibold tabular-nums text-glaze-n900">
              {m.value}
            </div>
          </div>
        ))}
      </div>

      {pane.snippet && (
        <pre className="m-0 overflow-x-auto glaze-on-dark rounded-item bg-glaze-ink px-3 py-2.5 font-glaze-mono text-[12px] leading-relaxed text-glaze-n0/90">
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
        <div className="font-glaze-display text-[22px] font-semibold">{title}</div>
        {subtitle && (
          <span className="text-[12px]" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        )}
      </div>

      <div className="h-60 w-full">
        <ResizablePanelGroup orientation="horizontal">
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
