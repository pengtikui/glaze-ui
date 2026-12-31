import * as React from 'react'
import { CheckIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { SparkChart } from '@/components/ui/spark-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface ErrorGroupCardProps extends CardTileProps<'l' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Time range of the counts, e.g. 24 hours; omit to hide it */
  range?: string
  /** Error groups; those marked as resolved are removed from the list */
  groups: ErrorGroup[]
  /** Called when a group is marked as resolved */
  onResolve?: (group: ErrorGroup) => void
}

export interface ErrorGroup {
  /** Error type and message */
  message: string
  /** File or route it comes from */
  source: string
  /** Number of events in the range */
  events: number
  /** Number of affected users */
  users: number
  /** Events over time, oldest first */
  trend: number[]
  /** Last time it happened */
  lastSeen: string
}

export function ErrorGroupCard({
  title = '未解决的错误',
  range,
  groups,
  onResolve,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: ErrorGroupCardProps) {
  const theme = TILE_THEMES[tone]
  const [resolved, setResolved] = React.useState<string[]>([])
  const open = groups.filter((g) => !resolved.includes(g.message))

  return (
    <Tile size={size} tone={tone} data-slot="error-group-card" className={cn('justify-start gap-5', className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="flex items-baseline gap-2">
          <span className="text-lg font-semibold">{title}</span>
          <span className="text-sm text-(--tile-soft)">{open.length}</span>
        </span>
        {range && <span className="text-sm text-(--tile-soft)">{range}</span>}
      </div>

      {open.length === 0 ? (
        <span className="flex-1 content-center text-center text-sm text-(--tile-soft)">全部解决了</span>
      ) : (
        <ul className="m-0 flex list-none flex-col gap-5 p-0">
          {open.map((group) => (
            <li key={group.message} className="flex items-center gap-4">
              <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                <code dir="ltr" className="truncate font-glaze-mono text-sm font-medium">{group.message}</code>
                <span className="truncate text-xs text-(--tile-soft)">
                  {group.source} · {group.lastSeen}
                </span>
              </span>
              <SparkChart data={group.trend} variant="bar" hue="coral" tone={tone} label="次数" className="h-8 w-24 shrink-0" />
              <span className="flex w-16 shrink-0 flex-col items-end">
                <span className="text-sm font-semibold">{group.events.toLocaleString('en-US')}</span>
                <span className="text-xs text-(--tile-soft)">{group.users} 人</span>
              </span>
              <Button
                size="icon"
                className="size-8"
                variant={theme.dark ? 'dark-surface' : 'secondary'}
                aria-label={`标记为已解决：${group.message}`}
                onClick={() => {
                  setResolved((prev) => [...prev, group.message])
                  onResolve?.(group)
                }}
              >
                <CheckIcon size={14} weight="bold" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Tile>
  )
}
