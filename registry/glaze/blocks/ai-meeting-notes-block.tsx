import * as React from 'react'
import { MagnifyingGlassIcon, PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback, AvatarGroup } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { CopyButton } from '@/components/ui/copy-button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Tile } from '@/components/ui/tile'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type AiMeetingNotesBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export interface AiMeetingNotesBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Meeting name shown as the heading */
  title?: string
  /** Formatted date and time */
  subtitle?: string
  /** Length in seconds */
  duration?: number
  /** People in the meeting; actions and transcript lines refer to them by ID */
  speakers?: MeetingSpeaker[]
  /** Key points, each linked to a second in the recording */
  summary?: MeetingSummaryPoint[]
  /** Action items; pass it together with onActionsChange to control the list */
  actions?: MeetingAction[]
  /** Action items the block starts with when it manages the list itself */
  defaultActions?: MeetingAction[]
  /** Called with the next list when an action item is checked or unchecked */
  onActionsChange?: (actions: MeetingAction[], eventDetails: AiMeetingNotesBlockChangeEventDetails) => void
  /** Transcript lines in the order they were spoken */
  transcript?: MeetingUtterance[]
  /** Called when an action item is checked or unchecked */
  onActionToggle?: (id: string, done: boolean) => void
}

export interface MeetingSpeaker {
  /** ID that actions and transcript lines point to */
  id: string
  /** Display name; its first character is the avatar text */
  name: string
  /** Color of the avatar and of the speaker's bars on the timeline */
  hue: Hue
}

export interface MeetingSummaryPoint {
  /** The point as one sentence */
  text: string
  /** Second in the recording this point comes from */
  at: number
}

export interface MeetingAction {
  /** Unique ID of the action item */
  id: string
  /** What has to be done */
  text: string
  /** Speaker ID of the person in charge */
  owner: string
  /** Formatted due date */
  due: string
  /** Whether the item is checked off */
  done?: boolean
}

export interface MeetingUtterance {
  /** Second in the recording */
  at: number
  /** Speaker ID */
  speaker: string
  /** What was said */
  text: string
}

const DEFAULT_SPEAKERS: MeetingSpeaker[] = [
  { id: 'lin', name: '林知夏', hue: 'periwinkle' },
  { id: 'zhou', name: '周明哲', hue: 'sky' },
  { id: 'xu', name: '许清禾', hue: 'mint' },
]

const DEFAULT_SUMMARY: MeetingSummaryPoint[] = [
  { text: '会员改版定在 11 月 12 日上线，避开大促冻结期。', at: 94 },
  { text: '老用户保留原价到年底，新价格只对新订阅生效。', at: 312 },
  { text: '退款入口从二级页面移到订阅详情，预计客服咨询减少三成。', at: 655 },
]

const DEFAULT_ACTIONS: MeetingAction[] = [
  { id: 'a1', text: '补全价格迁移的回滚方案', owner: 'zhou', due: '10/20', done: true },
  { id: 'a2', text: '更新帮助中心的退款说明', owner: 'xu', due: '10/23' },
  { id: 'a3', text: '确认大促冻结的具体日期', owner: 'lin', due: '10/24' },
]

const DEFAULT_TRANSCRIPT: MeetingUtterance[] = [
  { at: 12, speaker: 'lin', text: '先过一下会员改版的时间，再看价格和退款。' },
  { at: 58, speaker: 'zhou', text: '后端 11 月第一周能提测，迁移脚本已经在预发跑过两遍。' },
  { at: 94, speaker: 'lin', text: '那就 11 月 12 日上线，大促冻结前收尾。' },
  { at: 236, speaker: 'xu', text: '老用户最关心会不会涨价，上次改版这类咨询占了一半。' },
  { at: 312, speaker: 'lin', text: '老用户原价保留到年底，新价格只对新订阅生效。' },
  { at: 498, speaker: 'zhou', text: '可以，在订阅表加一个价格版本字段就行，回滚也简单。' },
  { at: 655, speaker: 'xu', text: '退款入口能不能放到订阅详情里？现在藏得太深。' },
  { at: 702, speaker: 'lin', text: '放，文案你来定，帮助中心也一起改。' },
]

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

export function AiMeetingNotesBlock({
  title = '会员改版评审',
  subtitle = '10 月 16 日 15:00',
  duration = 780,
  speakers = DEFAULT_SPEAKERS,
  summary = DEFAULT_SUMMARY,
  actions: actionsProp,
  defaultActions = DEFAULT_ACTIONS,
  onActionsChange,
  transcript = DEFAULT_TRANSCRIPT,
  onActionToggle,
  className,
  ...props
}: AiMeetingNotesBlockProps) {
  const [position, setPosition] = React.useState(94)
  const [playing, setPlaying] = React.useState(false)
  const [query, setQuery] = React.useState('')
  const [actions, setActions] = useControllableState<MeetingAction[], AiMeetingNotesBlockChangeEventDetails>(
    actionsProp,
    defaultActions,
    onActionsChange,
  )
  const done = actions.filter((item) => item.done)

  React.useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => {
      setPosition((current) => Math.min(duration, current + 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [playing, duration])

  const speakerOf = (id: string) => speakers.find((speaker) => speaker.id === id)
  const current = transcript.findLastIndex((item) => item.at <= position)
  const visible = transcript.filter((item) => item.text.toLowerCase().includes(query.trim().toLowerCase()))

  return (
    <section
      data-slot="ai-meeting-notes-block"
      className={cn('grid grid-cols-1 gap-4 lg:grid-cols-2', className)}
      {...props}
    >
      <Tile className="min-w-0 justify-start gap-6 p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col">
            <h3 className="m-0 truncate text-lg font-semibold">{title}</h3>
            <span className="text-sm text-glaze-n600">
              {subtitle} · {Math.round(duration / 60)} 分钟
            </span>
          </div>
          <AvatarGroup>
            {speakers.map((speaker) => (
              <Avatar key={speaker.id} hue={speaker.hue} size="sm">
                <AvatarFallback>{speaker.name.slice(0, 1)}</AvatarFallback>
              </Avatar>
            ))}
          </AvatarGroup>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-glaze-n600">要点</span>
            <CopyButton
              size="sm"
              variant="ghost"
              value={() => summary.map((point) => `- ${point.text}`).join('\n')}
            />
          </div>
          <ul className="m-0 flex list-none flex-col gap-3 p-0">
            {summary.map((point) => (
              <li key={point.at} className="flex items-start gap-3 text-base leading-relaxed">
                <button
                  type="button"
                  onClick={() => setPosition(point.at)}
                  className="glaze-hit-area mt-0.5 h-6 w-12 shrink-0 cursor-pointer rounded-full bg-glaze-accent-100 text-xs font-medium text-glaze-accent-700 tabular-nums outline-none hover:bg-glaze-accent-300 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
                >
                  {formatTime(point.at)}
                </button>
                {point.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm text-glaze-n600">
            待办 {done.length}/{actions.length}
          </span>
          {actions.map((action) => {
            const owner = speakerOf(action.owner)
            const checked = Boolean(action.done)
            return (
              <label
                key={action.id}
                className="-mx-3 flex cursor-pointer items-center gap-3 rounded-item px-3 py-2 hover:bg-glaze-n25"
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={(value, details) => {
                    const next = actions.map((item) => (item.id === action.id ? { ...item, done: value } : item))
                    if (!setActions(next, createChangeEventDetails('item-press', details.event))) return
                    onActionToggle?.(action.id, value)
                  }}
                />
                <span className={cn('min-w-0 flex-1 text-sm', checked && 'text-glaze-n600 line-through')}>
                  {action.text}
                </span>
                <span className="text-sm text-glaze-n600 tabular-nums">{action.due}</span>
                {owner && (
                  <Avatar hue={owner.hue} size="xs" title={owner.name}>
                    <AvatarFallback>{owner.name.slice(0, 1)}</AvatarFallback>
                  </Avatar>
                )}
              </label>
            )
          })}
        </div>
      </Tile>

      <Tile className="min-w-0 gap-4 p-6">
        <div className="flex items-center gap-3">
          <Button size="icon" aria-label={playing ? '暂停' : '播放'} onClick={() => setPlaying(!playing)}>
            {playing ? <PauseIcon size={16} weight="fill" /> : <PlayIcon size={16} weight="fill" />}
          </Button>
          {/* One bar per utterance in the speaker's color; click to jump */}
          <div className="flex h-10 min-w-0 flex-1 items-center gap-1">
            {transcript.map((item, index) => {
              const end = transcript[index + 1]?.at ?? duration
              const hue = speakerOf(item.speaker)?.hue ?? 'accent'
              return (
                <button
                  key={item.at}
                  type="button"
                  aria-label={`跳到 ${formatTime(item.at)}`}
                  onClick={() => setPosition(item.at)}
                  className="glaze-hit-area [--glaze-hit-size:0px] h-6 min-w-1.5 cursor-pointer rounded-thumb outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
                  style={{
                    flexGrow: end - item.at,
                    backgroundColor: HUE_PALETTES[hue][index === current ? 500 : 300],
                    opacity: index > current ? 0.55 : 1,
                  }}
                />
              )
            })}
          </div>
          <span className="shrink-0 text-sm text-glaze-n600 tabular-nums">
            {formatTime(position)} / {formatTime(duration)}
          </span>
        </div>

        <InputGroup size="sm">
          <InputGroupAddon>
            <MagnifyingGlassIcon size={16} />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="搜索逐字稿"
            placeholder="搜索逐字稿"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </InputGroup>

        <ScrollArea className="-mx-3 h-96">
          <div className="flex flex-col gap-1">
            {visible.map((item) => {
              const speaker = speakerOf(item.speaker)
              const active = item === transcript[current]
              return (
                <button
                  key={item.at}
                  type="button"
                  aria-current={active || undefined}
                  onClick={() => setPosition(item.at)}
                  className={cn(
                    'flex w-full cursor-pointer items-start gap-3 rounded-item px-3 py-2.5 text-start outline-none hover:bg-glaze-n25 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset',
                    active && 'bg-glaze-n25',
                  )}
                >
                  <Avatar hue={speaker?.hue} size="sm">
                    <AvatarFallback>{speaker?.name.slice(0, 1)}</AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="flex justify-between gap-2 text-sm">
                      <span className="font-semibold">{speaker?.name}</span>
                      <span className="text-glaze-n600 tabular-nums">{formatTime(item.at)}</span>
                    </span>
                    <span className="text-sm leading-relaxed text-glaze-n700">{item.text}</span>
                  </span>
                </button>
              )
            })}
            {visible.length === 0 && (
              <span className="grid h-32 place-items-center text-sm text-glaze-n600">没有找到</span>
            )}
          </div>
        </ScrollArea>
      </Tile>
    </section>
  )
}
