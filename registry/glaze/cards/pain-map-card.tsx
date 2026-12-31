import * as React from 'react'
import { cn } from 'cn'
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES } from '@/lib/tokens'

export type PainLevel = 0 | 1 | 2 | 3

export interface PainArea {
  /** `front-` or `back-` and the body part, such as `back-waist` */
  id: string
  /** Name of the body part */
  label: string
  /** 1 mild, 2 moderate, 3 severe */
  level: PainLevel
}

export interface PainMapCardProps extends CardTileProps<'t' | 'l'> {
  /** Question above the figure */
  title?: string
  /** Pain levels marked at first, by area id such as `back-waist` */
  defaultLevels?: Record<string, PainLevel>
  /** Side shown at first */
  defaultSide?: 'front' | 'back'
  /** Called with every marked area when one changes */
  onAreasChange?: (areas: PainArea[]) => void
}

interface BodyPart {
  id: string
  front: string
  back: string
  /** x, y, width, height and corner radius */
  shape: [number, number, number, number, number]
}

/** Seen from the front the right side of the body is on the left, seen from the back it is not. */
const pair = (id: string, name: string, [x, y, w, h, r]: BodyPart['shape']): BodyPart[] => [
  { id: `${id}-a`, front: `右${name}`, back: `左${name}`, shape: [x, y, w, h, r] },
  { id: `${id}-b`, front: `左${name}`, back: `右${name}`, shape: [160 - x - w, y, w, h, r] },
]

const PARTS: BodyPart[] = [
  { id: 'head', front: '头部', back: '后脑', shape: [61, 4, 38, 46, 19] },
  { id: 'neck', front: '颈前', back: '后颈', shape: [71, 53, 18, 12, 6] },
  { id: 'chest', front: '胸部', back: '上背', shape: [55, 68, 50, 42, 12] },
  { id: 'waist', front: '腹部', back: '腰部', shape: [57, 113, 46, 36, 10] },
  { id: 'hip', front: '髋部', back: '臀部', shape: [55, 152, 50, 26, 12] },
  ...pair('shoulder', '肩', [30, 68, 22, 24, 11]),
  ...pair('arm', '上臂', [28, 95, 18, 42, 9]),
  ...pair('forearm', '前臂', [24, 140, 16, 44, 8]),
  ...pair('hand', '手', [22, 187, 15, 22, 7.5]),
  ...pair('thigh', '大腿', [56, 181, 22, 58, 11]),
  ...pair('knee', '膝', [58, 242, 19, 19, 9.5]),
  ...pair('calf', '小腿', [59, 264, 17, 50, 8.5]),
  ...pair('foot', '脚', [54, 317, 22, 13, 6.5]),
]

const LEVELS = ['不痛', '轻', '中', '重'] as const

/** Tap where it hurts, then say how much. */
export function PainMapCard({
  title = '哪里痛？',
  defaultLevels = {},
  defaultSide = 'front',
  onAreasChange,
  size = 't',
  tone = 'periwinkle',
  className,
  ...props
}: PainMapCardProps) {
  const theme = TILE_THEMES[tone]
  const [side, setSide] = React.useState(defaultSide)
  const [levels, setLevels] = React.useState(defaultLevels)
  const [selected, setSelected] = React.useState<string | null>(() => {
    const levelOf = (p: BodyPart) => defaultLevels[`${defaultSide}-${p.id}`] ?? 0
    const worst = PARTS.reduce((a, b) => (levelOf(b) > levelOf(a) ? b : a))
    return levelOf(worst) > 0 ? worst.id : null
  })
  const part = PARTS.find((p) => p.id === selected)
  const fill = [theme.track, HUE_PALETTES.coral[300], HUE_PALETTES.coral[500], HUE_PALETTES.coral[700]]

  const marked = (['front', 'back'] as const).flatMap((s) =>
    PARTS.flatMap((p) => {
      const level = levels[`${s}-${p.id}`]
      return level ? [{ id: p.id, side: s, label: p[s], level }] : []
    }),
  )

  const setLevel = (id: string, level: PainLevel) => {
    const next = { ...levels, [`${side}-${id}`]: level }
    setLevels(next)
    onAreasChange?.(
      (['front', 'back'] as const).flatMap((s) =>
        PARTS.flatMap((p) => {
          const marked = next[`${s}-${p.id}`]
          return marked ? [{ id: `${s}-${p.id}`, label: p[s], level: marked }] : []
        }),
      ),
    )
  }

  const pick = (id: string) => {
    setSelected(id)
    if (!levels[`${side}-${id}`]) setLevel(id, 1)
  }

  return (
    <Tile size={size} tone={tone} data-slot="pain-map-card" className={cn('@container', className)} {...props}>
      <div className={cn('flex flex-1 flex-col gap-4', size === 'l' && '@sm:grid @sm:grid-cols-[auto_minmax(0,1fr)] @sm:grid-rows-[auto_1fr_auto] @sm:gap-x-10')}>
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-base font-semibold">{title}</span>
          <SegmentedControl
            size="sm"
            className="shrink-0"
            dark={theme.dark}
            aria-label="身体方向"
            options={[
              { value: 'front', label: '正面' },
              { value: 'back', label: '背面' },
            ]}
            value={side}
            onValueChange={(next) => {
              setSide(next)
              setSelected(null)
            }}
          />
        </div>

        <svg
          viewBox="16 0 128 334"
          className={cn('mx-auto min-h-0 w-full max-w-40 flex-1', size === 'l' && '@sm:col-start-1 @sm:row-span-3 @sm:row-start-1 @sm:h-91 @sm:w-auto')}
        >
          {PARTS.map((p) => {
            const [x, y, w, h, r] = p.shape
            const level = levels[`${side}-${p.id}`] ?? 0
            return (
              <rect
                key={p.id}
                role="button"
                tabIndex={0}
                aria-label={`${p[side]}，${LEVELS[level]}`}
                aria-pressed={p.id === selected}
                x={x}
                y={y}
                width={w}
                height={h}
                rx={r}
                fill={fill[level]}
                stroke={p.id === selected ? theme.ink : 'transparent'}
                strokeWidth={2.5}
                onClick={() => pick(p.id)}
                onKeyDown={(event) => {
                  if (event.key !== 'Enter' && event.key !== ' ') return
                  event.preventDefault()
                  pick(p.id)
                }}
                className="cursor-pointer outline-none transition-[fill] hover:brightness-95 focus-visible:stroke-glaze-accent-500"
              />
            )
          })}
        </svg>

        {/* The large card also lists what is marked on both sides */}
        {size === 'l' && (
          <ul className="m-0 flex list-none flex-col gap-1 p-0 @max-sm:hidden">
            {marked.map((area) => (
              <li key={`${area.side}-${area.id}`}>
                <button
                  type="button"
                  aria-current={(area.side === side && area.id === selected) || undefined}
                  onClick={() => {
                    setSide(area.side)
                    setSelected(area.id)
                  }}
                  className="glaze-focus glaze-hit-area -mx-3 flex h-9 w-[calc(100%+--spacing(6))] cursor-pointer items-center gap-2.5 rounded-control px-3 text-sm [--glaze-hit-size:36px] hover:bg-(--tile-track)/50 aria-[current]:bg-(--tile-track)/70"
                >
                  <span aria-hidden className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: fill[area.level] }} />
                  <span className="min-w-0 flex-1 truncate text-start font-medium">{area.label}</span>
                  <span className="text-(--tile-soft)">{LEVELS[area.level]}</span>
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium" aria-live="polite">
            {part ? part[side] : '点选痛的部位'}
          </span>
          <SegmentedControl
            aria-label="疼痛程度"
            className="w-full flex-nowrap"
            dark={theme.dark}
            value={part ? String(levels[`${side}-${part.id}`] ?? 0) : ''}
            onValueChange={(level) => part && setLevel(part.id, Number(level) as PainLevel)}
          >
            {LEVELS.map((label, i) => (
              <SegmentedControlItem key={label} value={String(i)} disabled={!part} className="px-1.5 data-disabled:cursor-default data-disabled:opacity-50">
                {i > 0 && <span aria-hidden className="size-2.5 rounded-full" style={{ backgroundColor: fill[i] }} />}
                {label}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>
      </div>
    </Tile>
  )
}
