import * as React from 'react'
import { ShieldCheck } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { SEMANTIC_TOKENS, type Hue, type Status, type TileTone } from '@/lib/tokens'

export interface SslCertExpiryCardProps extends CardTileProps {
  /** 证书绑定域名 */
  domain: string
  /** 签发机构（如 "Let’s Encrypt"） */
  issuer: string
  /** 剩余有效天数 */
  daysLeft: number
  /** 证书总有效天数，用于计算进度条比例 */
  totalDays?: number
  /** 证书到期日期（如 "2026-06-18"） */
  expiresAt: string
  /** 是否开启自动续签 */
  autoRenew?: boolean
  /** 证书状态；不传时按剩余天数自动判断 */
  status?: Status
  /** 卡片底色 */
  tone?: TileTone
}

export function SslCertExpiryCard({
  domain,
  issuer,
  daysLeft,
  totalDays = 90,
  expiresAt,
  autoRenew = true,
  status,
  tone = 'white',
  size = 's',
  className,
  ...props
}: SslCertExpiryCardProps) {
  const resolvedStatus: Status =
    status ?? (daysLeft <= 7 ? 'error' : daysLeft <= 21 ? 'warning' : 'normal')

  const progressHue: Hue =
    resolvedStatus === 'error'
      ? 'coral'
      : resolvedStatus === 'warning'
        ? 'peach'
        : 'mint'

  const safeTotal = Math.max(1, totalDays)
  const clampedDays = Math.max(0, daysLeft)

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="ssl-cert-expiry-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      <div className="flex items-center gap-1.5">
        <ShieldCheck
          size={17}
          weight="fill"
          className="shrink-0"
          style={{ color: SEMANTIC_TOKENS[resolvedStatus].dot }}
        />
        <span className="truncate font-glaze-mono text-[13px] font-semibold text-(--tile-ink)">
          {domain}
        </span>
      </div>

      <div className="flex items-end justify-between gap-2">
        <div className="flex items-baseline gap-1">
          <span className="font-glaze-display text-[44px] leading-none font-bold tracking-[-0.03em] tabular-nums text-(--tile-ink)">
            {clampedDays}
          </span>
          <span className="text-[14px] font-medium text-(--tile-soft)">天</span>
        </div>
        <HueTag hue={autoRenew ? 'mint' : 'peach'} size="xs">
          {autoRenew ? '自动续签' : '手动续签'}
        </HueTag>
      </div>

      <div className="flex flex-col gap-2">
        <Progress
          value={Math.min(safeTotal, clampedDays)}
          max={safeTotal}
          hue={progressHue}
          size="sm"
          aria-label="证书剩余有效期"
        />
        <div className="flex items-center justify-between gap-2 text-[11px] text-(--tile-soft)">
          <span className="truncate">{issuer}</span>
          <span className="shrink-0 font-glaze-mono whitespace-nowrap tabular-nums">
            {expiresAt}
          </span>
        </div>
      </div>
    </Tile>
  )
}
