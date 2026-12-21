import * as React from 'react'
import { DragDropProvider, DragOverlay, useDraggable, useDroppable } from '@dnd-kit/react'
import { Broom, MagicWand, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Hue } from '@/lib/tokens'

export interface ScheduleMember {
  /** Unique member ID */
  id: string
  /** Member name */
  name: string
  /** Avatar initials */
  initials: string
  /** Job title or role */
  role: string
  /** Avatar hue */
  hue: Hue
}

export interface ScheduleShift {
  /** Shift ID */
  id: string
  /** Shift name */
  label: string
  /** Shift hours */
  time: string
}

/** Member ID lists keyed by slot ID (`<day index>-<shift ID>`) */
export type ScheduleAssignments = Record<string, string[]>

export interface ScheduleAssignBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle */
  subtitle?: string
  /** Members available for scheduling */
  members?: ScheduleMember[]
  /** Date column headers */
  days?: string[]
  /** Daily shift definitions */
  shifts?: ScheduleShift[]
  /** Initial assignments */
  defaultAssignments?: ScheduleAssignments
  /** Maximum members per shift */
  slotCapacity?: number
  /** Called when the schedule changes */
  onAssignmentsChange?: (assignments: ScheduleAssignments) => void
}

interface DragData {
  memberId: string
  /** Slot the chip was picked up from; `null` when it comes from the member pool. */
  from: string | null
}

const POOL_ID = 'pool'

const DEFAULT_MEMBERS: ScheduleMember[] = [
  { id: 'm1', name: '周明哲', initials: '周', role: 'SRE', hue: 'sky' },
  { id: 'm2', name: '林知夏', initials: '林', role: '后端', hue: 'periwinkle' },
  { id: 'm3', name: '许清禾', initials: '许', role: '客服', hue: 'mint' },
  { id: 'm4', name: '陈一帆', initials: '陈', role: 'SRE', hue: 'peach' },
  { id: 'm5', name: '陆思远', initials: '陆', role: '后端', hue: 'lilac' },
]

const DEFAULT_DAYS = ['周一', '周二', '周三', '周四', '周五']

const DEFAULT_SHIFTS: ScheduleShift[] = [
  { id: 'day', label: '早班', time: '08:00–16:00' },
  { id: 'night', label: '晚班', time: '16:00–24:00' },
]

const DEFAULT_ASSIGNMENTS: ScheduleAssignments = {
  '0-day': ['m1', 'm3'],
  '0-night': ['m2'],
  '1-day': ['m4'],
  '2-night': ['m5', 'm1'],
  '3-day': ['m2'],
}

function MemberChip({
  member,
  compact = false,
  floating = false,
  trailing,
}: {
  member: ScheduleMember
  compact?: boolean
  floating?: boolean
  trailing?: React.ReactNode
}) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-full bg-glaze-n0 select-none',
        compact ? 'py-1 pr-2 pl-1' : 'py-1.5 pr-3 pl-1.5',
        floating && 'shadow-glaze-overlay ring-2 ring-glaze-periwinkle-300',
      )}
    >
      <Avatar hue={member.hue} size="xs"><AvatarFallback>{member.initials}</AvatarFallback></Avatar>
      <span className="min-w-0 flex-1 truncate text-[14px] leading-[20px] font-semibold text-glaze-n900">{member.name}</span>
      {trailing}
    </div>
  )
}

function PoolMember({ member, count }: { member: ScheduleMember; count: number }) {
  const { ref, isDragSource } = useDraggable<DragData>({
    id: `${POOL_ID}:${member.id}`,
    data: { memberId: member.id, from: null },
  })

  return (
    <div
      ref={ref}
      className={cn(
        'cursor-grab touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 active:cursor-grabbing',
        isDragSource && 'opacity-50',
      )}
    >
      <MemberChip
        member={member}
        trailing={
          <span className="shrink-0 font-glaze-mono text-[12px] leading-[16px] font-semibold text-glaze-n600">
            {member.role} · {count} 班
          </span>
        }
      />
    </div>
  )
}

function AssignedMember({
  member,
  slotId,
  onRemove,
}: {
  member: ScheduleMember
  slotId: string
  onRemove: () => void
}) {
  const { ref, isDragSource } = useDraggable<DragData>({
    id: `${slotId}:${member.id}`,
    data: { memberId: member.id, from: slotId },
  })

  return (
    <div
      ref={ref}
      className={cn(
        'cursor-grab touch-none rounded-full outline-none focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 active:cursor-grabbing',
        isDragSource && 'opacity-40',
      )}
    >
      <MemberChip
        member={member}
        compact
        trailing={
          <button
            type="button"
            aria-label={`移除 ${member.name}`}
            onClick={onRemove}
            className="inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 outline-none hover:bg-glaze-n50 hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500"
          >
            <X size={14} weight="bold" />
          </button>
        }
      />
    </div>
  )
}

function SlotCell({
  slotId,
  label,
  full,
  children,
}: {
  slotId: string
  label: string
  full: boolean
  children: React.ReactNode
}) {
  const { ref, isDropTarget } = useDroppable({ id: slotId })

  return (
    <div
      ref={ref}
      role="group"
      aria-label={label}
      className={cn(
        'flex min-h-[92px] flex-col gap-1.5 rounded-control bg-glaze-n25 p-2 transition-colors duration-150',
        isDropTarget && !full && 'bg-glaze-periwinkle-100 ring-2 ring-glaze-periwinkle-300',
        isDropTarget && full && 'bg-glaze-peach-100 ring-2 ring-glaze-peach-300',
      )}
    >
      {children}
    </div>
  )
}

function MemberPool({ children }: { children: React.ReactNode }) {
  const { ref, isDropTarget } = useDroppable({ id: POOL_ID })

  return (
    <div
      ref={ref}
      className={cn(
        'flex flex-col gap-2 rounded-inner bg-glaze-n25 p-3 transition-colors duration-150',
        isDropTarget && 'bg-glaze-coral-50 ring-2 ring-glaze-coral-300',
      )}
    >
      {children}
    </div>
  )
}

export function ScheduleAssignBlock({
  title = '值班表',
  subtitle,
  members = DEFAULT_MEMBERS,
  days = DEFAULT_DAYS,
  shifts = DEFAULT_SHIFTS,
  defaultAssignments = DEFAULT_ASSIGNMENTS,
  slotCapacity = 2,
  onAssignmentsChange,
  className,
  ...props
}: ScheduleAssignBlockProps) {
  const toast = useToast()
  const [assignments, setAssignments] = React.useState<ScheduleAssignments>(defaultAssignments)
  const memberMap = React.useMemo(() => new Map(members.map((m) => [m.id, m])), [members])

  const slotIds = days.flatMap((_, dayIndex) => shifts.map((shift) => `${dayIndex}-${shift.id}`))
  const staffed = slotIds.filter((id) => (assignments[id]?.length ?? 0) > 0).length
  const countOf = (memberId: string) =>
    Object.values(assignments).filter((ids) => ids.includes(memberId)).length

  const commit = (next: ScheduleAssignments) => {
    setAssignments(next)
    onAssignmentsChange?.(next)
  }

  const remove = (slotId: string, memberId: string) =>
    commit({ ...assignments, [slotId]: (assignments[slotId] ?? []).filter((id) => id !== memberId) })

  const autoFill = () => {
    const next: ScheduleAssignments = {}
    slotIds.forEach((slotId, idx) => {
      next[slotId] = [members[idx % members.length].id]
    })
    commit(next)
    toast({ title: '已自动排班', status: 'info' })
  }

  return (
    <section
      data-slot="schedule-assign-block"
      className={cn('w-full', className)}
      {...props}
    >
      <Tile tone="white" size="f" className="justify-start gap-4 p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-glaze-display text-[22px] leading-[28px] font-semibold text-glaze-sky-900">{title}</span>
          {subtitle && <span className="text-[14px] leading-[20px] text-glaze-n600">{subtitle}</span>}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill status={staffed === slotIds.length ? 'normal' : 'warning'}>{`已排 ${staffed}/${slotIds.length} 个班次`}</StatusPill>
          <Button size="sm" variant="secondary" onClick={autoFill}>
            <MagicWand size={14} weight="bold" />
            <span>自动排班</span>
          </Button>
          <Button size="sm" variant="secondary" onClick={() => commit({})}>
            <Broom size={14} weight="bold" />
            <span>清空</span>
          </Button>
        </div>
      </div>

      <DragDropProvider<DragData>
        onDragEnd={(event) => {
          const { source, target } = event.operation
          if (event.canceled || !source || !target) return
          const { memberId, from } = source.data
          const to = String(target.id)

          if (to === POOL_ID) {
            if (from) remove(from, memberId)
            return
          }
          if (to === from) return

          const current = assignments[to] ?? []
          const member = memberMap.get(memberId)
          if (current.includes(memberId)) {
            toast({ title: `${member?.name ?? '该成员'}已在此班次`, status: 'warning' })
            return
          }
          if (current.length >= slotCapacity) {
            toast({ title: '班次已满', description: `每班最多 ${slotCapacity} 人`, status: 'warning' })
            return
          }

          const next = { ...assignments, [to]: [...current, memberId] }
          if (from) next[from] = (next[from] ?? []).filter((id) => id !== memberId)
          commit(next)
        }}
      >
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[220px_minmax(0,1fr)]">
          <MemberPool>
            <span className="px-1 text-[12px] font-semibold text-glaze-n600">成员（{members.length}）</span>
            {members.map((member) => (
              <PoolMember key={member.id} member={member} count={countOf(member.id)} />
            ))}
          </MemberPool>

          <div className="overflow-x-auto">
            <div
              className="grid min-w-[720px] gap-2"
              style={{ gridTemplateColumns: `84px repeat(${days.length}, minmax(0, 1fr))` }}
            >
              <span />
              {days.map((day) => (
                <span key={day} className="px-1 text-center text-[12px] font-semibold text-glaze-n700">
                  {day}
                </span>
              ))}

              {shifts.map((shift) => (
                <React.Fragment key={shift.id}>
                  <div className="flex flex-col justify-center gap-0.5 px-1">
                    <span className="text-[14px] leading-[20px] font-bold text-glaze-n900">{shift.label}</span>
                    <span className="font-glaze-mono text-[12px] leading-[16px] text-glaze-n600">{shift.time}</span>
                  </div>
                  {days.map((day, dayIndex) => {
                    const slotId = `${dayIndex}-${shift.id}`
                    const ids = assignments[slotId] ?? []
                    return (
                      <SlotCell
                        key={slotId}
                        slotId={slotId}
                        label={`${day} ${shift.label}`}
                        full={ids.length >= slotCapacity}
                      >
                        {ids.map((id) => {
                          const member = memberMap.get(id)
                          return member ? (
                            <AssignedMember
                              key={id}
                              member={member}
                              slotId={slotId}
                              onRemove={() => remove(slotId, id)}
                            />
                          ) : null
                        })}
                        {ids.length === 0 && (
                          <span className="m-auto text-[12px] leading-[16px] text-glaze-n600">拖入成员</span>
                        )}
                      </SlotCell>
                    )
                  })}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        <DragOverlay>
          {(source) => {
            const member = memberMap.get(source.data.memberId)
            return member ? <MemberChip member={member} compact floating /> : null
          }}
        </DragOverlay>
      </DragDropProvider>
      </Tile>
    </section>
  )
}
