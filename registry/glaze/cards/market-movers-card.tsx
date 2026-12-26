import * as React from 'react'
import { cn } from 'cn'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { formatSignedPct } from '@/lib/finance'
import { TILE_THEMES, TREND_HUES, type TileTheme, type TileTone } from '@/lib/tokens'

export interface MarketMoversItem {
  /** Ticker / security code, rendered in mono. */
  symbol: string
  name: string
  /** Pre-formatted last price. */
  price: string
  /** Change in percent, signed (e.g. `10.02` → `+10.02%`). */
  changePct: number
}

export interface MarketMoversList {
  id: string
  /** Segmented-control label (e.g. top gainers / top losers / turnover). */
  label: string
  /** Already ranked; rendered top to bottom. */
  items: MarketMoversItem[]
}

export interface MarketMoversCardProps extends CardTileProps {
  /** Heading of the card */
  title: string
  /** Ranked lists to switch between; the switch is hidden when there is only one */
  lists: MarketMoversList[]
  /** `id` of the initially selected list; defaults to the first one. */
  defaultList?: string
  /** Rows shown per list. */
  maxRows?: number
  /** Makes rows clickable and reports the picked symbol. */
  onSelect?: (symbol: string) => void
  /** Fired when the user switches list. */
  onListChange?: (id: string) => void
  /** Card background */
  tone?: TileTone
}

function pctColor(pct: number, theme: TileTheme) {
  if (pct === 0) return theme.soft
  const hue = pct > 0 ? TREND_HUES.up : TREND_HUES.down
  return theme.dark ? hue[300] : hue[700]
}

export function MarketMoversCard({
  title,
  lists,
  defaultList,
  maxRows = 6,
  onSelect,
  onListChange,
  tone = 'white',
  size = 't',
  className,
  ...props
}: MarketMoversCardProps) {
  const theme = TILE_THEMES[tone]
  const [listId, setListId] = React.useState(defaultList ?? lists[0]?.id ?? '')
  const current = lists.find((l) => l.id === listId) ?? lists[0]

  if (!current) return null

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-3.5', className)} data-slot="market-movers-card" {...props}>
      <span className="truncate font-glaze-display text-base font-semibold">{title}</span>

      {lists.length > 1 && (
        <SegmentedControl
          size="sm"
          aria-label={title}
          className="w-full [&>[role=tab]]:min-w-0 [&>[role=tab]]:flex-1 [&>[role=tab]]:px-1"
          dark={Boolean(theme.dark)}
          value={current.id}
          onValueChange={(id) => {
            setListId(id)
            onListChange?.(id)
          }}
          options={lists.map((l) => ({ value: l.id, label: l.label }))}
        />
      )}

      <div className="flex flex-col gap-1">
        {current.items.slice(0, maxRows).map((item, idx) => {
          const row = (
            <>
              <span
                className="inline-flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full font-glaze-display text-xs font-medium tabular-nums"
                style={{
                  backgroundColor: idx < 3 ? theme.ink : theme.track,
                  color: idx < 3 ? theme.onInk : theme.soft,
                }}
              >
                {idx + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-glaze-mono text-sm leading-4.5 font-semibold">
                  {item.symbol}
                </span>
                <span
                  className="block truncate text-xs leading-4"
                  style={{ color: theme.soft }}
                >
                  {item.name}
                </span>
              </span>
              <span className="shrink-0 text-end">
                <span className="block font-glaze-display text-sm leading-4.5 font-semibold tabular-nums">
                  {item.price}
                </span>
                <span
                  className="block font-glaze-mono text-xs leading-4 font-medium tabular-nums"
                  style={{ color: pctColor(item.changePct, theme) }}
                >
                  <bdi dir="ltr">{formatSignedPct(item.changePct)}</bdi>
                </span>
              </span>
            </>
          )
          const rowClass = 'flex min-w-0 items-center gap-2.5 text-start'

          return onSelect ? (
            <button
              key={item.symbol}
              type="button"
              onClick={() => onSelect(item.symbol)}
              className={cn(
                rowClass,
                '-mx-2 w-[calc(100%+1rem)] cursor-pointer rounded-control px-2 py-1 outline-none',
                'transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:bg-(--row-hover) focus-visible:bg-(--row-hover)',
              )}
              style={{ '--row-hover': theme.track, color: theme.ink } as React.CSSProperties}
            >
              {row}
            </button>
          ) : (
            <div key={item.symbol} className={cn(rowClass, 'w-full py-1')}>
              {row}
            </div>
          )
        })}
      </div>
    </Tile>
  )
}
