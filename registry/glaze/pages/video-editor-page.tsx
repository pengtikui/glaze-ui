import * as React from 'react'
import {
  ArrowArcLeftIcon,
  ArrowArcRightIcon,
  ArrowsInLineHorizontalIcon,
  EyeIcon,
  EyeSlashIcon,
  FilmStripIcon,
  MagnifyingGlassMinusIcon,
  MagnifyingGlassPlusIcon,
  MusicNotesIcon,
  PauseIcon,
  PlayIcon,
  ScissorsIcon,
  SkipBackIcon,
  SkipForwardIcon,
  SpeakerHighIcon,
  SpeakerSlashIcon,
  TextTIcon,
  TrashIcon,
  type Icon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { ItemIcon } from '@/components/ui/item-icon'
import { KeyValueItem, KeyValueLabel, KeyValueList, KeyValueValue } from '@/components/ui/key-value-list'
import { Meter } from '@/components/ui/meter'
import { NumberField, NumberFieldGroup, NumberFieldLabel } from '@/components/ui/number-field'
import { ScrubSlider, ScrubSliderLabel, ScrubSliderValue } from '@/components/ui/scrub-slider'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/components/ui/toolbar'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { SCENES } from '@/lib/scenes'
import { alpha } from '@/lib/tokens'

type TrackId = 'title' | 'video' | 'music'
type Position = 'top' | 'center' | 'bottom'
type Ratio = '16:9' | '1:1' | '9:16'

interface Clip {
  id: string
  track: TrackId
  /** Key of FOOTAGE or MUSIC; empty for a title */
  source: string
  /** Seconds from the start of the film */
  start: number
  duration: number
  /** Seconds skipped at the head of the source */
  offset: number
  speed: number
  volume: number
  text: string
  position: Position
}

interface History {
  past: Clip[][]
  clips: Clip[]
  future: Clip[][]
}

/** Source length in seconds */
const FOOTAGE: Record<string, { name: string; length: number; photo: string }> = {
  dawn: { name: '山谷清晨', length: 12, photo: SCENES.dawn },
  forest: { name: '林间小路', length: 10, photo: SCENES.forest },
  lake: { name: '湖上帆船', length: 14, photo: SCENES.lake },
  cabin: { name: '湖边木屋', length: 9, photo: SCENES.lakeside },
  sunset: { name: '日落归航', length: 15, photo: SCENES.sunset },
  night: { name: '露营星空', length: 11, photo: SCENES.night },
  snow: { name: '雪山缆车', length: 8, photo: SCENES.snow },
}

const MUSIC: Record<string, { name: string; length: number; seed: number }> = {
  breeze: { name: '晚风', length: 96, seed: 3 },
  campfire: { name: '营火', length: 120, seed: 8 },
}

const clip = (value: Partial<Clip> & Pick<Clip, 'id' | 'track' | 'start' | 'duration'>): Clip => ({
  source: '',
  offset: 0,
  speed: 1,
  volume: 80,
  text: '',
  position: 'bottom',
  ...value,
})

const FIRST_CUT: Clip[] = [
  clip({ id: 't1', track: 'title', start: 0.8, duration: 4.2, text: '湖边三天', position: 'center' }),
  clip({ id: 't2', track: 'title', start: 6.5, duration: 4, text: '第一天，沿着松林进山' }),
  clip({ id: 't3', track: 'title', start: 13, duration: 4.5, text: '下午起风，正好出船' }),
  clip({ id: 't4', track: 'title', start: 20, duration: 4, text: '木屋只有六间，要早订' }),
  clip({ id: 't5', track: 'title', start: 34.5, duration: 4.5, text: '明年夏天再来', position: 'center' }),
  clip({ id: 'v1', track: 'video', source: 'dawn', start: 0, duration: 6, offset: 2, volume: 30 }),
  clip({ id: 'v2', track: 'video', source: 'forest', start: 6, duration: 5.5, volume: 40 }),
  clip({ id: 'v3', track: 'video', source: 'lake', start: 11.5, duration: 7.5, offset: 3, volume: 45 }),
  clip({ id: 'v4', track: 'video', source: 'cabin', start: 19, duration: 6, offset: 1, volume: 20 }),
  clip({ id: 'v5', track: 'video', source: 'sunset', start: 25, duration: 8, offset: 2, volume: 35 }),
  clip({ id: 'v6', track: 'video', source: 'night', start: 33, duration: 7, offset: 1.5, volume: 25 }),
  clip({ id: 'm1', track: 'music', source: 'breeze', start: 0, duration: 24, offset: 8 }),
  clip({ id: 'm2', track: 'music', source: 'campfire', start: 24, duration: 16, offset: 12, volume: 70 }),
]

const TRACKS: { id: TrackId; name: string; icon: Icon; height: string; clip: string; mute: string; unmute: string }[] = [
  { id: 'title', name: '字幕', icon: TextTIcon, height: 'h-9', clip: 'bg-glaze-lemon-100 text-glaze-lemon-900', mute: '隐藏字幕', unmute: '显示字幕' },
  { id: 'video', name: '画面', icon: FilmStripIcon, height: 'h-20', clip: 'bg-glaze-periwinkle-100 text-glaze-periwinkle-900', mute: '关闭原声', unmute: '打开原声' },
  { id: 'music', name: '音乐', icon: MusicNotesIcon, height: 'h-12', clip: 'bg-glaze-mint-100 text-glaze-mint-900', mute: '关闭音乐', unmute: '打开音乐' },
]

const POSITION_CLASS: Record<Position, string> = { top: 'items-start', center: 'items-center', bottom: 'items-end' }
const RATIO_VALUE: Record<Ratio, number> = { '16:9': 16 / 9, '1:1': 1, '9:16': 9 / 16 }

/** Where the playhead opens, in seconds */
const START = 14.2
const MIN_LENGTH = 0.5
const ZOOM = { min: 8, max: 90 }
/** Width of the track names, in px */
const GUTTER = 72
const SNAP_PX = 8

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const round = (value: number) => Math.round(value * 100) / 100
const endOf = (item: Clip) => item.start + item.duration
const covers = (item: Clip, time: number) => time >= item.start && time < endOf(item)
const nameOf = (item: Clip) => (item.track === 'title' ? item.text : (FOOTAGE[item.source] ?? MUSIC[item.source])!.name)
const sourceLength = (item: Clip) => (FOOTAGE[item.source] ?? MUSIC[item.source])?.length ?? Infinity

const timecode = (seconds: number) => {
  const tenths = Math.floor(seconds * 10 + 0.001)
  return `${String(Math.floor(tenths / 600)).padStart(2, '0')}:${String(Math.floor(tenths / 10) % 60).padStart(2, '0')}.${tenths % 10}`
}

const srtTime = (seconds: number) => {
  const ms = Math.round(seconds * 1000)
  const pad = (value: number, size = 2) => String(value).padStart(size, '0')
  return `${pad(Math.floor(ms / 3600000))}:${pad(Math.floor(ms / 60000) % 60)}:${pad(Math.floor(ms / 1000) % 60)},${pad(ms % 1000, 3)}`
}

/** Loudness of a song at a moment, 0–1. Stands in for decoded audio. */
const loudness = (seed: number, time: number) => {
  const beat = Math.abs(Math.sin(time * 2.1 + seed)) * 0.45
  const phrase = Math.abs(Math.sin(time * 0.31 + seed * 2)) * 0.3
  const grain = Math.abs(Math.sin(time * 12.9898 * seed) * 43.5) % 0.25
  return clamp(0.1 + beat + phrase + grain, 0.08, 1)
}

/** The free spot on the clip's track closest to where it is wanted */
function place(clips: Clip[], item: Clip, wanted: number) {
  const neighbors = clips.filter((other) => other.track === item.track && other.id !== item.id).sort((a, b) => a.start - b.start)
  let best = Infinity
  let cursor = 0
  for (const next of [...neighbors, { start: Infinity, duration: 0 }]) {
    const latest = next.start - item.duration
    if (latest >= cursor - 0.001) {
      const start = clamp(wanted, cursor, Math.max(cursor, latest))
      if (Math.abs(start - wanted) < Math.abs(best - wanted)) best = start
    }
    cursor = next.start + next.duration
  }
  return round(best)
}

function Waveform({ item }: { item: Clip }) {
  const path = React.useMemo(() => {
    const seed = MUSIC[item.source]!.seed
    return Array.from({ length: Math.floor(item.duration * 4) }, (_, index) => {
      const at = (index + 0.5) / 4
      const half = (loudness(seed, item.offset + at) * item.volume) / 200
      return `M${at} ${0.5 - half}V${0.5 + half}`
    }).join('')
  }, [item.source, item.offset, item.duration, item.volume])
  return (
    <svg aria-hidden viewBox={`0 0 ${item.duration} 1`} preserveAspectRatio="none" className="absolute inset-x-0 top-5 h-6 w-full text-glaze-mint-500">
      <path d={path} stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

function ToolButton({ label, shortcut, className, ...props }: React.ComponentProps<typeof ToolbarButton> & { label: string; shortcut?: string }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<ToolbarButton aria-label={label} className={cn('size-8 px-0 [--glaze-hit-size:36px]', className)} {...props} />} />
      <TooltipContent>{shortcut ? `${label} ${shortcut}` : label}</TooltipContent>
    </Tooltip>
  )
}

/** Seconds on the timeline, typed or stepped by a tenth */
function SecondsField({ label, value, min, onValueChange, onValueCommitted }: { label: string; value: number; min: number; onValueChange: (value: number) => void; onValueCommitted: () => void }) {
  return (
    <NumberField
      value={value}
      min={min}
      step={0.1}
      largeStep={1}
      format={{ minimumFractionDigits: 1, maximumFractionDigits: 1 }}
      onValueChange={(next) => next !== null && onValueChange(next)}
      onValueCommitted={onValueCommitted}
      className="flex-row items-center justify-between"
    >
      <NumberFieldLabel className="font-medium">{label}</NumberFieldLabel>
      <NumberFieldGroup className="w-32" />
    </NumberField>
  )
}

/** A short trip film on a three-track timeline: move, trim, and split clips under a live preview. */
export function VideoEditorPage() {
  const reducedMotion = useReducedMotion()
  const [history, setHistory] = React.useState<History>({ past: [], clips: FIRST_CUT, future: [] })
  const [selectedId, setSelectedId] = React.useState<string | null>('v3')
  const [time, setTime] = React.useState(START)
  const [playing, setPlaying] = React.useState(false)
  const [zoom, setZoom] = React.useState(24)
  const [muted, setMuted] = React.useState<TrackId[]>([])
  const [ratio, setRatio] = React.useState<Ratio>('16:9')
  const scrollRef = React.useRef<HTMLDivElement>(null)
  // Clips before the current drag or slide, so the whole gesture is one undo step
  const beforeRef = React.useRef<Clip[] | null>(null)
  const nextId = React.useRef(1)

  const { clips } = history
  const selected = clips.find((item) => item.id === selectedId)
  const total = Math.max(0, ...clips.map(endOf))
  const now = Math.min(time, total)
  const under = (track: TrackId) => clips.find((item) => item.track === track && covers(item, Math.min(now, total - 0.01)))
  const shownVideo = under('video')
  const shownTitle = muted.includes('title') ? undefined : under('title')
  const song = under('music')
  const splittable = [selected, shownVideo].find((item) => item && now - item.start >= MIN_LENGTH && endOf(item) - now >= MIN_LENGTH)

  const level = playing
    ? Math.max(
        song && !muted.includes('music') ? (loudness(MUSIC[song.source]!.seed, song.offset + now - song.start) * song.volume) / 100 : 0,
        shownVideo && !muted.includes('video') ? (loudness(5, now) * shownVideo.volume) / 100 : 0,
      )
    : 0

  const fit = React.useCallback((length: number) => {
    const box = scrollRef.current
    if (box) setZoom(clamp((box.clientWidth - GUTTER - 40) / length, ZOOM.min, ZOOM.max))
  }, [])

  React.useEffect(() => {
    const box = scrollRef.current
    if (!box) return
    // On a phone the whole film would be too small to grab, so start close in on the playhead
    if (box.clientWidth >= 640) fit(40)
    else box.scrollLeft = 24 * START - 120
  }, [fit])

  React.useEffect(() => {
    if (!playing) return
    let frame = 0
    let last = performance.now()
    const tick = (at: number) => {
      const passed = (at - last) / 1000
      last = at
      setTime((value) => Math.min(value + passed, total))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, total])

  React.useEffect(() => {
    if (playing && time >= total) setPlaying(false)
  }, [playing, time, total])

  // Keep the playhead in view while it runs
  React.useEffect(() => {
    const box = scrollRef.current
    if (!box || !playing) return
    const x = now * zoom - box.scrollLeft
    const width = box.clientWidth - GUTTER
    if (x > width - 40 || x < 0) box.scrollLeft = now * zoom - 40
  }, [now, zoom, playing])

  /** Every step of a gesture starts from the clips as they were when it began */
  const preview = (update: (before: Clip[]) => Clip[]) => {
    const before = (beforeRef.current ??= clips)
    setHistory((current) => ({ ...current, clips: update(before) }))
  }

  const settle = () => {
    const before = beforeRef.current
    beforeRef.current = null
    if (!before) return
    setHistory((current) =>
      before === current.clips ? current : { past: [...current.past, before].slice(-50), clips: current.clips, future: [] },
    )
  }

  const commit = (update: (before: Clip[]) => Clip[]) => {
    settle()
    preview(update)
    settle()
  }

  const patch = (id: string, change: Partial<Clip>) => (items: Clip[]) =>
    items.map((item) => (item.id === id ? { ...item, ...change } : item))

  const undo = () => {
    settle()
    setHistory((current) => {
      const previous = current.past.at(-1)
      return previous ? { past: current.past.slice(0, -1), clips: previous, future: [current.clips, ...current.future] } : current
    })
  }

  const redo = () =>
    setHistory((current) => {
      const [next, ...future] = current.future
      return next ? { past: [...current.past, current.clips], clips: next, future } : current
    })

  const togglePlay = () => {
    if (!playing && now >= total) setTime(0)
    setPlaying(!playing)
  }

  const seek = (value: number) => {
    setPlaying(false)
    setTime(round(clamp(value, 0, total)))
  }

  const split = () => {
    if (!splittable) return
    const id = `new-${nextId.current++}`
    const head = round(now - splittable.start)
    commit((items) => [
      ...items.map((item) => (item.id === splittable.id ? { ...item, duration: head } : item)),
      {
        ...splittable,
        id,
        start: round(splittable.start + head),
        duration: round(splittable.duration - head),
        offset: round(splittable.offset + head * splittable.speed),
      },
    ])
    setSelectedId(id)
  }

  const remove = () => {
    if (!selected) return
    commit((items) => items.filter((item) => item.id !== selected.id))
    setSelectedId(null)
  }

  const add = (track: TrackId, source = '') => {
    const created = clip({
      id: `new-${nextId.current++}`,
      track,
      source,
      start: 0,
      duration: track === 'title' ? 3 : track === 'video' ? Math.min(4, FOOTAGE[source]!.length) : 12,
      text: track === 'title' ? '新字幕' : '',
      volume: track === 'music' ? 80 : 30,
    })
    created.start = place(clips, created, now)
    commit((items) => [...items, created])
    setSelectedId(created.id)
    setPlaying(false)
    setTime(created.start)
  }

  /** Same footage in less or more time; later clips on the track close up or make room */
  const setSpeed = (id: string, speed: number) =>
    preview((items) => {
      const target = items.find((item) => item.id === id)!
      const duration = round((target.duration * target.speed) / speed)
      return items.map((item) =>
        item.id === id
          ? { ...item, speed, duration }
          : item.track === target.track && item.start >= endOf(target) - 0.001
            ? { ...item, start: round(item.start + duration - target.duration) }
            : item,
      )
    })

  /** The clip after moving or trimming by `delta` seconds, held to neighbors, the source, and nearby edges */
  const adjusted = (items: Clip[], item: Clip, mode: 'move' | 'start' | 'end', delta: number, snap = true): Clip => {
    const edges = snap ? [0, now, ...items.filter((other) => other.id !== item.id).flatMap((other) => [other.start, endOf(other)])] : []
    const pull = (value: number) => {
      const near = edges.reduce((best, edge) => (Math.abs(edge - value) < Math.abs(best - value) ? edge : best), Infinity)
      return Math.abs(near - value) * zoom <= SNAP_PX ? near : value
    }
    if (mode === 'move') {
      const wanted = Math.max(0, item.start + delta)
      const byStart = pull(wanted)
      const byEnd = pull(wanted + item.duration) - item.duration
      return { ...item, start: place(items, item, byStart !== wanted ? byStart : byEnd) }
    }
    const track = items.filter((other) => other.track === item.track && other.id !== item.id)
    if (mode === 'end') {
      const wall = Math.min(Infinity, ...track.filter((other) => other.start >= endOf(item) - 0.001).map((other) => other.start))
      const longest = item.start + (sourceLength(item) - item.offset) / item.speed
      const end = clamp(pull(endOf(item) + delta), item.start + MIN_LENGTH, Math.min(wall, longest))
      return { ...item, duration: round(end - item.start) }
    }
    const wall = Math.max(0, ...track.filter((other) => endOf(other) <= item.start + 0.001).map(endOf))
    const earliest = item.track === 'title' ? 0 : item.start - item.offset / item.speed
    const start = round(clamp(pull(item.start + delta), Math.max(wall, earliest), endOf(item) - MIN_LENGTH))
    return {
      ...item,
      start,
      duration: round(endOf(item) - start),
      offset: item.track === 'title' ? 0 : round(item.offset + (start - item.start) * item.speed),
    }
  }

  const drag = (event: React.PointerEvent<HTMLElement>, onMove: (dx: number, clientX: number) => void, onEnd?: () => void) => {
    const target = event.currentTarget
    const from = event.clientX
    target.setPointerCapture(event.pointerId)
    const move = (next: PointerEvent) => onMove(next.clientX - from, next.clientX)
    const end = () => {
      target.removeEventListener('pointermove', move)
      target.removeEventListener('pointerup', end)
      target.removeEventListener('pointercancel', end)
      onEnd?.()
    }
    target.addEventListener('pointermove', move)
    target.addEventListener('pointerup', end)
    target.addEventListener('pointercancel', end)
  }

  const startClipDrag = (event: React.PointerEvent<HTMLElement>, item: Clip, mode: 'move' | 'start' | 'end') => {
    event.stopPropagation()
    if (event.button !== 0) return
    // A finger on an unselected clip scrolls the timeline; the tap selects it
    if (event.pointerType === 'touch' && item.id !== selectedId) return
    setSelectedId(item.id)
    let moved = false
    drag(
      event,
      (dx) => {
        if (!moved && Math.abs(dx) < 3) return
        moved = true
        preview((items) => items.map((other) => (other.id === item.id ? adjusted(items, item, mode, dx / zoom) : other)))
      },
      settle,
    )
  }

  const scrub = (event: React.PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return
    const box = scrollRef.current!
    const timeAt = (clientX: number) => (clientX - box.getBoundingClientRect().left - GUTTER + box.scrollLeft) / zoom
    seek(timeAt(event.clientX))
    drag(event, (_, clientX) => seek(timeAt(clientX)))
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement
    if (target.closest('input, textarea, [role=dialog], [role=tablist]')) return
    const command = event.metaKey || event.ctrlKey
    const onClip = target.closest('[data-clip]')
    const direction = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0
    if (command && event.key.toLowerCase() === 'z') (event.shiftKey ? redo : undo)()
    else if (command) return
    else if (event.key === ' ' && (onClip || !target.closest('button'))) togglePlay()
    else if (event.key.toLowerCase() === 's') split()
    else if (event.key === 'Delete' || event.key === 'Backspace') remove()
    else if (event.key === 'Escape') setSelectedId(null)
    else if (event.key === 'Home') seek(0)
    else if (event.key === 'End') seek(total)
    else if (direction && onClip && selected)
      commit((items) =>
        items.map((item) =>
          item.id === selected.id
            ? adjusted(items, item, event.altKey ? 'end' : 'move', direction * (event.shiftKey ? 1 : 0.1), false)
            : item,
        ),
      )
    else if (direction) seek(now + direction * (event.shiftKey ? 1 : 0.1))
    else return
    event.preventDefault()
  }

  const keyRef = React.useRef(handleKeyDown)
  React.useEffect(() => {
    keyRef.current = handleKeyDown
  })
  React.useEffect(() => {
    const listen = (event: KeyboardEvent) => keyRef.current(event)
    window.addEventListener('keydown', listen)
    return () => window.removeEventListener('keydown', listen)
  }, [])

  const exportCaptions = () => {
    const text = clips
      .filter((item) => item.track === 'title')
      .sort((a, b) => a.start - b.start)
      .map((item, index) => `${index + 1}\n${srtTime(item.start)} --> ${srtTime(endOf(item))}\n${item.text}\n`)
      .join('\n')
    const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'captions.srt'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const titles = clips.filter((item) => item.track === 'title').sort((a, b) => a.start - b.start)
  const reshape = (id: string, mode: 'move' | 'end', delta: (item: Clip) => number) =>
    preview((items) => items.map((item) => (item.id === id ? adjusted(items, item, mode, delta(item), false) : item)))

  // Label the ruler about every 80px
  const step = [1, 2, 5, 10].find((value) => value * zoom >= 72) ?? 10
  const progress = shownVideo ? (now - shownVideo.start) / shownVideo.duration : 0

  const row = 'glaze-focus flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-control p-2 text-start text-sm transition-colors hover:bg-glaze-n25 aria-pressed:bg-glaze-accent-100'

  return (
    <main data-slot="video-editor" className="glaze-accent-periwinkle flex min-h-dvh flex-col gap-4 bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 lg:h-dvh lg:min-h-200">
      <header className="flex items-center justify-between gap-3">
        <h1 className="m-0 min-w-0 truncate font-glaze-display text-2xl font-semibold tracking-tight">湖边三天</h1>
        <Button disabled={titles.length === 0} onClick={exportCaptions}>导出字幕</Button>
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-[14rem_minmax(0,1fr)_16rem] lg:grid-rows-[minmax(0,1fr)_auto] xl:grid-cols-[18rem_minmax(0,1fr)_18rem]">
        <Tile render={<aside aria-label="素材" />} className="min-h-0 min-w-0 p-5 max-lg:order-4">
          <Tabs defaultValue="video" className="min-h-0 flex-1">
            <TabsList aria-label="素材" className="w-full">
              <TabsTrigger value="video" className="px-2">画面</TabsTrigger>
              <TabsTrigger value="music" className="px-2">音乐</TabsTrigger>
              <TabsTrigger value="title" className="px-2">字幕</TabsTrigger>
            </TabsList>
            <TabsContent value="video" className="-m-1 min-h-0 flex-1 overflow-y-auto p-1">
              <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:max-lg:grid-cols-4 lg:max-xl:grid-cols-1">
                {Object.entries(FOOTAGE).map(([id, item]) => (
                  <li key={id}>
                    <button type="button" onClick={() => add('video', id)} className="glaze-focus group flex w-full cursor-pointer flex-col gap-1.5 rounded-inner text-start">
                      <span className="relative block aspect-video w-full overflow-hidden rounded-inner">
                        <img src={item.photo} alt="" className="size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
                        <span className="glaze-on-dark absolute end-1.5 bottom-1.5 rounded-full bg-glaze-ink/80 px-1.5 text-2xs text-glaze-n0">{item.length} 秒</span>
                      </span>
                      <span className="truncate text-xs font-medium text-glaze-n700">{item.name}<span className="sr-only">，加入时间轴</span></span>
                    </button>
                  </li>
                ))}
              </ul>
            </TabsContent>
            <TabsContent value="music" className="-mx-2">
              {Object.entries(MUSIC).map(([id, item]) => (
                <button key={id} type="button" onClick={() => add('music', id)} className={row}>
                  <ItemIcon size="sm" hue="mint"><MusicNotesIcon aria-hidden /></ItemIcon>
                  <span className="min-w-0 flex-1 truncate font-medium">{item.name}<span className="sr-only">，加入时间轴</span></span>
                  <span className="text-xs text-glaze-n600">{Math.floor(item.length / 60)}:{String(item.length % 60).padStart(2, '0')}</span>
                </button>
              ))}
            </TabsContent>
            <TabsContent value="title" className="-m-2 flex min-h-0 flex-1 flex-col overflow-y-auto p-2">
              <Button variant="soft" className="mb-2" onClick={() => add('title')}>
                <TextTIcon size={16} aria-hidden />
                加字幕
              </Button>
              {titles.map((item) => (
                <button key={item.id} type="button" aria-pressed={item.id === selectedId} onClick={() => { setSelectedId(item.id); seek(item.start) }} className={row}>
                  <span className="min-w-0 flex-1 truncate font-medium">{item.text || '空字幕'}</span>
                  <span className="text-xs text-glaze-n600">{timecode(item.start)}</span>
                </button>
              ))}
            </TabsContent>
          </Tabs>
        </Tile>

        <Tile render={<section aria-label="预览" />} className="min-h-0 min-w-0 gap-4 p-5 max-lg:order-1">
          <div className="@container-[size] flex h-[50vw] items-center justify-center sm:h-96 lg:h-auto lg:min-h-0 lg:flex-1">
            <div
              role="img"
              aria-label={[shownVideo ? nameOf(shownVideo) : '黑场', shownTitle?.text].filter(Boolean).join('，')}
              className="glaze-on-dark @container relative overflow-hidden rounded-inner bg-glaze-ink"
              style={{ width: `min(100cqw, calc(100cqh * ${RATIO_VALUE[ratio]}))`, aspectRatio: ratio.replace(':', ' / ') }}
            >
              {shownVideo && (
                <img
                  src={FOOTAGE[shownVideo.source]!.photo}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                  style={{ transform: reducedMotion ? undefined : `scale(${1.08 + progress * 0.08}) translateX(${(0.5 - progress) * 4}%)` }}
                />
              )}
              {shownTitle && (
                <div className={cn('absolute inset-0 flex justify-center p-[5cqw] text-center', POSITION_CLASS[shownTitle.position])}>
                  <span
                    className={cn('max-w-full font-semibold text-balance break-words text-glaze-n0', shownTitle.position === 'center' ? 'text-[8cqw]' : 'text-[4.4cqw]')}
                    style={{ textShadow: `0 0 0.5em ${alpha('var(--glaze-ink)', 70)}, 0 1px 2px ${alpha('var(--glaze-ink)', 60)}` }}
                  >
                    {shownTitle.text}
                  </span>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" aria-label="回到开头" onClick={() => seek(0)}><SkipBackIcon size={18} weight="fill" /></Button>
              <Button size="icon" aria-label={playing ? '暂停' : '播放'} onClick={togglePlay}>
                {playing ? <PauseIcon size={18} weight="fill" /> : <PlayIcon size={18} weight="fill" />}
              </Button>
              <Button variant="ghost" size="icon" aria-label="跳到结尾" onClick={() => seek(total)}><SkipForwardIcon size={18} weight="fill" /></Button>
              <span className="ms-2 text-sm font-medium" dir="ltr">
                {timecode(now)} <span className="font-normal text-glaze-n600 max-[360px]:hidden">/ {timecode(total)}</span>
              </span>
            </div>
            <span className="ms-auto flex w-32 items-center gap-2 text-glaze-n600 max-xl:hidden">
              <SpeakerHighIcon size={16} aria-hidden className="shrink-0" />
              <Meter aria-label="响度" value={level * 100} hue="mint" />
            </span>
            <SegmentedControl<Ratio>
              size="sm"
              aria-label="画幅"
              value={ratio}
              onValueChange={setRatio}
              options={[{ value: '16:9', label: '16:9' }, { value: '1:1', label: '1:1' }, { value: '9:16', label: '9:16' }]}
            />
          </div>
        </Tile>

        <Tile tone="accent" render={<aside aria-label="片段属性" />} className="min-h-0 min-w-0 justify-start gap-4 overflow-y-auto p-5 max-lg:order-3">
          {selected ? (
            <>
              <h2 className="m-0 truncate text-lg font-semibold">{nameOf(selected) || '空字幕'}</h2>
              <div className="flex flex-col gap-4 rounded-inner bg-glaze-n0 p-4 text-glaze-n900">
                {selected.track === 'title' && (
                  <>
                    <Textarea
                      aria-label="字幕文字"
                      rows={3}
                      value={selected.text}
                      onChange={(event) => preview(patch(selected.id, { text: event.target.value }))}
                      onBlur={settle}
                    />
                    <SegmentedControl<Position>
                      aria-label="字幕位置"
                      className="w-full"
                      value={selected.position}
                      onValueChange={(position) => commit(patch(selected.id, { position }))}
                      options={[{ value: 'top', label: '上' }, { value: 'center', label: '中' }, { value: 'bottom', label: '下' }]}
                    />
                  </>
                )}
                <SecondsField key={`${selected.id}-start`} label="开始" min={0} value={selected.start} onValueChange={(value) => reshape(selected.id, 'move', (item) => value - item.start)} onValueCommitted={settle} />
                <SecondsField key={`${selected.id}-length`} label="时长" min={MIN_LENGTH} value={selected.duration} onValueChange={(value) => reshape(selected.id, 'end', (item) => value - item.duration)} onValueCommitted={settle} />
                {selected.track === 'video' && (
                  <ScrubSlider
                    min={0.5}
                    max={3}
                    step={0.25}
                    value={selected.speed}
                    format={{ minimumFractionDigits: 2 }}
                    onValueChange={(speed) => setSpeed(selected.id, speed)}
                    onValueCommitted={settle}
                  >
                    <ScrubSliderLabel>速度</ScrubSliderLabel>
                    <ScrubSliderValue>{(formatted) => `${formatted[0]}×`}</ScrubSliderValue>
                  </ScrubSlider>
                )}
                {selected.track !== 'title' && (
                  <>
                    <ScrubSlider
                      min={0}
                      max={100}
                      value={selected.volume}
                      onValueChange={(volume) => preview(patch(selected.id, { volume }))}
                      onValueCommitted={settle}
                    >
                      <ScrubSliderLabel>音量</ScrubSliderLabel>
                      <ScrubSliderValue />
                    </ScrubSlider>
                    <KeyValueList>
                      <KeyValueItem>
                        <KeyValueLabel>取自素材</KeyValueLabel>
                        <KeyValueValue>{`${selected.offset.toFixed(1)}–${(selected.offset + selected.duration * selected.speed).toFixed(1)} 秒`}</KeyValueValue>
                      </KeyValueItem>
                    </KeyValueList>
                  </>
                )}
              </div>
            </>
          ) : (
            <>
              <h2 className="m-0 text-lg font-semibold">全片</h2>
              <div className="rounded-inner bg-glaze-n0 p-4 text-glaze-n900">
                <KeyValueList>
                  <KeyValueItem>
                    <KeyValueLabel>总长</KeyValueLabel>
                    <KeyValueValue>{`${total.toFixed(1)} 秒`}</KeyValueValue>
                  </KeyValueItem>
                  {TRACKS.map((track) => (
                    <KeyValueItem key={track.id}>
                      <KeyValueLabel>{track.name}</KeyValueLabel>
                      <KeyValueValue>{`${clips.filter((item) => item.track === track.id).length} 段`}</KeyValueValue>
                    </KeyValueItem>
                  ))}
                </KeyValueList>
              </div>
            </>
          )}
        </Tile>

        <Tile render={<section aria-label="时间轴" />} className="min-h-0 min-w-0 gap-3 p-5 max-lg:order-2 lg:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Toolbar aria-label="剪辑工具" className="p-1">
              <ToolButton label="撤销" shortcut="⌘Z" disabled={history.past.length === 0} onClick={undo}><ArrowArcLeftIcon size={18} /></ToolButton>
              <ToolButton label="重做" shortcut="⇧⌘Z" disabled={history.future.length === 0} onClick={redo}><ArrowArcRightIcon size={18} /></ToolButton>
              <ToolbarSeparator />
              <ToolButton label="分割" shortcut="S" disabled={!splittable} onClick={split}><ScissorsIcon size={18} /></ToolButton>
              <ToolButton label="删除片段" shortcut="⌫" disabled={!selected} onClick={remove}><TrashIcon size={18} /></ToolButton>
            </Toolbar>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="max-sm:hidden" aria-label="缩小时间轴" onClick={() => setZoom(clamp(zoom / 1.4, ZOOM.min, ZOOM.max))}><MagnifyingGlassMinusIcon size={18} /></Button>
              <Slider aria-label="时间轴缩放" className="w-20 sm:w-28" min={ZOOM.min} max={ZOOM.max} value={zoom} onValueChange={(value) => setZoom(value as number)} />
              <Button variant="ghost" size="icon" className="max-sm:hidden" aria-label="放大时间轴" onClick={() => setZoom(clamp(zoom * 1.4, ZOOM.min, ZOOM.max))}><MagnifyingGlassPlusIcon size={18} /></Button>
              <Button variant="ghost" size="icon" aria-label="显示全片" onClick={() => { fit(Math.max(total, 1)); scrollRef.current?.scrollTo({ left: 0 }) }}><ArrowsInLineHorizontalIcon size={18} /></Button>
            </div>
          </div>

        <div ref={scrollRef} dir="ltr" className="overflow-x-auto overflow-y-hidden overscroll-x-contain">
          <div className="relative flex min-w-full flex-col gap-1.5" style={{ width: GUTTER + (total + 4) * zoom }}>
            <div className="flex h-7">
              <span className="sticky left-0 z-30 shrink-0 bg-glaze-n0" style={{ width: GUTTER }} />
              <div
                role="slider"
                tabIndex={0}
                aria-label="播放位置"
                aria-valuemin={0}
                aria-valuemax={round(total)}
                aria-valuenow={round(now)}
                aria-valuetext={timecode(now)}
                onPointerDown={scrub}
                className="relative flex-1 cursor-ew-resize touch-none rounded-thumb bg-glaze-n25 outline-none select-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset"
              >
                {Array.from({ length: Math.floor((total + 4) / step) + 1 }, (_, index) => index * step).map((second) => (
                  <span key={second} aria-hidden className="absolute bottom-0 h-2 border-s border-glaze-n300" style={{ left: second * zoom }}>
                    <span className="absolute bottom-1 left-1 text-2xs text-glaze-n600">{Math.floor(second / 60)}:{String(second % 60).padStart(2, '0')}</span>
                  </span>
                ))}
              </div>
            </div>

            {TRACKS.map((track) => {
              const off = muted.includes(track.id)
              const ToggleIcon = track.id === 'title' ? (off ? EyeSlashIcon : EyeIcon) : off ? SpeakerSlashIcon : SpeakerHighIcon
              return (
                <div key={track.id} role="group" aria-label={track.name} className={cn('flex', track.height)}>
                  <div className="sticky left-0 z-30 flex shrink-0 items-center gap-1.5 bg-glaze-n0 text-glaze-n700" style={{ width: GUTTER }}>
                    <track.icon size={16} aria-hidden />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-8 [--glaze-hit-size:36px]"
                      aria-label={off ? track.unmute : track.mute}
                      onClick={() => setMuted(off ? muted.filter((id) => id !== track.id) : [...muted, track.id])}
                    >
                      <ToggleIcon size={16} />
                    </Button>
                  </div>
                  <div
                    className="relative flex-1 rounded-item bg-glaze-n25"
                    onPointerDown={(event) => {
                      setSelectedId(null)
                      if (event.pointerType !== 'touch') scrub(event)
                    }}
                  >
                    {clips.filter((item) => item.track === track.id).sort((a, b) => a.start - b.start).map((item) => {
                      const active = item.id === selectedId
                      return (
                        <div
                          key={item.id}
                          data-clip
                          role="button"
                          tabIndex={0}
                          aria-pressed={active}
                          aria-label={`${track.name} ${nameOf(item)}，${timecode(item.start)} – ${timecode(endOf(item))}`}
                          onFocus={() => setSelectedId(item.id)}
                          onClick={() => setSelectedId(item.id)}
                          onPointerDown={(event) => startClipDrag(event, item, 'move')}
                          className={cn(
                            'absolute inset-y-0 flex flex-col overflow-hidden rounded-item border-e border-glaze-n0 outline-none select-none',
                            track.clip,
                            off && 'opacity-45',
                            active ? 'z-10 cursor-grab touch-none ring-2 ring-glaze-accent-500 ring-inset active:cursor-grabbing' : 'cursor-pointer',
                          )}
                          style={{ left: item.start * zoom, width: item.duration * zoom }}
                        >
                          {track.id === 'music' && <Waveform item={item} />}
                          <span className={cn('relative truncate px-3 text-xs font-medium pointer-coarse:px-5', track.id === 'title' ? 'my-auto' : 'shrink-0 leading-5')}>
                            {nameOf(item)}
                            {item.speed !== 1 && ` ${item.speed}×`}
                          </span>
                          {track.id === 'video' && (
                            <span
                              aria-hidden
                              className="min-h-0 flex-1 bg-repeat-x"
                              style={{ backgroundImage: `url(${FOOTAGE[item.source]!.photo})`, backgroundSize: 'auto 100%', backgroundPositionX: -item.offset * zoom }}
                            />
                          )}
                          {active &&
                            (['start', 'end'] as const).map((edge) => (
                              <span
                                key={edge}
                                aria-hidden
                                data-edge={edge}
                                onPointerDown={(event) => startClipDrag(event, item, edge)}
                                className={cn(
                                  'absolute inset-y-0 flex w-2.5 cursor-ew-resize touch-none items-center justify-center bg-glaze-accent-500 pointer-coarse:w-4',
                                  edge === 'start' ? 'left-0' : 'right-0',
                                )}
                              >
                                <span className="h-3 w-0.5 rounded-full bg-glaze-on-accent" />
                              </span>
                            ))}
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}

            <div
              aria-hidden
              data-playhead
              className="pointer-events-none absolute inset-y-0 z-20 w-0.5 -translate-x-1/2 bg-glaze-inverse"
              style={{ left: GUTTER + now * zoom }}
            >
              <span
                onPointerDown={scrub}
                className="pointer-events-auto absolute top-0 left-1/2 h-5 w-3.5 -translate-x-1/2 cursor-ew-resize touch-none rounded-b-full rounded-t-[3px] bg-glaze-inverse"
              />
            </div>
          </div>
        </div>
      </Tile>
      </div>
    </main>
  )
}
