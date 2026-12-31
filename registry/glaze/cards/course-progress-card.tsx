import type * as React from 'react'
import { PlayIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface CourseProgressCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Course name */
  course: string
  /** Icon in front of the course name */
  icon?: React.ReactNode
  /** Chapters in order; the first unfinished one is the current one */
  chapters: CourseChapter[]
  /** Time left in the course */
  timeLeft?: string
  /** Called when the continue or restart button is clicked */
  onContinue?: () => void
}

export interface CourseChapter {
  title: string
  /** Finished share, 0–100 */
  progress: number
}

export function CourseProgressCard({
  course,
  icon,
  chapters,
  timeLeft,
  onContinue,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: CourseProgressCardProps) {
  const theme = TILE_THEMES[tone]
  const current = chapters.findIndex((c) => c.progress < 100)
  const done = current === -1 ? chapters.length : current
  const chapter = chapters[current]

  return (
    <Tile size={size} tone={tone} data-slot="course-progress-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-center gap-3">
        {icon}
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-lg font-semibold">{course}</span>
          <span className="truncate text-sm text-(--tile-soft)">
            {chapter ? `第 ${current + 1} 章 · ${chapter.title}` : '已学完'}
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex gap-1" role="img" aria-label={`已学 ${done} / ${chapters.length} 章`}>
          {chapters.map((c, i) => (
            <span key={i} className="h-2 flex-1 overflow-hidden rounded-full bg-(--tile-track)">
              <span className="block h-full rounded-full bg-(--tile-accent)" style={{ width: `${c.progress}%` }} />
            </span>
          ))}
        </div>
        <div className="flex justify-between text-xs text-(--tile-soft)">
          <span>
            {done} / {chapters.length} 章
          </span>
          {timeLeft && <span>{timeLeft}</span>}
        </div>
      </div>

      <Button
        className="self-start"
        size="sm"
        variant={theme.dark ? 'dark-surface' : 'primary'}
        onClick={onContinue}
      >
        <PlayIcon size={14} weight="fill" />
        {chapter ? '继续学习' : '重新学习'}
      </Button>
    </Tile>
  )
}
