import { CaretDownIcon, CaretUpIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  HUE_PALETTES,
  TILE_THEMES,
  TREND_HUES,
  type Hue,
  type TileTone,
  alpha,
  glass,
} from '@/lib/tokens'

export interface MarketSentimentCardProps extends CardTileProps {
  /** Card caption. */
  title?: string
  /** Sentiment score, 0 (extreme fear) – 100 (extreme greed); clamped. */
  score: number
  /** Reading for the current score (e.g. greed). */
  label: string
  /** Yesterday's score, compared against `score` in the footer. */
  yesterday?: number
  /** Last week's score, compared against `score` in the footer. */
  lastWeek?: number
  /** Card background */
  tone?: TileTone
}

const WIDTH = 168
const HEIGHT = 90
const CX = WIDTH / 2
const CY = 80
const RADIUS = 70
const STROKE = 12
/** Score units trimmed from each segment end so the round caps leave a gap. */
const PAD = 3.6

// Fear sits on the falling colour and greed on the rising one, so the gauge follows TREND_HUES.
const SEGMENTS: { from: number; to: number; hue: Hue }[] = [
  { from: 0, to: 25, hue: TREND_HUES.down.id },
  { from: 25, to: 50, hue: 'lemon' },
  { from: 50, to: 75, hue: 'peach' },
  { from: 75, to: 100, hue: TREND_HUES.up.id },
]

function pointAt(score: number) {
  const angle = Math.PI * (1 - score / 100)
  return {
    x: Number((CX + RADIUS * Math.cos(angle)).toFixed(2)),
    y: Number((CY - RADIUS * Math.sin(angle)).toFixed(2)),
  }
}

function arcPath(from: number, to: number) {
  const a = pointAt(from)
  const b = pointAt(to)
  return `M ${a.x} ${a.y} A ${RADIUS} ${RADIUS} 0 0 1 ${b.x} ${b.y}`
}

export function MarketSentimentCard({
  title = '市场情绪',
  score,
  label,
  yesterday,
  lastWeek,
  tone = 'white',
  size = 's',
  className,
  ...props
}: MarketSentimentCardProps) {
  const theme = TILE_THEMES[tone]
  const clamped = Math.max(0, Math.min(100, score))
  const activeIdx = Math.min(SEGMENTS.length - 1, Math.floor(clamped / 25))
  const activeHue = HUE_PALETTES[SEGMENTS[activeIdx].hue]
  const marker = pointAt(Math.max(PAD, Math.min(100 - PAD, clamped)))

  const compares = [
    { key: 'yesterday', label: '昨日', value: yesterday },
    { key: 'lastWeek', label: '上周', value: lastWeek },
  ].filter((c): c is { key: string; label: string; value: number } => c.value !== undefined)

  return (
    <Tile size={size} tone={tone} className={cn('gap-2', className)} data-slot="market-sentiment-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-sm font-medium" style={{ color: theme.soft }}>
          {title}
        </span>
        <span
          className="shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap"
          style={{
            backgroundColor: theme.dark
              ? alpha(theme.ink, 14)
              : theme.id === 'white'
                ? activeHue[100]
                : glass(0.7),
            color: theme.dark ? activeHue[300] : activeHue[700],
          }}
        >
          {label}
        </span>
      </div>

      <div className="relative self-center" style={{ width: WIDTH, height: HEIGHT }}>
        <svg
          width={WIDTH}
          height={HEIGHT}
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={`${title} ${clamped}，${label}`}
          className="block"
        >
          {SEGMENTS.map((seg, idx) => (
            <path
              key={seg.hue}
              d={arcPath(seg.from + PAD, seg.to - PAD)}
              fill="none"
              strokeWidth={STROKE}
              strokeLinecap="round"
              style={{
                stroke:
                  idx === activeIdx
                    ? HUE_PALETTES[seg.hue][500]
                    : alpha(HUE_PALETTES[seg.hue][500], 38),
              }}
            />
          ))}
          <circle
            cx={marker.x}
            cy={marker.y}
            r={7}
            strokeWidth={3}
            style={{ fill: theme.ink, stroke: theme.bg }}
          />
        </svg>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center">
          <span className="font-glaze-display text-3xl leading-9 font-bold tracking-tight tabular-nums">
            {clamped}
          </span>
          <span dir="ltr" className="text-xs leading-4 font-medium" style={{ color: theme.soft }}>
            0 – 100
          </span>
        </div>
      </div>

      {compares.length > 0 && (
        <div
          className="flex items-center justify-between gap-3 text-xs whitespace-nowrap"
          style={{ color: theme.soft }}
        >
          {compares.map((c) => {
            const diff = clamped - c.value
            const hue = diff > 0 ? TREND_HUES.up : diff < 0 ? TREND_HUES.down : null
            return (
              <span key={c.key} className="flex items-center gap-1.5">
                {c.label}
                <span
                  className="font-glaze-mono font-bold tabular-nums"
                  style={{ color: theme.ink }}
                >
                  {c.value}
                </span>
                {hue && (
                  <span
                    className="inline-flex items-center gap-0.5 font-glaze-mono font-bold tabular-nums"
                    style={{ color: theme.dark ? hue[300] : hue[700] }}
                  >
                    {diff > 0 ? (
                      <CaretUpIcon size={14} weight="fill" />
                    ) : (
                      <CaretDownIcon size={14} weight="fill" />
                    )}
                    {Number(Math.abs(diff).toFixed(1))}
                  </span>
                )}
              </span>
            )
          })}
        </div>
      )}
    </Tile>
  )
}
