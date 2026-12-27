import * as React from 'react'
import { CheckIcon, PlayIcon, PlusIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Tile, type TileProps } from '@/components/ui/tile'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'
import { SCENES } from '@/lib/scenes'

export interface MediaStreamShelfBlockProps
  extends Omit<TileProps, 'title' | 'defaultValue' | 'onPlay' | 'size' | 'tone' | 'render'> {
  /** Every title the shelves can show; the first one fills the large picture */
  titles?: MediaStreamTitle[]
  /** Title IDs from rank 1 down */
  ranking?: string[]
  /** Titles in progress; `progress` runs from 0 to 100 */
  watching?: { id: string; episode: string; progress: number }[]
  /** Title ID in the large picture at first */
  defaultValue?: string
  /** Title IDs on the watchlist; pass it with onWatchlistChange to control the list */
  watchlist?: string[]
  /** Title IDs on the watchlist at first */
  defaultWatchlist?: string[]
  /** Called with the title ID when play is pressed, in the large picture or on a shelf */
  onPlay?: (id: string) => void
  /** Called with the next title IDs when a title is added to or removed from the watchlist */
  onWatchlistChange?: (ids: string[], eventDetails: MediaStreamShelfBlockChangeEventDetails) => void
}

export type MediaStreamShelfBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export interface MediaStreamTitle {
  id: string
  title: string
  summary: string
  /** Year, length and similar facts */
  meta: string[]
  picture: string
  /** CSS `object-position` for the poster and wide crops */
  focus?: string
}

const DEFAULT_TITLES: MediaStreamTitle[] = [
  { id: 'signal', title: '山顶没有信号', summary: '四个多年不见的朋友被大雪困在营地，天亮前必须说出谁拿走了那封信。', meta: ['2026', '8 集', '悬疑'], picture: SCENES.night, focus: '60% 100%' },
  { id: 'cable', title: '雪线以北', summary: '缆车停运的那个冬天，检修员发现有人每晚独自上山。', meta: ['2026', '112 分钟', '剧情'], picture: SCENES.snow, focus: '40% 50%' },
  { id: 'dusk', title: '十七楼的灯', summary: '城市停电三小时，一栋楼里的人第一次认识了彼此。', meta: ['2025', '6 集', '都市'], picture: SCENES.city },
  { id: 'bloom', title: '花期', summary: '花农的女儿带着一笔债回到小镇，花田还有十九天开放。', meta: ['2025', '12 集', '家庭'], picture: SCENES.field },
  { id: 'harbor', title: '逆风出港', summary: '退役的帆船教练收下了一个怕水的学生。', meta: ['2024', '98 分钟', '运动'], picture: SCENES.lake, focus: '70% 50%' },
  { id: 'sand', title: '走失的沙丘', summary: '一支测绘队在沙漠里找到了地图上没有的村子。', meta: ['2026', '10 集', '冒险'], picture: SCENES.dunes },
  { id: 'mist', title: '雾中来信', summary: '护林员每周一都会收到寄给前任的信。', meta: ['2023', '105 分钟', '悬疑'], picture: SCENES.forest },
  { id: 'cabin', title: '木匠的房子', summary: '一座木屋从选树到上梁的三百天。', meta: ['2025', '4 集', '纪录片'], picture: SCENES.cabin },
  { id: 'tide', title: '潮汐乐队', summary: '五个中年人决定重新登台，却只有一首歌还记得。', meta: ['2024', '121 分钟', '音乐'], picture: SCENES.waves },
]

const DEFAULT_RANKING = ['signal', 'dusk', 'sand', 'cable', 'bloom', 'harbor', 'mist']

const DEFAULT_WATCHING = [
  { id: 'dusk', episode: '第 4 集 · 剩 18 分钟', progress: 62 },
  { id: 'cabin', episode: '第 2 集 · 剩 31 分钟', progress: 28 },
  { id: 'tide', episode: '剩 9 分钟', progress: 92 },
  { id: 'bloom', episode: '第 7 集 · 剩 40 分钟', progress: 8 },
]

export function MediaStreamShelfBlock({
  titles = DEFAULT_TITLES,
  ranking = DEFAULT_RANKING,
  watching = DEFAULT_WATCHING,
  defaultValue,
  watchlist: watchlistProp,
  defaultWatchlist = ['mist', 'harbor', 'cabin'],
  onPlay,
  onWatchlistChange,
  className,
  ...props
}: MediaStreamShelfBlockProps) {
  const [current, setCurrent] = React.useState(defaultValue ?? titles[0]?.id)
  const [watchlist, setWatchlist] = useControllableState<
    string[],
    MediaStreamShelfBlockChangeEventDetails
  >(watchlistProp, defaultWatchlist, onWatchlistChange)
  const heroRef = React.useRef<HTMLDivElement>(null)
  const find = (id: string) => titles.find((item) => item.id === id)
  const hero = find(current ?? '') ?? titles[0]
  if (!hero) return null

  const saved = watchlist.includes(hero.id)
  const toggleSaved = (event: React.MouseEvent) => {
    const next = saved ? watchlist.filter((id) => id !== hero.id) : [hero.id, ...watchlist]
    setWatchlist(next, createChangeEventDetails('item-press', event))
  }

  const show = (id: string) => {
    setCurrent(id)
    // Only scrolls when the large picture is out of view
    heroRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }

  const poster = (item: MediaStreamTitle) => (
    <button
      type="button"
      aria-pressed={item.id === hero.id}
      onClick={() => show(item.id)}
      className="group relative block w-full cursor-pointer overflow-hidden rounded-inner border-0 bg-transparent p-0 text-start outline-none focus-visible:ring-2 focus-visible:ring-glaze-n0 focus-visible:ring-inset"
    >
      <AspectRatio ratio={2 / 3}>
        <img
          src={item.picture}
          alt=""
          draggable={false}
          className="size-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
          style={{ objectPosition: item.focus }}
        />
      </AspectRatio>
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-glaze-ink to-transparent px-3 pt-14 pb-3 font-glaze-display text-lg font-semibold text-balance text-glaze-n0">
        {item.title}
      </span>
    </button>
  )

  return (
    <Tile
      render={<section />}
      tone="ink"
      size="f"
      data-slot="media-stream-shelf-block"
      className={cn('justify-start gap-0 p-0 pb-10', className)}
      {...props}
    >
      <div ref={heroRef} className="relative flex min-h-130 scroll-mt-4 flex-col justify-end sm:min-h-150">
        <img key={hero.id} src={hero.picture} alt="" className="absolute inset-0 size-full object-cover" style={{ objectPosition: hero.focus }} />
        <span className="absolute inset-0 bg-linear-to-t from-glaze-ink via-glaze-ink/30 to-transparent" />
        <span className="absolute inset-0 bg-linear-to-r from-glaze-ink/80 to-transparent to-70%" />
        <div aria-live="polite" className="relative flex max-w-2xl flex-col items-start gap-5 px-6 pb-12 sm:px-12">
          <span className="flex flex-wrap gap-x-4 text-sm font-medium">
            {hero.meta.map((fact) => (
              <span key={fact}>{fact}</span>
            ))}
          </span>
          <h2 className="m-0 font-glaze-display text-5xl font-bold tracking-tight text-balance sm:text-6xl">{hero.title}</h2>
          <p className="m-0 max-w-lg text-base text-pretty sm:text-lg">{hero.summary}</p>
          <div className="flex flex-wrap gap-2">
            <Button size="lg" onClick={() => onPlay?.(hero.id)} className="bg-glaze-n0 text-glaze-n900 hover:bg-glaze-n100">
              <PlayIcon size={18} weight="fill" />
              播放
            </Button>
            <Button size="lg" variant="dark-surface" aria-pressed={saved} onClick={toggleSaved}>
              {saved ? <CheckIcon size={18} weight="bold" /> : <PlusIcon size={18} weight="bold" />}
              {saved ? '已在片单' : '加入片单'}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-10">
        <Shelf title="本周热播">
          {ranking.map((id, index) => {
            const item = find(id)
            return (
              item && (
                <CarouselItem key={id} className="basis-60 sm:basis-68">
                  <div className="flex items-end">
                    {/* Outlined rank tucked behind the poster; SVG keeps the stroke outside of the digit */}
                    <svg viewBox="0 0 90 130" className="-me-5 h-36 w-24 shrink-0 sm:h-44 sm:w-30" role="img" aria-label={`第 ${index + 1} 名`}>
                      <text x="42" y="122" textAnchor="middle" fontSize="150" strokeWidth="3" className="fill-glaze-ink stroke-glaze-n400 font-glaze-display font-bold">
                        {index + 1}
                      </text>
                    </svg>
                    <div className="relative min-w-0 flex-1">{poster(item)}</div>
                  </div>
                </CarouselItem>
              )
            )
          })}
        </Shelf>

        <Shelf title="继续看">
          {watching.map(({ id, episode, progress }) => {
            const item = find(id)
            return (
              item && (
                <CarouselItem key={id} className="basis-72 sm:basis-80">
                  <button
                    type="button"
                    onClick={() => onPlay?.(id)}
                    className="group flex w-full cursor-pointer flex-col gap-3 rounded-inner border-0 bg-transparent p-0 text-start text-glaze-n0 outline-none focus-visible:ring-2 focus-visible:ring-glaze-n0 focus-visible:ring-inset"
                  >
                    <span className="relative block w-full overflow-hidden rounded-inner">
                      <AspectRatio ratio={16 / 9}>
                        <img src={item.picture} alt="" draggable={false} className="size-full object-cover" style={{ objectPosition: item.focus }} />
                      </AspectRatio>
                      <span className="absolute inset-0 flex items-center justify-center bg-glaze-ink/25 transition-colors group-hover:bg-glaze-ink/50">
                        <span className="flex size-12 items-center justify-center rounded-full bg-glaze-n0 text-glaze-n900">
                          <PlayIcon size={20} weight="fill" />
                        </span>
                      </span>
                      <span className="absolute inset-x-0 bottom-0 h-1.5 bg-glaze-n0/30">
                        <span className="block h-full bg-glaze-coral-500" style={{ width: `${progress}%` }} />
                      </span>
                    </span>
                    <span className="flex items-baseline justify-between gap-3 px-1 pb-1">
                      <span className="sr-only">继续播放</span>
                      <span className="truncate text-base font-semibold">{item.title}</span>
                      <span className="shrink-0 text-xs text-(--tile-soft)">{episode}</span>
                    </span>
                  </button>
                </CarouselItem>
              )
            )
          })}
        </Shelf>

        {watchlist.length > 0 && (
          <Shelf title="我的片单">
            {watchlist.map((id) => {
              const item = find(id)
              return (
                item && (
                  <CarouselItem key={id} className="basis-40 sm:basis-48">
                    {poster(item)}
                  </CarouselItem>
                )
              )
            })}
          </Shelf>
        )}
      </div>
    </Tile>
  )
}

/** One row that scrolls sideways, running off the inline end of the block. */
function Shelf({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Carousel aria-label={title} opts={{ align: 'start', dragFree: true, slidesToScroll: 'auto' }} className="flex flex-col gap-4 ps-6 sm:ps-12">
      <div className="flex items-center justify-between gap-4 pe-6 sm:pe-12">
        <h3 className="m-0 text-xl font-semibold">{title}</h3>
        <div className="flex gap-1">
          <CarouselPrevious variant="dark-surface" className="size-8" />
          <CarouselNext variant="dark-surface" className="size-8" />
        </div>
      </div>
      <CarouselContent>{children}</CarouselContent>
    </Carousel>
  )
}
