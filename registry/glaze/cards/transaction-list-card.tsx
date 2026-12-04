import type { CSSProperties } from 'react'
import {
  ArrowLineDown,
  ArrowLineUp,
  Coins,
  ShoppingCartSimple,
  Tag,
  type Icon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile } from '@/components/ui/tile'
import {
  HUE_PALETTES,
  SEMANTIC_TOKENS,
  TILE_THEMES,
  alpha,
  type Hue,
  type TileTone,
} from '@/lib/tokens'

export type TransactionType = 'buy' | 'sell' | 'dividend' | 'deposit' | 'withdraw'

export interface TransactionItem {
  id: string
  type: TransactionType
  /** Primary line, e.g. `买入 贵州茅台`. */
  title: string
  /** Secondary line, e.g. `600519 · 100 股 @ 1,688.20`. */
  sub: string
  /** Pre-formatted signed amount, e.g. `-¥168,820.00`. A leading `+` / `-` decides the colour. */
  amount: string
  time: string
}

export interface TransactionListCardProps {
  title: string
  /** Small caption on the right of the header (defaults to `近 N 笔`). */
  subtitle?: string
  transactions: TransactionItem[]
  /** Maximum rows rendered so the list never overflows the tile (default 6). */
  maxItems?: number
  /** Makes rows clickable and reports the transaction id. */
  onSelect?: (id: string) => void
  tone?: TileTone
}

const TYPE_META: Record<TransactionType, { label: string; hue: Hue; icon: Icon; inflow: boolean }> = {
  buy: { label: '买入', hue: 'periwinkle', icon: ShoppingCartSimple, inflow: false },
  sell: { label: '卖出', hue: 'peach', icon: Tag, inflow: true },
  dividend: { label: '分红', hue: 'lemon', icon: Coins, inflow: true },
  deposit: { label: '转入', hue: 'aqua', icon: ArrowLineDown, inflow: true },
  withdraw: { label: '转出', hue: 'lilac', icon: ArrowLineUp, inflow: false },
}

export function TransactionListCard({
  title,
  subtitle,
  transactions,
  maxItems = 6,
  onSelect,
  tone = 'white',
}: TransactionListCardProps) {
  const theme = TILE_THEMES[tone]
  const rows = transactions.slice(0, maxItems)
  const divider = theme.id === 'white' ? 'var(--glaze-n150)' : theme.divider
  const upInk = theme.dark ? 'var(--glaze-mint-300)' : SEMANTIC_TOKENS.normal.ink
  const downInk = theme.dark ? 'var(--glaze-coral-300)' : SEMANTIC_TOKENS.error.ink

  return (
    <Tile size="t" tone={tone} className="justify-start gap-3">
      <div className="flex items-baseline justify-between gap-2">
        <span className="truncate font-glaze-display text-[17px] font-extrabold">{title}</span>
        <span className="shrink-0 text-[12px]" style={{ color: theme.soft }}>
          {subtitle ?? `近 ${rows.length} 笔`}
        </span>
      </div>

      <ul className="m-0 flex flex-1 list-none flex-col justify-between p-0">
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
                  backgroundColor: theme.dark ? 'rgba(255,255,255,0.12)' : palette[100],
                  color: theme.dark ? theme.ink : palette[700],
                }}
              >
                <TypeIcon size={16} weight="bold" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col text-left">
                <span className="truncate text-[13px] leading-5 font-semibold">{tx.title}</span>
                <span className="truncate text-[11px] leading-4" style={{ color: theme.soft }}>
                  {tx.sub}
                </span>
              </span>
              <span className="flex shrink-0 flex-col items-end">
                <span
                  className="font-glaze-display text-[13px] leading-5 font-extrabold whitespace-nowrap tabular-nums"
                  style={{ color: inflow ? upInk : downInk }}
                >
                  {tx.amount}
                </span>
                <span className="text-[11px] leading-4 whitespace-nowrap" style={{ color: theme.soft }}>
                  {tx.time}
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
                    'hover:bg-(--tx-hover) focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
                  )}
                  style={
                    {
                      '--tx-hover': theme.dark
                        ? 'rgba(255,255,255,0.08)'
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
