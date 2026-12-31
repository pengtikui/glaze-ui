import * as React from 'react'
import { MicrophoneIcon, SpeakerHighIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES } from '@/lib/tokens'

export interface PronunciationCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Words of the sentence in order, with their scores */
  words: PronouncedWord[]
  /** Language of the sentence, such as `en` */
  lang?: string
  /** Called when the example recording is asked for; gets the word that is picked */
  onListen?: (word: PronouncedWord) => void
  /** Called when the learner wants to read the sentence again */
  onRetry?: () => void
}

export interface PronouncedWord {
  text: string
  /** 0 to 100 */
  score: number
  /** Phonetic spelling */
  phonetic?: string
  /** What to change */
  tip?: string
}

const hueOf = (score: number) => (score >= 85 ? HUE_PALETTES.mint : score >= 60 ? HUE_PALETTES.lemon : HUE_PALETTES.coral)

/** Every word is underlined by its score. Starts on the weakest one; pick another to see its sounds. */
export function PronunciationCard({
  words,
  lang = 'en',
  onListen,
  onRetry,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: PronunciationCardProps) {
  const theme = TILE_THEMES[tone]
  const [active, setActive] = React.useState(() => words.reduce((low, w, i) => (w.score < words[low].score ? i : low), 0))
  const word = words[active]
  const score = Math.round(words.reduce((sum, w) => sum + w.score, 0) / words.length)

  return (
    <Tile size={size} tone={tone} data-slot="pronunciation-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-start justify-between gap-6">
        <p lang={lang} dir="ltr" className="m-0 flex flex-wrap gap-x-1 gap-y-1">
          {words.map((w, i) => (
            <button
              key={i}
              type="button"
              aria-pressed={i === active}
              aria-label={`${w.text}，${w.score} 分`}
              onClick={() => setActive(i)}
              className="glaze-focus glaze-hit-area cursor-pointer rounded-thumb px-1 pt-0.5 pb-1 text-xl font-medium [--glaze-hit-size:36px] hover:bg-(--tile-track)/60 aria-pressed:bg-(--tile-track)"
            >
              {w.text}
              <span aria-hidden className="mt-0.5 block h-1 rounded-full" style={{ backgroundColor: hueOf(w.score)[500] }} />
            </button>
          ))}
        </p>
        <span className="shrink-0 text-5xl font-bold tracking-tight tabular-nums">{score}</span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 basis-48 flex-col" aria-live="polite">
          <span className="flex items-baseline gap-2">
            <span lang={lang} className="text-base font-semibold">
              {word.text}
            </span>
            {word.phonetic && <span className="text-sm text-(--tile-soft)">{word.phonetic}</span>}
            <span className="text-sm font-semibold tabular-nums" style={theme.dark ? undefined : { color: hueOf(word.score)[700] }}>
              {word.score}
            </span>
          </span>
          <span className="text-sm text-(--tile-soft)">{word.tip ?? '读得很准'}</span>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button size="icon" variant={theme.dark ? 'dark-surface' : 'secondary'} aria-label={`听 ${word.text} 的示范`} onClick={() => onListen?.(word)}>
            <SpeakerHighIcon size={18} />
          </Button>
          <Button variant={theme.dark ? 'dark-surface' : 'primary'} onClick={onRetry}>
            <MicrophoneIcon size={18} />
            再读一遍
          </Button>
        </div>
      </div>
    </Tile>
  )
}
