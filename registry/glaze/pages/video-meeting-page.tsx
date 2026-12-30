import * as React from 'react'
import {
  ClosedCaptioningIcon,
  HandPalmIcon,
  MicrophoneIcon,
  MicrophoneSlashIcon,
  PaperPlaneRightIcon,
  PhoneDisconnectIcon,
  PresentationChartIcon,
  PushPinIcon,
  SidebarSimpleIcon,
  SmileyIcon,
  VideoCameraIcon,
  VideoCameraSlashIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Avatar, AvatarFallback, AvatarGroup } from '@/components/ui/avatar'
import { BarChart } from '@/components/ui/bar-chart'
import { Button } from '@/components/ui/button'
import { CountBadge } from '@/components/ui/count-badge'
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input'
import { ItemIcon } from '@/components/ui/item-icon'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tile } from '@/components/ui/tile'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/components/ui/toolbar'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { HUE_PALETTES, type PastelHue } from '@/lib/tokens'

type PersonId = 'me' | 'bai' | 'gao' | 'tao' | 'ruan' | 'li'
type Panel = 'transcript' | 'chat' | 'people'
type Hair = 'bob' | 'short' | 'bun' | 'long'

interface Person {
  id: PersonId
  name: string
  initials: string
  role: string
  hue: PastelHue
  hair: Hair
  camera: boolean
}

interface Line {
  from: PersonId
  text: string
  /** How long it takes to say, in seconds */
  seconds: number
}

interface ChatMessage {
  id: string
  from: PersonId
  /** Meeting clock when it was sent, in seconds */
  at: number
  text: string
}

const PEOPLE: Person[] = [
  { id: 'bai', name: '白露', initials: '白', role: '馆员', hue: 'peach', hair: 'bun', camera: true },
  { id: 'gao', name: '高远', initials: '高', role: '空间设计', hue: 'sky', hair: 'short', camera: true },
  { id: 'ruan', name: '阮青', initials: '阮', role: '读者活动', hue: 'lilac', hair: 'long', camera: true },
  { id: 'tao', name: '陶然', initials: '陶', role: '设备维护', hue: 'aqua', hair: 'short', camera: false },
  { id: 'li', name: '黎川', initials: '黎', role: '街道办', hue: 'lemon', hair: 'short', camera: true },
  { id: 'me', name: '宋知微', initials: '宋', role: '主持人', hue: 'mint', hair: 'bob', camera: true },
]

const SCRIPT: Line[] = [
  { from: 'me', text: '今天只定一件事：秋天开始，晚上要不要延到十点。', seconds: 6 },
  { from: 'bai', text: '上周有三天，关灯的时候还有人在看书，得一个个去请。', seconds: 7 },
  { from: 'gao', text: '我把工作日的到馆人数画成图了，六点以后平均有 138 人。', seconds: 7 },
  { from: 'me', text: '全天是 563 人，差不多四分之一。', seconds: 5 },
  { from: 'tao', text: '灯光没问题，就是南侧空调九点会自动停，要改定时。', seconds: 6 },
  { from: 'gao', text: '改定时要找物业吗，还是我们自己能动？', seconds: 5 },
  { from: 'tao', text: '自己能改，半小时的事，周四上午我过去。', seconds: 5 },
  { from: 'ruan', text: '我补一句，晚上来的多半是附近的高中生，家长会担心回家的路。', seconds: 7 },
  { from: 'bai', text: '东门到公交站那段确实暗，有两盏路灯不亮。', seconds: 6 },
  { from: 'li', text: '路灯归街道管，我下午报修，一般三天能好。', seconds: 6 },
  { from: 'me', text: '那先把灯修好，再公布时间。', seconds: 4 },
  { from: 'bai', text: '人手呢？现在晚班只有我和小何两个人。', seconds: 5 },
  { from: 'ruan', text: '可以招四位志愿者，每人一周一晚，我来写招募通知。', seconds: 6 },
  { from: 'gao', text: '晚上只开一楼的话，两个人加一位志愿者就够了。', seconds: 6 },
  { from: 'li', text: '电费每个月大概多六百，预算里还有。', seconds: 5 },
  { from: 'me', text: '好，十月九号开始，先试一个月，只开一楼。', seconds: 6 },
  { from: 'tao', text: '空调和门禁我周四一起改。', seconds: 4 },
  { from: 'ruan', text: '招募通知我今晚发到群里，大家看一眼。', seconds: 5 },
]

/** Lines already spoken when the page opens */
const SPOKEN = 4
const CLOCK_START = 12 * 60 + 36

const CHAT: ChatMessage[] = [
  { id: 'c1', from: 'gao', at: 11 * 60 + 52, text: '到馆人数的图放在共享文件夹了' },
  { id: 'c2', from: 'li', at: 12 * 60 + 8, text: '收到，我边听边看' },
]

/** Messages others send when a line starts */
const CHAT_CUES: Record<number, { from: PersonId; text: string }> = {
  8: { from: 'ruan', text: '去年问卷里，晚间读者有六成是高中生' },
  10: { from: 'li', text: '路灯编号我记下了：E14、E15' },
}

/** Average visitors on a weekday; adds up to 563 */
const VISITORS = [18, 31, 42, 35, 40, 58, 66, 71, 64, 52, 47, 39].map((count, index) => ({
  hour: String(index + 9),
  count,
  evening: index + 9 >= 18,
}))

const REACTIONS = ['👍', '👏', '❤️', '😂', '🎉']

const personOf = (id: PersonId) => PEOPLE.find((person) => person.id === id)!
const clock = (seconds: number) => {
  const hours = Math.floor(seconds / 3600)
  const rest = `${String(Math.floor(seconds / 60) % 60).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
  return hours ? `${hours}:${rest}` : rest
}

const HAIR: Record<Hair, string> = {
  short: 'M72 74C68 44 88 32 104 34C124 32 134 48 128 74C126 62 118 58 100 58C84 58 75 62 72 74Z',
  bob: 'M66 98C58 60 72 32 100 32S142 60 134 98C130 104 124 102 124 94V70C112 68 96 64 90 56C88 64 82 68 76 70V94C76 102 70 104 66 98Z',
  bun: 'M84 26A16 16 0 1 1 116 26A34 34 0 0 1 130 72C122 60 112 56 100 56S78 60 70 72A34 34 0 0 1 84 26Z',
  long: 'M62 140C52 80 64 32 100 32S148 80 138 140H122V72C110 70 100 64 96 56C92 64 84 70 78 72V140Z',
}

/** Stands in for the camera picture: a figure in the person's own color */
function CameraPicture({ person, talking }: { person: Person; talking: boolean }) {
  const palette = HUE_PALETTES[person.hue]
  const reducedMotion = useReducedMotion()
  // Mixed from colors that are the same in both modes, so a face never turns dark
  const skin = `color-mix(in oklab, ${palette[500]} 12%, var(--glaze-on-accent))`
  const hair = `color-mix(in oklab, ${palette[500]} 45%, var(--glaze-ink))`
  return (
    <svg aria-hidden viewBox="0 0 200 180" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 size-full">
      <rect x={person.hair === 'short' ? 134 : -60} y="-300" width="126" height="390" fill={palette[50]} />
      <motion.g
        animate={talking && !reducedMotion ? { y: [0, -2.5, 0, -1, 0] } : { y: 0 }}
        transition={talking && !reducedMotion ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
      >
        {person.hair === 'long' && <path d={HAIR.long} fill={hair} />}
        <path d="M28 184C28 140 60 126 100 126S172 140 172 184Z" fill={palette[500]} />
        <path d="M88 100H112V126C112 136 88 136 88 126Z" fill={`color-mix(in oklab, ${palette[500]} 28%, var(--glaze-on-accent))`} />
        <ellipse cx="100" cy="80" rx="27" ry="33" fill={skin} />
        {person.hair === 'long' ? (
          <path d="M70 84C66 50 80 38 100 38S134 50 130 84C126 68 112 66 100 54C90 66 76 68 70 84Z" fill={hair} />
        ) : (
          <path d={HAIR[person.hair]} fill={hair} />
        )}
      </motion.g>
    </svg>
  )
}

interface ParticipantProps {
  person: Person
  camera: boolean
  muted: boolean
  talking: boolean
  hand: boolean
  pinned: boolean
  compact?: boolean
  onPin: () => void
  className?: string
}

function Participant({ person, camera, muted, talking, hand, pinned, compact = false, onPin, className }: ParticipantProps) {
  return (
    <Tile
      tone={camera ? person.hue : 'white'}
      render={<button type="button" aria-pressed={pinned} onClick={onPin} />}
      className={cn('glaze-focus min-h-0 min-w-0 cursor-pointer items-center justify-center p-0', compact && 'rounded-inner', className)}
    >
      {camera ? (
        <CameraPicture person={person} talking={talking} />
      ) : (
        <Avatar aria-hidden hue={person.hue} size="lg" className={cn(!compact && 'size-16 text-2xl max-lg:mb-6 lg:size-28 lg:text-4xl')}>
          <AvatarFallback>{person.initials}</AvatarFallback>
        </Avatar>
      )}
      {talking && <span aria-hidden className={cn('absolute inset-0 border-3 border-glaze-accent-500', compact ? 'rounded-inner' : 'rounded-tile')} />}
      <span
        className={cn(
          'absolute flex items-center gap-1.5 rounded-full font-medium text-glaze-n900',
          camera ? 'bg-glaze-n0' : 'bg-glaze-n50',
          // At the top on wide screens, where the caption floats over the bottom edge
          compact
            ? 'start-2 bottom-2 max-w-[calc(100%-1rem)] px-2 py-0.5 text-xs'
            : 'start-2 bottom-2 max-w-[calc(100%-1rem)] px-2.5 py-0.5 text-sm lg:start-3 lg:top-3 lg:bottom-auto lg:px-3 lg:py-1',
        )}
      >
        {muted && <MicrophoneSlashIcon size={14} className="shrink-0 text-glaze-n600" aria-label="已静音" />}
        <span className="truncate">{person.name}</span>
        {pinned && <PushPinIcon size={14} weight="fill" className="shrink-0 text-glaze-accent-700" aria-label="已固定" />}
      </span>
      {hand && (
        <ItemIcon size="sm" hue="lemon" onTone="white" className={cn('absolute rounded-full', compact ? 'end-2 top-2' : 'end-2 top-2 lg:end-3 lg:top-3')}>
          <HandPalmIcon weight="fill" aria-label="举手" />
        </ItemIcon>
      )}
    </Tile>
  )
}

/** What the host shares: visitors by hour, with the evening picked out */
function SharedSlide() {
  return (
    <Tile render={<section aria-label="共享的屏幕" />} className="min-h-96 flex-1 justify-start gap-2 lg:min-h-0">
      <h2 className="m-0 text-2xl font-semibold tracking-tight text-balance">傍晚六点以后，还有四分之一的读者</h2>
      <p className="m-0 text-sm text-glaze-n600">工作日平均到馆 563 人，18 点后 138 人</p>
      <div role="group" aria-label="每小时到馆人数" className="relative mt-4 min-h-0 flex-1">
        <BarChart
          data={VISITORS}
          className="absolute inset-0 h-full"
          xKey="hour"
          series={[{ dataKey: 'count', label: '到馆人数', hue: 'accent', mutedColor: 'var(--glaze-n150)', showLabels: true }]}
          highlightKey="evening"
          showYAxis={false}
          showGrid={false}
          barSize={36}
          xTickFormatter={(value) => `${value} 点`}
        />
      </div>
    </Tile>
  )
}

/** The current line, appearing at speaking pace */
function RunningCaption({ line }: { line: Line }) {
  const [shown, setShown] = React.useState(0)
  React.useEffect(() => {
    const step = 120
    const timer = window.setInterval(() => setShown((value) => value + line.text.length / ((line.seconds * 850) / step)), step)
    return () => window.clearInterval(timer)
  }, [line])
  const person = personOf(line.from)
  return (
    <p className="m-0 flex items-start gap-3 text-base">
      <Avatar aria-hidden hue={person.hue} size="sm"><AvatarFallback>{person.initials}</AvatarFallback></Avatar>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-xs text-glaze-n600">{person.name}</span>
        <span className="sr-only">{line.text}</span>
        {/* The full line holds the space, so the block does not grow with the text */}
        <span aria-hidden className="grid *:col-start-1 *:row-start-1">
          <span className="invisible">{line.text}</span>
          <span>{line.text.slice(0, Math.ceil(shown))}</span>
        </span>
      </span>
    </p>
  )
}

/** Round button in the call bar, named by its tooltip */
function CallButton({ label, off, className, ...props }: React.ComponentProps<typeof ToolbarButton> & { label: string; off?: boolean }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <ToolbarButton
            aria-label={label}
            className={cn(
              'size-10 shrink-0 bg-glaze-n50 p-0 text-glaze-n900 [--glaze-hit-size:40px] hover:bg-glaze-n100 max-[360px]:size-8 sm:size-11',
              off && 'bg-glaze-coral-100 text-glaze-coral-700 hover:bg-glaze-coral-100 hover:text-glaze-coral-700',
              className,
            )}
            {...props}
          />
        }
      />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

function Lines({ items, label, ref }: { items: { id: string; from: PersonId; at: number; text: string }[]; label: string; ref: React.Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} role="log" tabIndex={0} aria-label={label} className="glaze-focus -mx-2 flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto rounded-inner px-2 pb-1">
      {items.map((item) => {
        const person = personOf(item.from)
        return (
          <div key={item.id} className="flex gap-3">
            <Avatar aria-hidden hue={person.hue} size="sm"><AvatarFallback>{person.initials}</AvatarFallback></Avatar>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-sm">
              <span className="flex items-baseline gap-2 font-medium">
                {person.name}
                <span className="text-xs font-normal text-glaze-n600">{clock(item.at)}</span>
              </span>
              <span className="break-words text-glaze-n700">{item.text}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** A running call: six people, live captions, and a side panel for the transcript, chat, and people. */
export function VideoMeetingPage() {
  const reducedMotion = useReducedMotion()
  const [elapsed, setElapsed] = React.useState(CLOCK_START)
  const [lineIndex, setLineIndex] = React.useState(SPOKEN)
  const [said, setSaid] = React.useState(() => {
    let at = CLOCK_START - SCRIPT.slice(0, SPOKEN).reduce((sum, line) => sum + line.seconds, 0)
    return [...SCRIPT.slice(0, SPOKEN + 1)].map((line, index) => {
      const entry = { index, at }
      at += line.seconds
      return entry
    })
  })
  const [left, setLeft] = React.useState(false)
  const [mic, setMic] = React.useState(true)
  const [camera, setCamera] = React.useState(true)
  const [sharing, setSharing] = React.useState(false)
  const [captions, setCaptions] = React.useState(true)
  const [view, setView] = React.useState<'grid' | 'speaker'>('grid')
  const [pinned, setPinned] = React.useState<PersonId | null>(null)
  const [hands, setHands] = React.useState<PersonId[]>(['ruan'])
  const [panel, setPanel] = React.useState<Panel>('transcript')
  const [panelOpen, setPanelOpen] = React.useState(true)
  const [messages, setMessages] = React.useState(CHAT)
  const [unread, setUnread] = React.useState(0)
  const [draft, setDraft] = React.useState('')
  const [reactions, setReactions] = React.useState<{ id: number; emoji: string; x: number }[]>([])
  const nextId = React.useRef(1)
  const logRef = React.useRef<HTMLDivElement>(null)

  const line = SCRIPT[lineIndex]
  // A muted microphone picks nothing up, so the host's own lines are skipped
  const speaking = line && !(line.from === 'me' && !mic) ? line.from : null

  React.useEffect(() => {
    if (left) return
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000)
    return () => window.clearInterval(timer)
  }, [left])

  const latest = React.useRef({ elapsed, mic, chatVisible: false })
  React.useEffect(() => {
    latest.current = { elapsed, mic, chatVisible: panelOpen && panel === 'chat' }
  })

  React.useEffect(() => {
    if (left || !SCRIPT[lineIndex]) return
    const timer = window.setTimeout(() => {
      let next = lineIndex + 1
      while (SCRIPT[next]?.from === 'me' && !latest.current.mic) next++
      setLineIndex(next)
      const upcoming = SCRIPT[next]
      if (!upcoming) return
      setSaid((entries) => [...entries, { index: next, at: latest.current.elapsed }])
      // Whoever gets to speak puts the hand down
      setHands((ids) => ids.filter((id) => id !== upcoming.from))
      const cue = CHAT_CUES[next]
      if (cue) {
        setMessages((items) => [...items, { id: `cue-${next}`, at: latest.current.elapsed, ...cue }])
        if (!latest.current.chatVisible) setUnread((count) => count + 1)
      }
    }, SCRIPT[lineIndex].seconds * 1000)
    return () => window.clearTimeout(timer)
  }, [lineIndex, left])

  React.useEffect(() => {
    const log = logRef.current
    if (log) log.scrollTop = log.scrollHeight
  }, [said.length, messages.length, panel, panelOpen])

  React.useEffect(() => {
    if (left) return
    const listen = (event: KeyboardEvent) => {
      if ((event.target as HTMLElement).closest('input, textarea') || event.metaKey || event.ctrlKey || event.altKey) return
      const key = event.key.toLowerCase()
      if (key === 'm') setMic((value) => !value)
      else if (key === 'v') setCamera((value) => !value)
      else if (key === 'c') setCaptions((value) => !value)
    }
    window.addEventListener('keydown', listen)
    return () => window.removeEventListener('keydown', listen)
  }, [left])

  const showPanel = (next: Panel, open: boolean) => {
    setPanel(next)
    setPanelOpen(open)
    if (open && next === 'chat') setUnread(0)
  }

  const send = (event: React.FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    setMessages([...messages, { id: `mine-${nextId.current++}`, from: 'me', at: elapsed, text }])
    setDraft('')
  }

  const react = (emoji: string) => {
    const id = nextId.current++
    setReactions((items) => [...items, { id, emoji, x: (id * 37) % 60 }])
    window.setTimeout(() => setReactions((items) => items.filter((item) => item.id !== id)), 2600)
  }

  const saveTranscript = () => {
    const text = said.map((entry) => `${clock(entry.at)} ${personOf(SCRIPT[entry.index]!.from).name}: ${SCRIPT[entry.index]!.text}`).join('\n')
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'transcript.txt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  if (left) {
    return (
      <main data-slot="video-meeting" className="glaze-accent-mint flex min-h-dvh flex-col items-center justify-center bg-glaze-canvas px-5 py-6 text-glaze-n900">
        <Tile className="min-h-0 w-full max-w-md items-center gap-6 px-6 py-10 text-center">
          <AvatarGroup aria-hidden>
            {PEOPLE.map((person) => <Avatar key={person.id} hue={person.hue}><AvatarFallback>{person.initials}</AvatarFallback></Avatar>)}
          </AvatarGroup>
          <div className="flex flex-col gap-2">
            <h1 className="m-0 text-lg font-semibold">你已离开会议</h1>
            <span className="font-glaze-display text-6xl font-bold tracking-tight">{clock(elapsed)}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button onClick={() => setLeft(false)}>重新加入</Button>
            <Button variant="secondary" onClick={saveTranscript}>保存转写</Button>
          </div>
        </Tile>
      </main>
    )
  }

  const participant = (person: Person, className?: string, compact = false) => (
    <Participant
      key={person.id}
      person={person}
      camera={person.id === 'me' ? camera : person.camera}
      muted={person.id === 'me' ? !mic : speaking !== person.id}
      talking={speaking === person.id}
      hand={hands.includes(person.id)}
      pinned={pinned === person.id}
      compact={compact}
      onPin={() => setPinned(pinned === person.id ? null : person.id)}
      className={className}
    />
  )

  const lastSpeaker = speaking ?? SCRIPT[said.at(-1)!.index]!.from
  const featured = pinned ?? (sharing ? null : view === 'speaker' ? lastSpeaker : null)
  const focused = featured !== null || sharing
  const overlaid = !sharing || featured !== null
  const raised = hands.includes('me')

  return (
    <main data-slot="video-meeting" className="glaze-accent-mint flex min-h-dvh flex-col gap-4 bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 sm:pb-8 lg:h-dvh lg:min-h-160">
      <header className="flex min-h-10 flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-3">
          <h1 className="m-0 font-glaze-display text-2xl font-semibold tracking-tight">图书馆夜间开放</h1>
          <span role="timer" className="text-sm text-glaze-n600">{clock(elapsed)}</span>
        </div>
        {!sharing && (
          <SegmentedControl
            aria-label="画面"
            value={pinned ? 'speaker' : view}
            onValueChange={(next) => { setPinned(null); setView(next) }}
            options={[{ value: 'grid', label: '网格' }, { value: 'speaker', label: '演讲者' }]}
          />
        )}
      </header>

      <div className="flex min-h-0 flex-1 flex-col gap-4 lg:flex-row">
        <section aria-label="画面" className="relative flex min-w-0 flex-col gap-4 lg:flex-1">
          {focused ? (
            <>
              <div className="-m-1 flex h-24 shrink-0 gap-3 overflow-x-auto p-1 lg:h-28">
                {PEOPLE.filter((person) => person.id !== featured).map((person) => participant(person, 'aspect-4/3 h-full shrink-0', true))}
              </div>
              {featured ? participant(personOf(featured), 'w-full max-lg:aspect-4/3 lg:flex-1') : <SharedSlide />}
            </>
          ) : (
            <div className="grid min-h-0 flex-1 auto-rows-fr grid-cols-2 gap-4 md:grid-cols-3">{PEOPLE.map((person) => participant(person, 'max-lg:aspect-4/3'))}</div>
          )}

          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            <AnimatePresence>
              {reactions.map((item) => (
                <motion.span
                  key={item.id}
                  className="absolute bottom-24 text-5xl"
                  style={{ insetInlineStart: `${20 + item.x}%` }}
                  initial={{ y: 0, opacity: 0, scale: 0.6 }}
                  animate={{ y: reducedMotion ? 0 : -320, opacity: [0, 1, 1, 0], scale: 1 }}
                  transition={{ duration: 2.4, ease: 'easeOut' }}
                >
                  {item.emoji}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>

          {captions && (
            <div
              aria-live="polite"
              className={cn(
                'pointer-events-none max-lg:min-h-24',
                overlaid ? 'lg:absolute lg:inset-x-6 lg:bottom-5' : 'lg:min-h-20',
              )}
            >
              {line && speaking && (
                <div className={cn('mx-auto w-full rounded-overlay bg-glaze-n0 px-4 py-3', overlaid && 'lg:w-fit lg:max-w-2xl lg:shadow-glaze-overlay')}>
                  <RunningCaption key={lineIndex} line={line} />
                </div>
              )}
            </div>
          )}
        </section>

        {panelOpen && (
          <Tile render={<aside aria-label="会议记录" />} className="min-h-0 shrink-0 p-5 max-lg:h-112 lg:w-88">
            <Tabs value={panel} onValueChange={(next) => showPanel(next as Panel, true)} className="min-h-0 flex-1">
              <TabsList aria-label="会议记录" className="w-full">
                <TabsTrigger value="transcript" className="px-2">转写</TabsTrigger>
                <TabsTrigger value="chat" className="px-2">
                  聊天
                  {unread > 0 && <CountBadge count={unread} hue="ink" aria-label={`${unread} 条未读`} />}
                </TabsTrigger>
                <TabsTrigger value="people" className="px-2">{`成员 ${PEOPLE.length}`}</TabsTrigger>
              </TabsList>
              <TabsContent value="transcript" className="flex min-h-0 flex-1 flex-col">
                <Lines
                  ref={logRef}
                  label="转写"
                  items={said.map((entry) => ({ id: String(entry.index), at: entry.at, from: SCRIPT[entry.index]!.from, text: SCRIPT[entry.index]!.text }))}
                />
              </TabsContent>
              <TabsContent value="chat" className="flex min-h-0 flex-1 flex-col gap-4">
                <Lines ref={logRef} label="聊天" items={messages} />
                <form onSubmit={send}>
                  <InputGroup className="pe-2">
                    <InputGroupInput aria-label="消息" placeholder="发给所有人" autoComplete="off" value={draft} onChange={(event) => setDraft(event.target.value)} />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton type="submit" aria-label="发送" disabled={!draft.trim()} className="size-7 text-glaze-n900"><PaperPlaneRightIcon size={18} weight="fill" /></InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                </form>
              </TabsContent>
              <TabsContent value="people" className="min-h-0 flex-1 overflow-y-auto">
                <ul className="m-0 flex list-none flex-col gap-1 p-0">
                  {PEOPLE.map((person) => {
                    const muted = person.id === 'me' ? !mic : speaking !== person.id
                    return (
                      <li key={person.id} className="flex min-h-14 items-center gap-3">
                        <Avatar aria-hidden hue={person.hue}><AvatarFallback>{person.initials}</AvatarFallback></Avatar>
                        <span className="flex min-w-0 flex-1 flex-col">
                          <span className="truncate text-sm font-medium">{person.name}</span>
                          <span className="truncate text-xs text-glaze-n600">{person.role}</span>
                        </span>
                        {hands.includes(person.id) && (
                          <Button size="sm" variant="soft" hue="lemon" onClick={() => setHands(hands.filter((id) => id !== person.id))}>
                            <HandPalmIcon size={14} weight="fill" aria-hidden />
                            放下
                          </Button>
                        )}
                        {muted ? <MicrophoneSlashIcon size={18} className="text-glaze-n500" aria-label="已静音" /> : <MicrophoneIcon size={18} weight="fill" className="text-glaze-accent-700" aria-label="麦克风已开" />}
                      </li>
                    )
                  })}
                </ul>
              </TabsContent>
            </Tabs>
          </Tile>
        )}
      </div>

      <Toolbar aria-label="通话控制" className="mx-auto flex-nowrap bg-glaze-n0 p-2 max-lg:sticky max-lg:bottom-4 max-lg:z-20 max-lg:shadow-glaze-overlay sm:gap-2">
        <CallButton label={mic ? '静音 M' : '取消静音 M'} off={!mic} onClick={() => setMic(!mic)}>{mic ? <MicrophoneIcon size={20} weight="fill" /> : <MicrophoneSlashIcon size={20} weight="fill" />}</CallButton>
        <CallButton label={camera ? '关闭摄像头 V' : '打开摄像头 V'} off={!camera} onClick={() => setCamera(!camera)}>{camera ? <VideoCameraIcon size={20} weight="fill" /> : <VideoCameraSlashIcon size={20} weight="fill" />}</CallButton>
        <ToolbarSeparator className="max-sm:hidden" />
        <CallButton label="共享屏幕" aria-pressed={sharing} onClick={() => { setPinned(null); setSharing(!sharing) }}><PresentationChartIcon size={20} /></CallButton>
        <CallButton label="举手" aria-pressed={raised} onClick={() => setHands(raised ? hands.filter((id) => id !== 'me') : [...hands, 'me'])}><HandPalmIcon size={20} weight={raised ? 'fill' : 'regular'} /></CallButton>
        <Popover>
          <CallButton label="表情回应" render={<PopoverTrigger />}><SmileyIcon size={20} /></CallButton>
          <PopoverContent side="top" aria-label="表情回应" className="glaze-accent-mint flex w-auto flex-row gap-1 rounded-full p-1.5">
            {REACTIONS.map((emoji) => (
              <Button key={emoji} variant="ghost" size="icon" className="size-11 text-2xl" onClick={() => react(emoji)}>{emoji}</Button>
            ))}
          </PopoverContent>
        </Popover>
        <CallButton label="字幕 C" aria-pressed={captions} onClick={() => setCaptions(!captions)}><ClosedCaptioningIcon size={20} /></CallButton>
        <CallButton
          label={!panelOpen && unread ? `侧栏，${unread} 条未读` : '侧栏'}
          aria-pressed={panelOpen}
          onClick={() => showPanel(panel, !panelOpen)}
          className="relative max-lg:hidden"
        >
          <SidebarSimpleIcon size={20} className="-scale-x-100 rtl:scale-x-100" />
          {!panelOpen && unread > 0 && <CountBadge aria-hidden count={unread} hue="ink" className="absolute -end-1 -top-1" />}
        </CallButton>
        <ToolbarSeparator className="max-sm:hidden" />
        <ToolbarButton
          onClick={() => setLeft(true)}
          className="h-10 shrink-0 bg-glaze-coral-100 text-glaze-coral-700 [--glaze-hit-size:40px] hover:bg-glaze-coral-300/70 hover:text-glaze-coral-700 max-[360px]:h-8 sm:h-11 sm:px-5"
        >
          <PhoneDisconnectIcon size={20} weight="fill" aria-hidden />
          <span className="max-sm:sr-only">离开</span>
        </ToolbarButton>
      </Toolbar>
    </main>
  )
}
