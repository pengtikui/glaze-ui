import * as React from 'react'
import {
  CloudIcon,
  CloudRainIcon,
  CloudSnowIcon,
  CloudSunIcon,
  MoonIcon,
  SunIcon,
  WindIcon,
  type Icon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { AirQualityCard } from '@/components/cards/air-quality-card'
import { MoonPhaseCard } from '@/components/cards/moon-phase-card'
import { SunPathCard } from '@/components/cards/sun-path-card'
import { WindCompassCard } from '@/components/cards/wind-compass-card'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider, SliderControl, SliderThumb, SliderTrack } from '@/components/ui/slider'
import { Tile } from '@/components/ui/tile'
import { useTheme } from '@/lib/theme'
import { alpha, DEEP_TILE_HEX, HUE_HEX, NEUTRAL_HEX } from '@/lib/tokens'

interface Day {
  name: string
  low: number
  high: number
  /** Share of the sky under cloud, 0–1 */
  cloud: number
  /** Mean wind speed in km/h */
  wind: number
  /** First hour, last hour, and the most millimetres in one hour */
  wet?: [from: number, to: number, peak: number]
}

type CityId = 'beijing' | 'guangzhou'

interface City {
  id: CityId
  name: string
  sunrise: string
  sunset: string
  /** Difference in day length to yesterday */
  change: string
  /** Percent on a dry afternoon */
  humidity: number
  /** Where the wind comes from, in degrees clockwise from north */
  windFrom: number
  windName: string
  snow?: boolean
  aqi: number
  pollutants: { label: string; value: number }[]
  /** Colour of the nearest ground and the landmark */
  ground: string
  /** Hill lines from far to near, in a 1440 × 400 box */
  hills: [string, string, string]
  days: Day[]
}

const HEX = HUE_HEX.light
const NEUTRAL = NEUTRAL_HEX.light
const DEEP = DEEP_TILE_HEX.light
const NOW = 14.5
const HOURS = Array.from({ length: 24 }, (_, index) => index)

const CITIES: City[] = [
  {
    id: 'beijing',
    name: '北京',
    sunrise: '07:12',
    sunset: '16:52',
    change: '-1 分',
    humidity: 38,
    windFrom: 315,
    windName: '西北风',
    snow: true,
    aqi: 58,
    pollutants: [{ label: 'PM2.5', value: 41 }, { label: 'O₃', value: 26 }],
    ground: DEEP['sky-dark'],
    hills: [
      'M0 250L130 190L230 220L390 120L500 180L640 80L760 160L880 110L1010 190L1160 130L1290 180L1440 120V400H0Z',
      'M0 310L200 260L360 300L560 220L740 280L940 230L1120 290L1300 250L1440 280V400H0Z',
      'M0 360C300 334 600 372 880 344S1260 338 1440 354V400H0Z',
    ],
    days: [
      { name: '周四', low: -5, high: 1, cloud: 0.95, wind: 13, wet: [8, 21, 1.4] },
      { name: '周五', low: -8, high: -1, cloud: 0.3, wind: 46 },
      { name: '周六', low: -9, high: 2, cloud: 0.05, wind: 22 },
      { name: '周日', low: -7, high: 4, cloud: 0.1, wind: 11 },
      { name: '周一', low: -5, high: 6, cloud: 0.5, wind: 9 },
      { name: '周二', low: -4, high: 3, cloud: 0.85, wind: 12, wet: [14, 22, 0.7] },
      { name: '周三', low: -6, high: 3, cloud: 0.2, wind: 18 },
    ],
  },
  {
    id: 'guangzhou',
    name: '广州',
    sunrise: '06:46',
    sunset: '17:40',
    change: '-1 分',
    humidity: 60,
    windFrom: 45,
    windName: '东北风',
    aqi: 47,
    pollutants: [{ label: 'PM2.5', value: 28 }, { label: 'O₃', value: 64 }],
    ground: HEX.mint[900],
    hills: [
      'M0 280C150 250 260 170 420 180S640 270 800 250S1060 190 1200 210S1360 260 1440 250V400H0Z',
      'M0 320C200 290 340 260 540 290S860 330 1040 300S1300 280 1440 300V400H0Z',
      'M0 356Q80 340 160 356T320 356T480 356T640 356T800 356T960 356T1120 356T1280 356T1440 356V400H0Z',
    ],
    days: [
      { name: '周四', low: 16, high: 25, cloud: 0.35, wind: 9 },
      { name: '周五', low: 17, high: 26, cloud: 0.2, wind: 8 },
      { name: '周六', low: 18, high: 24, cloud: 0.8, wind: 11 },
      { name: '周日', low: 15, high: 19, cloud: 0.95, wind: 16, wet: [7, 20, 4.8] },
      { name: '周一', low: 13, high: 18, cloud: 0.9, wind: 18, wet: [1, 12, 1.9] },
      { name: '周二', low: 12, high: 21, cloud: 0.5, wind: 14 },
      { name: '周三', low: 13, high: 23, cloud: 0.1, wind: 10 },
    ],
  },
]

/** Clouds as [left %, top %, width in px, drift in px] */
const CLOUDS = [
  [58, 30, 230, 40], [82, 16, 190, -34], [44, 13, 150, 28], [70, 47, 280, -44], [92, 40, 240, 36], [32, 24, 170, -26],
] as const

/** Stars as [x %, y %, radius] */
const STARS = [
  [6, 12, 1.5], [14, 44, 1], [22, 20, 1], [31, 9, 1.5], [38, 36, 1], [46, 18, 2], [53, 42, 1], [59, 10, 1], [66, 28, 1.5],
  [73, 7, 1], [79, 38, 1], [86, 22, 2], [93, 11, 1], [97, 34, 1.5], [27, 52, 1], [89, 50, 1],
] as const

const BEAUFORT = [1, 6, 12, 20, 29, 39, 50, 62, 75, 89, 103]
const clamp = (value: number) => Math.min(1, Math.max(0, value))
const toHours = (time: string) => Number(time.slice(0, 2)) + Number(time.slice(3)) / 60
const clock = (hour: number) => `${String(Math.floor(hour)).padStart(2, '0')}:${String(Math.round((hour % 1) * 60)).padStart(2, '0')}`
const channels = (hex: string) => [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16))

/** Colour between two hex values */
function mix(from: string, to: string, share: number) {
  const target = channels(to)
  return `#${channels(from).map((value, i) => Math.round(value + (target[i]! - value) * clamp(share)).toString(16).padStart(2, '0')).join('')}`
}

function luminance(hex: string) {
  const [r, g, b] = channels(hex).map((value) => (value / 255 <= 0.03928 ? value / 3294.6 : ((value / 255 + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}

/** Lowest at 6:00, highest at 14:30 */
const temperatureAt = (day: Day, hour: number) => {
  const rising = hour >= 6 && hour <= 14.5
  const share = rising ? (hour - 6) / 8.5 : 1 - ((hour + (hour < 6 ? 24 : 0) - 14.5) / 15.5)
  return day.low + ((day.high - day.low) * (1 - Math.cos(Math.PI * share))) / 2
}

const wetAt = ({ wet }: Day, hour: number) => {
  if (!wet || hour <= wet[0] || hour >= wet[1]) return 0
  return Math.round(wet[2] * Math.sin((Math.PI * (hour - wet[0])) / (wet[1] - wet[0])) * (0.82 + 0.18 * Math.sin(hour * 2.3)) * 10) / 10
}

const windAt = (day: Day, hour: number) => Math.round(day.wind * (0.86 + 0.16 * Math.sin(((hour - 8) / 12) * Math.PI)))

function describe(city: City, day: Day, hour: number) {
  const wet = wetAt(day, hour)
  const night = hour < toHours(city.sunrise) || hour > toHours(city.sunset)
  if (wet > 0 && city.snow) return { text: wet < 0.8 ? '小雪' : wet < 1.5 ? '中雪' : '大雪', icon: CloudSnowIcon }
  if (wet > 0) return { text: wet < 1.5 ? '小雨' : wet < 4 ? '中雨' : '大雨', icon: CloudRainIcon }
  if (windAt(day, hour) >= 39) return { text: '大风', icon: WindIcon }
  if (day.cloud > 0.75) return { text: '阴', icon: CloudIcon }
  if (day.cloud > 0.4) return { text: '多云', icon: CloudSunIcon }
  return { text: '晴', icon: night ? MoonIcon : SunIcon }
}

function dayIcon(city: City, day: Day): Icon {
  if (day.wet) return city.snow ? CloudSnowIcon : CloudRainIcon
  return describe(city, day, 12).icon
}

/** Colours at the top of the sky and at the horizon */
function skyAt(city: City, day: Day, hour: number, dark: boolean): [string, string] {
  const rise = toHours(city.sunrise)
  const set = toHours(city.sunset)
  const night = [mix(DEEP['sky-dark'], NEUTRAL.n900, 0.45), HEX.sky[700]] as const
  const noon = [HEX.sky[300], HEX.sky[100]] as const
  const stops = [
    { at: -24, sky: night },
    { at: rise - 1.4, sky: night },
    { at: rise, sky: [HEX.periwinkle[300], HEX.peach[300]] as const },
    { at: rise + 2, sky: noon },
    { at: set - 1.6, sky: noon },
    { at: set, sky: [HEX.lilac[300], HEX.coral[300]] as const },
    { at: set + 1.5, sky: night },
    { at: 48, sky: night },
  ]
  const next = stops.findIndex((stop) => stop.at > hour)
  const from = stops[next - 1]!
  const to = stops[next]!
  const share = (hour - from.at) / (to.at - from.at)
  const lit = clamp(Math.min((hour - rise + 1.4) / 1.4, (set + 1.5 - hour) / 1.5))
  const grey = (wetAt(day, hour) > 0 ? 0.8 : 0.6) * clamp((day.cloud - 0.4) / 0.5)
  return [0, 1].map((i) => {
    const clear = mix(from.sky[i]!, to.sky[i]!, share)
    const overcast = mix(clear, mix(NEUTRAL.n800, i ? NEUTRAL.n150 : NEUTRAL.n400, lit), grey)
    return dark ? mix(overcast, DEEP['sky-dark'], 0.62 * lit) : overcast
  }) as [string, string]
}

/** A repeating field of drops or flakes that falls by exactly one tile, so the loop has no seam */
function Falling({ snow, tile, seconds, opacity }: { snow?: boolean; tile: number; seconds: number; opacity: number }) {
  const id = React.useId()
  const still = useReducedMotion()
  return (
    <motion.svg
      aria-hidden
      className="absolute inset-x-0 w-full text-glaze-n0"
      style={{ top: -tile, height: `calc(100% + ${tile}px)`, opacity }}
      animate={still ? undefined : { y: [0, tile] }}
      transition={{ duration: seconds, ease: 'linear', repeat: Infinity }}
    >
      <pattern id={id} width={tile * 0.8} height={tile} patternUnits="userSpaceOnUse">
        {[[0.12, 0.1], [0.42, 0.56], [0.66, 0.22], [0.9, 0.74], [0.28, 0.84]].map(([x, y]) =>
          snow ? (
            <circle key={x} cx={tile * 0.8 * x!} cy={tile * y!} r={tile / 48} fill="currentColor" />
          ) : (
            <path key={x} d={`M${tile * 0.8 * x!} ${tile * y! * 0.8}l-3 ${tile / 7}`} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          ),
        )}
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </motion.svg>
  )
}

/** Something on the horizon that tells the cities apart */
function Landmark({ city, fill }: { city: CityId; fill: string }) {
  const shapes: Record<CityId, React.ReactNode> = {
    // Temple of Heaven: three round roofs on a three-step terrace
    beijing: (
      <path d="M60 0L63 4L62 10Q70 26 92 34V38H84V45Q90 52 101 56V60H92V67Q98 74 110 78V82H10V78Q22 74 28 67V60H19V56Q30 52 36 45V38H28V34Q50 26 58 10L57 4ZM22 82H98V86H22ZM24 86H30V104H24ZM37 86H43V104H37ZM50 86H70V104H50ZM77 86H83V104H77ZM90 86H96V104H90ZM14 104H106V111H14ZM7 112.5H113V119.5H7ZM0 121H120V130H0Z" />
    ),
    // Canton Tower: a mast on a lattice that narrows at the waist
    guangzhou: (
      <>
        <path d="M59 60L59.6 0H60.4L61 60ZM46 66Q58 53 74 54V62Q60 74 46 74ZM57 60H63V240H57Z" />
        <path
          d="M47 70C52 100 55 120 53 146S44 210 40 240M73 58C67 96 65 120 67 146S76 210 80 240M50 70C54 104 66 128 68 156S66 214 62 240M70 60C68 100 56 124 53 154S56 214 60 240M51 90L69 86M53 108L67 105M54 126L66 124M53 144L67 143M51 162L69 162M48 180L72 181M46 198L74 200M43 217L77 220"
          fill="none"
          stroke={fill}
          strokeWidth="2"
        />
      </>
    ),
  }
  return (
    <svg
      aria-hidden
      viewBox={city === 'guangzhou' ? '0 0 120 240' : '0 0 120 130'}
      fill={fill}
      className={cn('absolute end-[9%] bottom-[5.5%]', city === 'guangzhou' ? 'h-[38%] max-h-68' : 'h-[30%] max-h-40')}
    >
      {shapes[city]}
    </svg>
  )
}

/** Drag the hour along the temperature curve and the sky, the readings and the cards follow. */
export function WeatherPage() {
  const reducedMotion = useReducedMotion()
  const { resolvedTheme } = useTheme()
  const [cityId, setCityId] = React.useState<CityId>('beijing')
  const [dayIndex, setDayIndex] = React.useState(0)
  const [hour, setHour] = React.useState(NOW)

  const city = CITIES.find((item) => item.id === cityId)!
  const day = city.days[dayIndex]!
  const time = Math.min(hour, 23.99)
  const temperature = temperatureAt(day, time)
  const wind = windAt(day, time)
  const wet = wetAt(day, time)
  const windLevel = BEAUFORT.filter((limit) => wind >= limit).length
  const condition = describe(city, day, time)
  const [top, horizon] = skyAt(city, day, time, resolvedTheme === 'dark')
  const rise = toHours(city.sunrise)
  const set = toHours(city.sunset)

  // Whichever of black and white stands out more against the part of the sky behind the text
  const behind = luminance(mix(top, horizon, 0.4))
  const ink = 1.05 / (behind + 0.05) > (behind + 0.05) / (luminance(NEUTRAL.n900) + 0.05) ? NEUTRAL.n0 : NEUTRAL.n900

  const up = time >= rise && time <= set
  const travelled = up ? (time - rise) / (set - rise) : ((time - set + 24) % 24) / (24 - set + rise)
  const darkness = 1 - clamp(Math.min((time - rise + 1.2) / 1.2, (set + 1.2 - time) / 1.2))
  const cloudCount = Math.round(day.cloud * CLOUDS.length)
  const cloudFill = mix(mix(top, NEUTRAL.n0, wet > 0 ? 0.35 : 0.75), NEUTRAL.n600, 0.55 * darkness + (wet > 0 && !city.snow ? 0.3 : 0))

  const weekLow = Math.min(...city.days.map((item) => item.low))
  const weekHigh = Math.max(...city.days.map((item) => item.high))
  const curveY = (value: number) => 78 - ((value - day.low) / (day.high - day.low)) * 56
  const curve = Array.from({ length: 97 }, (_, i) => `${i ? 'L' : 'M'}${i * 10} ${curveY(temperatureAt(day, Math.min(i / 4, 23.99))).toFixed(1)}`).join('')

  const readings = [
    { label: '体感', value: `${Math.round(temperature - wind * 0.09 - (wet > 0 ? 1 : 0))}°` },
    { label: city.windName, value: `${windLevel} 级` },
    { label: city.snow ? '降雪' : '降雨', value: `${wet} mm` },
    { label: '湿度', value: `${Math.min(99, Math.round(city.humidity + (wet > 0 ? 28 : 0) + (day.high - temperature) * 1.2))}%` },
  ]
  const dayName = dayIndex === 0 ? '今天' : day.name
  const atNow = dayIndex === 0 && hour === NOW

  return (
    <main data-slot="weather" className="glaze-accent-sky min-h-dvh bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 sm:py-8">
      <div className="mx-auto flex max-w-312 flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">{city.name}</h1>
          <SegmentedControl
            aria-label="城市"
            value={cityId}
            onValueChange={setCityId}
            options={CITIES.map((item) => ({ value: item.id, label: item.name }))}
          />
        </header>

        <div className="glaze-grid">
          <Tile
            render={<section aria-label={`${city.name}天气`} />}
            className="col-span-full row-span-2 min-h-104 justify-start gap-2 lg:col-span-3"
            style={{ '--tile-bg': horizon, '--tile-ink': ink, backgroundImage: `linear-gradient(${top}, ${horizon})` } as React.CSSProperties}
          >
            {/* The sky mixes its own colours for day and night, so its drawing keeps the light values in both modes */}
            <div aria-hidden className="light absolute inset-0 [--arc-from:58%] [--arc-width:34%] sm:[--arc-from:48%] sm:[--arc-width:44%]">
          <svg className="absolute inset-0 size-full transition-opacity duration-300" style={{ opacity: darkness * (1 - day.cloud) }}>
            {STARS.map(([x, y, radius]) => (
              <circle key={x} cx={`${x}%`} cy={`${y}%`} r={radius} fill="var(--glaze-lemon-100)" />
            ))}
          </svg>
          <span
            className={cn('absolute size-20 -translate-1/2 rounded-full transition-opacity duration-500 sm:size-24', up ? 'bg-glaze-lemon-300' : 'bg-glaze-lemon-100')}
            style={{
              left: `calc(var(--arc-from) + var(--arc-width) * ${travelled})`,
              top: `${82 - Math.sin(Math.PI * travelled) * 54}%`,
              opacity: wet > 0 ? 0 : 1 - 0.7 * clamp((day.cloud - 0.5) / 0.4),
              boxShadow: up ? `0 0 0 20px ${alpha('var(--glaze-lemon-100)', 35)}` : undefined,
            }}
          />
          {CLOUDS.slice(0, cloudCount).map(([left, cloudTop, width, drift]) => (
            <motion.svg
              key={left}
              viewBox="0 0 200 90"
              className="absolute scale-60 sm:scale-80"
              style={{ left: `${left}%`, top: `${cloudTop}%`, width }}
              animate={reducedMotion ? undefined : { x: [0, drift, 0] }}
              transition={{ duration: wind > 38 ? 7 : 26, ease: 'easeInOut', repeat: Infinity }}
            >
              <path d="M34 88A30 30 0 0 1 36 28A44 44 0 0 1 116 24A32 32 0 0 1 162 40A25 25 0 0 1 166 88Z" fill={cloudFill} />
            </motion.svg>
          ))}
          {wind >= 38 && (
            <svg viewBox="0 0 1440 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" fill="none" stroke={alpha(ink, 45)} strokeWidth="3" strokeLinecap="round">
              {['M620 170H980C1040 170 1040 110 1000 110', 'M860 230H1330C1400 230 1400 300 1350 300', 'M480 290H760', 'M1040 340H1240'].map((d, i) => (
                <motion.path
                  key={d}
                  d={d}
                  initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={reducedMotion ? undefined : { pathLength: [0, 1, 1], opacity: [0, 1, 0], x: [0, 0, 80] }}
                  transition={{ duration: 2.6, delay: i * 0.55, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.6 }}
                />
              ))}
            </svg>
          )}
          <svg viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[42%] w-full">
            {city.hills.map((path, i) => {
              const base = mix(horizon, city.ground, [0.3, 0.6, 1][i]!)
              return <path key={path} d={path} fill={city.snow && i < 2 ? mix(base, NEUTRAL.n0, 0.55 - darkness * 0.35) : base} />
            })}
          </svg>
          <Landmark city={city.id} fill={city.ground} />
          {wet > 0 && (
            <>
              <Falling snow={city.snow} tile={150} seconds={city.snow ? 9 : 0.9} opacity={0.35 + clamp(wet / 5) * 0.4} />
              <Falling snow={city.snow} tile={230} seconds={city.snow ? 8 : 0.8} opacity={0.3 + clamp(wet / 5) * 0.5} />
            </>
          )}
            </div>

            <h2 className="relative m-0 text-lg font-semibold">
              {dayName} {clock(hour)}，{condition.text}
            </h2>
            <span className="relative font-glaze-display text-6xl font-bold tracking-tight">{Math.round(temperature)}°</span>
            <dl className="relative m-0 mt-2 flex flex-wrap gap-x-8 gap-y-2">
              {readings.map((reading) => (
                <div key={reading.label} className="flex flex-col">
                  <dt className="text-sm">{reading.label}</dt>
                  <dd className="m-0 text-xl font-semibold tracking-tight">{reading.value}</dd>
                </div>
              ))}
            </dl>
          </Tile>

          <Tile render={<section aria-label="七天" />} className="col-span-full row-span-2 min-h-0 justify-start gap-3 pb-3 lg:col-span-1">
            <h2 className="m-0 text-lg font-semibold">七天</h2>
            <ol className="m-0 -mx-3 flex flex-1 list-none flex-col p-0">
              {city.days.map((item, index) => {
                const DayIcon = dayIcon(city, item)
                return (
                  <li key={item.name} className="flex-1">
                    <button
                      type="button"
                      aria-current={index === dayIndex ? 'date' : undefined}
                      onClick={() => setDayIndex(index)}
                      className="glaze-focus flex h-full min-h-11 w-full cursor-pointer items-center gap-2 rounded-control px-3 text-start text-sm transition-colors hover:bg-glaze-n25 aria-[current=date]:bg-glaze-accent-100"
                    >
                      <span className="w-10 font-medium">{index === 0 ? '今天' : item.name}</span>
                      <DayIcon size={18} aria-hidden className="me-1 shrink-0 text-glaze-n700" />
                      <span className="w-7 text-end text-glaze-n700">{item.low}°</span>
                      <span className="relative h-1.5 flex-1 rounded-full bg-glaze-track">
                        <span
                          className="absolute inset-y-0 rounded-full bg-glaze-lemon-500"
                          style={{
                            insetInlineStart: `${((item.low - weekLow) / (weekHigh - weekLow)) * 100}%`,
                            insetInlineEnd: `${((weekHigh - item.high) / (weekHigh - weekLow)) * 100}%`,
                          }}
                        />
                      </span>
                      <span className="w-7 text-end font-semibold">{item.high}°</span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </Tile>

          <Tile render={<section aria-label="逐小时" />} className="col-span-full min-h-0 justify-start gap-4 lg:col-span-3">
            <div className="flex min-h-8 flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <h2 className="m-0 text-lg font-semibold">
                {dayName} {clock(hour)}
              </h2>
              <div className="flex items-center gap-4 text-xs text-glaze-n500">
                {!atNow && (
                  <Button
                    variant="soft"
                    size="sm"
                    onClick={() => {
                      setDayIndex(0)
                      setHour(NOW)
                    }}
                  >
                    回到现在
                  </Button>
                )}
                <span className="flex items-center gap-1.5">
                  <span aria-hidden className="size-2 rounded-full bg-glaze-lemon-500" />
                  气温
                </span>
                <span className="flex items-center gap-1.5">
                  <span aria-hidden className="size-2 rounded-full bg-glaze-accent-300" />
                  {city.snow ? '降雪' : '降雨'}
                </span>
              </div>
            </div>
            <Slider value={hour} min={0} max={24} step={0.25} largeStep={3} onValueChange={(value) => setHour(value as number)}>
              <SliderControl className="h-36 cursor-ew-resize">
                <SliderTrack className="h-full rounded-none bg-transparent">
                  <svg aria-hidden viewBox="0 0 960 100" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-29 w-full">
                    <path d={`${curve}V100H0Z`} fill="var(--glaze-lemon-300)" opacity="0.25" />
                    <path d={curve} fill="none" stroke="var(--glaze-lemon-500)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
                  </svg>
                  <div aria-hidden className="absolute inset-x-0 bottom-7 flex h-14 items-end">
                    {HOURS.map((item) => (
                      <span key={item} className="flex-1 px-px sm:px-1">
                        <span className="block rounded-t-[3px] bg-glaze-accent-300" style={{ height: wetAt(day, item + 0.5) * (city.snow ? 24 : 11) }} />
                      </span>
                    ))}
                  </div>
                  <div aria-hidden dir="ltr" className="absolute inset-x-0 bottom-0 h-4 text-xs text-glaze-n500">
                    {[0, 3, 6, 9, 12, 15, 18, 21, 24].map((item) => (
                      <span
                        key={item}
                        className={cn('absolute', item === 0 ? '' : item === 24 ? '-translate-x-full' : '-translate-x-1/2', item % 6 && 'max-sm:hidden')}
                        style={{ left: `${(item / 24) * 100}%` }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <SliderThumb
                    aria-label="时间"
                    getAriaValueText={(_, value) => `${clock(value)}，${Math.round(temperature)}°，${condition.text}`}
                    className="group h-full w-11 cursor-ew-resize rounded-none border-0 bg-transparent shadow-none hover:scale-100 focus-visible:ring-0 active:scale-100"
                  >
                    <span aria-hidden className="absolute top-0 bottom-7 start-1/2 w-0.5 -translate-x-1/2 bg-glaze-n300" />
                    <span
                      aria-hidden
                      className="absolute start-1/2 size-6 -translate-1/2 rounded-full border-4 border-glaze-n0 bg-glaze-inverse shadow-glaze-knob group-has-focus-visible:ring-2 group-has-focus-visible:ring-glaze-accent-500"
                      style={{ top: `${(curveY(temperature) / 100) * 116}px` }}
                    />
                  </SliderThumb>
                </SliderTrack>
              </SliderControl>
            </Slider>
          </Tile>

          <AirQualityCard location="空气质量" aqi={city.aqi} pollutants={city.pollutants} tone="lilac" className="sm:max-lg:col-span-2" />
          <SunPathCard sunrise={city.sunrise} sunset={city.sunset} now={clock(time)} change={city.change} />
          <MoonPhaseCard phase={0.57} rise="18:12" set="08:40" />
          <WindCompassCard degrees={city.windFrom} speed={wind} gust={Math.round(wind * 1.4)} />
        </div>
      </div>
    </main>
  )
}
