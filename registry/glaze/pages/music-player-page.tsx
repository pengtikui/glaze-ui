import * as React from 'react'
import {
  HeartIcon,
  PauseIcon,
  PlayIcon,
  RepeatIcon,
  ShuffleIcon,
  SkipBackIcon,
  SkipForwardIcon,
  SpeakerHighIcon,
  SpeakerXIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider, SliderControl } from '@/components/ui/slider'
import { useToast } from '@/components/ui/toast'
import { Toggle } from '@/components/ui/toggle'
import { SCENES } from '@/lib/scenes'

interface Song {
  id: string
  title: string
  artist: string
  album: string
  cover: string
  /** Length in seconds */
  duration: number
  lyrics: string[]
}

const SONGS: Song[] = [
  {
    id: 'harbor',
    title: '潮水退到第三盏灯',
    artist: '南屿',
    album: '夜班船',
    cover: SCENES.waves,
    duration: 214,
    lyrics: [
      '末班船把海面剪开',
      '灯塔数着没睡的窗台',
      '你说潮水有自己的脾气',
      '来的时候从不问我',
      '退到第三盏灯的时候',
      '沙滩才肯把脚印还我',
      '我们就坐到天色变薄',
      '听一整夜没说完的风',
      '等第一班船叫醒港口',
    ],
  },
  {
    id: 'orbit',
    title: '同心圆',
    artist: '白日公司',
    album: '慢速旋转',
    cover: SCENES.rings,
    duration: 187,
    lyrics: ['唱针落下来的声音', '比第一句更像开场', '你绕着我 我绕着房间', '房间绕着一盏灯', '转到最里面那一圈', '谁都没有先离开'],
  },
  {
    id: 'tiles',
    title: '瓷砖游戏',
    artist: '周末乐队',
    album: '四分之一圆',
    cover: SCENES.arcs,
    duration: 203,
    lyrics: ['踩红色的 别踩蓝色', '回家的路就短一点', '小时候定下的规则', '到现在还算数吗', '我又绕了一个街区', '只为踩完最后一格'],
  },
  {
    id: 'window',
    title: '四十二层的窗',
    artist: '林间回声',
    album: '楼与楼之间',
    cover: SCENES.city,
    duration: 246,
    lyrics: ['对面那扇窗又亮了', '和我一样 还没下班', '隔着一条街的距离', '我们共用一个月亮', '你关灯的那一秒', '我也合上了电脑'],
  },
  {
    id: 'tent',
    title: '露营第一晚',
    artist: '南屿',
    album: '夜班船',
    cover: SCENES.night,
    duration: 198,
    lyrics: ['火快灭了 别添柴了', '让星星再亮一点', '你数到一百七十二', '忽然不说话了', '山那边有人在唱歌', '唱的是我们忘了的那首'],
  },
]

const SHELF = [
  { title: '夜班船', artist: '南屿', cover: SCENES.waves, songId: 'harbor' },
  { title: '慢速旋转', artist: '白日公司', cover: SCENES.rings, songId: 'orbit' },
  { title: '四分之一圆', artist: '周末乐队', cover: SCENES.arcs, songId: 'tiles' },
  { title: '楼与楼之间', artist: '林间回声', cover: SCENES.city, songId: 'window' },
  { title: '野外录音', artist: '南屿', cover: SCENES.night, songId: 'tent' },
  { title: '黄色方块', artist: '周末乐队', cover: SCENES.blocks, songId: 'tiles' },
  { title: '日出之前', artist: '白日公司', cover: SCENES.dawn, songId: 'orbit' },
]

const VIEWS = [
  { value: 'lyrics', label: '歌词' },
  { value: 'queue', label: '播放列表' },
]

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

/** Second at which a lyric line starts; lines are spread over the song after a short intro. */
const lineStart = (song: Song, index: number) => ((index + 0.4) / (song.lyrics.length + 0.8)) * song.duration

const ICON_BUTTON = 'text-glaze-n0 hover:bg-glaze-n0/15 hover:text-glaze-n0'
const ICON_TOGGLE =
  'bg-transparent text-glaze-n0/70 hover:bg-glaze-n0/15 hover:text-glaze-n0 data-pressed:bg-glaze-accent-300 data-pressed:text-glaze-accent-900'

export function MusicPlayerPage() {
  const toast = useToast()
  const [songId, setSongId] = React.useState(SONGS[0]!.id)
  const [time, setTime] = React.useState(64)
  const [playing, setPlaying] = React.useState(true)
  const [shuffle, setShuffle] = React.useState(false)
  const [loop, setLoop] = React.useState(false)
  const [volume, setVolume] = React.useState(70)
  const [muted, setMuted] = React.useState(false)
  const [liked, setLiked] = React.useState<string[]>(['harbor', 'window'])
  const [view, setView] = React.useState('lyrics')
  const lyricsRef = React.useRef<HTMLOListElement>(null)

  const index = SONGS.findIndex((item) => item.id === songId)
  const song = SONGS[index]!
  const isLiked = liked.includes(song.id)
  const activeLine = song.lyrics.reduce((current, _, line) => (time >= lineStart(song, line) ? line : current), -1)

  const playSong = (id: string) => {
    setSongId(id)
    setTime(0)
    setPlaying(true)
  }

  const step = (direction: 1 | -1) => {
    // The back button first returns to the start of the song, like most players
    if (direction === -1 && time > 4) {
      setTime(0)
      return
    }
    const offset = shuffle ? 1 + Math.floor(Math.random() * (SONGS.length - 1)) : direction
    playSong(SONGS[(index + offset + SONGS.length) % SONGS.length]!.id)
  }

  React.useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setTime((current) => current + 0.25), 250)
    return () => window.clearInterval(timer)
  }, [playing])

  React.useEffect(() => {
    if (time < song.duration) return
    if (loop) setTime(0)
    else step(1)
  })

  // Keep the current line in the middle of the lyrics column
  React.useEffect(() => {
    const list = lyricsRef.current
    const line = list?.children[Math.max(activeLine, 0)] as HTMLElement | undefined
    if (!list || !line) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollTo({
      top: line.offsetTop - list.clientHeight / 2 + line.clientHeight / 2,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }, [activeLine, songId, view])

  const toggleLike = () => {
    setLiked((current) => (isLiked ? current.filter((id) => id !== song.id) : [...current, song.id]))
    toast({ title: isLiked ? '已取消喜欢' : '已加入喜欢', description: song.title, status: 'normal' })
  }

  return (
    <div className="glaze-accent-lilac glaze-on-dark flex min-h-svh flex-col bg-glaze-lilac-dark text-glaze-n0">
      <header className="flex items-center justify-between gap-4 px-5 py-5 sm:px-10">
        <span className="font-glaze-display text-xl font-semibold tracking-tight">回声</span>
        <SegmentedControl dark size="sm" aria-label="右侧内容" options={VIEWS} value={view} onValueChange={setView} />
      </header>

      <main className="flex flex-1 flex-col gap-14 pb-12">
        <section className="grid items-center gap-10 px-5 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20">
          <div className="flex flex-col items-center gap-8 lg:items-start">
            <div className="relative aspect-square w-full max-w-72 overflow-hidden rounded-full sm:max-w-96 lg:max-w-130">
              <img
                key={song.id}
                src={song.cover}
                alt={`《${song.album}》封面`}
                className="size-full rounded-full object-cover motion-safe:animate-[spin_24s_linear_infinite]"
                style={{ animationPlayState: playing ? 'running' : 'paused' }}
              />
              <span
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 size-1/5 -translate-1/2 rounded-full border-8 border-glaze-n0/20 bg-glaze-lilac-dark bg-clip-padding"
              />
            </div>
            <div className="flex w-full items-end justify-between gap-4">
              <div className="flex min-w-0 flex-col gap-1">
                <h1 className="m-0 font-glaze-display text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                  {song.title}
                </h1>
                <span className="text-lg text-glaze-accent-300">{song.artist}</span>
              </div>
              <Button
                size="icon"
                variant="ghost"
                aria-label={isLiked ? '取消喜欢' : '喜欢'}
                aria-pressed={isLiked}
                onClick={toggleLike}
                className={ICON_BUTTON}
              >
                <HeartIcon size={24} weight={isLiked ? 'fill' : 'regular'} />
              </Button>
            </div>
          </div>

          {view === 'lyrics' ? (
            <ol
              ref={lyricsRef}
              aria-label="歌词"
              className="relative m-0 flex h-100 list-none flex-col gap-3 overflow-y-auto overscroll-contain p-0 py-[25%] [mask-image:linear-gradient(transparent,black_18%,black_82%,transparent)] [scrollbar-width:none] lg:h-[62svh]"
            >
              {song.lyrics.map((text, line) => (
                <li key={text}>
                  <button
                    type="button"
                    aria-current={line === activeLine ? 'true' : undefined}
                    onClick={() => setTime(lineStart(song, line))}
                    className={cn(
                      'w-full cursor-pointer rounded-inner px-3 py-1.5 text-start font-glaze-display text-3xl font-semibold tracking-tight outline-none transition-opacity duration-300 hover:opacity-80 focus-visible:ring-2 focus-visible:ring-glaze-accent-300 motion-reduce:transition-none sm:text-5xl',
                      line === activeLine ? 'opacity-100' : line < activeLine ? 'opacity-75' : 'opacity-85',
                    )}
                  >
                    {text}
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <ol className="m-0 flex list-none flex-col p-0 lg:h-[62svh] lg:justify-center">
              {SONGS.map((item, position) => {
                const current = item.id === song.id
                return (
                  <li key={item.id} className="border-b border-glaze-n0/15 last:border-0">
                    <button
                      type="button"
                      aria-current={current ? 'true' : undefined}
                      onClick={() => playSong(item.id)}
                      className="flex w-full cursor-pointer items-center gap-4 rounded-control px-2 py-4 text-start outline-none hover:bg-glaze-n0/10 focus-visible:ring-2 focus-visible:ring-glaze-accent-300"
                    >
                      <span className={cn('w-8 shrink-0 text-2xl font-semibold tabular-nums', current ? 'text-glaze-accent-300' : 'text-glaze-n0/60')}>
                        {position + 1}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className={cn('truncate text-xl font-semibold', current && 'text-glaze-accent-300')}>{item.title}</span>
                        <span className="truncate text-sm text-glaze-n0/70">
                          {item.artist} · {item.album}
                        </span>
                      </span>
                      <span className="text-sm text-glaze-n0/70 tabular-nums">{formatTime(item.duration)}</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          )}
        </section>

        <Carousel aria-label="专辑" opts={{ align: 'start', dragFree: true }} className="gap-5 px-5 sm:px-10">
          <div className="flex items-center justify-between">
            <h2 className="m-0 text-xl font-semibold">专辑</h2>
            <div className="flex gap-2">
              <CarouselPrevious variant="dark-surface" />
              <CarouselNext variant="dark-surface" />
            </div>
          </div>
          <CarouselContent>
            {SHELF.map((album) => (
              <CarouselItem key={album.title} className="basis-2/5 sm:basis-1/4 lg:basis-1/6">
                <button
                  type="button"
                  onClick={() => playSong(album.songId)}
                  className="group flex w-full cursor-pointer flex-col gap-3 rounded-inner text-start outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-300"
                >
                  <span className="relative block w-full overflow-hidden rounded-inner">
                    <img src={album.cover} alt="" draggable={false} className="aspect-square w-full object-cover" />
                    <span className="absolute inset-0 flex items-center justify-center bg-glaze-ink/50 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                      <PlayIcon size={36} weight="fill" aria-hidden />
                    </span>
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="sr-only">播放</span>
                    <span className="truncate text-base font-semibold">{album.title}</span>
                    <span className="truncate text-sm text-glaze-n0/70">{album.artist}</span>
                  </span>
                </button>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </main>

      <footer className="sticky bottom-0 z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 bg-glaze-ink px-5 py-3 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 items-center gap-3">
          <img src={song.cover} alt="" className="size-12 shrink-0 rounded-item object-cover" />
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-sm font-semibold">{song.title}</span>
            <span className="truncate text-xs text-glaze-n0/70">{song.artist}</span>
          </span>
        </div>

        <div className="contents lg:flex lg:flex-col lg:items-center lg:gap-1">
          <div className="flex items-center gap-1 sm:gap-2">
            <Toggle size="sm" aria-label="随机播放" pressed={shuffle} onPressedChange={setShuffle} className={cn(ICON_TOGGLE, 'hidden sm:inline-flex')}>
              <ShuffleIcon size={18} />
            </Toggle>
            <Button size="icon" variant="ghost" aria-label="上一首" onClick={() => step(-1)} className={ICON_BUTTON}>
              <SkipBackIcon size={20} weight="fill" />
            </Button>
            <Button
              size="icon"
              aria-label={playing ? '暂停' : '播放'}
              onClick={() => setPlaying(!playing)}
              className="size-12 bg-glaze-accent-300 text-glaze-accent-900 hover:bg-glaze-accent-100"
            >
              {playing ? <PauseIcon size={22} weight="fill" /> : <PlayIcon size={22} weight="fill" />}
            </Button>
            <Button size="icon" variant="ghost" aria-label="下一首" onClick={() => step(1)} className={ICON_BUTTON}>
              <SkipForwardIcon size={20} weight="fill" />
            </Button>
            <Toggle size="sm" aria-label="单曲循环" pressed={loop} onPressedChange={setLoop} className={cn(ICON_TOGGLE, 'hidden sm:inline-flex')}>
              <RepeatIcon size={18} />
            </Toggle>
          </div>
          <div className="col-span-2 flex w-full items-center gap-3 text-xs text-glaze-n0/70 tabular-nums">
            <span className="w-9 text-end">{formatTime(Math.min(time, song.duration))}</span>
            <Slider
              aria-label="播放进度"
              min={0}
              max={song.duration}
              value={Math.min(time, song.duration)}
              onValueChange={(value) => setTime(Number(value))}
              className="[&_[data-slot=slider-track]]:bg-glaze-n0/20"
            >
              <SliderControl />
            </Slider>
            <span className="w-9">{formatTime(song.duration)}</span>
          </div>
        </div>

        <div className="hidden items-center justify-end gap-2 lg:flex">
          <Button size="icon" variant="ghost" aria-label={muted ? '取消静音' : '静音'} aria-pressed={muted} onClick={() => setMuted(!muted)} className={ICON_BUTTON}>
            {muted || volume === 0 ? <SpeakerXIcon size={20} /> : <SpeakerHighIcon size={20} />}
          </Button>
          <Slider
            aria-label="音量"
            value={muted ? 0 : volume}
            onValueChange={(value) => {
              setMuted(false)
              setVolume(Number(value))
            }}
            className="w-32 [&_[data-slot=slider-track]]:bg-glaze-n0/20"
          >
            <SliderControl />
          </Slider>
        </div>
      </footer>
    </div>
  )
}
