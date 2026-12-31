import * as React from 'react'
import { ArrowsClockwiseIcon, EyeIcon, EyeSlashIcon, KeyIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, TILE_THEMES, type Status, type TileTone } from '@/lib/tokens'

export interface ApiKeyCardProps extends CardTileProps<'w' | 'f'> {
  /** Key name */
  name: string
  /** Key prefix (kept when masked) */
  keyPrefix: string
  /** Full key (used when revealed or copied) */
  secretKey: string
  /** Scope tags */
  scopes: string[]
  /** Last used time */
  lastUsed: string
  /** Key status */
  status?: Status
  /** Status text */
  statusLabel?: string
  /** Whether the full key is shown (controlled) */
  revealed?: boolean
  /** Whether the full key is shown by default (uncontrolled) */
  defaultRevealed?: boolean
  /** Called when key visibility changes */
  onRevealedChange?: (revealed: boolean) => void
  /** Called when the rotate key button is clicked */
  onRotate?: () => void
  /** Card background */
  tone?: TileTone
}

export function ApiKeyCard({
  name,
  keyPrefix,
  secretKey,
  scopes,
  lastUsed,
  status = 'normal',
  statusLabel = '启用中',
  revealed: controlledRevealed,
  defaultRevealed = false,
  onRevealedChange,
  onRotate,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: ApiKeyCardProps) {
  const theme = TILE_THEMES[tone]
  const [uncontrolledRevealed, setUncontrolledRevealed] = React.useState(defaultRevealed)
  const isRevealed = controlledRevealed ?? uncontrolledRevealed

  const handleToggleReveal = () => {
    const next = !isRevealed
    if (controlledRevealed === undefined) {
      setUncontrolledRevealed(next)
    }
    onRevealedChange?.(next)
  }

  const keyBoxBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.65)

  const displayKey = isRevealed ? secretKey : `${keyPrefix}••••••••••••••••`

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="api-key-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <KeyIcon size={17} weight="bold" className="shrink-0" style={{ color: theme.accent }} />
          <span className="truncate font-glaze-display text-base font-semibold text-(--tile-ink)">
            {name}
          </span>
          <StatusPill status={status} size="sm">
            {statusLabel}
          </StatusPill>
        </div>
        {onRotate && (
          <Button
            size="sm"
            variant={theme.dark ? 'dark-surface' : 'secondary'}
            onClick={onRotate}
          >
            <ArrowsClockwiseIcon size={14} weight="bold" />
            <span>轮换</span>
          </Button>
        )}
      </div>

      <div
        className="flex items-center justify-between gap-2 rounded-inner px-3.5 py-2.5"
        style={{ backgroundColor: keyBoxBg }}
      >
        <code className="min-w-0 flex-1 truncate font-glaze-mono text-sm font-medium text-(--tile-ink)">
          {displayKey}
        </code>
        <div className="flex shrink-0 items-center gap-1.5">
          <Button
            size="icon"
            variant={theme.dark ? 'dark-surface' : 'ghost'}
            className="h-8 w-8"
            aria-label={isRevealed ? '隐藏密钥' : '显示密钥'}
            aria-pressed={isRevealed}
            style={theme.dark ? undefined : { color: theme.soft }}
            onClick={handleToggleReveal}
          >
            {isRevealed ? (
              <EyeSlashIcon size={15} weight="bold" />
            ) : (
              <EyeIcon size={15} weight="bold" />
            )}
          </Button>
          <CopyButton
            value={secretKey}
            size="sm"
            variant={theme.dark ? 'dark-surface' : 'secondary'}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {scopes.map((scope) => (
            <HueTag
              key={scope}
              size="xs"
              tone="neutral"
              className={
                theme.dark
                  ? 'bg-glaze-n0/12 font-glaze-mono text-glaze-n0'
                  : 'font-glaze-mono'
              }
            >
              {scope}
            </HueTag>
          ))}
        </div>
        <span className="shrink-0 text-xs whitespace-nowrap text-(--tile-soft)">
          最近使用 {lastUsed}
        </span>
      </div>
    </Tile>
  )
}
