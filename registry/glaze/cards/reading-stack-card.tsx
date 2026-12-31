import * as React from 'react'
import { ArrowCounterClockwiseIcon, BookmarkSimpleIcon, XIcon } from '@phosphor-icons/react'
import { animate, motion, useMotionValue, useTransform } from 'motion/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface ReadingStackCardProps extends CardTileProps<'t' | 'l'> {
  /** Articles in the pile, the first one is on top */
  articles: StackArticle[]
  /** Called when an article is kept (swiped right) or skipped (swiped left) */
  onDecide?: (article: StackArticle, keep: boolean) => void
}

export interface StackArticle {
  title: string
  source: string
  /** Reading time in minutes */
  minutes: number
  hue: Hue
}

const SWIPE_DISTANCE = 90

/** A pile of articles: drag the top one right to keep it, left to skip, or use the two buttons. */
export function ReadingStackCard({ articles, onDecide, size = 't', tone = 'white', className, ...props }: ReadingStackCardProps) {
  const [index, setIndex] = React.useState(0)
  const [kept, setKept] = React.useState(0)
  const x = useMotionValue(0)
  const rotate = useTransform(x, [-200, 200], [-14, 14])
  const left = articles.slice(index, index + 3)

  const decide = async (keep: boolean) => {
    const article = articles[index]
    if (!article) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    await animate(x, keep ? 420 : -420, { duration: reduced ? 0 : 0.22 })
    x.set(0)
    setIndex((current) => current + 1)
    if (keep) setKept((current) => current + 1)
    onDecide?.(article, keep)
  }

  return (
    <Tile size={size} tone={tone} data-slot="reading-stack-card" className={cn('gap-5 px-5', className)} {...props}>
      <div className="relative min-h-0 flex-1">
        {left.length === 0 ? (
          <div className="flex size-full flex-col items-center justify-center gap-1 text-center">
            <span className="text-5xl font-bold tracking-tight tabular-nums">{kept}</span>
            <span className="text-sm text-(--tile-soft)">篇留着读</span>
          </div>
        ) : (
          left
            .map((article, depth) => {
              const palette = HUE_PALETTES[article.hue]
              const top = depth === 0
              return (
                <motion.div
                  key={article.title}
                  drag={top ? 'x' : false}
                  dragSnapToOrigin
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > SWIPE_DISTANCE) decide(info.offset.x > 0)
                  }}
                  className={cn(
                    'absolute inset-x-0 top-0 bottom-6 flex touch-pan-y flex-col justify-between rounded-overlay p-5 select-none',
                    top && 'cursor-grab active:cursor-grabbing',
                  )}
                  initial={false}
                  animate={{ y: depth * 12, scale: 1 - depth * 0.06 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    x: top ? x : 0,
                    rotate: top ? rotate : 0,
                    zIndex: 3 - depth,
                    backgroundColor: palette[top ? 100 : 300],
                    color: palette[900],
                  }}
                >
                  <span className="text-sm" style={{ color: palette[700] }}>
                    {article.source}
                  </span>
                  <span className="text-2xl font-semibold tracking-tight text-pretty">{article.title}</span>
                  <span className="text-sm tabular-nums" style={{ color: palette[700] }}>
                    {article.minutes} 分钟
                  </span>
                </motion.div>
              )
            })
            .reverse()
        )}
      </div>
      <div className="flex items-center justify-center gap-4">
        {left.length === 0 ? (
          <Button
            variant="secondary"
            onClick={() => {
              setIndex(0)
              setKept(0)
            }}
          >
            <ArrowCounterClockwiseIcon size={16} />
            再看一遍
          </Button>
        ) : (
          <>
            <Button size="icon" variant="secondary" className="size-12" aria-label="跳过" onClick={() => decide(false)}>
              <XIcon size={20} weight="bold" />
            </Button>
            <span className="w-12 text-center text-sm text-(--tile-soft) tabular-nums">
              {index + 1}/{articles.length}
            </span>
            <Button size="icon" className="size-12" aria-label="留着读" onClick={() => decide(true)}>
              <BookmarkSimpleIcon size={20} weight="fill" />
            </Button>
          </>
        )}
      </div>
    </Tile>
  )
}
