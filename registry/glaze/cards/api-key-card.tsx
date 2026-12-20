import * as React from 'react'
import { ArrowsClockwise, Eye, EyeSlash, Key } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, TILE_THEMES, type Status, type TileTone } from '@/lib/tokens'

export interface ApiKeyCardProps extends CardTileProps {
  /** 密钥名称 */
  name: string
  /** 密钥前缀（脱敏展示时保留） */
  keyPrefix: string
  /** 完整密钥（明文展示或复制时使用） */
  secretKey: string
  /** 权限范围标签列表 */
  scopes: string[]
  /** 最近使用时间 */
  lastUsed: string
  /** 密钥状态 */
  status?: Status
  /** 状态文案 */
  statusLabel?: string
  /** 是否显示完整密钥（受控） */
  revealed?: boolean
  /** 默认是否显示完整密钥（非受控） */
  defaultRevealed?: boolean
  /** 密钥明文显示状态变化时触发 */
  onRevealedChange?: (revealed: boolean) => void
  /** 点击轮换密钥按钮时触发 */
  onRotate?: () => void
  /** 卡片底色 */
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
          <Key size={17} weight="bold" className="shrink-0" style={{ color: theme.accent }} />
          <span className="truncate font-glaze-display text-[17px] font-semibold text-(--tile-ink)">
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
            <ArrowsClockwise size={14} weight="bold" />
            <span>轮换</span>
          </Button>
        )}
      </div>

      <div
        className="flex items-center justify-between gap-2 rounded-inner px-3.5 py-2.5"
        style={{ backgroundColor: keyBoxBg }}
      >
        <code className="min-w-0 flex-1 truncate font-glaze-mono text-[13px] font-medium text-(--tile-ink)">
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
              <EyeSlash size={15} weight="bold" />
            ) : (
              <Eye size={15} weight="bold" />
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
        <span className="shrink-0 text-[12px] whitespace-nowrap text-(--tile-soft)">
          最近使用 {lastUsed}
        </span>
      </div>
    </Tile>
  )
}
