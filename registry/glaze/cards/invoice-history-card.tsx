import * as React from 'react'
import { DownloadSimple } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, TILE_THEMES, type Status, type TileTone } from '@/lib/tokens'

export interface InvoiceItem {
  /** Unique invoice ID */
  id: string
  /** Billing period (e.g. "March 2026") */
  period: string
  /** Invoice amount (e.g. "¥2,980.00") */
  amount: string
  /** Payment status */
  status: Status
  /** Status text */
  statusLabel: string
  /** Issue date */
  date: string
}

export interface InvoiceHistoryCardProps extends CardTileProps {
  /** Card title */
  title?: string
  /** Subtitle (count or period summary) */
  subtitle?: string
  /** Invoices */
  invoices: InvoiceItem[]
  /** Called when a single invoice is downloaded */
  onDownload?: (id: string) => void
  /** Card background */
  tone?: TileTone
}

export function InvoiceHistoryCard({
  title = '账单记录',
  subtitle,
  invoices,
  onDownload,
  tone = 'white',
  size = 't',
  className,
  ...props
}: InvoiceHistoryCardProps) {
  const theme = TILE_THEMES[tone]
  const actionBg = theme.dark
    ? alpha(theme.ink, 12)
    : theme.id === 'white'
      ? 'var(--glaze-n50)'
      : glass(0.65)

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="invoice-history-card"
      className={cn('justify-start gap-4', className)}
      {...props}
    >
      <div className="flex flex-col gap-0.5">
        <span className="font-glaze-display text-[20px] font-semibold text-(--tile-ink)">
          {title}
        </span>
        {subtitle && (
          <span className="text-[12px] text-(--tile-soft)">{subtitle}</span>
        )}
      </div>

      <div className="flex min-h-0 flex-1 flex-col">
        {invoices.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            style={{
              borderTop: idx > 0 ? `1px solid ${theme.divider}` : undefined,
            }}
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-[14px] font-semibold text-(--tile-ink)">
                  {item.period}
                </span>
                <StatusPill status={item.status} size="sm" showDot={false}>
                  {item.statusLabel}
                </StatusPill>
              </div>
              <div className="mt-1 font-glaze-mono text-[12px] tabular-nums text-(--tile-soft)">
                {item.date}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <span className="font-glaze-display text-[15px] font-semibold tabular-nums text-(--tile-ink)">
                {item.amount}
              </span>
              <Button
                size="icon"
                variant={theme.dark ? 'dark-surface' : 'ghost'}
                aria-label={`下载 ${item.period} 账单`}
                className="h-8 w-8"
                style={
                  theme.dark
                    ? undefined
                    : { backgroundColor: actionBg, color: theme.ink }
                }
                onClick={() => onDownload?.(item.id)}
              >
                <DownloadSimple size={15} weight="bold" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
