import * as React from 'react'
import { CheckIcon, MinusIcon, PlusIcon, TimerIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { ProgressRing } from '@/components/ui/progress'
import { Tile } from '@/components/ui/tile'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export type LifeWorkoutSessionBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export interface LifeWorkoutSessionBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Workout name */
  title?: string
  /** Exercises and their sets; pass it together with onExercisesChange to control the list */
  exercises?: WorkoutExercise[]
  /** Exercises the session starts with when it manages the list itself */
  defaultExercises?: WorkoutExercise[]
  /** Called with the next exercises when a set is checked off, edited or added */
  onExercisesChange?: (exercises: WorkoutExercise[], eventDetails: LifeWorkoutSessionBlockChangeEventDetails) => void
  /** Rest after each set, in seconds */
  restSeconds?: number
  /** Called with the exercise id, set index and new state when a set is checked or unchecked */
  onSetToggle?: (exerciseId: string, setIndex: number, done: boolean) => void
  /** Called with the lifted volume in kg when the workout ends */
  onFinish?: (volume: number) => void
}

export interface WorkoutExercise {
  id: string
  name: string
  /** Muscle group */
  target: string
  /** Planned sets, in the order they are done */
  sets: WorkoutSet[]
}

export interface WorkoutSet {
  reps: number
  /** Weight in kg */
  weight: number
  /** Whether the set is checked off */
  done?: boolean
}

const DEFAULT_EXERCISES: WorkoutExercise[] = [
  {
    id: 'squat',
    name: '杠铃深蹲',
    target: '腿部',
    sets: [
      { reps: 8, weight: 60, done: true },
      { reps: 8, weight: 70, done: true },
      { reps: 6, weight: 80 },
      { reps: 6, weight: 80 },
    ],
  },
  {
    id: 'deadlift',
    name: '罗马尼亚硬拉',
    target: '腿后侧',
    sets: [
      { reps: 10, weight: 50 },
      { reps: 10, weight: 55 },
      { reps: 8, weight: 60 },
    ],
  },
  {
    id: 'lunge',
    name: '哑铃弓步',
    target: '臀腿',
    sets: [
      { reps: 12, weight: 16 },
      { reps: 12, weight: 16 },
      { reps: 12, weight: 16 },
    ],
  },
]

export function LifeWorkoutSessionBlock({
  title = '腿部训练',
  exercises: exercisesProp,
  defaultExercises = DEFAULT_EXERCISES,
  onExercisesChange,
  restSeconds = 90,
  onSetToggle,
  onFinish,
  className,
  ...props
}: LifeWorkoutSessionBlockProps) {
  const [items, setItems] = useControllableState<WorkoutExercise[], LifeWorkoutSessionBlockChangeEventDetails>(
    exercisesProp,
    defaultExercises,
    onExercisesChange,
  )
  const [activeId, setActiveId] = React.useState(items[0]?.id)
  const [rest, setRest] = React.useState(0)

  React.useEffect(() => {
    if (rest <= 0) return
    const timer = window.setTimeout(() => setRest(rest - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [rest])

  const active = items.find((item) => item.id === activeId) ?? items[0]!
  const sets = items.flatMap((item) => item.sets)
  const doneSets = sets.filter((set) => set.done)
  const volume = doneSets.reduce((sum, set) => sum + set.reps * set.weight, 0)

  const updateSet = (index: number, patch: Partial<WorkoutSet>, event: React.SyntheticEvent) =>
    setItems(
      items.map((item) =>
        item.id === active.id
          ? { ...item, sets: item.sets.map((set, i) => (i === index ? { ...set, ...patch } : set)) }
          : item,
      ),
      createChangeEventDetails('item-press', event),
    )

  const toggleSet = (index: number, event: React.SyntheticEvent) => {
    const done = !active.sets[index]!.done
    if (!updateSet(index, { done }, event)) return
    setRest(done ? restSeconds : 0)
    onSetToggle?.(active.id, index, done)
  }

  const adjuster = (
    label: string,
    value: number,
    unit: string,
    onChange: (value: number, event: React.SyntheticEvent) => void,
    step: number,
  ) => (
    <span className="flex items-center justify-center sm:gap-1">
      <Button size="icon" variant="ghost" className="size-7 sm:size-8" aria-label={`减少${label}`} onClick={(event) => onChange(Math.max(0, value - step), event)}>
        <MinusIcon size={14} />
      </Button>
      <span className="text-center sm:min-w-12 text-base font-semibold whitespace-nowrap tabular-nums">
        {value} <span className="text-sm font-normal text-glaze-n600">{unit}</span>
      </span>
      <Button size="icon" variant="ghost" className="size-7 sm:size-8" aria-label={`增加${label}`} onClick={(event) => onChange(value + step, event)}>
        <PlusIcon size={14} />
      </Button>
    </span>
  )

  return (
    <section
      data-slot="life-workout-session-block"
      className={cn('grid grid-cols-1 gap-4 lg:grid-cols-3', className)}
      {...props}
    >
      <Tile className="min-w-0 justify-start gap-4 p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="flex flex-col">
            <h2 className="m-0 text-lg font-semibold">{title}</h2>
            <span className="text-sm text-glaze-n600 tabular-nums">
              {doneSets.length}/{sets.length} 组 · {volume.toLocaleString('en-US')} kg
            </span>
          </span>
          <Button size="sm" variant="secondary" onClick={() => onFinish?.(volume)}>
            结束
          </Button>
        </div>
        <div className="flex flex-col gap-2">
          {items.map((item) => {
            const done = item.sets.filter((set) => set.done).length
            const complete = done === item.sets.length
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === active.id}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-item p-3 text-start outline-none hover:bg-glaze-n25 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                  item.id === active.id && 'bg-glaze-n25',
                )}
              >
                <ProgressRing
                  value={(done / item.sets.length) * 100}
                  size={40}
                  strokeWidth={4}
                  hue={complete ? 'mint' : undefined}
                  aria-label={item.name}
                >
                  {complete ? (
                    <CheckIcon size={16} weight="bold" className="text-glaze-mint-700" />
                  ) : (
                    <span className="text-xs font-medium tabular-nums">{done}</span>
                  )}
                </ProgressRing>
                <span className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-base font-semibold">{item.name}</span>
                  <span className="text-sm text-glaze-n600">
                    {item.target} · {item.sets.length} 组
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </Tile>

      <Tile className="min-w-0 justify-start gap-4 p-4 sm:p-6 lg:col-span-2">
        <div className="flex h-10 items-center justify-between gap-3">
          <span className="text-lg font-semibold">{active.name}</span>
          {rest > 0 && (
            <span className="flex items-center gap-2 text-sm">
              <TimerIcon size={18} className="text-glaze-accent-700" aria-hidden />
              休息{' '}
              <span className="text-lg font-semibold tabular-nums">
                {Math.floor(rest / 60)}:{String(rest % 60).padStart(2, '0')}
              </span>
              <Button size="sm" variant="secondary" onClick={() => setRest(0)}>
                跳过
              </Button>
            </span>
          )}
        </div>
        <ul className="m-0 flex list-none flex-col gap-2 p-0">
          {active.sets.map((set, index) => (
            <li
              key={index}
              className={cn(
                'grid grid-cols-[1rem_1fr_1fr_auto] items-center gap-1 rounded-item bg-glaze-n25 p-2 ps-3 sm:gap-2 sm:ps-4 transition-colors',
                set.done && 'bg-glaze-mint-100',
              )}
            >
              <span className="text-sm text-glaze-n600 tabular-nums">{index + 1}</span>
              {adjuster('重量', set.weight, 'kg', (weight, event) => updateSet(index, { weight }, event), 2.5)}
              {adjuster('次数', set.reps, '次', (reps, event) => updateSet(index, { reps }, event), 1)}
              <Button
                size="icon"
                variant={set.done ? 'soft' : 'secondary'}
                hue="mint"
                aria-label={`第 ${index + 1} 组完成`}
                aria-pressed={Boolean(set.done)}
                onClick={(event) => toggleSet(index, event)}
              >
                <CheckIcon size={18} weight="bold" />
              </Button>
            </li>
          ))}
        </ul>
        <Button
          variant="secondary"
          size="sm"
          className="self-start"
          onClick={(event) =>
            setItems(
              items.map((item) =>
                item.id === active.id
                  ? { ...item, sets: [...item.sets, { ...(item.sets.at(-1) ?? { reps: 8, weight: 20 }), done: false }] }
                  : item,
              ),
              createChangeEventDetails('item-press', event),
            )
          }
        >
          <PlusIcon size={14} />
          加一组
        </Button>
      </Tile>
    </section>
  )
}
