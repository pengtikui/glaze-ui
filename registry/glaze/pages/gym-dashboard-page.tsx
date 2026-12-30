import * as React from 'react'
import { CheckIcon, MagnifyingGlassIcon, PhoneIcon, PlusIcon, SignOutIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { ComposedChart } from '@/components/ui/composed-chart'
import { Dialog, DialogBody, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { HueTag } from '@/components/ui/hue-tag'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { Meter } from '@/components/ui/meter'
import { RollingNumber } from '@/components/ui/rolling-number'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { Status } from '@/lib/tokens'

type Section = 'today' | 'classes' | 'members'
type Zone = 'weights' | 'cardio' | 'class'

interface Member {
  id: number
  name: string
  /** Last four digits of the phone number */
  tail: string
  visits: number
  /** Missing while the member is not in the gym */
  zone?: Zone
}

interface GymClass {
  id: string
  name: string
  start: number
  minutes: number
  coach: string
  size: number
  booked: number[]
  waiting: number[]
}

const NOW = 18 * 60 + 20
const CLASS_SIZE_NOW = 20

const NAMES =
  '林鹿、周野、陈屿、沈珂、何苗、许澄、宋扬、叶蓁、罗川、方晓、江澈、田甜、白桦、蒋南、唐棠、丁一、韩梅、秦朗、陆遥、乔安、苏木、冯唐、温可、任远、顾盼、梁辰、姜禾、谢宁、傅雪、夏满、程诺、余声、魏来、孟夏、高歌、郑好、薛定、黎明、杜若、万里、贺新、汪洋、严冬、金鑫、石磊、龙井、安吉、毛尖、常青、季节、曾经、向阳、古月、司南、屈原、荣光、柯南、费翔、雷鸣、尚书'.split('、')

const zoneOf = (index: number): Zone | undefined =>
  index < CLASS_SIZE_NOW ? 'class' : index < 37 ? 'weights' : index < 47 ? 'cardio' : undefined
const MEMBERS: Member[] = NAMES.map((name, id) => ({
  id,
  name,
  tail: String(1000 + ((id * 2741 + 317) % 9000)),
  visits: 6 + ((id * 37) % 140),
  zone: zoneOf(id),
}))
const ZONES: { id: Zone; name: string }[] = [
  { id: 'class', name: '团课' },
  { id: 'weights', name: '力量区' },
  { id: 'cardio', name: '有氧区' },
]

const span = (from: number, count: number) => Array.from({ length: count }, (_, index) => (from + index) % NAMES.length)
const CLASSES: GymClass[] = [
  { id: 'ride', name: '动感单车', start: 18 * 60, minutes: 45, coach: '阿哲', size: 20, booked: span(0, 20), waiting: [] },
  { id: 'box', name: '搏击', start: 19 * 60, minutes: 60, coach: '周锐', size: 16, booked: span(22, 14), waiting: [] },
  { id: 'shape', name: '力量塑形', start: 19 * 60 + 30, minutes: 60, coach: '小满', size: 12, booked: span(37, 12), waiting: [50, 21] },
  { id: 'flow', name: '流瑜伽', start: 20 * 60 + 15, minutes: 60, coach: '夏禾', size: 18, booked: span(49, 9), waiting: [] },
  { id: 'stretch', name: '拉伸', start: 21 * 60, minutes: 30, coach: '夏禾', size: 15, booked: span(3, 5), waiting: [] },
]

/** `teaching` hours come from the class schedule; `lessons` are private and can be cancelled */
const COACHES = [
  { name: '阿哲', skill: '单车', teaching: [18], lessons: [19] },
  { name: '周锐', skill: '搏击', teaching: [19], lessons: [20] },
  { name: '小满', skill: '力量', teaching: [19, 20], lessons: [18] },
  { name: '夏禾', skill: '瑜伽', teaching: [20, 21], lessons: [] },
]
const COACH_HOURS = [18, 19, 20, 21]

const RENEWALS = [
  { member: 8, plan: '年卡', day: '今天' },
  { member: 52, plan: '季卡', day: '今天' },
  { member: 15, plan: '年卡', day: '周四' },
  { member: 33, plan: '月卡', day: '周四' },
  { member: 57, plan: '年卡', day: '周五' },
  { member: 26, plan: '季卡', day: '周六' },
  { member: 44, plan: '月卡', day: '周日' },
]

type Repair = 'reported' | 'fixing' | 'fixed'
const REPAIR_TEXT: Record<Repair, string> = { reported: '待修', fixing: '在修', fixed: '已修好' }
const REPAIR_STATUS: Record<Repair, Status> = { reported: 'error', fixing: 'warning', fixed: 'normal' }
const REPAIR_ACTION: Record<Repair, string> = { reported: '开始修', fixing: '修好了', fixed: '又坏了' }
const NEXT_REPAIR: Record<Repair, Repair> = { reported: 'fixing', fixing: 'fixed', fixed: 'reported' }
const MACHINES: { id: string; name: string; problem: string; state: Repair }[] = [
  { id: 'run3', name: '跑步机 3 号', problem: '跑带打滑', state: 'fixing' },
  { id: 'row1', name: '划船机 1 号', problem: '屏幕不亮', state: 'reported' },
  { id: 'shower', name: '女淋浴 4 间', problem: '水温忽冷忽热', state: 'reported' },
]
const LOCKERS = 80

/** Visitors per hour from 6:00 on an ordinary week, Monday first */
const WEEKDAYS = ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
const USUAL = [
  [9, 22, 18, 12, 10, 14, 26, 17, 11, 13, 19, 38, 52, 49, 31, 14],
  [7, 20, 19, 11, 12, 15, 24, 15, 12, 12, 21, 35, 50, 47, 33, 15],
  [8, 21, 17, 13, 11, 14, 27, 18, 10, 14, 20, 37, 51, 50, 34, 16],
  [7, 19, 18, 12, 10, 16, 25, 16, 11, 13, 20, 36, 47, 45, 29, 13],
  [6, 17, 15, 11, 10, 15, 22, 14, 12, 15, 22, 33, 36, 28, 18, 8],
  [3, 9, 18, 34, 41, 38, 24, 19, 27, 36, 39, 31, 22, 15, 9, 4],
  [2, 8, 16, 30, 39, 36, 22, 18, 29, 38, 35, 26, 17, 11, 6, 3],
]
const TODAY = 2
/** Counted so far today; the last hour has just begun */
const COUNTED = [11, 24, 19, 12, 14, 17, 31, 19, 13, 15, 24, 41, 18]

const clock = (minutes: number) => `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`
const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)

/** Home screen of one gym: who is in, what is on tonight, and what needs doing. */
export function GymDashboardPage() {
  const toast = useToast()
  const [section, setSection] = React.useState<Section>('today')
  const [members, setMembers] = React.useState(MEMBERS)
  const [classes, setClasses] = React.useState(CLASSES)
  const [picked, setPicked] = React.useState('shape')
  const [called, setCalled] = React.useState<number[]>([])
  const [machines, setMachines] = React.useState(MACHINES)
  const [lessons, setLessons] = React.useState(() => Object.fromEntries(COACHES.map((coach) => [coach.name, [...coach.teaching, ...coach.lessons]])))
  const [arrived, setArrived] = React.useState(0)
  const [day, setDay] = React.useState(String(TODAY))
  const [checkIn, setCheckIn] = React.useState<string | null>(null)

  const present = members.filter((member) => member.zone)
  const counted = COUNTED.map((value, index) => (index === COUNTED.length - 1 ? value + arrived : value))
  const uncalled = RENEWALS.filter((item) => !called.includes(item.member))
  const today = day === String(TODAY)
  const usual = USUAL[Number(day)]!
  const visits = today ? counted : usual

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest('input, [role=dialog], [role=listbox], [role=combobox]') || event.metaKey || event.ctrlKey || event.altKey) return
      // Typing a phone number anywhere starts a check-in
      if (/^\d$/.test(event.key)) {
        event.preventDefault()
        setCheckIn(event.key)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const arrive = (member: Member) => {
    setMembers(members.map((item) => (item.id === member.id ? { ...item, zone: 'cardio', visits: item.visits + 1 } : item)))
    setArrived(arrived + 1)
    setCheckIn(null)
    toast({ title: `${member.name}，来啦`, description: `第 ${member.visits + 1} 次`, status: 'normal' })
  }
  const openClass = (id: string) => {
    setPicked(id)
    setSection('classes')
  }

  return (
    <main data-slot="gym-dashboard" className="glaze-accent-mint min-h-dvh bg-glaze-canvas text-glaze-n900">
      <Tabs value={section} onValueChange={(next) => setSection(next as Section)} className="mx-auto max-w-312 gap-6 px-5 py-6 sm:px-6 sm:py-10">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">一格健身望京店</h1>
          <div className="flex items-center gap-3">
            <TabsList aria-label="主导航">
              <TabsTrigger value="today">今日</TabsTrigger>
              <TabsTrigger value="classes">课程</TabsTrigger>
              <TabsTrigger value="members">会员</TabsTrigger>
            </TabsList>
            <Button onClick={() => setCheckIn('')}>
              <PlusIcon size={16} weight="bold" />
              签到
            </Button>
          </div>
        </header>

        <TabsContent value="today" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Tile tone="mint" render={<section aria-label="在场" />} className="min-h-0 min-w-0 gap-6">
            <h2 className="m-0 text-lg font-semibold">在场</h2>
            <RollingNumber value={present.length} className="font-glaze-display text-6xl font-bold tracking-tight" />
            <div className="flex flex-col gap-3">
              {ZONES.map((zone) => {
                const inside = present.filter((member) => member.zone === zone.id).length
                return (
                  <div key={zone.id} className="flex flex-col gap-1.5 text-sm">
                    <span className="flex justify-between font-medium">
                      {zone.name}
                      <span>{inside}</span>
                    </span>
                    <Meter value={inside} max={present.length} hue="mint" aria-label={zone.name} />
                  </div>
                )
              })}
            </div>
          </Tile>

          <Tile render={<section aria-label="客流" />} className="min-h-0 min-w-0 justify-start gap-5 sm:col-span-2">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
              <div className="flex flex-col gap-1">
                <h2 className="m-0 text-lg font-semibold">客流</h2>
                <span className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-glaze-display text-4xl font-bold tracking-tight">{sum(visits)}</span>
                  <span className="text-sm text-glaze-n600">
                    {today ? `比平常周三多 ${sum(counted) - sum(USUAL[TODAY]!.slice(0, 12)) - Math.round(USUAL[TODAY]![12]! / 3)} 人` : '近四周平均'}
                  </span>
                </span>
              </div>
              <SegmentedControl
                size="sm"
                aria-label="星期"
                className="[&_[data-slot=segmented-control-item]]:px-2.5"
                value={day}
                onValueChange={setDay}
                options={WEEKDAYS.map((label, index) => ({ value: String(index), label: index === TODAY ? '今天' : label }))}
              />
            </div>
            <ComposedChart
              data={usual.map((value, index) => ({ hour: `${index + 6}:00`, visits: visits[index], usual: today ? value : undefined }))}
              xKey="hour"
              series={[
                { type: 'bar', dataKey: 'visits', label: '到店', hue: 'accent' },
                ...(today ? [{ type: 'line' as const, dataKey: 'usual', label: '平常周三', color: 'var(--glaze-n400)', dashed: true, showDots: false }] : []),
              ]}
              showYAxis={false}
              className="mt-auto h-56"
            />
          </Tile>

          <Tile tone="peach" render={<section aria-label="快到期的卡" />} className="min-h-0 min-w-0 justify-start gap-4">
            <h2 className="m-0 text-lg font-semibold">快到期的卡</h2>
            <span className="font-glaze-display text-6xl font-bold tracking-tight">{uncalled.length}</span>
            <ul className="m-0 mt-auto flex list-none flex-col gap-2 p-0 text-sm">
              {uncalled.length === 0 && <li>都联系过了</li>}
              {uncalled.slice(0, 4).map((item) => (
                <li key={item.member} className="flex justify-between gap-3">
                  <span className="truncate font-medium">{members[item.member]!.name}</span>
                  <span className="whitespace-nowrap">{item.day}</span>
                </li>
              ))}
            </ul>
            <Button variant="soft" hue="peach" className="bg-glaze-n0" onClick={() => setSection('members')}>去联系</Button>
          </Tile>

          <Tile render={<section aria-label="今晚的课" />} className="min-h-0 min-w-0 justify-start gap-3 sm:col-span-2">
            <h2 className="m-0 text-lg font-semibold">今晚的课</h2>
            <ul className="-mx-3 m-0 flex list-none flex-col p-0">
              {classes.map((item) => (
                <li key={item.id}>
                  <ClassRow item={item} onClick={() => openClass(item.id)} />
                </li>
              ))}
            </ul>
          </Tile>

          <Tile tone="periwinkle" render={<section aria-label="教练" />} className="min-h-0 min-w-0 justify-start gap-4">
            <h2 className="m-0 text-lg font-semibold">教练</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {COACHES.map((coach) => {
                const busy = lessons[coach.name]!.includes(18)
                return (
                  <li key={coach.name} className="flex items-center gap-3 rounded-inner bg-glaze-n0 p-3 text-sm text-glaze-n900">
                    <Avatar size="sm" hue="periwinkle"><AvatarFallback>{coach.name.slice(-1)}</AvatarFallback></Avatar>
                    <span className="min-w-0 flex-1 truncate font-medium">{coach.name}</span>
                    <span className="text-xs text-glaze-n600">{busy ? '上课中' : '有空'}</span>
                  </li>
                )
              })}
            </ul>
          </Tile>

          <Tile render={<section aria-label="报修" />} className="min-h-0 min-w-0 justify-start gap-4">
            <h2 className="m-0 text-lg font-semibold">报修</h2>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {machines.map((item) => (
                <li key={item.id} className="flex flex-col gap-2 rounded-inner bg-glaze-n25 p-3">
                  <span className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-medium">{item.name}</span>
                    <StatusPill status={REPAIR_STATUS[item.state]} size="sm" showDot={false}>{REPAIR_TEXT[item.state]}</StatusPill>
                  </span>
                  <span className="flex items-center justify-between gap-2 text-xs text-glaze-n600">
                    {item.problem}
                    <Button
                      variant="soft"
                      size="sm"
                      aria-label={`${item.name} ${REPAIR_ACTION[item.state]}`}
                      onClick={() => setMachines(machines.map((other) => (other.id === item.id ? { ...other, state: NEXT_REPAIR[other.state] } : other)))}
                    >
                      {REPAIR_ACTION[item.state]}
                    </Button>
                  </span>
                </li>
              ))}
            </ul>
          </Tile>
        </TabsContent>

        <TabsContent value="classes" className="grid grid-cols-1 items-start gap-4 lg:grid-cols-5">
          <Tile className="min-h-0 min-w-0 justify-start gap-3 lg:col-span-2">
            <h2 className="m-0 text-lg font-semibold">今晚的课</h2>
            <div role="group" aria-label="课程" className="-mx-3 flex flex-col">
              {classes.map((item) => (
                <ClassRow key={item.id} item={item} aria-pressed={item.id === picked} onClick={() => setPicked(item.id)} />
              ))}
            </div>
          </Tile>
          <Roster item={classes.find((item) => item.id === picked)!} members={members} onChange={(next) => setClasses(classes.map((item) => (item.id === next.id ? next : item)))} />
          <Tile className="min-h-0 min-w-0 justify-start gap-5 lg:col-span-5">
            <h2 className="m-0 text-lg font-semibold">私教</h2>
            <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2">
              {COACHES.map((coach) => (
                <li key={coach.name} className="flex flex-wrap items-center justify-between gap-3 rounded-inner bg-glaze-n25 p-4">
                  <span className="flex items-center gap-3">
                    <Avatar><AvatarFallback>{coach.name.slice(-1)}</AvatarFallback></Avatar>
                    <span className="flex flex-col text-sm">
                      <span className="font-medium">{coach.name}</span>
                      <span className="text-xs text-glaze-n600">{coach.skill}</span>
                    </span>
                  </span>
                  <ToggleGroup
                    multiple
                    size="sm"
                    aria-label={`${coach.name}今晚的时间`}
                    value={lessons[coach.name]!.map(String)}
                    onValueChange={(value) => setLessons({ ...lessons, [coach.name]: value.map(Number) })}
                  >
                    {COACH_HOURS.map((hour) => (
                      <ToggleGroupItem key={hour} value={String(hour)} disabled={coach.teaching.includes(hour)} aria-label={`${hour}:00 ${coach.teaching.includes(hour) ? '上课' : '私教'}`}>
                        {hour}:00
                      </ToggleGroupItem>
                    ))}
                  </ToggleGroup>
                </li>
              ))}
            </ul>
          </Tile>
        </TabsContent>

        <TabsContent value="members" className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
          <PeopleNow
            members={present}
            onLeave={(id) => setMembers(members.map((item) => (item.id === id ? { ...item, zone: undefined } : item)))}
          />
          <div className="flex min-w-0 flex-col gap-4">
            <Tile className="min-h-0 justify-start gap-4">
              <h2 className="m-0 text-lg font-semibold">快到期的卡</h2>
              <ul className="m-0 flex list-none flex-col gap-4 p-0">
                {RENEWALS.map((item) => {
                  const member = members[item.member]!
                  const done = called.includes(item.member)
                  return (
                    <li key={item.member} className="flex items-center gap-3">
                      <Avatar size="sm" hue="peach"><AvatarFallback>{member.name.slice(0, 1)}</AvatarFallback></Avatar>
                      <span className="flex min-w-0 flex-1 flex-col text-sm">
                        <span className="truncate font-medium">{member.name}</span>
                        <span className="text-xs text-glaze-n600">{item.plan} · {item.day}</span>
                      </span>
                      <Button
                        variant={done ? 'ghost' : 'soft'}
                        size="sm"
                        aria-label={`${member.name} ${done ? '已联系' : '联系'}`}
                        onClick={() => setCalled(done ? called.filter((id) => id !== item.member) : [...called, item.member])}
                      >
                        {done ? <CheckIcon size={14} weight="bold" /> : <PhoneIcon size={14} />}
                        {done ? '已联系' : '联系'}
                      </Button>
                    </li>
                  )
                })}
              </ul>
            </Tile>
            <Tile tone="sky" className="min-h-0 justify-start gap-4">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="m-0 text-lg font-semibold">空柜子</h2>
                <span className="text-sm">
                  {LOCKERS - present.length} / {LOCKERS}
                </span>
              </div>
              <Meter value={LOCKERS - present.length} max={LOCKERS} hue="sky" aria-label="空柜子" />
            </Tile>
          </div>
        </TabsContent>
      </Tabs>

      <CheckIn query={checkIn} onQueryChange={setCheckIn} members={members} onArrive={arrive} />
    </main>
  )
}

/** One class as a row: time, name, how full it is. */
function ClassRow({ item, className, ...props }: { item: GymClass } & React.ComponentProps<'button'>) {
  const free = item.size - item.booked.length
  return (
    <button
      type="button"
      className={cn(
        'glaze-focus flex w-full cursor-pointer items-center gap-4 rounded-control px-3 py-2.5 text-start text-sm transition-colors hover:bg-glaze-n25 aria-pressed:bg-glaze-accent-100',
        className,
      )}
      {...props}
    >
      <span className="w-11 text-glaze-n700">{clock(item.start)}</span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate font-medium">{item.name}</span>
        <span className="text-xs text-glaze-n600">{item.coach}</span>
      </span>
      <Meter value={item.booked.length} max={item.size} hue="accent" aria-label={`${item.name}已报`} className="w-20 sm:w-28" />
      <span className="w-14 text-end whitespace-nowrap text-glaze-n700">{item.start <= NOW ? '上课中' : free ? `空 ${free}` : `候补 ${item.waiting.length}`}</span>
    </button>
  )
}

function Roster({ item, members, onChange }: { item: GymClass; members: Member[]; onChange: (next: GymClass) => void }) {
  const full = item.booked.length >= item.size
  const started = item.start <= NOW
  const free = members.filter((member) => !item.booked.includes(member.id) && !item.waiting.includes(member.id))
  const cancel = (id: number) => {
    // The first person waiting takes the spot
    const [next, ...rest] = item.waiting
    const booked = item.booked.filter((value) => value !== id)
    onChange(next === undefined ? { ...item, booked } : { ...item, booked: [...booked, next], waiting: rest })
  }
  return (
    <Tile className="min-h-0 min-w-0 justify-start gap-5 lg:col-span-3">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <h2 className="m-0 text-lg font-semibold">{item.name}</h2>
          <span className="text-sm text-glaze-n600">
            {item.coach} · {item.minutes} 分钟 · {item.booked.length} / {item.size}
          </span>
        </div>
        {!started && (
          <Select
            items={free.map((member) => ({ value: member.id, label: member.name }))}
            value={null}
            onValueChange={(id: number | null) => {
              if (id !== null) onChange(full ? { ...item, waiting: [...item.waiting, id] } : { ...item, booked: [...item.booked, id] })
            }}
          >
            <SelectTrigger className="w-40" aria-label={full ? '加入候补' : '加人'}>
              <SelectValue placeholder={full ? '加入候补' : '加人'} />
            </SelectTrigger>
            <SelectContent>
              {free.map((member) => (
                <SelectItem key={member.id} value={member.id}>
                  {member.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>
      <ul aria-label="名单" className="m-0 grid list-none grid-cols-2 gap-2 p-0 sm:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: item.size }, (_, index) => {
          const id = item.booked[index]
          if (id === undefined) return <li key={`free-${index}`} className="flex h-12 items-center justify-center rounded-inner border border-dashed border-glaze-n150 text-xs text-glaze-n600">空位</li>
          const { name } = members[id]!
          return (
            <li key={id} className="flex h-12 items-center gap-2 rounded-inner bg-glaze-n25 ps-3 pe-1.5 text-sm font-medium">
              <Avatar size="xs"><AvatarFallback>{name.slice(0, 1)}</AvatarFallback></Avatar>
              <span className="min-w-0 flex-1 truncate">{name}</span>
              {!started && (
                <Button variant="ghost" size="icon" className="size-8 [--glaze-hit-size:32px]" aria-label={`取消 ${name}`} onClick={() => cancel(id)}>
                  <XIcon size={14} />
                </Button>
              )}
            </li>
          )
        })}
      </ul>
      {item.waiting.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-glaze-n700">候补</span>
          {item.waiting.map((id) => <HueTag key={id} hue="peach">{members[id]!.name}</HueTag>)}
        </div>
      )}
    </Tile>
  )
}

function PeopleNow({ members, onLeave }: { members: Member[]; onLeave: (id: number) => void }) {
  const [zone, setZone] = React.useState<Zone | 'all'>('all')
  const shown = members.filter((member) => zone === 'all' || member.zone === zone)
  return (
    <Tile className="min-h-0 min-w-0 justify-start gap-5 lg:col-span-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="m-0 text-lg font-semibold">在场</h2>
        <SegmentedControl<Zone | 'all'>
          size="sm"
          aria-label="区域"
          value={zone}
          onValueChange={setZone}
          options={[
            { value: 'all', label: '全部', badge: members.length },
            ...ZONES.map((item) => ({ value: item.id, label: item.name, badge: members.filter((member) => member.zone === item.id).length })),
          ]}
        />
      </div>
      <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map((member) => (
          <li key={member.id} className="flex items-center gap-3 rounded-inner bg-glaze-n25 p-3">
            <Avatar size="sm"><AvatarFallback>{member.name.slice(0, 1)}</AvatarFallback></Avatar>
            <span className="flex min-w-0 flex-1 flex-col text-sm">
              <span className="truncate font-medium">{member.name}</span>
              <span className="text-xs text-glaze-n600">尾号 {member.tail} · {member.visits} 次</span>
            </span>
            <Button variant="ghost" size="icon" className="size-8 [--glaze-hit-size:40px]" aria-label={`${member.name} 离场`} onClick={() => onLeave(member.id)}>
              <SignOutIcon size={16} className="rtl:-scale-x-100" />
            </Button>
          </li>
        ))}
      </ul>
    </Tile>
  )
}

interface CheckInProps {
  /** What has been typed; null while the check-in is closed */
  query: string | null
  onQueryChange: (query: string | null) => void
  members: Member[]
  onArrive: (member: Member) => void
}

function CheckIn({ query, onQueryChange, members, onArrive }: CheckInProps) {
  const text = query?.trim() ?? ''
  const matches = text ? members.filter((member) => !member.zone && (member.tail.startsWith(text) || member.name.toLowerCase().includes(text.toLowerCase()))).slice(0, 4) : []
  const here = text ? members.find((member) => member.zone && (member.tail === text || member.name === text)) : undefined
  const inputRef = React.useRef<HTMLInputElement>(null)
  return (
    <Dialog open={query !== null} onOpenChange={(open) => onQueryChange(open ? '' : null)}>
      <DialogContent initialFocus={inputRef}>
        <DialogHeader>
          <DialogTitle>签到</DialogTitle>
        </DialogHeader>
        <DialogBody className="flex min-h-64 flex-col gap-3">
          <InputGroup>
            <InputGroupAddon>
              <MagnifyingGlassIcon size={16} />
            </InputGroupAddon>
            <InputGroupInput
              ref={inputRef}
              aria-label="手机尾号或姓名"
              placeholder="手机尾号或姓名"
              autoComplete="off"
              value={query ?? ''}
              onChange={(event) => onQueryChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.nativeEvent.isComposing && matches[0]) onArrive(matches[0])
              }}
            />
          </InputGroup>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {matches.map((member) => (
              <li key={member.id} className="flex items-center gap-3 rounded-inner bg-glaze-n25 p-3">
                <Avatar size="sm"><AvatarFallback>{member.name.slice(0, 1)}</AvatarFallback></Avatar>
                <span className="flex min-w-0 flex-1 flex-col text-sm">
                  <span className="truncate font-medium">{member.name}</span>
                  <span className="text-xs text-glaze-n600">尾号 {member.tail} · {member.visits} 次</span>
                </span>
                <Button size="sm" aria-label={`${member.name} 签到`} onClick={() => onArrive(member)}>签到</Button>
              </li>
            ))}
          </ul>
          {text && matches.length === 0 && <p className="m-0 text-sm text-glaze-n600">{here ? `${here.name} 已经在场` : '没有这位会员'}</p>}
        </DialogBody>
      </DialogContent>
    </Dialog>
  )
}
