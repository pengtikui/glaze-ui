import * as React from 'react'
import { HeartIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface BookQuoteCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Text of the quote */
  quote: string
  /** Part of the quote to run a marker over */
  highlight?: string
  /** Book title, without title marks */
  book: string
  /** Author of the book, omit to hide */
  author?: string
  /** Page the quote is on */
  page?: number
  /** Whether it is a favorite at first */
  defaultLiked?: boolean
  /** Called with the new state when the heart button is toggled */
  onLikedChange?: (liked: boolean) => void
}

export function BookQuoteCard({
  quote,
  highlight,
  book,
  author,
  page,
  defaultLiked = false,
  onLikedChange,
  size = 'w',
  tone = 'lemon',
  className,
  ...props
}: BookQuoteCardProps) {
  const theme = TILE_THEMES[tone]
  const [liked, setLiked] = React.useState(defaultLiked)
  const start = highlight ? quote.indexOf(highlight) : -1
  const button = theme.dark ? 'dark-surface' : 'ghost'

  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} data-slot="book-quote-card" className={cn('gap-4', !tall && 'ps-16', className)} {...props}>
      <svg viewBox="0 0 40 32" aria-hidden className={cn('w-8 shrink-0', !tall && 'absolute top-6 start-5')} fill={theme.accent}>
        <path d="M0 32V18Q0 4 14 0L16 5Q9 8 9 15H17V32ZM22 32V18Q22 4 36 0L38 5Q31 8 31 15H39V32Z" />
      </svg>
      <blockquote className={cn('m-0 font-semibold text-pretty', tall ? 'flex-1 text-2xl leading-10' : 'text-2xl leading-9')}>
        {start < 0 || !highlight ? (
          quote
        ) : (
          <>
            {quote.slice(0, start)}
            <mark className="box-decoration-clone rounded-thumb px-1 text-inherit" style={{ backgroundColor: theme.mutedBar }}>
              {highlight}
            </mark>
            {quote.slice(start + highlight.length)}
          </>
        )}
      </blockquote>
      <footer className="flex items-center justify-between gap-3">
        <span className={cn('min-w-0 text-sm text-(--tile-soft)', tall ? 'line-clamp-2' : 'truncate')}>
          {[`《${book}》`, author, page && `第 ${page} 页`].filter(Boolean).join(' · ')}
        </span>
        <span className="flex">
          <CopyButton size="icon" variant={button} value={`${quote}\n——《${book}》`} className="text-inherit" />
          <Button
            size="icon"
            variant={button}
            aria-label="喜欢"
            aria-pressed={liked}
            className="text-inherit"
            onClick={() => {
              setLiked(!liked)
              onLikedChange?.(!liked)
            }}
          >
            <HeartIcon size={18} weight={liked ? 'fill' : 'regular'} />
          </Button>
        </span>
      </footer>
    </Tile>
  )
}
