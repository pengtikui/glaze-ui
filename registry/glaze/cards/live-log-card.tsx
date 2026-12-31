import * as React from 'react'
import { PauseIcon, PlayIcon, TrashIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export type LiveLogLevel = 'info' | 'warn' | 'error'
export type LiveLogFilter = 'all' | LiveLogLevel

export interface LiveLogEntry {
  /** Unique log ID */
  id: string
  /** Timestamp (e.g. "14:22:08.412") */
  time: string
  /** Log level */
  level: LiveLogLevel
  /** Log message */
  message: string
  /** Source module or service name */
  source?: string
}

export interface LiveLogCardProps extends CardTileProps<'l' | 'f'> {
  /** Card title */
  title?: string
  /** Service or instance name */
  service?: string
  /** Log entries */
  entries: LiveLogEntry[]
  /** Current level filter (controlled) */
  level?: LiveLogFilter
  /** Default level filter (uncontrolled) */
  defaultLevel?: LiveLogFilter
  /** Called when the level filter changes */
  onLevelChange?: (level: LiveLogFilter) => void
  /** Whether output is paused (controlled) */
  paused?: boolean
  /** Whether output is paused by default (uncontrolled) */
  defaultPaused?: boolean
  /** Called when output is paused or resumed */
  onPauseChange?: (paused: boolean) => void
  /** Called when the clear button is clicked */
  onClear?: () => void
  /** Card background */
  tone?: TileTone
}

const LEVEL_META: Record<LiveLogLevel, { label: string; hue: Hue }> = {
  info: { label: 'INFO', hue: 'sky' },
  warn: { label: 'WARN', hue: 'peach' },
  error: { label: 'ERROR', hue: 'coral' },
}

const FILTER_OPTIONS: { value: LiveLogFilter; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'info', label: 'INFO' },
  { value: 'warn', label: 'WARN' },
  { value: 'error', label: 'ERROR' },
]

export function LiveLogCard({
  title = '实时日志',
  service,
  entries,
  level: controlledLevel,
  defaultLevel = 'all',
  onLevelChange,
  paused: controlledPaused,
  defaultPaused = false,
  onPauseChange,
  onClear,
  tone = 'ink',
  size = 'l',
  className,
  ...props
}: LiveLogCardProps) {
  const theme = TILE_THEMES[tone]
  const [uncontrolledLevel, setUncontrolledLevel] = React.useState<LiveLogFilter>(defaultLevel)
  const [uncontrolledPaused, setUncontrolledPaused] = React.useState(defaultPaused)
  const [clearedIds, setClearedIds] = React.useState<Set<string>>(() => new Set())

  const activeLevel = controlledLevel ?? uncontrolledLevel
  const isPaused = controlledPaused ?? uncontrolledPaused

  const visibleBase = React.useMemo(
    () => (clearedIds.size === 0 ? entries : entries.filter((e) => !clearedIds.has(e.id))),
    [entries, clearedIds],
  )

  const counts = React.useMemo(() => {
    const result: Record<LiveLogFilter, number> = {
      all: visibleBase.length,
      info: 0,
      warn: 0,
      error: 0,
    }
    for (const entry of visibleBase) {
      result[entry.level] += 1
    }
    return result
  }, [visibleBase])

  const filteredEntries = React.useMemo(
    () =>
      activeLevel === 'all'
        ? visibleBase
        : visibleBase.filter((entry) => entry.level === activeLevel),
    [visibleBase, activeLevel],
  )

  const handleLevelChange = (next: LiveLogFilter) => {
    if (controlledLevel === undefined) {
      setUncontrolledLevel(next)
    }
    onLevelChange?.(next)
  }

  const handleTogglePause = () => {
    const next = !isPaused
    if (controlledPaused === undefined) {
      setUncontrolledPaused(next)
    }
    onPauseChange?.(next)
  }

  const handleClear = () => {
    if (!onClear) {
      setClearedIds(new Set(entries.map((e) => e.id)))
    }
    onClear?.()
  }

  const streamBg = theme.dark
    ? alpha(theme.ink, 7)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.55)

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="live-log-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <StatusDot
            status={isPaused ? 'warning' : 'normal'}
            mode={isPaused ? 'static' : 'ripple'}
            size="sm"
          />
          <span className="truncate font-glaze-display text-base font-semibold text-(--tile-ink)">
            {title}
          </span>
          {service && (
            <span className="truncate font-glaze-mono text-xs text-(--tile-soft)">
              {service}
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Button
            size="sm"
            variant={theme.dark ? 'dark-surface' : 'secondary'}
            aria-pressed={isPaused}
            onClick={handleTogglePause}
          >
            {isPaused ? <PlayIcon size={13} weight="fill" /> : <PauseIcon size={13} weight="fill" />}
            <span>{isPaused ? '继续' : '暂停'}</span>
          </Button>
          <Button
            size="icon"
            variant={theme.dark ? 'dark-surface' : 'ghost'}
            className="h-8 w-8"
            aria-label="清空日志"
            style={theme.dark ? undefined : { color: theme.soft }}
            onClick={handleClear}
          >
            <TrashIcon size={14} weight="bold" />
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="日志级别筛选">
        {FILTER_OPTIONS.map((opt) => {
          const isActive = activeLevel === opt.value
          return (
            <button
              key={opt.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => handleLevelChange(opt.value)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 font-glaze-mono text-2xs font-medium transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
              style={{
                backgroundColor: isActive
                  ? theme.ink
                  : theme.dark
                    ? alpha(theme.ink, 10)
                    : theme.track,
                color: isActive ? theme.onInk : theme.soft,
              }}
            >
              <span>{opt.label}</span>
              <span className="tabular-nums opacity-75">{counts[opt.value]}</span>
            </button>
          )
        })}
      </div>

      <div
        className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto rounded-inner p-3 font-glaze-mono text-xs leading-relaxed"
        style={{ backgroundColor: streamBg }}
      >
        {filteredEntries.length === 0 ? (
          <div className="flex flex-1 items-center justify-center py-6 text-xs text-(--tile-soft)">
            暂无日志
          </div>
        ) : (
          filteredEntries.map((entry) => {
            const meta = LEVEL_META[entry.level]
            const badgeColor = HUE_PALETTES[meta.hue][theme.dark ? 300 : 700]
            const badgeBg = alpha(HUE_PALETTES[meta.hue][500], 18)

            return (
              <div key={entry.id} className="flex items-baseline gap-2">
                <span
                  className="shrink-0 text-2xs tabular-nums"
                  style={{ color: alpha(theme.soft, 80) }}
                >
                  {entry.time}
                </span>
                <span
                  className="w-12 shrink-0 rounded-thumb py-0.5 text-center text-2xs leading-none font-medium"
                  style={{ backgroundColor: badgeBg, color: badgeColor }}
                >
                  {meta.label}
                </span>
                {entry.source && (
                  <span className="shrink-0 text-2xs text-(--tile-soft)">
                    [{entry.source}]
                  </span>
                )}
                <span className="min-w-0 flex-1 break-all text-(--tile-ink)">
                  {entry.message}
                </span>
              </div>
            )
          })
        )}
      </div>
    </Tile>
  )
}
