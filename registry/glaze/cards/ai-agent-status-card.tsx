import { RobotIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type Status, type TileTone } from '@/lib/tokens'

export interface AiAgentStatusCardProps extends CardTileProps<'s'> {
  /** Name of the agent shown in the header */
  agentName: string
  /** Model identifier shown under the status text */
  modelName: string
  /** State of the status dot */
  status?: Status
  /** Large text describing what the agent is doing */
  statusText?: string
  /** Number of running subagents shown in the tag; omit to hide it */
  activeSubagents?: number
  /** Time to first token, pre-formatted, e.g. 0.42s; omit to hide it */
  ttft?: string
  /** Color of the subagent tag */
  hue?: Hue
  /** Card background */
  tone?: TileTone
}

export function AiAgentStatusCard({
  agentName,
  modelName,
  status = 'normal',
  statusText = '推理中',
  activeSubagents,
  ttft,
  hue = 'mint',
  tone = 'mint',
  size = 's',
  className,
  ...props
}: AiAgentStatusCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="ai-agent-status-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <RobotIcon size={16} weight="duotone" style={{ color: theme.ink }} />
          <span className="truncate text-sm font-semibold" style={{ color: theme.soft }}>
            {agentName}
          </span>
        </div>
        <StatusDot status={status} mode="ripple" size="md" />
      </div>

      <div className="flex flex-col gap-1">
        <span className="font-glaze-display text-3xl leading-tight font-bold">
          {statusText}
        </span>
        <span className="truncate font-glaze-mono text-xs" style={{ color: theme.soft }}>
          {modelName}
        </span>
      </div>

      {(activeSubagents !== undefined || ttft) && (
        <div className="flex items-center justify-between gap-2">
          {activeSubagents !== undefined && (
            <HueTag hue={hue} size="xs" tone={theme.dark ? 'solid' : 'neutral'}>
              {activeSubagents} 子智能体
            </HueTag>
          )}
          {ttft && (
            <span className="ms-auto font-glaze-mono text-xs font-medium" style={{ color: theme.soft }}>
              TTFT {ttft}
            </span>
          )}
        </div>
      )}
    </Tile>
  )
}
