import type { CSSProperties } from 'react'
import {
  ArrowLineDownIcon,
  ArrowLineUpIcon,
  CoinsIcon,
  ShoppingCartSimpleIcon,
  TagIcon,
  type Icon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, TREND_HUES, alpha, type Hue, type TileTone } from '@/lib/tokens'

export type TransactionType = 'buy' | 'sell' | 'dividend' | 'deposit' | 'withdraw'

export interface TransactionItem {
  id: string
  type: TransactionType
  /** Primary line, e.g. `Buy Kweichow Moutai`. */
  title: string
  /** Secondary line, e.g. `600519 · 100 shares @ 1,688.20`. */
  sub: string
  /** Pre-formatted signed amount, e.g. `-¥168,820.00`. A leading `+` / `-` decides the colour. */
  amount: string
  time: string
}

export interface TransactionListCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading of the list */
  title: string
  /** Small caption on the right of the header (defaults to "last N" in Chinese). */
  subtitle?: string
  /** Transactions in display order, newest first */
  transactions: TransactionItem[]
  /** Maximum rows rendered so the list never overflows the tile (default 6). */
  maxItems?: number
  /** Makes rows clickable and reports the transaction id. */
  onSelect?: (id: string) => void
  /** Card background */
  tone?: TileTone
}

const TYPE_META: Record<TransactionType, { label: string; hue: Hue; icon: Icon; inflow: boolean }> = {
  buy: { label: '买入', hue: 'periwinkle', icon: ShoppingCartSimpleIcon, inflow: false },
  sell: { label: '卖出', hue: 'peach', icon: TagIcon, inflow: true },
  dividend: { label: '分红', hue: 'lemon', icon: CoinsIcon, inflow: true },
  deposit: { label: '转入', hue: 'aqua', icon: ArrowLineDownIcon, inflow: true },
  withdraw: { label: '转出', hue: 'lilac', icon: ArrowLineUpIcon, inflow: false },
}

export function TransactionListCard({
  title,
  subtitle,
  transactions,
  maxItems = 6,
  onSelect,
  tone = 'white',
  size = 't',
  className,
  ...props
}: TransactionListCardProps) {
  const theme = TILE_THEMES[tone]
  const rows = transactions.slice(0, maxItems)
  const divider = theme.id === 'white' ? 'var(--glaze-n150)' : theme.divider
  const upInk = theme.dark ? TREND_HUES.up[300] : TREND_HUES.up[700]
  const downInk = theme.dark ? TREND_HUES.down[300] : TREND_HUES.down[700]

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-3', className)} data-slot="transaction-list-card" {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="truncate font-glaze-display text-base font-semibold">{title}</span>
        <span className="shrink-0 text-xs" style={{ color: theme.soft }}>
          {subtitle ?? `近 ${rows.length} 笔`}
        </span>
      </div>

      <ul className="m-0 flex list-none flex-col p-0">
        {rows.map((tx, i) => {
          const meta = TYPE_META[tx.type]
          const palette = HUE_PALETTES[meta.hue]
          const TypeIcon = meta.icon
          const sign = tx.amount.trim().charAt(0)
          const inflow = sign === '+' ? true : sign === '-' || sign === '−' ? false : meta.inflow

          const body = (
            <>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor: theme.dark ? alpha(theme.ink, 12) : palette[100],
                  color: theme.dark ? theme.ink : palette[700],
                }}
              >
                <TypeIcon size={16} weight="bold" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col text-start">
                <span className="truncate text-sm leading-5 font-semibold">{tx.title}</span>
                <span className="truncate text-xs leading-4" style={{ color: theme.soft }}>
                  {tx.sub}
                </span>
              </span>
              <span className="flex shrink-0 flex-col items-end">
                <span
                  className="font-glaze-display text-sm leading-5 font-semibold whitespace-nowrap tabular-nums"
                  style={{ color: inflow ? upInk : downInk }}
                >
                  <bdi dir="ltr">{tx.amount}</bdi>
                </span>
                <span className="text-xs leading-4 whitespace-nowrap" style={{ color: theme.soft }}>
                  <bdi>{tx.time}</bdi>
                </span>
              </span>
            </>
          )

          return (
            <li
              key={tx.id}
              className="py-0.5"
              style={{ borderTop: i === 0 ? 'none' : `1px solid ${divider}` }}
            >
              {onSelect ? (
                <button
                  type="button"
                  aria-label={`${meta.label} ${tx.title} ${tx.amount}`}
                  onClick={() => onSelect(tx.id)}
                  className={cn(
                    '-mx-2 flex w-[calc(100%+16px)] cursor-pointer items-center gap-2.5 rounded-control border-0 bg-transparent px-2 py-1.5 text-inherit outline-none',
                    'transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none',
                    'hover:bg-(--tx-hover) focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                  )}
                  style={
                    {
                      '--tx-hover': theme.dark
                        ? alpha(theme.ink, 8)
                        : theme.id === 'white'
                          ? 'var(--glaze-n25)'
                          : alpha(theme.ink, 6),
                    } as CSSProperties
                  }
                >
                  {body}
                </button>
              ) : (
                <div className="flex items-center gap-2.5 py-1.5">{body}</div>
              )}
            </li>
          )
        })}
      </ul>
    </Tile>
  )
}
