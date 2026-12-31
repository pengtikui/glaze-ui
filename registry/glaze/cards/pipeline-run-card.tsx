import * as React from 'react'
import {
  ArrowClockwiseIcon,
  CheckCircleIcon,
  CircleNotchIcon,
  GitBranchIcon,
  MinusCircleIcon,
  WarningCircleIcon,
  XCircleIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  alpha,
  glass,
  SEMANTIC_TOKENS,
  TILE_THEMES,
  type Status,
  type TileTone,
} from '@/lib/tokens'

export interface PipelineStage {
  /** Unique stage ID */
  id: string
  /** Stage name (e.g. "Build", "Unit tests", "Release") */
  name: string
  /** Stage duration (e.g. "1m 12s") */
  duration: string
  /** Stage status */
  status: Status
}

export interface PipelineRunCardProps extends CardTileProps<'l' | 'f'> {
  /** Repository name */
  repo: string
  /** Branch name */
  branch: string
  /** Commit hash or message */
  commit: string
  /** Pipeline run number (e.g. "#482") */
  runNumber: string
  /** Total duration */
  totalDuration: string
  /** Overall run status */
  status?: Status
  /** Status text */
  statusLabel?: string
  /** Pipeline stages */
  stages: PipelineStage[]
  /** Selected stage ID (controlled) */
  selectedStageId?: string
  /** Default selected stage ID (uncontrolled) */
  defaultSelectedStageId?: string
  /** Called when the rerun button is clicked */
  onRerun?: () => void
  /** Called when a stage is clicked */
  onSelectStage?: (id: string) => void
  /** Card background */
  tone?: TileTone
}

function StageStatusIcon({ status }: { status: Status }) {
  const color = SEMANTIC_TOKENS[status].dot
  switch (status) {
    case 'normal':
      return <CheckCircleIcon size={16} weight="fill" style={{ color }} />
    case 'info':
      return <CircleNotchIcon size={16} weight="bold" className="animate-spin" style={{ color }} />
    case 'warning':
      return <WarningCircleIcon size={16} weight="fill" style={{ color }} />
    case 'error':
      return <XCircleIcon size={16} weight="fill" style={{ color }} />
    case 'disabled':
      return <MinusCircleIcon size={16} weight="fill" style={{ color }} />
  }
}

export function PipelineRunCard({
  repo,
  branch,
  commit,
  runNumber,
  totalDuration,
  status = 'normal',
  statusLabel = '全部通过',
  stages,
  selectedStageId: controlledSelectedId,
  defaultSelectedStageId,
  onRerun,
  onSelectStage,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: PipelineRunCardProps) {
  const theme = TILE_THEMES[tone]
  const [uncontrolledSelectedId, setUncontrolledSelectedId] = React.useState(defaultSelectedStageId)
  const activeStageId = controlledSelectedId ?? uncontrolledSelectedId

  const stageBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.65)

  const handleStageSelect = (id: string) => {
    if (controlledSelectedId === undefined) {
      setUncontrolledSelectedId(id)
    }
    onSelectStage?.(id)
  }

  const large = size === 'l'

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="pipeline-run-card"
      className={cn('min-w-0 justify-between gap-4', large && '@container', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <GitBranchIcon size={18} weight="bold" className="shrink-0" style={{ color: theme.accent }} />
          <span className="truncate font-glaze-display text-base font-semibold text-(--tile-ink)">
            {repo}
          </span>
          <span className="font-glaze-mono text-sm font-semibold text-(--tile-soft)">
            {runNumber}
          </span>
          <StatusPill status={status} size="sm">
            {statusLabel}
          </StatusPill>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <HueTag hue="periwinkle" size="xs" className="font-glaze-mono">
            {branch}
          </HueTag>
          <span className="font-glaze-mono text-xs text-(--tile-soft)">{commit}</span>
          <span className="font-glaze-mono text-xs whitespace-nowrap text-(--tile-soft)">
            总耗时 {totalDuration}
          </span>
          {onRerun && (
            <Button
              size="sm"
              variant={theme.dark ? 'dark-surface' : 'secondary'}
              onClick={onRerun}
            >
              <ArrowClockwiseIcon size={14} weight="bold" />
              <span>重新运行</span>
            </Button>
          )}
        </div>
      </div>

      <div className={large ? 'flex flex-1 flex-col' : 'flex items-center overflow-x-auto pb-0.5'}>
        {stages.map((stage, idx) => {
          const isSelected = activeStageId === stage.id
          const stageToken = SEMANTIC_TOKENS[stage.status]
          const isActiveLine = stage.status !== 'disabled'

          return (
            <React.Fragment key={stage.id}>
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className={cn('shrink-0 rounded-full', large ? 'ms-5.25 h-3 w-0.5' : 'mx-1.5 h-0.5 w-6')}
                  style={{
                    backgroundColor: isActiveLine ? alpha(stageToken.dot, 50) : theme.track,
                  }}
                />
              )}
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleStageSelect(stage.id)}
                className={cn(
                  'flex flex-1 cursor-pointer gap-2 rounded-inner px-3.5 text-start transition-[background-color,box-shadow] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                  large ? 'items-center justify-between py-2' : 'min-w-[140px] flex-col py-3',
                )}
                style={{
                  backgroundColor: stageBg,
                  boxShadow: isSelected
                    ? `inset 0 0 0 1.5px ${stageToken.dot}`
                    : undefined,
                }}
              >
                <div className="flex items-center gap-2">
                  <StageStatusIcon status={stage.status} />
                  <span className="truncate text-sm font-semibold text-(--tile-ink)">
                    {stage.name}
                  </span>
                </div>
                <div className={cn('flex items-center justify-between text-xs', large ? 'gap-4' : 'gap-2')}>
                  <span
                    className={large ? 'hidden @sm:inline' : undefined}
                    style={{ color: theme.dark ? stageToken.dot : stageToken.ink }}
                  >
                    {stageToken.label}
                  </span>
                  <span className="whitespace-nowrap tabular-nums text-(--tile-soft)">
                    {stage.duration}
                  </span>
                </div>
              </button>
            </React.Fragment>
          )
        })}
      </div>
    </Tile>
  )
}
