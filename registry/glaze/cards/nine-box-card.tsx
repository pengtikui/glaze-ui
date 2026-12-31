import * as React from 'react'
import { DragDropProvider, PointerSensor, useDraggable, useDroppable } from '@dnd-kit/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface NineBoxCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading of the card */
  title: string
  /** People and the box each one is in */
  people: NineBoxPerson[]
  /** Box names from the top left to the bottom right */
  boxes?: readonly string[]
  /** Called with the new list when someone is moved */
  onPeopleChange?: (people: NineBoxPerson[]) => void
}

export type NineBoxLevel = 0 | 1 | 2

export interface NineBoxPerson {
  id: string
  name: string
  initials: string
  hue?: Hue
  /** 0 below expectations, 2 above */
  performance: NineBoxLevel
  /** 0 low, 2 high */
  potential: NineBoxLevel
}

const BOXES = ['待观察', '潜力股', '明星', '需改进', '骨干', '高绩效', '调整', '稳定', '专家'] as const
const clampLevel = (value: number) => Math.min(2, Math.max(0, value)) as NineBoxLevel

function Box({ index, className, ...props }: React.ComponentProps<'div'> & { index: number }) {
  const { ref, isDropTarget } = useDroppable({ id: String(index) })
  return <div ref={ref} className={cn('flex min-w-0 flex-col gap-1.5 rounded-control p-2', isDropTarget && 'ring-2 ring-glaze-accent-500', className)} {...props} />
}

function Person({ person, selected, ...props }: React.ComponentProps<'button'> & { person: NineBoxPerson; selected: boolean }) {
  // The arrow keys move a person one box at a time, so the keyboard sensor is left out
  const { ref } = useDraggable({ id: person.id, sensors: [PointerSensor] })
  return (
    <button
      ref={ref}
      type="button"
      className={cn('glaze-focus glaze-hit-area cursor-grab touch-none rounded-full [--glaze-hit-size:32px] active:cursor-grabbing', selected && 'ring-2 ring-(--tile-ink)')}
      {...props}
    >
      <Avatar hue={person.hue} size="sm" className="pointer-events-none">
        <AvatarFallback>{person.initials}</AvatarFallback>
      </Avatar>
    </button>
  )
}

/** Drag a person to another box, or focus them and use the arrow keys. */
export function NineBoxCard({
  title,
  people: initial,
  boxes = BOXES,
  onPeopleChange,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: NineBoxCardProps) {
  const theme = TILE_THEMES[tone]
  const [people, setPeople] = React.useState(initial)
  const [selected, setSelected] = React.useState<string | null>(null)
  // Moving a person re-creates their button in another box, so focus is put back after a key press
  const refocus = React.useRef<string | null>(null)
  const current = people.find((p) => p.id === selected)

  const move = (id: string, performance: number, potential: number) => {
    const person = people.find((p) => p.id === id)
    const to = { performance: clampLevel(performance), potential: clampLevel(potential) }
    if (!person || (person.performance === to.performance && person.potential === to.potential)) return
    const next = people.map((p) => (p.id === id ? { ...p, ...to } : p))
    setPeople(next)
    onPeopleChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} data-slot="nine-box-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="truncate text-lg font-semibold">{title}</span>
        <span className="truncate text-sm text-(--tile-soft)" aria-live="polite">
          {current ? `${current.name} · ${boxes[(2 - current.potential) * 3 + current.performance]}` : `${people.length} 人`}
        </span>
      </div>

      <DragDropProvider
        onDragStart={({ operation }) => setSelected(String(operation.source?.id))}
        onDragEnd={({ canceled, operation: { source, target } }) => {
          if (canceled || !source || !target) return
          const i = Number(target.id)
          move(String(source.id), i % 3, 2 - Math.floor(i / 3))
        }}
      >
        <div dir="ltr" className="grid flex-1 grid-cols-[1.25rem_1fr] grid-rows-[1fr_auto] gap-1.5">
          <span className="rotate-180 text-center text-xs text-(--tile-soft) [text-orientation:sideways] [writing-mode:vertical-rl]">潜力 →</span>
          <div className="grid grid-cols-3 grid-rows-[repeat(3,minmax(6rem,1fr))] gap-1.5">
            {boxes.map((label, i) => {
              const potential = 2 - Math.floor(i / 3)
              const performance = i % 3
              const members = people.filter((p) => p.potential === potential && p.performance === performance)
              return (
                <Box key={label} index={i} style={{ backgroundColor: `color-mix(in srgb, ${theme.accent} ${6 + (potential + performance) * 8}%, ${theme.bg})` }}>
                  <span className="truncate text-xs">{label}</span>
                  <div className="flex flex-wrap gap-1">
                    {members.map((p) => (
                      <Person
                        key={p.id}
                        person={p}
                        aria-label={`${p.name}，${label}`}
                        selected={selected === p.id}
                        autoFocus={refocus.current === p.id}
                        onFocus={() => {
                          refocus.current = null
                          setSelected(p.id)
                        }}
                        onKeyDown={(event) => {
                          const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[event.key]
                          if (!step) return
                          event.preventDefault()
                          refocus.current = p.id
                          move(p.id, p.performance + step[0], p.potential + step[1])
                        }}
                      />
                    ))}
                  </div>
                </Box>
              )
            })}
          </div>
          <span />
          <span className="text-center text-xs text-(--tile-soft)">绩效 →</span>
        </div>
      </DragDropProvider>
    </Tile>
  )
}
