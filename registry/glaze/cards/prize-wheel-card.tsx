import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Confetti, type ConfettiActions } from '@/components/ui/confetti'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface PrizeWheelCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading beside the wheel */
  title: string
  /** Slices of the wheel, clockwise from the top */
  prizes: WheelPrize[]
  /** Free spins */
  spins?: number
  /** Picks the winning index; ask your server here. Random by default */
  onSpin?: () => number | Promise<number>
  /** Called when the wheel stops */
  onWin?: (prize: WheelPrize) => void
}

export interface WheelPrize {
  name: string
  hue: Hue
  /** Losing slice: no confetti */
  blank?: boolean
}

const point = (angle: number, radius: number) => {
  const radians = ((angle - 90) * Math.PI) / 180
  return `${(100 + Math.cos(radians) * radius).toFixed(2)} ${(100 + Math.sin(radians) * radius).toFixed(2)}`
}

export function PrizeWheelCard({
  title,
  prizes,
  spins = 3,
  onSpin,
  onWin,
  size = 'l',
  tone = 'rose',
  className,
  ...props
}: PrizeWheelCardProps) {
  const theme = TILE_THEMES[tone]
  const slice = 360 / prizes.length
  const [angle, setAngle] = React.useState(0)
  const [spinning, setSpinning] = React.useState(false)
  const [left, setLeft] = React.useState(spins)
  const [result, setResult] = React.useState<WheelPrize | null>(null)
  const confetti = React.useRef<ConfettiActions>(null)

  const spin = async () => {
    setSpinning(true)
    setResult(null)
    const winner = await (onSpin?.() ?? Math.floor(Math.random() * prizes.length))
    setLeft(left - 1)
    // Five full turns, then stop with the winning slice under the pointer
    const rest = (360 - (winner * slice + slice / 2) + 360) % 360
    const next = angle - (angle % 360) + 360 * 5 + rest
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 3600
    setAngle(next)
    window.setTimeout(() => {
      const prize = prizes[winner]!
      setSpinning(false)
      setResult(prize)
      onWin?.(prize)
      if (!prize.blank) confetti.current?.fire()
    }, duration)
  }

  return (
    <Tile size={size} tone={tone} data-slot="prize-wheel-card" className={cn('@container', className)} {...props}>
      <div className="flex flex-1 flex-col-reverse items-center justify-between gap-4 @sm:flex-row">
        <div className="flex min-w-0 flex-1 flex-col gap-5 @max-sm:items-center @max-sm:text-center">
          <span className="font-glaze-display text-3xl font-semibold tracking-tight text-pretty">{title}</span>
          <span className="flex min-h-14 flex-col" aria-live="polite">
            {result && (
              <>
                <span className="text-sm text-(--tile-soft)">{result.blank ? '这次没中' : '抽到了'}</span>
                <span className="text-xl font-semibold">{result.name}</span>
              </>
            )}
          </span>
          <Button size="lg" className="self-start @max-sm:self-center" variant={theme.dark ? 'dark-surface' : 'primary'} disabled={spinning || left <= 0} onClick={spin}>
            {left > 0 ? `抽奖 · 剩 ${left} 次` : '次数用完了'}
          </Button>
        </div>
        <div className="relative w-44 shrink-0 @sm:w-[58%] @sm:max-w-88">
          <svg
            viewBox="0 0 200 200"
            role="img"
            aria-label={prizes.map((prize) => prize.name).join('、')}
            className="w-full transition-transform duration-[3600ms] ease-[cubic-bezier(0.15,0.8,0.2,1)] motion-reduce:transition-none"
            style={{ transform: `rotate(${angle}deg)` }}
          >
            <circle cx="100" cy="100" r="99" fill={theme.ink} />
            {prizes.map((prize, i) => {
              const palette = HUE_PALETTES[prize.hue]
              return (
                <g key={i}>
                  <path
                    d={`M100 100L${point(i * slice, 92)}A92 92 0 0 1 ${point((i + 1) * slice, 92)}Z`}
                    fill={palette[i % 2 ? 300 : 100]}
                    stroke={theme.ink}
                    strokeWidth="1.5"
                  />
                  <text
                    x="100"
                    y="32"
                    textAnchor="middle"
                    fill={palette[900]}
                    fontSize="10"
                    fontWeight="600"
                    transform={`rotate(${(i + 0.5) * slice} 100 100)`}
                  >
                    {prize.name}
                  </text>
                </g>
              )
            })}
            <circle cx="100" cy="100" r="15" fill={theme.ink} />
            <circle cx="100" cy="100" r="6" fill={theme.bg} />
          </svg>
          <svg aria-hidden viewBox="0 0 24 30" className="absolute -top-2 left-1/2 w-7 -translate-x-1/2">
            <path d="M12 30L1 9A12 12 0 0 1 23 9Z" fill={theme.accent} stroke={theme.bg} strokeWidth="2" />
          </svg>
        </div>
        <Confetti actionsRef={confetti} className="pointer-events-none absolute inset-0 size-full" />
      </div>
    </Tile>
  )
}
