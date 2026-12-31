import { WarningCircleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Status, TileTone } from '@/lib/tokens'

export interface IncidentLogCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Heading of the log */
  title: string
  /** Time range the log covers, shown as a tag, e.g. Last 24h; omit to hide it */
  range?: string
  /** Incidents listed in the given order, with their status */
  incidents: { id: string; title: string; service: string; status: Status; statusLabel: string; time: string }[]
  /** Card background */
  tone?: TileTone
}

export function IncidentLogCard({
  title,
  range,
  incidents,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: IncidentLogCardProps) {
  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="incident-log-card" {...props}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <WarningCircleIcon size={20} weight="duotone" className="text-glaze-coral-500" />
          <span className="font-glaze-display text-xl font-semibold">{title}</span>
        </div>
        {range && (
          <HueTag hue="coral" size="sm">
            {range}
          </HueTag>
        )}
      </div>
      <div className={cn('flex flex-col gap-2.5', tall && 'flex-1')}>
        {incidents.map((inc) => (
          <div
            key={inc.id}
            className={cn(
              'flex justify-between rounded-inner bg-glaze-n25 px-4 py-3',
              tall ? 'flex-1 flex-col gap-1' : 'items-center gap-3',
            )}
          >
            {tall && (
              <div className="flex items-center justify-between gap-2">
                <span className="font-glaze-mono text-xs font-medium text-(--tile-soft)">{inc.id}</span>
                <StatusPill status={inc.status} size="sm">{inc.statusLabel}</StatusPill>
              </div>
            )}
            <div className={cn('min-w-0', !tall && 'flex-1')}>
              <div className="flex items-center gap-2">
                {!tall && (
                  <span className="shrink-0 font-glaze-mono text-xs font-medium text-(--tile-soft) whitespace-nowrap">
                    {inc.id}
                  </span>
                )}
                <span className="truncate text-sm font-semibold text-(--tile-ink)">
                  {inc.title}
                </span>
              </div>
              <div className="mt-0.5 truncate text-xs text-(--tile-soft)">
                {tall ? `${inc.service} · ${inc.time}` : `影响：${inc.service} · ${inc.time}`}
              </div>
            </div>
            {!tall && <StatusPill status={inc.status} size="sm">{inc.statusLabel}</StatusPill>}
          </div>
        ))}
      </div>
    </Tile>
  )
}
