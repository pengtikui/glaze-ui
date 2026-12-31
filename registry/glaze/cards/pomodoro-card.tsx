import * as React from 'react'
import { cn } from 'cn'
import { TimerIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface PomodoroCardProps extends CardTileProps<'s' | 'w'> {
  /** Current focus task name */
  task: string
  /** Focus duration (minutes) */
  minutes?: number
  /** Called when the running state changes */
  onRunningChange?: (running: boolean) => void
  /** Called when the countdown reaches zero */
  onComplete?: () => void
}

export function PomodoroCard({
  task,
  minutes = 25,
  onRunningChange,
  onComplete,
  tone = 'coral',
  size = 'w',
  className,
  ...props
}: PomodoroCardProps) {
  const [secondsLeft, setSecondsLeft] = React.useState(minutes * 60)
  const [running, setRunning] = React.useState(false)
  const theme = TILE_THEMES[tone]

  React.useEffect(() => {
    if (!running) return
    const t = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false)
          onRunningChange?.(false)
          onComplete?.()
          return 0
        }
        return s - 1
      })
    }, 1000)
    return () => window.clearInterval(t)
  }, [running, onComplete, onRunningChange])

  const toggleRunning = () => {
    const next = !running
    setRunning(next)
    onRunningChange?.(next)
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const ss = String(secondsLeft % 60).padStart(2, '0')

  return (
    <Tile size={size} tone={tone} className={cn('flex-row items-center justify-between gap-4', className)} data-slot="pomodoro-card" {...props}>
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5 text-sm font-semibold" style={{ color: theme.soft }}>
          <TimerIcon size={16} weight="bold" />
          <span>番茄钟</span>
        </div>
        <div className="font-glaze-display text-5xl leading-none font-bold tracking-tight tabular-nums">
          {mm}:{ss}
        </div>
        <span className="text-xs" style={{ color: theme.soft }}>
          {task}
        </span>
      </div>
      <div className="flex flex-col gap-2">
        <Button size="sm" variant="primary" onClick={toggleRunning}>
          {running ? '暂停' : '开始'}
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setRunning(false)
            onRunningChange?.(false)
            setSecondsLeft(minutes * 60)
          }}
        >
          重置
        </Button>
      </div>
    </Tile>
  )
}
