import * as React from 'react'
import { HeartIcon, MagnifyingGlassIcon, MinusIcon, PlusIcon, StarIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from '@/components/ui/autocomplete'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'
import {
  DatePickerCalendar,
  DatePickerContent,
  DatePickerTrigger,
  DatePickerValue,
  DateRangePicker,
  type DateRange,
} from '@/components/ui/date-picker'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { Skeleton } from '@/components/ui/skeleton'
import { Slider } from '@/components/ui/slider'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import { SCENES } from '@/lib/scenes'

export interface LifeStaySearchBlockProps
  extends Omit<React.ComponentProps<'section'>, 'onSelect'> {
  /** Stays to search through; the list and the map show the ones that match */
  stays?: LifeStay[]
  /** Places suggested while typing */
  places?: string[]
  /** Amenities offered as filters, matched against each stay */
  amenities?: string[]
  /** Ids of the favorite stays; pass it together with onFavoriteIdsChange to control the list */
  favoriteIds?: string[]
  /** Ids of the favorite stays at the start when the block manages the list itself */
  defaultFavoriteIds?: string[]
  /** Called with the next ids when the heart of a stay is pressed */
  onFavoriteIdsChange?: (ids: string[], eventDetails: LifeStaySearchBlockChangeEventDetails) => void
  /** Destination the search field starts with */
  defaultPlace?: string
  /** Check-in and check-out dates the picker starts with */
  defaultDates?: DateRange
  /** Currency symbol before every price */
  currency?: string
  /** Lowest and highest price of the slider */
  priceRange?: [number, number]
  /** Stays per page of the list */
  pageSize?: number
  /** Called with the stay when it is pressed in the list or on the map */
  onStaySelect?: (stay: LifeStay) => void
  /** Called with the destination, dates and guest count when the search form is submitted */
  onSearch?: (query: { place: string; dates: DateRange | null; guests: number }) => void
}

export type LifeStaySearchBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export interface LifeStay {
  /** Unique stay id */
  id: string
  /** Name of the stay */
  name: string
  /** Area the stay is in, matched against the destination searched for */
  place: string
  /** Rooms, beds and similar facts */
  meta: string
  /** Price per night */
  price: number
  /** Average rating */
  rating: number
  /** Number of reviews */
  reviews: number
  /** Most guests allowed */
  guests: number
  /** Amenities of the stay, matched against the amenity filters */
  amenities: string[]
  /** Picture URL */
  picture: string
  /** Position on the map, in percent from the left */
  x: number
  /** Position on the map, in percent from the top */
  y: number
}

const DEFAULT_STAYS: LifeStay[] = [
  { id: 'cabin', name: '松林木屋', place: '莫干山', meta: '2 室 · 3 张床', price: 680, rating: 4.9, reviews: 212, guests: 4, amenities: ['壁炉', '可带宠物'], picture: SCENES.cabin, x: 24, y: 26 },
  { id: 'lake', name: '湖岸三号', place: '太湖南岸', meta: '1 室 · 1 张床', price: 920, rating: 4.8, reviews: 96, guests: 2, amenities: ['湖景', '浴缸'], picture: SCENES.lakeside, x: 62, y: 46 },
  { id: 'room', name: '绿扶手椅的家', place: '莫干山', meta: '整套 · 2 张床', price: 460, rating: 4.7, reviews: 318, guests: 3, amenities: ['厨房', '可带宠物'], picture: SCENES.room, x: 38, y: 40 },
  { id: 'camp', name: '星空营地', place: '莫干山', meta: '帐篷 · 2 张床', price: 380, rating: 4.6, reviews: 151, guests: 2, amenities: ['可带宠物'], picture: SCENES.night, x: 14, y: 50 },
  { id: 'dawn', name: '云上民宿', place: '莫干山', meta: '3 室 · 4 张床', price: 1280, rating: 4.9, reviews: 74, guests: 6, amenities: ['浴缸', '厨房', '壁炉'], picture: SCENES.dawn, x: 30, y: 64 },
  { id: 'field', name: '花田尽头', place: '太湖南岸', meta: '2 室 · 2 张床', price: 560, rating: 4.5, reviews: 63, guests: 4, amenities: ['厨房', '可带宠物'], picture: SCENES.field, x: 48, y: 80 },
  { id: 'forest', name: '雾里人家', place: '安吉', meta: '1 室 · 2 张床', price: 420, rating: 4.7, reviews: 188, guests: 3, amenities: ['厨房', '壁炉'], picture: SCENES.forest, x: 18, y: 82 },
  { id: 'city', name: '老城十七楼', place: '湖州', meta: '整套 · 1 张床', price: 350, rating: 4.4, reviews: 402, guests: 2, amenities: ['厨房', '浴缸'], picture: SCENES.city, x: 72, y: 78 },
]

const DEFAULT_PLACES = ['莫干山', '太湖南岸', '安吉', '湖州']
const DEFAULT_AMENITIES = ['可带宠物', '厨房', '壁炉', '浴缸', '湖景']
const DEFAULT_DATES: DateRange = { from: new Date(2027, 0, 8), to: new Date(2027, 0, 10) }
const DEFAULT_FAVORITE_IDS = ['lake']

export function LifeStaySearchBlock({
  stays = DEFAULT_STAYS,
  places = DEFAULT_PLACES,
  amenities = DEFAULT_AMENITIES,
  favoriteIds,
  defaultFavoriteIds = DEFAULT_FAVORITE_IDS,
  onFavoriteIdsChange,
  defaultPlace = '',
  defaultDates = DEFAULT_DATES,
  currency = '¥',
  priceRange = [300, 1300],
  pageSize = 4,
  onStaySelect,
  onSearch,
  className,
  ...props
}: LifeStaySearchBlockProps) {
  const [place, setPlace] = React.useState(defaultPlace)
  const [dates, setDates] = React.useState<DateRange | null>(defaultDates)
  const [guests, setGuests] = React.useState(2)
  // What the list shows; the search bar only applies once Search is clicked
  const [query, setQuery] = React.useState({ place: defaultPlace, guests: 2 })
  const [loading, setLoading] = React.useState(false)
  const [wanted, setWanted] = React.useState<string[]>([])
  const [prices, setPrices] = React.useState<number[]>([...priceRange])
  const [page, setPage] = React.useState(1)
  const [active, setActive] = React.useState<string | null>(null)
  const [liked, setLiked] = useControllableState<string[], LifeStaySearchBlockChangeEventDetails>(
    favoriteIds,
    defaultFavoriteIds,
    onFavoriteIdsChange,
  )
  const timer = React.useRef<number>(undefined)

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  const nights = dates?.from && dates.to ? Math.max(1, Math.round((dates.to.getTime() - dates.from.getTime()) / 86400000)) : 1
  const [low = priceRange[0], high = priceRange[1]] = prices
  const matching = stays.filter(
    (stay) =>
      stay.place.includes(query.place.trim()) &&
      stay.guests >= query.guests &&
      stay.price >= low &&
      stay.price <= high &&
      wanted.every((amenity) => stay.amenities.includes(amenity)),
  )
  const pages = Math.max(1, Math.ceil(matching.length / pageSize))
  const shown = matching.slice((page - 1) * pageSize, page * pageSize)

  const search = (event: React.SubmitEvent) => {
    event.preventDefault()
    onSearch?.({ place, dates, guests })
    setLoading(true)
    setPage(1)
    window.clearTimeout(timer.current)
    // Stands in for a request
    timer.current = window.setTimeout(() => {
      setQuery({ place, guests })
      setLoading(false)
    }, 700)
  }

  return (
    <section
      data-slot="life-stay-search-block"
      className={cn('glaze-accent-coral flex w-full flex-col gap-6 text-glaze-n900', className)}
      {...props}
    >
      <form
        role="search"
        onSubmit={search}
        className="mx-auto grid w-full max-w-4xl grid-cols-1 items-center gap-1 rounded-tile border border-glaze-hairline bg-glaze-n0 p-2 sm:grid-cols-2 lg:flex lg:rounded-full"
      >
        <div className="min-w-0 flex-1">
          <Autocomplete items={places} value={place} onValueChange={(next) => setPlace(next)} openOnInputClick>
            <AutocompleteInput surface="white" placeholder="去哪儿" aria-label="目的地" showClear />
            <AutocompleteContent>
              <AutocompleteEmpty>没有这个地方</AutocompleteEmpty>
              <AutocompleteList>
                {(item: string) => (
                  <AutocompleteItem key={item} value={item}>
                    {item}
                  </AutocompleteItem>
                )}
              </AutocompleteList>
            </AutocompleteContent>
          </Autocomplete>
        </div>
        <span aria-hidden="true" className="hidden h-6 w-px bg-glaze-n150 lg:block" />
        <DateRangePicker value={dates} onValueChange={(next) => setDates(next)} format="M/d" accent="coral">
          <DatePickerTrigger surface="white" className="lg:w-52">
            <DatePickerValue placeholder="入住 – 退房" />
          </DatePickerTrigger>
          <DatePickerContent>
            <DatePickerCalendar />
          </DatePickerContent>
        </DateRangePicker>
        <span aria-hidden="true" className="hidden h-6 w-px bg-glaze-n150 lg:block" />
        <div className="flex items-center justify-between gap-1 ps-4 lg:ps-3" role="group" aria-label="人数">
          <span className="w-12 text-sm font-medium" aria-live="polite">
            {guests} 人
          </span>
          <Button size="icon" variant="ghost" className="size-8" aria-label="减少人数" disabled={guests === 1} onClick={() => setGuests(guests - 1)}>
            <MinusIcon size={14} weight="bold" />
          </Button>
          <Button size="icon" variant="ghost" className="size-8" aria-label="增加人数" disabled={guests === 8} onClick={() => setGuests(guests + 1)}>
            <PlusIcon size={14} weight="bold" />
          </Button>
        </div>
        <Button type="submit" loading={loading} className="bg-glaze-coral-700 text-glaze-on-inverse hover:bg-glaze-coral-700 hover:brightness-95">
          <MagnifyingGlassIcon size={16} weight="bold" />
          搜索
        </Button>
      </form>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <CheckboxGroup
          aria-label="设施"
          value={wanted}
          onValueChange={(next) => {
            setWanted(next)
            setPage(1)
          }}
          className="flex-row flex-wrap gap-x-5 gap-y-3"
        >
          {amenities.map((amenity) => (
            <label key={amenity} className="flex cursor-pointer items-center gap-2 text-sm font-medium">
              <Checkbox value={amenity} />
              {amenity}
            </label>
          ))}
        </CheckboxGroup>
        <div className="flex w-full items-center gap-4 sm:ms-auto sm:w-80">
          <span className="w-28 shrink-0 text-sm font-medium">
            {currency}{low} – {high}
          </span>
          <Slider
            aria-label="每晚价格"
            min={priceRange[0]}
            max={priceRange[1]}
            step={20}
            value={prices}
            onValueChange={(next) => {
              setPrices([...(next as number[])])
              setPage(1)
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col gap-4 lg:order-first" aria-busy={loading}>
          {loading ? (
            Array.from({ length: pageSize }, (_, index) => (
              <div key={index} className="flex gap-5 border-b border-glaze-n150 pb-4">
                <Skeleton shape="tile" className="h-36 w-2/5" />
                <div className="flex flex-1 flex-col gap-3 py-2">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-5 w-3/5" />
                  <Skeleton className="h-3 w-24" />
                  <Skeleton className="mt-auto h-5 w-28" />
                </div>
              </div>
            ))
          ) : shown.length === 0 ? (
            <div className="flex flex-col items-start gap-4 py-16">
              <p className="m-0 font-glaze-display text-2xl font-semibold">没有合适的房子</p>
              <Button
                variant="secondary"
                onClick={() => {
                  setWanted([])
                  setPrices([...priceRange])
                  setPlace('')
                  setQuery({ place: '', guests: 1 })
                }}
              >
                清除条件
              </Button>
            </div>
          ) : (
            shown.map((stay) => {
              const like = liked.includes(stay.id)
              return (
                <article
                  key={stay.id}
                  onPointerEnter={() => setActive(stay.id)}
                  onPointerLeave={() => setActive(null)}
                  className="group relative flex gap-4 border-b border-glaze-n150 pb-4 sm:gap-5"
                >
                  <img src={stay.picture} alt="" className="h-32 w-2/5 shrink-0 rounded-tile object-cover sm:h-40" />
                  <div className="flex min-w-0 flex-1 flex-col gap-1 py-1">
                    <span className="flex items-center justify-between gap-2 text-sm text-glaze-n600">
                      {stay.place}
                      <span className="flex items-center gap-1 font-medium text-glaze-n900">
                        <StarIcon size={14} weight="fill" className="text-glaze-coral-500" aria-hidden />
                        {stay.rating}
                        <span className="hidden font-normal text-glaze-n600 sm:inline">（{stay.reviews}）</span>
                      </span>
                    </span>
                    <h2 className="m-0 text-lg font-semibold sm:text-xl">
                      {/* The link covers the row; the heart sits above it */}
                      <button
                        type="button"
                        onFocus={() => setActive(stay.id)}
                        onBlur={() => setActive(null)}
                        onClick={() => onStaySelect?.(stay)}
                        className="cursor-pointer border-0 bg-transparent p-0 text-start text-inherit outline-none group-hover:underline after:absolute after:inset-0 after:rounded-tile focus-visible:after:ring-2 focus-visible:after:ring-glaze-accent-500"
                      >
                        {stay.name}
                      </button>
                    </h2>
                    <span className="truncate text-sm text-glaze-n600">
                      {stay.meta}
                      <span className="hidden sm:inline"> · {stay.amenities.join('、')}</span>
                    </span>
                    <span className="mt-auto flex items-end justify-between gap-2">
                      <span className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                        <span className="text-xl font-semibold">
                          {currency}{stay.price}
                          <span className="text-sm font-normal text-glaze-n600"> / 晚</span>
                        </span>
                        <span className="text-sm text-glaze-n600">
                          {nights} 晚共 {currency}{(stay.price * nights).toLocaleString('en-US')}
                        </span>
                      </span>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="relative z-10 size-9"
                        aria-label={like ? `取消收藏${stay.name}` : `收藏${stay.name}`}
                        aria-pressed={like}
                        onClick={(event) =>
                          setLiked(
                            like ? liked.filter((id) => id !== stay.id) : [...liked, stay.id],
                            createChangeEventDetails('item-press', event),
                          )
                        }
                      >
                        <HeartIcon size={20} weight={like ? 'fill' : 'regular'} className={like ? 'text-glaze-coral-500' : undefined} />
                      </Button>
                    </span>
                  </div>
                </article>
              )
            })
          )}
          {!loading && pages > 1 && (
            <Pagination className="pt-2">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious disabled={page === 1} onClick={() => setPage(page - 1)} />
                </PaginationItem>
                {Array.from({ length: pages }, (_, index) => (
                  <PaginationItem key={index}>
                    <PaginationLink active={page === index + 1} onClick={() => setPage(index + 1)}>
                      {index + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext disabled={page === pages} onClick={() => setPage(page + 1)} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </div>

        <div role="group" aria-label="地图" className="relative order-first h-80 overflow-hidden rounded-tile bg-glaze-mint-100 lg:sticky lg:top-6 lg:order-last lg:h-170">
          <MapArt />
          {!loading &&
            matching.map((stay) => {
              const current = active === stay.id
              const onPage = shown.includes(stay)
              return (
                <button
                  key={stay.id}
                  type="button"
                  aria-label={`${stay.name} ${currency}${stay.price}`}
                  onPointerEnter={() => setActive(stay.id)}
                  onPointerLeave={() => setActive(null)}
                  onClick={() => {
                    setPage(Math.floor(matching.indexOf(stay) / pageSize) + 1)
                    onStaySelect?.(stay)
                  }}
                  style={{ left: `${stay.x}%`, top: `${stay.y}%` }}
                  className={cn(
                    'glaze-hit-area absolute -translate-1/2 cursor-pointer rounded-full border-0 px-3 py-1.5 text-sm font-semibold shadow-glaze-subtle transition-[scale,background-color,color] duration-150 outline-none [--glaze-hit-size:32px] focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                    current
                      ? 'z-10 scale-115 bg-glaze-coral-700 text-glaze-on-inverse'
                      : onPage
                        ? 'bg-glaze-n0 text-glaze-n900'
                        : 'bg-glaze-n0 text-glaze-n600',
                  )}
                >
                  {currency}{stay.price}
                </button>
              )
            })}
        </div>
      </div>
    </section>
  )
}

/** Drawn map: hills, a lake and roads. Replace it with a map library, and keep the pins. */
function MapArt() {
  return (
    <svg viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
      <path d="M0 0H300Q340 140 230 220T60 470Q20 520 0 500Z" fill="var(--glaze-mint-300)" opacity="0.55" />
      <path d="M40 60Q140 40 170 130T90 260Q20 240 40 60Z" fill="var(--glaze-mint-300)" />
      <path d="M0 640Q120 580 190 680T170 800H0Z" fill="var(--glaze-mint-300)" opacity="0.7" />
      <path d="M600 60V600Q500 620 440 540T450 380Q340 320 400 210T600 60Z" fill="var(--glaze-sky-100)" />
      <path d="M600 140V520Q530 530 500 480T510 370Q430 310 470 240T600 140Z" fill="var(--glaze-sky-300)" opacity="0.6" />
      <g fill="none" strokeLinecap="round">
        <path d="M-10 380Q160 340 250 420T390 640Q430 720 620 700" stroke="var(--glaze-n0)" strokeWidth="16" />
        <path d="M250 -10Q300 160 260 300T300 500Q300 640 220 810" stroke="var(--glaze-n0)" strokeWidth="10" />
        <path d="M390 640Q360 720 380 810M60 370Q90 500 40 610" stroke="var(--glaze-n0)" strokeWidth="7" />
      </g>
      <g fill="var(--glaze-n0)" opacity="0.75">
        {[[400, 590], [440, 640], [470, 605], [350, 690], [420, 740], [500, 735], [530, 660]].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="26" height="22" rx="5" />
        ))}
      </g>
    </svg>
  )
}
