import * as React from 'react'
import { CaretDownIcon, CaretLeftIcon, CaretRightIcon, CaretUpIcon, HouseIcon, MinusIcon, PlusIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface CameraFeedCardProps extends Omit<CardTileProps<'w' | 't' | 'l'>, 'tone'> {
  /** Camera name */
  name: string
  /** Current picture */
  picture: string
  /** Clock burned into the picture */
  timestamp: string
  /** Called with the new view after every move */
  onViewChange?: (view: CameraView) => void
}

export interface CameraView {
  /** Left and right, -100 to 100 */
  pan: number
  /** Up and down, -100 to 100 */
  tilt: number
  /** 1 to 4 */
  zoom: number
}

const HOME: CameraView = { pan: 0, tilt: 0, zoom: 1.4 }
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))

const PAD = [
  { label: '向上', x: 0, y: -1, icon: CaretUpIcon, className: 'top-0 left-1/2 -translate-x-1/2' },
  { label: '向右', x: 1, y: 0, icon: CaretRightIcon, className: 'top-1/2 right-0 -translate-y-1/2' },
  { label: '向下', x: 0, y: 1, icon: CaretDownIcon, className: 'bottom-0 left-1/2 -translate-x-1/2' },
  { label: '向左', x: -1, y: 0, icon: CaretLeftIcon, className: 'top-1/2 left-0 -translate-y-1/2' },
]

/** Live view with a pan and tilt pad over the picture. */
export function CameraFeedCard({ name, picture, timestamp, onViewChange, size = 'l', className, ...props }: CameraFeedCardProps) {
  const [view, setView] = React.useState(HOME)

  const move = (next: CameraView) => {
    const limited = { pan: clamp(next.pan, -100, 100), tilt: clamp(next.tilt, -100, 100), zoom: clamp(next.zoom, 1.2, 4) }
    setView(limited)
    onViewChange?.(limited)
  }
  // How far the enlarged picture can slide before its edge shows, in percent
  const room = (view.zoom - 1) * 50

  const wide = size === 'w'

  return (
    <Tile size={size} tone="ink" data-slot="camera-feed-card" className={cn('@container border-0 p-5', className)} {...props}>
      <img
        src={picture}
        alt={name}
        className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translate(${(-view.pan / 100) * room}%, ${(-view.tilt / 100) * room}%) scale(${view.zoom})` }}
      />
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-4 size-[calc(100%-2rem)]" fill="none" stroke="var(--glaze-n0)" strokeWidth="2">
        <path d="M0 8V0H8M92 0H100V8M100 92V100H92M8 100H0V92" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={cn('relative flex flex-wrap items-center justify-between gap-1 @sm:gap-3', wide ? 'p-1' : 'p-2')}>
        <span className="flex min-w-0 items-center gap-2 rounded-full bg-glaze-ink/70 px-2.5 py-1.5 text-sm font-medium @sm:px-3">
          <StatusDot status="error" />
          <span className="truncate">{name}</span>
        </span>
        <span className="shrink-0 rounded-full bg-glaze-ink/70 px-2 py-1.5 font-glaze-mono text-xs whitespace-nowrap @sm:px-3"><bdi>{timestamp}</bdi></span>
      </div>
      <div className={cn('relative flex items-end justify-between', wide ? 'p-1' : 'p-2')}>
        <div className={cn('flex rounded-full bg-glaze-ink/70 p-1', wide ? 'flex-row-reverse items-center' : 'flex-col')}>
          <Button size="icon" variant="ghost" aria-label="放大" disabled={view.zoom >= 4} className="text-glaze-n0 hover:bg-glaze-n0/20 hover:text-glaze-n0" onClick={() => move({ ...view, zoom: view.zoom + 0.4 })}>
            <PlusIcon size={18} weight="bold" />
          </Button>
          <span className="py-0.5 text-center text-2xs tabular-nums">{view.zoom.toFixed(1)}×</span>
          <Button size="icon" variant="ghost" aria-label="缩小" disabled={view.zoom <= 1.2} className="text-glaze-n0 hover:bg-glaze-n0/20 hover:text-glaze-n0" onClick={() => move({ ...view, zoom: view.zoom - 0.4 })}>
            <MinusIcon size={18} weight="bold" />
          </Button>
        </div>
        <div role="group" aria-label="云台" className={cn('relative rounded-full bg-glaze-ink/70', wide ? 'size-26' : 'size-36')}>
          {PAD.map(({ label, x, y, icon: Icon, className: position }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => move({ ...view, pan: view.pan + x * 20, tilt: view.tilt + y * 20 })}
              className={cn('absolute flex cursor-pointer items-center justify-center rounded-full outline-none hover:bg-glaze-n0/20 focus-visible:ring-2 focus-visible:ring-glaze-n0 active:bg-glaze-n0/35', wide ? 'size-9' : 'size-12', position)}
            >
              <Icon size={18} weight="bold" />
            </button>
          ))}
          <button
            type="button"
            aria-label="回到初始位置"
            onClick={() => move(HOME)}
            className={cn(
              'absolute inset-0 m-auto flex cursor-pointer items-center justify-center rounded-full bg-glaze-n0 text-glaze-n900 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
              wide ? 'size-8' : 'size-12',
            )}
          >
            <HouseIcon size={18} weight="fill" />
          </button>
        </div>
      </div>
    </Tile>
  )
}
