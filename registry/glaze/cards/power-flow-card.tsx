import * as React from 'react'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { BatteryChargingIcon, HouseIcon, LightningIcon, SunIcon } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface PowerFlowCardProps extends CardTileProps<'w' | 'l' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Solar output (kW) */
  solarKw: number
  /** Battery power (kW): positive is charging, negative is discharging */
  batteryKw: number
  /** Battery charge percentage; omit to hide it */
  batteryPct?: number
  /** Grid power (kW): positive is drawing, negative is exporting */
  gridKw: number
  /** Home load (kW) */
  homeKw: number
  /** Card background */
  tone?: TileTone
}

function FlowDot({
  from,
  to,
  kw,
  hue,
  reduced,
}: {
  from: [number, number]
  to: [number, number]
  kw: number
  hue: Hue
  reduced: boolean
}) {
  if (Math.abs(kw) < 0.05) return null
  const [x1, y1] = kw > 0 ? from : to
  const [x2, y2] = kw > 0 ? to : from
  const duration = Math.max(0.85, Math.min(2.2, 2.6 / Math.max(0.5, Math.abs(kw))))
  const color = HUE_PALETTES[hue][500]

  return (
    <g>
      <line
        x1={from[0]}
        y1={from[1]}
        x2={to[0]}
        y2={to[1]}
        stroke={alpha(color, 34)}
        strokeWidth={2}
        strokeLinecap="round"
      />
      {!reduced && (
        <motion.circle
          r={3.5}
          fill={color}
          initial={{ cx: x1, cy: y1, opacity: 0.25 }}
          animate={{ cx: [x1, x2], cy: [y1, y2], opacity: [0.25, 1, 0.25] }}
          transition={{ duration, repeat: Infinity, ease: 'linear' }}
        />
      )}
    </g>
  )
}

export function PowerFlowCard({
  title = '能源流向',
  solarKw,
  batteryKw,
  batteryPct,
  gridKw,
  homeKw,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: PowerFlowCardProps) {
  const reduced = Boolean(useReducedMotion())
  const theme = TILE_THEMES[tone]
  const gridRef = React.useRef<HTMLDivElement>(null)
  const [box, setBox] = React.useState({ w: 360, h: 124 })

  React.useEffect(() => {
    const el = gridRef.current
    if (!el || typeof ResizeObserver === 'undefined') return
    const update = () => {
      const rect = el.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        setBox({ w: Math.round(rect.width), h: Math.round(rect.height) })
      }
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const large = size === 'l'
  const colGap = 40
  const rowGap = large ? 72 : 20
  const cellW = Math.max(1, (box.w - colGap) / 2)
  const cellH = Math.max(1, (box.h - rowGap) / 2)
  const topY = cellH / 2
  const leftX = cellW / 2
  const rightX = box.w - cellW / 2

  const nodes = [
    {
      id: 'solar',
      label: '光伏',
      value: `${solarKw.toFixed(1)} kW`,
      hue: 'peach' as const,
      icon: <SunIcon size={16} weight="duotone" />,
    },
    {
      id: 'home',
      label: '家庭负载',
      value: `${homeKw.toFixed(1)} kW`,
      hue: 'periwinkle' as const,
      icon: <HouseIcon size={16} weight="duotone" />,
    },
    {
      id: 'battery',
      label: batteryPct === undefined ? '储能' : `储能 ${batteryPct}%`,
      value: `${batteryKw >= 0 ? '充' : '放'} ${Math.abs(batteryKw).toFixed(1)} kW`,
      hue: 'mint' as const,
      icon: <BatteryChargingIcon size={16} weight="duotone" />,
    },
    {
      id: 'grid',
      label: gridKw >= 0 ? '电网取电' : '余电上网',
      value: `${Math.abs(gridKw).toFixed(1)} kW`,
      hue: 'sky' as const,
      icon: <LightningIcon size={16} weight="duotone" />,
    },
  ]

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', large && '@container', className)} data-slot="power-flow-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-glaze-display text-base font-semibold" style={{ color: theme.ink }}>
          {title}
        </span>
        <span className="text-xs font-medium tabular-nums" style={{ color: theme.soft }}>
          自给率 {Math.min(100, Math.round((solarKw / Math.max(homeKw, 0.1)) * 100))}%
        </span>
      </div>

      <div ref={gridRef} className={cn('relative grid grid-cols-2 gap-x-10', large ? 'flex-1 auto-rows-fr gap-y-18' : 'gap-y-5')}>
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${box.w} ${box.h}`}
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {/* Solar → home load */}
          <FlowDot from={[cellW, topY]} to={[box.w - cellW, topY]} kw={solarKw} hue="peach" reduced={reduced} />
          {/* Solar ↔ battery */}
          <FlowDot from={[leftX, cellH]} to={[leftX, box.h - cellH]} kw={batteryKw} hue="mint" reduced={reduced} />
          {/* Grid ↔ home load */}
          <FlowDot from={[rightX, box.h - cellH]} to={[rightX, cellH]} kw={gridKw} hue="sky" reduced={reduced} />
          {/* Battery discharge → home load */}
          <FlowDot
            from={[cellW, box.h - cellH]}
            to={[box.w - cellW, cellH]}
            kw={batteryKw < 0 ? -batteryKw : 0}
            hue="mint"
            reduced={reduced}
          />
        </svg>

        {nodes.map((node) => {
          const p = HUE_PALETTES[node.hue]
          return (
            <div
              key={node.id}
              className={cn(
                'relative z-10 flex items-center',
                large
                  ? 'flex-col items-start justify-center gap-2 rounded-inner p-3 @sm:flex-row @sm:items-center @sm:justify-start @sm:gap-4 @sm:px-5 @sm:py-4'
                  : 'gap-2.5 rounded-control px-3 py-2',
              )}
              style={{
                backgroundColor: theme.dark ? alpha(theme.ink, 10) : p[50],
              }}
            >
              <span
                className={cn(
                  'inline-flex shrink-0 items-center justify-center rounded-icon',
                  large ? 'size-12 [&_svg]:size-6' : 'size-8',
                )}
                style={{ backgroundColor: p[100], color: p[700] }}
              >
                {node.icon}
              </span>
              <div className="max-w-full min-w-0">
                <div className={cn('truncate font-medium', large ? 'text-sm' : 'text-2xs')} style={{ color: theme.soft }}>
                  {node.label}
                </div>
                <div
                  className={cn('truncate font-semibold tabular-nums', large ? 'text-base @sm:text-2xl' : 'text-sm')}
                  style={{ color: theme.ink }}
                >
                  {node.value}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Tile>
  )
}
