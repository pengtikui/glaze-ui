import * as React from 'react'
import { CheckIcon, LockSimpleIcon, LockSimpleOpenIcon, ShuffleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { formatColor, getContrastRatio, type Hsva } from '@/lib/color'

export interface PaletteStripCardProps extends Omit<CardTileProps<'s' | 'w' | 't' | 'l'>, 'tone'> {
  /** Five or so hex colors shown at first */
  defaultColors: string[]
  /** Called with the new colors after shuffling */
  onColorsChange?: (colors: string[]) => void
  /** Called after a color has been copied */
  onCopied?: (color: string) => void
}

/** Colors that go together: one base hue, neighbors a few degrees apart, from light to dark */
function harmonize(count: number): string[] {
  const base = Math.random() * 360
  const step = 14 + Math.random() * 30
  return Array.from({ length: count }, (_, i) => {
    const color: Hsva = {
      h: (base + i * step) % 360,
      s: 0.22 + i * (0.46 / count) + Math.random() * 0.14,
      v: 0.97 - i * (0.58 / count),
      a: 1,
    }
    return formatColor(color)
  })
}

/** Click a color to copy it; lock the ones to keep and shuffle the rest. */
export function PaletteStripCard({
  defaultColors,
  onColorsChange,
  onCopied,
  size = 'w',
  className,
  ...props
}: PaletteStripCardProps) {
  const [colors, setColors] = React.useState(defaultColors)
  const [locked, setLocked] = React.useState<readonly number[]>([])
  const [copied, setCopied] = React.useState<number | null>(null)

  React.useEffect(() => {
    if (copied === null) return
    const timer = window.setTimeout(() => setCopied(null), 1200)
    return () => window.clearTimeout(timer)
  }, [copied])

  const shuffle = () => {
    const fresh = harmonize(colors.length)
    const next = colors.map((color, i) => (locked.includes(i) ? color : fresh[i]!))
    setColors(next)
    onColorsChange?.(next)
  }

  const copy = async (color: string, index: number) => {
    try {
      await navigator.clipboard.writeText(color)
      setCopied(index)
      onCopied?.(color)
    } catch {
      // No clipboard permission: the value is on screen to select by hand
    }
  }

  return (
    <Tile size={size} data-slot="palette-strip-card" className={cn('flex-row justify-start p-0', className)} {...props}>
      {colors.map((color, i) => {
        const light = getContrastRatio(color, '#FFFFFF') < 4.5
        const lock = locked.includes(i)
        return (
          <div
            key={i}
            className={cn('light flex min-w-0 flex-1 flex-col transition-colors duration-300', light ? 'text-glaze-n900' : 'text-glaze-n0')}
            style={{ backgroundColor: color }}
          >
            <button
              type="button"
              aria-label={lock ? `解锁 ${color}` : `锁定 ${color}`}
              aria-pressed={lock}
              onClick={() => setLocked(lock ? locked.filter((item) => item !== i) : [...locked, i])}
              className="flex h-12 cursor-pointer items-center justify-center opacity-50 outline-none hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-inset aria-pressed:opacity-100"
            >
              {lock ? <LockSimpleIcon size={16} weight="fill" /> : <LockSimpleOpenIcon size={16} />}
            </button>
            <button
              type="button"
              aria-label={`复制 ${color}`}
              onClick={() => copy(color, i)}
              className="flex flex-1 cursor-pointer items-end justify-center pb-5 outline-none focus-visible:ring-2 focus-visible:ring-current focus-visible:ring-inset"
            >
              <span className="flex h-5 items-center font-glaze-mono text-xs font-medium [writing-mode:vertical-rl] sm:h-auto sm:[writing-mode:horizontal-tb]">
                {copied === i ? <CheckIcon size={16} weight="bold" aria-label="已复制" /> : color.replace('#', '')}
              </span>
            </button>
          </div>
        )
      })}
      <Button size="icon" aria-label="换一组" onClick={shuffle} className="absolute inset-0 m-auto">
        <ShuffleIcon size={18} />
      </Button>
    </Tile>
  )
}
