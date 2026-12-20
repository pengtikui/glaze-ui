import * as React from 'react'
import {
  ArrowClockwise,
  CheckCircle,
  CircleNotch,
  GitBranch,
  MinusCircle,
  WarningCircle,
  XCircle,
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
  /** 阶段唯一标识 */
  id: string
  /** 阶段名称（如 "构建"、"单测"、"发布"） */
  name: string
  /** 阶段耗时（如 "1m 12s"） */
  duration: string
  /** 阶段执行状态 */
  status: Status
}

export interface PipelineRunCardProps extends CardTileProps {
  /** 仓库名称 */
  repo: string
  /** 分支名称 */
  branch: string
  /** 提交哈希或说明 */
  commit: string
  /** 流水线运行编号（如 "#482"） */
  runNumber: string
  /** 总耗时 */
  totalDuration: string
  /** 整体运行状态 */
  status?: Status
  /** 状态文案 */
  statusLabel?: string
  /** 流水线阶段列表 */
  stages: PipelineStage[]
  /** 当前选中的阶段 ID（受控） */
  selectedStageId?: string
  /** 默认选中的阶段 ID（非受控） */
  defaultSelectedStageId?: string
  /** 点击重新运行按钮时触发 */
  onRerun?: () => void
  /** 点击阶段卡片时触发 */
  onSelectStage?: (id: string) => void
  /** 卡片底色 */
  tone?: TileTone
}

function StageStatusIcon({ status }: { status: Status }) {
  const color = SEMANTIC_TOKENS[status].dot
  switch (status) {
    case 'normal':
      return <CheckCircle size={16} weight="fill" style={{ color }} />
    case 'info':
      return <CircleNotch size={16} weight="bold" className="animate-spin" style={{ color }} />
    case 'warning':
      return <WarningCircle size={16} weight="fill" style={{ color }} />
    case 'error':
      return <XCircle size={16} weight="fill" style={{ color }} />
    case 'disabled':
      return <MinusCircle size={16} weight="fill" style={{ color }} />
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

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="pipeline-run-card"
      className={cn('min-w-0 justify-between gap-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <GitBranch size={18} weight="bold" className="shrink-0" style={{ color: theme.accent }} />
          <span className="truncate font-glaze-display text-[17px] font-semibold text-(--tile-ink)">
            {repo}
          </span>
          <span className="font-glaze-mono text-[13px] font-semibold text-(--tile-soft)">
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
          <span className="font-glaze-mono text-[12px] text-(--tile-soft)">{commit}</span>
          <span className="font-glaze-mono text-[12px] whitespace-nowrap tabular-nums text-(--tile-soft)">
            总耗时 {totalDuration}
          </span>
          {onRerun && (
            <Button
              size="sm"
              variant={theme.dark ? 'dark-surface' : 'secondary'}
              onClick={onRerun}
            >
              <ArrowClockwise size={14} weight="bold" />
              <span>重新运行</span>
            </Button>
          )}
        </div>
      </div>

      <div className="flex items-center overflow-x-auto pb-0.5">
        {stages.map((stage, idx) => {
          const isSelected = activeStageId === stage.id
          const stageToken = SEMANTIC_TOKENS[stage.status]
          const isActiveLine = stage.status !== 'disabled'

          return (
            <React.Fragment key={stage.id}>
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="mx-1.5 h-0.5 w-6 shrink-0 rounded-full"
                  style={{
                    backgroundColor: isActiveLine ? alpha(stageToken.dot, 50) : theme.track,
                  }}
                />
              )}
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleStageSelect(stage.id)}
                className="flex min-w-[140px] flex-1 cursor-pointer flex-col gap-2 rounded-inner px-3.5 py-3 text-left transition-[background-color,box-shadow] duration-150 outline-none focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500"
                style={{
                  backgroundColor: stageBg,
                  boxShadow: isSelected
                    ? `inset 0 0 0 1.5px ${stageToken.dot}`
                    : undefined,
                }}
              >
                <div className="flex items-center gap-2">
                  <StageStatusIcon status={stage.status} />
                  <span className="truncate text-[13px] font-semibold text-(--tile-ink)">
                    {stage.name}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <span style={{ color: theme.dark ? stageToken.dot : stageToken.ink }}>
                    {stageToken.label}
                  </span>
                  <span className="font-glaze-mono whitespace-nowrap tabular-nums text-(--tile-soft)">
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
