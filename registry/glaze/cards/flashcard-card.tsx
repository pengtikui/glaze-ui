import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface FlashcardCardProps extends CardTileProps<'s' | 'w'> {
  /** Words in study order */
  words: FlashcardWord[]
  /** Called with the word and whether it was known */
  onAnswer?: (word: FlashcardWord, known: boolean) => void
}

export interface FlashcardWord {
  term: string
  /** Pronunciation or part of speech */
  hint?: string
  meaning: string
}

export function FlashcardCard({
  words,
  onAnswer,
  size = 's',
  tone = 'white',
  className,
  ...props
}: FlashcardCardProps) {
  const theme = TILE_THEMES[tone]
  const [index, setIndex] = React.useState(0)
  const [flipped, setFlipped] = React.useState(false)
  const word = words[index % words.length]!

  const answer = (known: boolean) => {
    onAnswer?.(word, known)
    setFlipped(false)
    setIndex((i) => i + 1)
  }

  return (
    <Tile size={size} tone={tone} data-slot="flashcard-card" className={cn('gap-3', className)} {...props}>
      <span className="text-xs text-(--tile-soft)">
        {(index % words.length) + 1} / {words.length}
      </span>

      <div className="flex min-w-0 flex-col gap-1" aria-live="polite">
        <span className="truncate text-2xl font-semibold tracking-tight">{word.term}</span>
        <span className="line-clamp-2 min-h-5 text-sm text-(--tile-soft)">{flipped ? word.meaning : word.hint}</span>
      </div>

      {flipped ? (
        <div className="grid grid-cols-2 gap-2">
          <Button size="sm" variant={theme.dark ? 'dark-surface' : 'secondary'} onClick={() => answer(false)}>
            不认识
          </Button>
          <Button size="sm" variant={theme.dark ? 'dark-surface' : 'primary'} onClick={() => answer(true)}>
            认识
          </Button>
        </div>
      ) : (
        <Button size="sm" variant={theme.dark ? 'dark-surface' : 'secondary'} onClick={() => setFlipped(true)}>
          看释义
        </Button>
      )}
    </Tile>
  )
}
