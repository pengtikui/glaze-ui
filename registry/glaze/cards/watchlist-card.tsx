import * as React from 'react'
import { StarIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { EmptyState, EmptyStateDescription } from '@/components/ui/empty-state'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { SparkChart } from '@/components/ui/spark-chart'
import { rebaseSeries } from '@/lib/finance'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { Toggle } from '@/components/ui/toggle'
import {
  SEMANTIC_TOKENS,
  TILE_THEMES,
  TREND_HUES,
  TREND_STATUS,
  alpha,
  glass,
  type TileTone,
} from '@/lib/tokens'

export interface WatchlistItem {
  symbol: string
  name: string
  /** Last price; numbers are rendered with two decimals, strings as given. */
  price: string | number
  /** Signed percentage change (e.g. `-0.86` → `-0.86%`). */
  changePct: number
  /** Recent closes for the row sparkline. */
  points: number[]
}

export interface WatchlistGroup {
  id: string
  /** Label of the group tab, e.g. Shanghai/Shenzhen. */
  label: string
  items: WatchlistItem[]
}

export interface WatchlistCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Heading of the card */
  title: string
  /** Lists of instruments, shown as tabs when there is more than one */
  groups: WatchlistGroup[]
  /** Id of the initially visible group (defaults to the first one). */
  defaultGroup?: string
  /** Controlled visible group id; pair with `onGroupChange`. */
  group?: string
  /** Called with the group id when another tab is picked */
  onGroupChange?: (id: string) => void
  /** Highlighted symbol. Clicks are tracked locally and re-synced whenever this prop changes. */
  selected?: string
  /** Called with the symbol when a row is clicked */
  onSelect?: (symbol: string) => void
  /** Fired when the star of a row is toggled (favourite state itself is kept locally). */
  onFavoriteChange?: (symbol: string, favorite: boolean) => void
  /** Maximum rows rendered per group so the list never overflows the tile (default 6). */
  maxRows?: number
  /** Card background */
  tone?: TileTone
}

export function WatchlistCard({
  title,
  groups,
  defaultGroup,
  group: controlledGroup,
  onGroupChange,
  selected,
  onSelect,
  onFavoriteChange,
  maxRows = 6,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: WatchlistCardProps) {
  const theme = TILE_THEMES[tone]
  const [localGroup, setLocalGroup] = React.useState(defaultGroup ?? groups[0]?.id ?? '')
  const groupId = controlledGroup ?? localGroup
  const setGroupId = (id: string) => {
    setLocalGroup(id)
    onGroupChange?.(id)
  }
  const [current, setCurrent] = React.useState(selected)
  const [unstarred, setUnstarred] = React.useState<ReadonlySet<string>>(() => new Set())

  React.useEffect(() => {
    setCurrent(selected)
  }, [selected])

  const group = groups.find((g) => g.id === groupId) ?? groups[0]
  const items = (group?.items ?? []).slice(0, maxRows)

  const selectedBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.6)
  const hoverBg = theme.dark
    ? alpha(theme.ink, 6)
    : theme.id === 'white'
      ? alpha('var(--glaze-n25)', 70)
      : glass(0.36)
  const upInk = theme.dark ? TREND_HUES.up[300] : TREND_HUES.up[700]
  const downInk = theme.dark ? TREND_HUES.down[300] : TREND_HUES.down[700]

  const handleSelect = (symbol: string) => {
    setCurrent(symbol)
    onSelect?.(symbol)
  }

  const handleFavorite = (symbol: string, favorite: boolean) => {
    setUnstarred((prev) => {
      const next = new Set(prev)
      if (favorite) next.delete(symbol)
      else next.add(symbol)
      return next
    })
    onFavoriteChange?.(symbol, favorite)
  }

  return (
    <Tile size={size} tone={tone} className={cn('@container justify-start gap-3.5', className)} data-slot="watchlist-card" {...props}>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <span className="truncate font-glaze-display text-xl font-semibold">{title}</span>
        {groups.length > 1 && (
          <SegmentedControl
            size="sm"
            dark={theme.dark}
            aria-label="自选分组"
            value={group?.id ?? ''}
            onValueChange={setGroupId}
            options={groups.map((g) => ({ value: g.id, label: g.label }))}
          />
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState size="sm" className="flex-1">
          <EmptyStateDescription>暂无自选</EmptyStateDescription>
        </EmptyState>
      ) : (
        <ul
          className="m-0 flex list-none flex-col gap-0.5 p-0"
          style={{ '--watch-hover': hoverBg } as React.CSSProperties}
        >
          {items.map((item) => {
            const status = TREND_STATUS[item.changePct > 0 ? 'up' : item.changePct < 0 ? 'down' : 'flat']
            const token = SEMANTIC_TOKENS[status]
            const lineColor =
              item.changePct > 0
                ? TREND_HUES.up[500]
                : item.changePct < 0
                  ? TREND_HUES.down[500]
                  : 'var(--glaze-n300)'
            const pctInk =
              item.changePct > 0 ? upInk : item.changePct < 0 ? downInk : theme.ink
            const isSelected = current === item.symbol
            const favorite = !unstarred.has(item.symbol)

            return (
              <li
                key={item.symbol}
                className="flex min-h-12 items-center gap-0.5 rounded-control pe-1 transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none"
                style={{ backgroundColor: isSelected ? selectedBg : 'transparent' }}
              >
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelect(item.symbol)}
                  className={cn(
                    'flex min-w-0 flex-1 cursor-pointer self-stretch items-center gap-3 rounded-control border-0 bg-transparent px-2.5 py-1.5 text-start text-inherit outline-none',
                    'transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none',
                    'focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset',
                    !isSelected && 'hover:bg-(--watch-hover)',
                  )}
                >
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate font-glaze-mono text-sm leading-5 font-semibold">
                      {item.symbol}
                    </span>
                    <span className="truncate text-xs leading-4" style={{ color: theme.soft }}>
                      {item.name}
                    </span>
                  </span>
                  <span aria-hidden="true" className="hidden w-20 shrink-0 @sm:block">
                    <SparkChart
                      data={rebaseSeries(item.points).data}
                      variant="line"
                      color={lineColor}
                      strokeWidth={2}
                      className="h-7.5"
                      showTooltip={false}
                      tone={tone}
                    />
                  </span>
                  <span className="flex shrink-0 flex-col items-end @sm:flex-row @sm:items-center @sm:gap-3">
                    <span className="truncate text-end @sm:w-20 font-glaze-display text-sm font-semibold tabular-nums">
                      {typeof item.price === 'number' ? item.price.toFixed(2) : item.price}
                    </span>
                    <span
                      className="w-17 rounded-full py-0.5 text-center text-xs font-medium whitespace-nowrap tabular-nums"
                      style={{
                        backgroundColor: theme.dark ? alpha(theme.ink, 14) : token.pillBg,
                        color: theme.dark ? pctInk : token.ink,
                      }}
                    >
                      <bdi dir="ltr">{item.changePct > 0 ? '+' : ''}{item.changePct.toFixed(2)}%</bdi>
                    </span>
                  </span>
                </button>
                <Toggle
                  size="sm"
                  pressed={favorite}
                  onPressedChange={(pressed) => handleFavorite(item.symbol, pressed)}
                  aria-label={favorite ? `取消自选 ${item.name}` : `加入自选 ${item.name}`}
                  className="h-8 w-8 shrink-0 bg-transparent px-0 hover:bg-transparent hover:brightness-90 data-pressed:bg-transparent"
                  style={{ color: favorite ? 'var(--glaze-lemon-500)' : theme.soft }}
                >
                  <StarIcon size={16} weight={favorite ? 'fill' : 'regular'} />
                </Toggle>
              </li>
            )
          })}
        </ul>
      )}
    </Tile>
  )
}
