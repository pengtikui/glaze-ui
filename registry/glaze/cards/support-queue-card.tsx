import { cn } from 'cn'
import { CoffeeIcon, HeadsetIcon } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { glass, HUE_PALETTES, TILE_THEMES } from '@/lib/tokens'

export interface SupportQueueCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Customers waiting right now */
  waiting: number
  /** Seconds the first one in line has waited */
  longestWait: number
  /** Seconds a customer should wait at most; the wait turns red above it */
  targetWait?: number
  /** Agents on shift */
  agents: SupportAgent[]
}

export type SupportAgentStatus = 'busy' | 'free' | 'away'

export interface SupportAgent {
  name: string
  initials: string
  /** `busy` is talking to a customer, `away` is on a break */
  status: SupportAgentStatus
  /** Time in that status, such as `4:12` */
  since: string
}

const STATUS: Record<SupportAgentStatus, string> = { busy: '接待中', free: '空闲', away: '小休' }

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

export function SupportQueueCard({
  waiting,
  longestWait,
  targetWait,
  agents,
  size = 'w',
  tone = 'aqua',
  className,
  ...props
}: SupportQueueCardProps) {
  const theme = TILE_THEMES[tone]
  const late = targetWait !== undefined && waiting > 0 && longestWait > targetWait
  const count = (status: SupportAgentStatus) => agents.filter((agent) => agent.status === status).length

  return (
    <Tile size={size} tone={tone} data-slot="support-queue-card" className={cn('@container', className)} {...props}>
      <div className="flex flex-1 flex-col gap-5 @sm:flex-row">
        <div className="flex shrink-0 items-end justify-between gap-3 @sm:w-32 @sm:flex-col @sm:items-start">
          <div className="flex flex-col">
            <span className="text-sm font-medium text-(--tile-soft)">排队中</span>
            <span className="text-6xl font-bold tracking-tight tabular-nums">{waiting}</span>
          </div>
          <div className="flex flex-col @max-sm:items-end">
            <span className="text-xs text-(--tile-soft)">最长等待</span>
            <span className={cn('text-xl font-semibold tracking-tight tabular-nums', late && !theme.dark && 'text-glaze-coral-700')}>
              {clock(longestWait)}
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
          <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0 @sm:grid-cols-3 @lg:grid-cols-4">
            {agents.map((agent) => (
              <li
                key={agent.name}
                title={agent.name}
                className={cn('flex min-w-0 items-center gap-2 rounded-full p-1 pe-2.5', agent.status === 'away' && 'text-(--tile-soft)')}
                style={
                  agent.status === 'busy'
                    ? { backgroundColor: theme.ink, color: theme.onInk }
                    : agent.status === 'away'
                      ? { boxShadow: `inset 0 0 0 1.5px ${theme.track}` }
                      : { backgroundColor: theme.dark ? theme.track : theme.id === 'white' ? HUE_PALETTES.accent[50] : glass(0.7) }
                }
              >
                <span
                  aria-hidden
                  className="grid size-7 shrink-0 place-items-center rounded-full text-xs font-medium"
                  style={
                    agent.status === 'busy'
                      ? { backgroundColor: theme.onInk, color: theme.ink }
                      : { boxShadow: `inset 0 0 0 1.5px ${theme.accent}` }
                  }
                >
                  {agent.status === 'away' ? <CoffeeIcon size={14} weight="fill" /> : agent.initials}
                </span>
                <span className="truncate text-xs tabular-nums">{agent.since}</span>
                <span className="sr-only">
                  {agent.name}，{STATUS[agent.status]}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <HeadsetIcon size={16} aria-hidden />
            {(['busy', 'free', 'away'] as const).map((status) => (
              <span key={status} className="text-(--tile-soft)">
                {STATUS[status]} <span className="font-semibold text-(--tile-ink) tabular-nums">{count(status)}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </Tile>
  )
}
