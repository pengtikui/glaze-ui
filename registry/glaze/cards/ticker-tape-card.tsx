import * as React from 'react'
import { CaretDownIcon, CaretUpIcon, MinusIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, TILE_THEMES, TREND_HUES, glass, type TileTone } from '@/lib/tokens'

export interface TickerTapeItem {
  symbol: string
  name: string
  /** Last price; numbers are rendered with two decimals, strings as given. */
  price: string | number
  /** Signed percentage change (e.g. `-0.86` → `-0.86%`). */
  changePct: number
}

export interface TickerTapeCardProps extends CardTileProps<'f'> {
  /** Quotes that scroll across the tape */
  items: TickerTapeItem[]
  /** Seconds for one full loop of the tape (default 40). */
  speedSeconds?: number
  /** Static leading pill, e.g. live quotes; omit to hide it. */
  label?: string
  /** Makes each quote clickable and reports its symbol. */
  onSelect?: (symbol: string) => void
  /** Card background */
  tone?: TileTone
}

// Each half of the track must be wider than the card, so short lists are repeated.
const MIN_ITEMS_PER_HALF = 14
const EDGE_FADE =
  'linear-gradient(to right, transparent 0, black 36px, black calc(100% - 36px), transparent 100%)'

export function TickerTapeCard({
  items,
  speedSeconds = 40,
  label,
  onSelect,
  tone = 'ink',
  size = 'f',
  className,
  ...props
}: TickerTapeCardProps) {
  const theme = TILE_THEMES[tone]
  const scope = `glaze-ticker-${React.useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const duration = Number.isFinite(speedSeconds) && speedSeconds > 0 ? speedSeconds : 40
  const repeats = items.length > 0 ? Math.max(1, Math.ceil(MIN_ITEMS_PER_HALF / items.length)) : 0

  const upInk = theme.dark ? TREND_HUES.up[300] : TREND_HUES.up[700]
  const downInk = theme.dark ? TREND_HUES.down[300] : TREND_HUES.down[700]
  const chipBg = theme.dark
    ? alpha(theme.ink, 12)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.6)
  const divider = theme.id === 'white' ? 'var(--glaze-n150)' : theme.divider

  // Static CSS built only from the sanitised id and a numeric duration.
  const css = [
    `@keyframes ${scope}-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}`,
    `.${scope}-track{animation:${scope}-scroll ${duration}s linear infinite;will-change:transform}`,
    `.${scope}-view:hover .${scope}-track,.${scope}-view:focus-within .${scope}-track{animation-play-state:paused}`,
    `@media (prefers-reduced-motion:reduce){`,
    `.${scope}-track{animation:none;will-change:auto;padding-inline:36px}`,
    `.${scope}-view{overflow-x:auto;scrollbar-width:none}`,
    `.${scope}-view [data-ticker-clone]{display:none}`,
    `}`,
  ].join('')

  const renderItem = (item: TickerTapeItem, key: string, clone: boolean) => {
    const pctInk = item.changePct > 0 ? upInk : item.changePct < 0 ? downInk : theme.soft
    const DirectionIcon = item.changePct > 0 ? CaretUpIcon : item.changePct < 0 ? CaretDownIcon : MinusIcon
    const content = (
      <>
        <span className="font-glaze-mono text-sm font-semibold">{item.symbol}</span>
        <span className="text-xs" style={{ color: theme.soft }}>
          {item.name}
        </span>
        <span className="font-glaze-display text-sm font-semibold tabular-nums">
          {typeof item.price === 'number' ? item.price.toFixed(2) : item.price}
        </span>
        <span
          className="inline-flex items-center gap-0.5 text-xs font-medium tabular-nums"
          style={{ color: pctInk }}
        >
          <DirectionIcon size={14} weight="fill" aria-hidden="true" />
          <bdi dir="ltr">{item.changePct > 0 ? '+' : ''}{item.changePct.toFixed(2)}%</bdi>
        </span>
      </>
    )

    return (
      <li
        key={key}
        data-ticker-clone={clone ? '' : undefined}
        aria-hidden={clone ? true : undefined}
        className="flex shrink-0 items-center whitespace-nowrap"
      >
        {onSelect ? (
          <button
            type="button"
            tabIndex={clone ? -1 : undefined}
            onClick={() => onSelect(item.symbol)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border-0 bg-transparent px-1 py-1 text-inherit outline-none hover:brightness-110 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
          >
            {content}
          </button>
        ) : (
          <span className="inline-flex items-center gap-2 px-1 py-1">{content}</span>
        )}
        <span
          aria-hidden="true"
          className="mx-4 h-3.5 w-px shrink-0"
          style={{ backgroundColor: divider }}
        />
      </li>
    )
  }

  const renderHalf = (half: 0 | 1) =>
    Array.from({ length: repeats }, (_, r) =>
      items.map((item, i) => renderItem(item, `${half}-${r}-${i}`, half === 1 || r > 0)),
    )

  return (
    <Tile
      size={size}
      tone={tone}
      className={cn('min-w-0 flex-row p-5 items-center justify-start gap-4 py-3.5', className)}
     data-slot="ticker-tape-card" {...props}>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {label && (
        <span
          className="inline-flex h-8 shrink-0 items-center gap-2 rounded-full px-3 text-xs font-medium whitespace-nowrap"
          style={{ backgroundColor: chipBg }}
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-glaze-mint-500 opacity-70 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-glaze-mint-500" />
          </span>
          {label}
        </span>
      )}

      <div
        role="group"
        tabIndex={onSelect ? undefined : 0}
        aria-label={label ?? '行情跑马灯'}
        className={cn(
          `${scope}-view`,
          'min-w-0 flex-1 overflow-hidden rounded-full outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset',
        )}
        style={{
          maskImage: EDGE_FADE,
          WebkitMaskImage: EDGE_FADE,
        }}
      >
        <ul className={cn(`${scope}-track`, 'm-0 flex w-max list-none items-center p-0')}>
          {renderHalf(0)}
          {renderHalf(1)}
        </ul>
      </div>
    </Tile>
  )
}
