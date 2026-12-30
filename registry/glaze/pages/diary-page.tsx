import * as React from 'react'
import {
  CaretLeftIcon,
  CaretRightIcon,
  CloudIcon,
  CloudRainIcon,
  HeartIcon,
  MagnifyingGlassIcon,
  SnowflakeIcon,
  SunIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { useReducedMotion } from 'motion/react'
import PhotoIcon from 'kubai-icons-react/icons/image'
import { VoiceMemoCard } from '@/components/cards/voice-memo-card'
import { Button } from '@/components/ui/button'
import { DatePicker, DatePickerCalendar, DatePickerContent, DatePickerTrigger } from '@/components/ui/date-picker'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { useRovingFocus } from '@/lib/controllable'
import { SCENES, type SceneId } from '@/lib/scenes'
import { HUE_PALETTES, type PastelHue } from '@/lib/tokens'

type Sky = 'sun' | 'cloud' | 'rain' | 'snow'

interface Entry {
  text: string
  /** Index in MOODS */
  mood: number | null
  sky: Sky
  high: number
  photo?: SceneId
  /** Voice memo, with its length in seconds */
  voice?: { title: string; seconds: number }
  favorite?: boolean
}

const MOODS: { label: string; hue: PastelHue }[] = [
  { label: '很糟', hue: 'coral' },
  { label: '低落', hue: 'lilac' },
  { label: '一般', hue: 'sky' },
  { label: '不错', hue: 'mint' },
  { label: '开心', hue: 'lemon' },
]

const SKIES: Record<Sky, { label: string; icon: React.ReactNode }> = {
  sun: { label: '晴', icon: <SunIcon /> },
  cloud: { label: '多云', icon: <CloudIcon /> },
  rain: { label: '雨', icon: <CloudRainIcon /> },
  snow: { label: '雪', icon: <SnowflakeIcon /> },
}

const PHOTO_CHOICES: { id: SceneId; label: string }[] = [
  { id: 'coffee', label: '咖啡' },
  { id: 'noodles', label: '牛肉面' },
  { id: 'cake', label: '草莓蛋糕' },
  { id: 'flowers', label: '花瓶' },
  { id: 'field', label: '郁金香' },
  { id: 'forest', label: '树林' },
  { id: 'lake', label: '湖' },
  { id: 'coast', label: '灯塔' },
  { id: 'snow', label: '雪山' },
  { id: 'avatar', label: '猫' },
]

const YEAR = 2026
const indexOf = (month: number, day: number) => Math.round((Date.UTC(YEAR, month - 1, day) - Date.UTC(YEAR, 0, 1)) / 86_400_000)
const TODAY = indexOf(12, 20)
const LOCALE = 'zh-CN'
const dateOf = (day: number) => new Date(YEAR, 0, 1 + day)
const dateLabel = (day: number) => dateOf(day).toLocaleDateString(LOCALE, { month: 'long', day: 'numeric' })
const weekday = (day: number) => dateOf(day).toLocaleDateString(LOCALE, { weekday: 'long' })
const monthLabel = (month: number) => new Date(YEAR, month, 1).toLocaleDateString(LOCALE, { month: 'short' })

const WRITTEN: Record<number, Entry> = {
  [indexOf(1, 1)]: {
    mood: 3, sky: 'cloud', high: 6, photo: 'coffee',
    text: '睡到十点。楼下咖啡馆居然开门，老板说他也没别的地方可去。今年不立计划了，去年那张纸还压在台灯底下，只划掉了一条：换灯泡。',
  },
  [indexOf(2, 17)]: {
    mood: 4, sky: 'sun', high: 11, favorite: true, voice: { title: '外婆唱的歌', seconds: 48 },
    text: '大年初一。外婆把红包塞进我大衣口袋，说多大都算小孩。饭后她忽然唱起年轻时的歌，全家都安静了。我偷偷录了下来。',
  },
  [indexOf(3, 28)]: {
    mood: 3, sky: 'sun', high: 19, photo: 'field',
    text: '骑车去看郁金香，人比花多。小满嫌挤，拉着我绕到后面的田埂上，那里只有一只狗和一个修水管的大叔。我们坐了很久。',
  },
  [indexOf(5, 2)]: {
    mood: 4, sky: 'sun', high: 24, photo: 'coast', favorite: true,
    text: '终于看到这座灯塔。风大得说不了话，只能比手势。守塔的人说冬天更好看，可惜没人来。下次冬天来。',
  },
  [indexOf(6, 19)]: {
    mood: 2, sky: 'rain', high: 27,
    text: '端午，下了一天雨。照着视频包粽子，第一只散了，第二只也散了。第三只用了四根绳子，像被绑架。煮出来味道还可以。',
  },
  [indexOf(8, 11)]: {
    mood: 1, sky: 'rain', high: 31,
    text: '方案被退回来第三次。下班时地铁停运，走了四十分钟，鞋全湿了。到家发现冰箱里还有半个西瓜，站着吃完，好了一点。',
  },
  [indexOf(9, 25)]: {
    mood: 3, sky: 'cloud', high: 26, voice: { title: '阳台上', seconds: 32 },
    text: '中秋没有月亮。和爸爸打电话，他说他那边有，举着手机给我看，画面里只有一团白光。我说看到了，很圆。',
  },
  [indexOf(10, 4)]: {
    mood: 4, sky: 'sun', high: 18, photo: 'lake', favorite: true,
    text: '走了十七公里，脚后跟破了。翻过最后一个坡，湖一下子铺开，谁也没说话。小满从包里掏出两个压扁的饭团，是今年吃过最好的一顿。',
  },
  [indexOf(11, 3)]: {
    mood: 3, sky: 'cloud', high: 15, photo: 'avatar',
    text: '南瓜来家里一年了。买了个罐头给它庆祝，它闻了闻，去吃隔夜的猫粮。下午趴在键盘上，替我发出去一封只有字母 j 的邮件。',
  },
  [indexOf(12, 6)]: {
    mood: 4, sky: 'cloud', high: 9, photo: 'cake',
    text: '生日。没有告诉任何人，结果小满六点就在楼下按喇叭。蛋糕上的草莓少了一颗，她说是运输损耗。',
  },
  [TODAY]: {
    mood: 3, sky: 'sun', high: 8, photo: 'noodles', voice: { title: '面馆里', seconds: 26 },
    text: '搬家前最后一次去巷口吃面。老板没问，直接多放了一勺牛肉。我说下个月就不住这了，他说那你周末过来，又不远。\n\n回家路上把那把旧椅子送给了收废品的，想了想，又要了回来。',
  },
}

/** What was written on the same date in earlier years */
const EARLIER: Record<number, { year: number; text: string }[]> = {
  [indexOf(1, 1)]: [{ year: 2025, text: '写了十条计划，贴在台灯上。' }],
  [indexOf(2, 17)]: [{ year: 2024, text: '年假最后一天，行李箱里全是外婆塞的腊肠。' }],
  [indexOf(5, 2)]: [{ year: 2023, text: '本来要去看灯塔，票卖完了，在家看了两部电影。' }],
  [indexOf(9, 25)]: [{ year: 2024, text: '第一天上班，工牌上的名字印错了一个字。' }],
  [indexOf(10, 4)]: [{ year: 2025, text: '全程堵在高速上，和小满把会唱的歌都唱了一遍。' }],
  [indexOf(12, 6)]: [{ year: 2025, text: '买了双很贵的鞋，当天就踩进水坑。' }, { year: 2023, text: '加班到九点，同事分了我半块蛋糕，不知道今天是我生日。' }],
  [TODAY]: [{ year: 2025, text: '搬进来第一晚，没有窗帘，被路灯照醒三次。' }, { year: 2024, text: '看房子，中介说这里安静。楼下正好在修路。' }],
}

/** Small steady noise, so days without words still have a mood and weather. */
const noise = (value: number) => {
  const x = Math.sin(value * 127.1 + 11.7) * 43758.5453
  return x - Math.floor(x)
}

function blankEntry(day: number): Entry {
  const season = Math.cos(((day - 205) / 365) * 2 * Math.PI)
  const high = Math.round(19 + season * 13 + (noise(day + 900) - 0.5) * 6)
  const sky = noise(day + 400)
  // Moods drift over a week or so instead of jumping every day
  const drift = 0.5 * noise(Math.floor(day / 6) + 70) + 0.5 * noise(day + 30)
  return {
    text: '',
    mood: day === TODAY || noise(day + 200) < 0.12 ? null : drift < 0.17 ? 0 : drift < 0.33 ? 1 : drift < 0.52 ? 2 : drift < 0.74 ? 3 : 4,
    sky: sky < 0.24 ? (high < 5 ? 'snow' : 'rain') : sky < 0.55 ? 'cloud' : 'sun',
    high,
  }
}

/** Loudness of a memo; it swells toward the middle */
const levelsOf = (seed: number) => Array.from({ length: 44 }, (_, bar) => 0.18 + noise(seed + bar) * 0.75 * Math.sin(((bar + 3) / 50) * Math.PI))

function MoodFace({ mood, className }: { mood: number; className?: string }) {
  const smile = mood / 2 - 1
  return (
    <svg viewBox="0 0 48 40" aria-hidden fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" className={className}>
      <path d={`M15 ${13 - smile}V${18 + smile}M33 ${13 - smile}V${18 + smile}`} />
      <path d={`M13 ${29 - smile * 3}Q24 ${29 + smile * 9} 35 ${29 - smile * 3}`} />
    </svg>
  )
}

function PhotoPicker({ value, onPick, children }: { value?: SceneId; onPick: (photo: SceneId | undefined) => void; children: React.ReactElement }) {
  return (
    <Popover>
      <PopoverTrigger render={children} />
      <PopoverContent aria-label="选照片" align="end" className="w-72 gap-3 p-3">
        <div className="grid grid-cols-5 gap-2">
          {PHOTO_CHOICES.map((choice) => (
            <PopoverClose
              key={choice.id}
              aria-label={choice.label}
              aria-pressed={value === choice.id}
              onClick={() => onPick(choice.id)}
              className="glaze-focus aspect-square cursor-pointer overflow-hidden rounded-item aria-pressed:ring-2 aria-pressed:ring-glaze-accent-500"
            >
              <img src={SCENES[choice.id]} alt="" className="size-full object-cover" />
            </PopoverClose>
          ))}
        </div>
        {value && <PopoverClose render={<Button size="sm" variant="secondary" />} onClick={() => onPick(undefined)}>取下照片</PopoverClose>}
      </PopoverContent>
    </Popover>
  )
}

interface YearPixelsProps {
  selected: number
  getMood: (day: number) => number | null
  written: (day: number) => boolean
  onSelect: (day: number) => void
}

/** One cell per day, colored by mood; a dot marks the days with words */
function YearPixels({ selected, getMood, written, onSelect }: YearPixelsProps) {
  const focusItem = useRovingFocus(TODAY + 1)
  return (
    <div role="group" aria-label={`${YEAR} 年每天的心情`} className="flex flex-1 flex-col gap-1">
      {Array.from({ length: 12 }, (_, month) => {
        const start = indexOf(month + 1, 1)
        return (
          <div key={month} className="flex min-h-5 flex-1 items-center gap-2 sm:min-h-7">
            <span className="w-8 shrink-0 text-xs text-glaze-n500">{monthLabel(month)}</span>
            <div className="grid flex-1 gap-0.5 self-stretch sm:gap-1" style={{ gridTemplateColumns: 'repeat(31, minmax(0, 1fr))' }}>
              {Array.from({ length: new Date(YEAR, month + 1, 0).getDate() }, (_, offset) => {
                const day = start + offset
                if (day > TODAY) return <span key={day} aria-hidden className="rounded-xs bg-glaze-n25" />
                const mood = getMood(day)
                return (
                  <button
                    key={day}
                    type="button"
                    {...focusItem(day)}
                    data-pixel=""
                    aria-current={selected === day ? 'date' : undefined}
                    aria-label={`${dateLabel(day)}${mood === null ? '' : ` ${MOODS[mood]!.label}`}${written(day) ? '，有日记' : ''}`}
                    title={dateLabel(day)}
                    onClick={() => onSelect(day)}
                    className={cn(
                      'glaze-focus glaze-hit-area flex cursor-pointer items-center justify-center rounded-xs [--glaze-hit-size:0px] hover:brightness-90',
                      selected === day && 'outline-2 outline-offset-1 outline-glaze-n900',
                    )}
                    style={{ backgroundColor: mood === null ? 'var(--glaze-n100)' : HUE_PALETTES[MOODS[mood]!.hue][300] }}
                  >
                    {written(day) && <span aria-hidden className="size-1 rounded-full bg-glaze-n900 sm:size-1.5" />}
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

/** Matching text around the first hit, with the hit marked */
function Snippet({ text, query }: { text: string; query: string }) {
  const at = query ? text.toLowerCase().indexOf(query.toLowerCase()) : -1
  if (at < 0) return <>{text}</>
  const from = Math.max(0, at - 16)
  return (
    <>
      {from > 0 && '…'}
      {text.slice(from, at)}
      <mark className="rounded-xs bg-glaze-lemon-300 text-glaze-lemon-900">{text.slice(at, at + query.length)}</mark>
      {text.slice(at + query.length)}
    </>
  )
}

/** One day at a time: words, mood, photo and voice in their own cards, and the year colored by mood to get around. */
export function DiaryPage() {
  const reducedMotion = useReducedMotion()
  const entryRef = React.useRef<HTMLDivElement>(null)
  const [entries, setEntries] = React.useState(WRITTEN)
  const [day, setDay] = React.useState(TODAY)
  const [query, setQuery] = React.useState('')
  const [onlyFavorites, setOnlyFavorites] = React.useState(false)

  const getEntry = (at: number) => entries[at] ?? blankEntry(at)
  const entry = getEntry(day)
  const change = (patch: Partial<Entry>) => setEntries({ ...entries, [day]: { ...entry, ...patch } })
  const mood = entry.mood === null ? undefined : MOODS[entry.mood]
  const photo = PHOTO_CHOICES.find((choice) => choice.id === entry.photo)
  const earlier = EARLIER[day]

  const search = query.trim()
  const listing = search !== '' || onlyFavorites
  const found = Object.entries(entries)
    .map(([at, item]) => ({ at: Number(at), item }))
    .filter(({ item }) => (!onlyFavorites || item.favorite) && (!search || item.text.toLowerCase().includes(search.toLowerCase())))
    .sort((a, b) => b.at - a.at)

  const go = (next: number) => {
    if (next >= 0 && next <= TODAY) setDay(next)
  }
  /** From the year or the search results, which can be a screen away from the entry */
  const open = (next: number) => {
    go(next)
    entryRef.current?.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey) return
      if ((event.target as HTMLElement).closest('input, textarea, [data-pixel], [data-slot=toggle-group], [role=dialog]')) return
      if (event.key === 'ArrowLeft') setDay((current) => Math.max(0, current - 1))
      if (event.key === 'ArrowRight') setDay((current) => Math.min(TODAY, current + 1))
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const counts = MOODS.map((_, index) => Array.from({ length: TODAY + 1 }, (_, at) => getEntry(at).mood).filter((value) => value === index).length)

  return (
    <main data-slot="diary" className="glaze-accent-coral min-h-dvh bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 sm:py-8">
      <div className="mx-auto flex max-w-312 flex-col gap-6">
        <header className="flex flex-wrap items-center gap-3">
          <h1 className="m-0 me-auto font-glaze-display text-4xl font-semibold tracking-tight max-lg:w-full">{`${YEAR} 年的日记`}</h1>
          <InputGroup surface="white" className="flex-1 sm:w-56 sm:flex-none">
            <InputGroupAddon><MagnifyingGlassIcon size={16} /></InputGroupAddon>
            <InputGroupInput type="search" aria-label="搜索日记" placeholder="搜索" value={query} onChange={(event) => setQuery(event.target.value)} />
          </InputGroup>
          <Toggle pressed={onlyFavorites} onPressedChange={setOnlyFavorites} className="bg-glaze-n0">
            <HeartIcon size={16} weight={onlyFavorites ? 'fill' : 'bold'} />
            收藏
          </Toggle>
          <div className="flex items-center rounded-full bg-glaze-n0">
            <Button size="icon" variant="ghost" aria-label="前一天" disabled={day === 0} onClick={() => go(day - 1)}>
              <CaretLeftIcon size={16} weight="bold" className="rtl:-scale-x-100" />
            </Button>
            <DatePicker value={dateOf(day)} onValueChange={(date) => date && go(indexOf(date.getMonth() + 1, date.getDate()))}>
              <DatePickerTrigger surface="white" aria-label="日期" className="w-46 whitespace-nowrap">{dateLabel(day)}</DatePickerTrigger>
              <DatePickerContent align="end">
                <DatePickerCalendar disabled={[{ before: dateOf(0) }, { after: dateOf(TODAY) }]} />
              </DatePickerContent>
            </DatePicker>
            <Button size="icon" variant="ghost" aria-label="后一天" disabled={day === TODAY} onClick={() => go(day + 1)}>
              <CaretRightIcon size={16} weight="bold" className="rtl:-scale-x-100" />
            </Button>
          </div>
          {day !== TODAY && <Button variant="soft" onClick={() => go(TODAY)}>今天</Button>}
        </header>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {listing && (
            <Tile render={<section aria-label="搜索结果" />} className="min-h-0 min-w-0 justify-start gap-4 lg:col-span-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="m-0 text-lg font-semibold" aria-live="polite">{`找到 ${found.length} 篇`}</h2>
                <Button variant="secondary" size="sm" onClick={() => { setQuery(''); setOnlyFavorites(false) }}>清除</Button>
              </div>
              {found.length > 0 && (
                <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
                  {found.map(({ at, item }) => (
                    <li key={at} className="flex">
                      <button
                        type="button"
                        aria-current={at === day ? 'date' : undefined}
                        onClick={() => open(at)}
                        className="glaze-focus flex w-full cursor-pointer flex-col gap-1 rounded-inner bg-glaze-n25 p-4 text-start transition-colors hover:bg-glaze-n50 aria-[current]:bg-glaze-accent-100"
                      >
                        <span className="text-sm font-semibold">{dateLabel(at)}</span>
                        <span className="line-clamp-2 text-sm text-glaze-n700"><Snippet text={item.text} query={search} /></span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </Tile>
          )}

          <Tile ref={entryRef} render={<section aria-label="正文" />} className="min-h-0 min-w-0 scroll-mt-4 justify-start gap-5 lg:col-span-2">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="m-0 text-2xl font-semibold tracking-tight">{dateLabel(day)}</h2>
                <p className="m-0 flex items-center gap-1.5 text-sm text-glaze-n600">
                  {weekday(day)}
                  <span aria-hidden className="ms-2 [&>svg]:size-4">{SKIES[entry.sky].icon}</span>
                  {`${SKIES[entry.sky].label} ${entry.high}°C`}
                </p>
              </div>
              <Toggle pressed={!!entry.favorite} onPressedChange={(favorite) => change({ favorite })} aria-label="收藏这一天" className="glaze-hit-area size-10 px-0">
                <HeartIcon size={18} weight={entry.favorite ? 'fill' : 'bold'} />
              </Toggle>
            </div>
            <Textarea
              value={entry.text}
              onChange={(event) => change({ text: event.target.value })}
              rows={8}
              aria-label={`${dateLabel(day)}的日记`}
              placeholder={day === TODAY ? '今天发生了什么' : '这一天发生了什么'}
              className="max-h-none flex-1 resize-none px-5 py-4 text-base leading-8"
            />
          </Tile>

          <div className="grid min-w-0 grid-cols-1 gap-4 sm:max-lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
            <Tile tone={mood?.hue ?? 'white'} render={<section aria-label="心情" />} className="min-h-0 gap-5 transition-colors duration-200">
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="m-0 text-sm font-medium text-(--tile-soft)">心情</h2>
                  <span className="text-2xl font-semibold tracking-tight">{mood?.label ?? '还没选'}</span>
                </div>
                <MoodFace mood={entry.mood ?? 2} className={cn('w-20', !mood && 'opacity-30')} />
              </div>
              <ToggleGroup
                aria-label={`${dateLabel(day)}的心情`}
                value={entry.mood === null ? [] : [String(entry.mood)]}
                onValueChange={([value]) => change({ mood: value === undefined ? null : Number(value) })}
                className={cn('w-full', mood && 'glaze-glass-60')}
              >
                {MOODS.map((item, index) => (
                  <ToggleGroupItem key={item.label} value={String(index)} aria-label={item.label} title={item.label} className="flex-1 bg-transparent px-0">
                    <MoodFace mood={index} className="w-7" />
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </Tile>

            {photo ? (
              <Tile render={<section aria-label="照片" />} className="min-h-60 justify-end p-4">
                <img src={SCENES[photo.id]} alt={photo.label} className="absolute inset-0 size-full object-cover" />
                <PhotoPicker value={entry.photo} onPick={(next) => change({ photo: next })}>
                  <Button size="sm" variant="secondary" className="relative self-end bg-glaze-n0">换照片</Button>
                </PhotoPicker>
              </Tile>
            ) : (
              <Tile render={<section aria-label="照片" />} className="min-h-60 items-center justify-center gap-4">
                <FeatureIcon size="xl" surface="tinted"><PhotoIcon /></FeatureIcon>
                <PhotoPicker onPick={(next) => change({ photo: next })}>
                  <Button variant="soft">贴照片</Button>
                </PhotoPicker>
              </Tile>
            )}
          </div>

          {entry.voice && (
            <VoiceMemoCard
              key={day}
              title={entry.voice.title}
              duration={entry.voice.seconds}
              levels={levelsOf(day)}
              className={cn('min-w-0 sm:col-span-1', earlier ? 'lg:col-span-1' : 'lg:col-span-3')}
            />
          )}
          {earlier && (
            <Tile
              tone="peach"
              render={<section aria-label="往年今日" />}
              className={cn('min-h-0 min-w-0 justify-start gap-4', entry.voice ? 'lg:col-span-2' : 'lg:col-span-3')}
            >
              <h2 className="m-0 text-lg font-semibold">往年今日</h2>
              <dl className={cn('m-0 grid flex-1 gap-2', earlier.length > 1 && 'sm:grid-cols-2')}>
                {earlier.map((item) => (
                  <div key={item.year} className="flex flex-col gap-1 rounded-inner p-4 glaze-glass-60">
                    <dt className="text-xs font-medium text-(--tile-soft)">{item.year}</dt>
                    <dd className="m-0 text-sm leading-6">{item.text}</dd>
                  </div>
                ))}
              </dl>
            </Tile>
          )}

          <Tile render={<section aria-label="年历" />} className="min-h-0 min-w-0 justify-start gap-5 lg:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <h2 className="m-0 text-lg font-semibold">这一年的心情</h2>
              <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0 text-xs">
                {MOODS.map((item, index) => (
                  <li key={item.label} className="flex items-center gap-1.5">
                    <span aria-hidden className="size-3 rounded-xs" style={{ backgroundColor: HUE_PALETTES[item.hue][300] }} />
                    {item.label}
                    <span className="text-glaze-n600">{counts[index]}</span>
                  </li>
                ))}
              </ul>
            </div>
            <YearPixels selected={day} getMood={(at) => getEntry(at).mood} written={(at) => getEntry(at).text.trim() !== ''} onSelect={open} />
          </Tile>
        </div>
      </div>
    </main>
  )
}
