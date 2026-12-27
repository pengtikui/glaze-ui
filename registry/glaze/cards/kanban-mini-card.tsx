import { HueTag } from '@/components/ui/hue-tag'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, TileTone } from '@/lib/tokens'

export interface KanbanMiniCardProps extends CardTileProps {
  /** Heading of the board */
  title: string
  /** Columns with their task cards, only the first two are shown */
  columns: {
    name: string
    hue: Hue
    cards: { title: string; tag: string; owner: string }[]
  }[]
  /** Card background */
  tone?: TileTone
}

export function KanbanMiniCard({
  title,
  columns,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: KanbanMiniCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="kanban-mini-card" {...props}>
      <span className="font-glaze-display text-xl font-semibold">{title}</span>
      <div className="grid flex-1 grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-3">
        {columns.slice(0, 2).map((col) => (
          <div key={col.name} className="flex flex-col gap-2.5 rounded-overlay bg-glaze-n25 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <HueTag hue={col.hue} size="sm">
                {col.name}
              </HueTag>
              <span className="font-glaze-mono text-xs font-medium text-(--tile-soft)">
                {col.cards.length}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {col.cards.map((c) => (
                <div key={c.title} className="rounded-control bg-glaze-n0 p-3">
                  <div className="text-sm font-semibold text-(--tile-ink)">{c.title}</div>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-1 text-xs text-(--tile-soft)">
                    <span>{c.tag}</span>
                    <span className="font-semibold text-(--tile-ink)">{c.owner}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
