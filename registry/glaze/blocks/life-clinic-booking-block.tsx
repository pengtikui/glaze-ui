import * as React from 'react'
import { CheckIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import BabyIcon from 'kubai-icons-react/icons/baby'
import BoneIcon from 'kubai-icons-react/icons/bone'
import EarIcon from 'kubai-icons-react/icons/ear'
import EyeIcon from 'kubai-icons-react/icons/eye'
import HeartPulseIcon from 'kubai-icons-react/icons/heart-pulse'
import StethoscopeIcon from 'kubai-icons-react/icons/stethoscope'
import ToothIcon from 'kubai-icons-react/icons/tooth'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Listbox, ListboxItem, ListboxList } from '@/components/ui/listbox'
import type { Hue } from '@/lib/tokens'

export interface LifeClinicBookingBlockProps
  extends Omit<React.ComponentProps<'section'>, 'onSubmit'> {
  /** Departments listed on the left */
  departments?: ClinicDepartment[]
  /** Doctors with their openings by day and time */
  doctors?: ClinicDoctor[]
  /** Days offered, usually a week */
  days?: { label: string; date: string }[]
  /** Start times, the columns of the table */
  times?: string[]
  /** Currency symbol before the fee */
  currency?: string
  /** Called when a booking is confirmed */
  onBook?: (booking: { doctorId: string; day: number; time: string }) => void
  /** Called when a confirmed booking is canceled */
  onCancelBooking?: (booking: { doctorId: string; day: number; time: string }) => void
}

export interface ClinicDepartment {
  /** ID that doctors point to */
  id: string
  /** Department name */
  name: string
  /** Icon shown before the name */
  icon: React.ReactNode
}

export interface ClinicDoctor {
  /** Unique ID of the doctor */
  id: string
  /** Display name; its first character is the avatar text */
  name: string
  /** Job title */
  title: string
  /** What the doctor treats most */
  focus: string
  /** ID of the department the doctor belongs to */
  departmentId: string
  /** Registration fee */
  fee: number
  /** Avatar color */
  hue: Hue
  /** Places left by day, then by time; 0 is full, null is off duty */
  openings: (number | null)[][]
}

const DEFAULT_DEPARTMENTS: ClinicDepartment[] = [
  { id: 'general', name: '全科', icon: <StethoscopeIcon /> },
  { id: 'heart', name: '心内科', icon: <HeartPulseIcon /> },
  { id: 'child', name: '儿科', icon: <BabyIcon /> },
  { id: 'dental', name: '口腔科', icon: <ToothIcon /> },
  { id: 'eye', name: '眼科', icon: <EyeIcon /> },
  { id: 'bone', name: '骨科', icon: <BoneIcon /> },
  { id: 'ent', name: '耳鼻喉科', icon: <EarIcon /> },
]

const DEFAULT_DAYS = [
  { label: '周一', date: '28' },
  { label: '周二', date: '29' },
  { label: '周三', date: '30' },
  { label: '周四', date: '31' },
  { label: '周五', date: '1' },
  { label: '周六', date: '2' },
  { label: '周日', date: '3' },
]

const DEFAULT_TIMES = ['08:30', '09:30', '10:30', '13:30', '14:30', '15:30']

/** Sample openings: fixed per doctor, with one half day off */
const sampleOpenings = (seed: number) =>
  Array.from({ length: 7 }, (_, day) =>
    Array.from({ length: 6 }, (_, time) =>
      (day + seed) % 4 === 3 && time > 2 ? null : (seed * 5 + day * 3 + time * 7) % 6,
    ),
  )

const DEFAULT_DOCTORS: ClinicDoctor[] = [
  { id: 'gu', name: '顾明远', title: '主任医师', focus: '慢性病管理', departmentId: 'general', fee: 50, hue: 'sky', openings: sampleOpenings(1) },
  { id: 'su', name: '苏禾', title: '主治医师', focus: '发热、咳嗽', departmentId: 'general', fee: 25, hue: 'peach', openings: sampleOpenings(2) },
  { id: 'fang', name: '方正', title: '主治医师', focus: '体检报告解读', departmentId: 'general', fee: 25, hue: 'mint', openings: sampleOpenings(4) },
  { id: 'luo', name: '罗清', title: '副主任医师', focus: '高血压', departmentId: 'heart', fee: 38, hue: 'rose', openings: sampleOpenings(3) },
  { id: 'yan', name: '严冬', title: '主任医师', focus: '心律失常', departmentId: 'heart', fee: 50, hue: 'lilac', openings: sampleOpenings(6) },
  { id: 'tang', name: '唐果', title: '主治医师', focus: '过敏、湿疹', departmentId: 'child', fee: 25, hue: 'lemon', openings: sampleOpenings(5) },
  { id: 'bai', name: '白杨', title: '副主任医师', focus: '生长发育', departmentId: 'child', fee: 38, hue: 'aqua', openings: sampleOpenings(7) },
  { id: 'he', name: '何静', title: '主治医师', focus: '智齿、补牙', departmentId: 'dental', fee: 25, hue: 'coral', openings: sampleOpenings(8) },
  { id: 'lin', name: '林知夏', title: '副主任医师', focus: '近视、干眼', departmentId: 'eye', fee: 38, hue: 'periwinkle', openings: sampleOpenings(9) },
  { id: 'zhao', name: '赵川', title: '主任医师', focus: '膝关节', departmentId: 'bone', fee: 50, hue: 'mint', openings: sampleOpenings(10) },
  { id: 'wu', name: '吴桐', title: '主治医师', focus: '鼻炎、耳鸣', departmentId: 'ent', fee: 25, hue: 'sky', openings: sampleOpenings(11) },
]

export function LifeClinicBookingBlock({
  departments = DEFAULT_DEPARTMENTS,
  doctors = DEFAULT_DOCTORS,
  days = DEFAULT_DAYS,
  times = DEFAULT_TIMES,
  currency = '¥',
  onBook,
  onCancelBooking,
  className,
  ...props
}: LifeClinicBookingBlockProps) {
  const [departmentId, setDepartmentId] = React.useState(departments[0]?.id ?? '')
  const [doctor, setDoctor] = React.useState<ClinicDoctor | null>(null)
  const [day, setDay] = React.useState(0)
  const [picked, setPicked] = React.useState<{ doctorId: string; day: number; time: number } | null>(null)
  const [booked, setBooked] = React.useState(false)

  const rows = doctor ? [doctor] : doctors.filter((item) => item.departmentId === departmentId)
  const pickedDoctor = doctors.find((item) => item.id === picked?.doctorId)
  const pickedDay = picked ? days[picked.day] : undefined
  const pickedTime = picked ? times[picked.time] : undefined

  const pickDoctor = (next: ClinicDoctor | null) => {
    setDoctor(next)
    if (next) setDepartmentId(next.departmentId)
  }

  const clear = () => {
    if (booked && picked && pickedTime) onCancelBooking?.({ doctorId: picked.doctorId, day: picked.day, time: pickedTime })
    setPicked(null)
    setBooked(false)
  }

  const confirm = () => {
    if (!picked || !pickedTime) return
    setBooked(true)
    onBook?.({ doctorId: picked.doctorId, day: picked.day, time: pickedTime })
  }

  return (
    <section
      data-slot="life-clinic-booking-block"
      className={cn('glaze-accent-aqua flex w-full flex-col gap-3 text-glaze-n900', className)}
      {...props}
    >
      <div className="grid grid-cols-1 overflow-hidden rounded-tile border border-glaze-hairline bg-glaze-n0 md:grid-cols-[13rem_1fr]">
        <div className="min-w-0 bg-glaze-aqua-100 p-3 md:py-5">
          <Listbox
            value={departmentId}
            onValueChange={(next) => {
              if (next == null) return
              setDepartmentId(String(next))
              setDoctor(null)
            }}
          >
            <ListboxList aria-label="科室" className="flex-row md:flex-col md:gap-1">
              {departments.map((department) => (
                <ListboxItem
                  key={department.id}
                  value={department.id}
                  className="rounded-inner py-2 text-base font-medium text-glaze-aqua-900 hover:bg-glaze-aqua-300/40 data-selected:bg-glaze-aqua-900 data-selected:text-glaze-on-inverse md:pe-4 [&_[data-slot=listbox-item-indicator]]:hidden"
                >
                  <FeatureIcon hue="aqua" size="sm" className="bg-glaze-n0">
                    {department.icon}
                  </FeatureIcon>
                  {department.name}
                </ListboxItem>
              ))}
            </ListboxList>
          </Listbox>
        </div>

        <div className="flex min-w-0 flex-col gap-6 p-4 sm:p-7">
          <div className="flex flex-col gap-5">
            <Combobox
              items={doctors}
              value={doctor}
              onValueChange={pickDoctor}
              itemToStringLabel={(item) => item.name}
              isItemEqualToValue={(a, b) => a.id === b.id}
            >
              <ComboboxInput placeholder="找医生" aria-label="找医生" showIcon showClear className="w-full sm:w-72" />
              <ComboboxContent>
                <ComboboxEmpty>没有这位医生</ComboboxEmpty>
                <ComboboxList>
                  {(item: ClinicDoctor) => (
                    <ComboboxItem key={item.id} value={item}>
                      <span>{item.name}</span>
                      <span className="text-xs font-normal text-glaze-n600">
                        {departments.find((department) => department.id === item.departmentId)?.name}
                      </span>
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>

            <div role="group" aria-label="日期" className="grid grid-cols-7 border-b border-glaze-n100">
              {days.map((item, index) => (
                <button
                  key={item.date}
                  type="button"
                  aria-pressed={day === index}
                  onClick={() => setDay(index)}
                  className={cn(
                    '-mb-px flex cursor-pointer flex-col items-center gap-1 border-0 border-b-3 border-solid bg-transparent pt-1 pb-3 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset',
                    day === index ? 'border-glaze-aqua-500 text-glaze-n900' : 'border-transparent text-glaze-n600 hover:text-glaze-n900',
                  )}
                >
                  <span className="text-xs sm:text-sm">{item.label}</span>
                  <span className="font-glaze-display text-2xl font-semibold">{item.date}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-150 border-separate border-spacing-1">
              <thead>
                <tr>
                  <th scope="col" className="w-48 text-start">
                    <span className="sr-only">医生</span>
                  </th>
                  {times.map((time) => (
                    <th key={time} scope="col" className="pb-1 text-sm font-medium text-glaze-n600">
                      {time}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((item) => (
                  <tr key={item.id}>
                    <th scope="row" className="py-1.5 pe-3 text-start font-normal">
                      <span className="flex items-center gap-3">
                        <Avatar hue={item.hue}>
                          <AvatarFallback>{item.name.slice(0, 1)}</AvatarFallback>
                        </Avatar>
                        <span className="flex flex-col whitespace-nowrap">
                          <span className="text-base font-semibold">
                            {item.name}
                            <span className="ms-1.5 text-xs font-normal text-glaze-n600">{item.title}</span>
                          </span>
                          <span className="text-sm text-glaze-n600">
                            {item.focus} · {currency}{item.fee}
                          </span>
                        </span>
                      </span>
                    </th>
                    {times.map((time, index) => {
                      const left = item.openings[day]?.[index]
                      const availability = left == null ? '休' : left === 0 ? '满' : `余 ${left}`
                      const selected = picked?.doctorId === item.id && picked.day === day && picked.time === index
                      return (
                        <td key={time} className="p-0">
                          <button
                            type="button"
                            disabled={!left || booked}
                            aria-pressed={selected}
                            aria-label={`${item.name} ${days[day]?.label} ${time} ${availability}`}
                            onClick={() => setPicked(selected ? null : { doctorId: item.id, day, time: index })}
                            className={cn(
                              'h-14 w-full rounded-control border-0 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                              selected
                                ? 'bg-glaze-aqua-900 text-glaze-on-inverse'
                                : left
                                  ? 'cursor-pointer bg-glaze-aqua-100 text-glaze-aqua-900 hover:bg-glaze-aqua-300'
                                  : 'bg-transparent text-glaze-n400',
                              booked && !selected && 'opacity-45',
                            )}
                          >
                            {selected ? <CheckIcon size={18} weight="bold" className="mx-auto" /> : availability}
                          </button>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Ticket: the two halves meet at round notches cut with a mask, so any background shows through */}
      <div
        className="grid grid-cols-1 overflow-hidden rounded-tile bg-glaze-lemon-100 text-glaze-lemon-900 sm:grid-cols-[1fr_15rem] sm:[mask-image:radial-gradient(circle_12px_at_calc(100%_-_15rem)_0,transparent_98%,black),radial-gradient(circle_12px_at_calc(100%_-_15rem)_100%,transparent_98%,black)] sm:[mask-composite:intersect]"
        aria-live="polite"
      >
        <div className="flex min-h-28 flex-wrap items-center gap-x-10 gap-y-3 px-7 py-5">
          {pickedDoctor && pickedDay ? (
            <>
              <span className="flex flex-col">
                <span className="text-sm text-glaze-lemon-700">
                  {pickedDay.label} · {pickedDay.date} 日
                </span>
                <span className="font-glaze-display text-4xl font-bold tracking-tight">{pickedTime}</span>
              </span>
              <span className="flex flex-col">
                <span className="text-sm text-glaze-lemon-700">
                  {departments.find((department) => department.id === pickedDoctor.departmentId)?.name}
                </span>
                <span className="text-xl font-semibold">{pickedDoctor.name}</span>
              </span>
              <span className="flex flex-col">
                <span className="text-sm text-glaze-lemon-700">挂号费</span>
                <span className="text-xl font-semibold">{currency}{pickedDoctor.fee}</span>
              </span>
            </>
          ) : (
            <span className="text-lg font-medium text-glaze-lemon-700">还没选时间</span>
          )}
        </div>
        <div className="flex items-center justify-center gap-2 border-t-2 border-dashed border-glaze-lemon-500/50 px-6 py-5 sm:border-t-0 sm:border-s-2">
          {booked && picked ? (
            <>
              <span className="flex flex-col">
                <span className="text-sm text-glaze-lemon-700">就诊号</span>
                <span className="font-glaze-display text-4xl font-bold tracking-tight">
                  {String.fromCharCode(65 + picked.day)}
                  {String(picked.time * 8 + 6).padStart(2, '0')}
                </span>
              </span>
              <Button variant="ghost" className="ms-auto text-glaze-lemon-900" onClick={clear}>
                取消
              </Button>
            </>
          ) : (
            <>
              <Button size="lg" className="flex-1" disabled={!picked} onClick={confirm}>
                挂号
              </Button>
              {picked && (
                <Button size="icon" variant="ghost" aria-label="清除" className="text-glaze-lemon-900" onClick={clear}>
                  <XIcon size={18} weight="bold" />
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}
