import { GitBranchIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, TILE_THEMES, type Status, type TileTone, glass } from '@/lib/tokens'

export interface CodeDeployCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Repository name */
  repo: string
  /** Deployed branch */
  branch: string
  /** Commit hash or message, truncated to one line */
  commit: string
  /** Formatted build time, e.g. 1m 24s */
  duration: string
  /** Status color of the pill */
  status?: Status
  /** Text of the status pill */
  statusLabel?: string
  /** Card background */
  tone?: TileTone
}

export function CodeDeployCard({
  repo,
  branch,
  commit,
  duration,
  status = 'normal',
  statusLabel = '部署成功',
  tone = 'white',
  size = 'w',
  className,
  ...props
}: CodeDeployCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="code-deploy-card" {...props}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <GitBranchIcon size={18} weight="bold" className="shrink-0" style={{ color: theme.accent }} />
          <span className="truncate font-glaze-display text-base font-semibold">{repo}</span>
        </div>
        <StatusPill status={status} size="sm">{statusLabel}</StatusPill>
      </div>
      <div
        className="flex flex-wrap items-center justify-between gap-2 rounded-inner px-4 py-3 text-xs"
        style={{
          backgroundColor: theme.dark
            ? alpha(theme.ink, 10)
            : theme.id === 'white'
              ? 'var(--glaze-n25)'
              : glass(0.65),
        }}
      >
        <div className="flex min-w-0 items-center gap-2 font-glaze-mono">
          <HueTag hue="periwinkle" size="sm" className="shrink-0">{branch}</HueTag>
          <span className="truncate font-semibold" style={{ color: theme.ink }}>
            {commit}
          </span>
        </div>
        <span className="shrink-0 whitespace-nowrap" style={{ color: theme.soft }}>
          构建耗时 {duration}
        </span>
      </div>
    </Tile>
  )
}
