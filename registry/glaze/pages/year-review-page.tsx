import * as React from 'react'
import { DownloadSimpleIcon, ShareNetworkIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { BarTrendCard } from '@/components/cards/bar-trend-card'
import { BookQuoteCard } from '@/components/cards/book-quote-card'
import { DonutChartCard } from '@/components/cards/donut-chart-card'
import { HeroMetricCard } from '@/components/cards/hero-metric-card'
import { RingCard } from '@/components/cards/ring-card'
import { StreakCard } from '@/components/cards/streak-card'
import { YearPixelsCard } from '@/components/cards/year-pixels-card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { EASE_STANDARD } from '@/lib/motion'
import { HUE_HEX, HUE_PALETTES, NEUTRAL_HEX, type PastelHue } from '@/lib/tokens'

const YEAR = 2026

/** Days with reading in each month */
const MONTH_DAYS = [18, 15, 22, 20, 24, 17, 21, 26, 19, 23, 20, 16]
const TOTAL_DAYS = MONTH_DAYS.reduce((sum, value) => sum + value, 0)
/** Hours read during the year, by hour of day */
const HOUR_TOTALS = [18, 6, 2, 0, 0, 0, 2, 11, 20, 5, 4, 4, 13, 9, 4, 5, 6, 6, 9, 14, 28, 45, 61, 40]
const TOTAL_HOURS = HOUR_TOTALS.reduce((sum, value) => sum + value, 0)
/** From ten at night to three in the morning */
const isLate = (hour: number) => hour >= 22 || hour < 3
const LATE_HOURS = HOUR_TOTALS.reduce((sum, value, hour) => (isLate(hour) ? sum + value : sum), 0)
const GENRES: { name: string; count: number; hue: PastelHue }[] = [
  { name: '小说', count: 19, hue: 'coral' },
  { name: '历史', count: 9, hue: 'periwinkle' },
  { name: '科普', count: 7, hue: 'lemon' },
  { name: '散文', count: 5, hue: 'mint' },
  { name: '漫画', count: 3, hue: 'sky' },
]
const BOOKS = GENRES.reduce((sum, genre) => sum + genre.count, 0)
const LAST_YEAR_BOOKS = 28
/** The longest streak ran from 11 July to 26 August */
const STREAK = { from: [6, 11], to: [7, 26], days: 47 } as const

const LEVELS: { label: string; hue: PastelHue }[] = [
  { label: '读过', hue: 'mint' },
  { label: '连着读', hue: 'coral' },
]

/** Level of every day: July ends and August starts with the streak, the rest is spread out evenly */
function getDays(year: number) {
  return MONTH_DAYS.flatMap((read, month) => {
    const length = new Date(year, month + 1, 0).getDate()
    // The log starts last year, with fewer days in every month and no streak
    const lastYear = Math.round(MONTH_DAYS[(month + 5) % 12]! * (LAST_YEAR_BOOKS / BOOKS))
    return Array.from({ length }, (_, index) => {
      const day = index + 1
      if (year < YEAR - 1) return null
      if (year < YEAR) return Math.floor((day * lastYear) / length) > Math.floor((index * lastYear) / length) ? 0 : null
      if (month === 6) return day >= STREAK.from[1] ? 1 : null
      if (month === 7) return day <= STREAK.to[1] ? 1 : null
      return Math.floor((day * read) / length) > Math.floor((index * read) / length) ? 0 : null
    })
  })
}

/** Ring segment around 0,0. Angles are in turns, clockwise from the top. */
function segment(inner: number, outer: number, from: number, to: number) {
  const point = (radius: number, turn: number) =>
    `${(Math.sin(turn * Math.PI * 2) * radius).toFixed(2)} ${(-Math.cos(turn * Math.PI * 2) * radius).toFixed(2)}`
  return `M${point(inner, from)}L${point(outer, from)}A${outer} ${outer} 0 0 1 ${point(outer, to)}L${point(inner, to)}A${inner} ${inner} 0 0 0 ${point(inner, from)}Z`
}

const monthPetal = (month: number) => segment(34, 34 + MONTH_DAYS[month]! * 5, (month + 0.06) / 12, (month + 0.94) / 12)

/** The poster to share as a standalone SVG file */
function posterSvg() {
  const hex = HUE_HEX.light
  const hues: PastelHue[] = ['coral', 'lemon', 'mint', 'sky']
  const petals = MONTH_DAYS.map((_, month) => `<path d="${monthPetal(month)}" fill="${hex[hues[month % 4]!][month === 7 ? 700 : 500]}"/>`).join('')
  const facts = [[TOTAL_DAYS, '天'], [BOOKS, '本'], [TOTAL_HOURS, '小时']]
    .map(([value, unit], i) => `<text x="${40 + i * 180}" y="668" font-size="60" font-weight="700">${value}</text><text x="${40 + i * 180}" y="700" font-size="22">${unit}</text>`)
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1500" viewBox="0 0 600 750" font-family="'IBM Plex Sans','Noto Sans SC','PingFang SC',sans-serif" fill="${hex.lilac[900]}"><rect width="600" height="750" fill="${NEUTRAL_HEX.light.n0}"/><rect width="600" height="560" fill="${hex.lilac[100]}"/><text x="40" y="84" font-size="56" font-weight="700">${YEAR}</text><text x="560" y="82" font-size="26" text-anchor="end">我的阅读</text><g transform="translate(300 330) scale(1.2)">${petals}<circle r="22" fill="${hex.lilac[900]}"/></g>${facts}</svg>`
}

async function savePoster() {
  const image = new Image()
  image.src = `data:image/svg+xml,${encodeURIComponent(posterSvg())}`
  await image.decode()
  const canvas = document.createElement('canvas')
  canvas.width = image.naturalWidth
  canvas.height = image.naturalHeight
  canvas.getContext('2d')!.drawImage(image, 0, 0)
  const link = document.createElement('a')
  link.href = canvas.toDataURL('image/png')
  link.download = `reading-${YEAR}.png`
  link.click()
}

/** Hours of the day around a clock face, the favorite one in yellow */
function ReadingClock() {
  const reducedMotion = useReducedMotion()
  const peak = HOUR_TOTALS.indexOf(Math.max(...HOUR_TOTALS))
  return (
    <Tile tone="ink" size="l" render={<section aria-label="最常翻开书的时间" />} className="justify-start gap-4">
      <h2 className="m-0 text-lg font-semibold">最常翻开书的时间</h2>
      <div className="relative flex flex-1 items-center justify-center">
        <svg
          viewBox="-226 -226 452 452"
          role="img"
          aria-label={`一天中 ${peak} 点读得最多，全年 ${HOUR_TOTALS[peak]} 小时`}
          className="w-full max-w-88"
        >
          {HOUR_TOTALS.map((hours, hour) => (
            <motion.path
              key={hour}
              d={segment(128, 132 + hours * 1.5, (hour + 0.12) / 24, (hour + 0.88) / 24)}
              fill={hour === peak ? 'var(--glaze-lemon-300)' : isLate(hour) ? 'var(--glaze-accent-300)' : 'var(--glaze-accent-700)'}
              initial={reducedMotion ? false : { scale: 0.55, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: hour * 0.025, ease: EASE_STANDARD }}
              style={{ transformOrigin: '0px 0px', transformBox: 'view-box' }}
            />
          ))}
          {[[0, -108], [6, 0, 108], [12, 108], [18, 0, -108]].map(([hour, y, x = 0]) => (
            <text key={hour} x={x} y={y} textAnchor="middle" dominantBaseline="central" fill="var(--glaze-n300)" fontSize="14">
              {hour}
            </text>
          ))}
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="font-glaze-display text-3xl font-bold tracking-tight text-glaze-lemon-300 sm:text-4xl">{peak}:00</span>
          <span className="text-sm text-(--tile-soft)">{HOUR_TOTALS[peak]} 小时</span>
        </div>
      </div>
    </Tile>
  )
}

/** Every book as one spine, this year's shelf under last year's */
function BookShelves() {
  const reducedMotion = useReducedMotion()
  const hues: PastelHue[] = ['coral', 'aqua', 'periwinkle', 'lemon', 'rose', 'mint']
  const shelves = [
    { year: YEAR - 1, count: LAST_YEAR_BOOKS },
    { year: YEAR, count: BOOKS },
  ]
  return (
    <Tile size="w" render={<section aria-label="两年的书" />} className="gap-4">
      <h2 className="m-0 text-lg font-semibold">比去年多读了 {BOOKS - LAST_YEAR_BOOKS} 本</h2>
      <div className="flex flex-col gap-3">
        {shelves.map((shelf, row) => (
          <div key={shelf.year} className="flex items-end gap-3">
            <span className="w-9 text-sm text-glaze-n600">{shelf.year}</span>
            <span aria-hidden className="flex h-14 min-w-0 flex-1 items-end gap-px border-b-2 border-glaze-n100 sm:gap-0.5">
              {Array.from({ length: BOOKS }, (_, index) => (
                <span key={index} className="flex h-full min-w-0 flex-1 items-end">
                  {index < shelf.count && (
                    <motion.span
                      initial={reducedMotion ? false : { y: -24, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: index * 0.018, ease: EASE_STANDARD }}
                      className="w-full rounded-t-[2px]"
                      style={{
                        height: `${70 + ((index * 37 + row * 11) % 30)}%`,
                        backgroundColor: row ? HUE_PALETTES[hues[(index * 5 + Math.floor(index / 4)) % 6]!][500] : 'var(--glaze-n300)',
                      }}
                    />
                  )}
                </span>
              ))}
            </span>
            <span className="w-9 text-end font-glaze-display text-2xl font-semibold tracking-tight">{shelf.count}</span>
          </div>
        ))}
      </div>
    </Tile>
  )
}

function SharePoster() {
  const toast = useToast()
  const poster = React.useMemo(() => `data:image/svg+xml,${encodeURIComponent(posterSvg())}`, [])
  return (
    <Dialog>
      <DialogTrigger render={<Button />}>
        <ShareNetworkIcon size={16} weight="bold" />
        分享
      </DialogTrigger>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <DialogTitle>分享图</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <img
            src={poster}
            alt={`${YEAR} 年阅读海报：${TOTAL_DAYS} 天，${BOOKS} 本，${TOTAL_HOURS} 小时`}
            className="aspect-4/5 w-full rounded-inner ring-1 ring-glaze-n100"
          />
        </DialogBody>
        <DialogFooter>
          <Button
            onClick={() =>
              savePoster().then(
                () => toast({ title: '图片已保存', status: 'normal' }),
                () => toast({ title: '没有保存成功，请再试一次', status: 'error' }),
              )
            }
          >
            <DownloadSimpleIcon size={16} weight="bold" />
            保存图片
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/** A year of reading on one page: the days, the books, the hours, and an image to share. */
export function YearReviewPage() {
  const best = MONTH_DAYS.indexOf(Math.max(...MONTH_DAYS))

  return (
    <main data-slot="year-review" className="glaze-accent-periwinkle min-h-dvh bg-glaze-canvas px-5 py-6 text-glaze-n900 sm:px-8 sm:py-8">
      <div className="mx-auto flex max-w-312 flex-col gap-6">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">{YEAR} 年阅读回顾</h1>
          <SharePoster />
        </header>

        <div className="glaze-grid">
          <HeroMetricCard
            label="读书的日子"
            value={`${TOTAL_DAYS} 天`}
            points={MONTH_DAYS}
            subMetrics={[
              { label: '读完', value: `${BOOKS} 本` },
              { label: '时长', value: `${TOTAL_HOURS} 小时` },
              { label: '最长连续', value: `${STREAK.days} 天` },
            ]}
            tone="lemon"
          />
          <YearPixelsCard title="每一天" levels={LEVELS} getDays={getDays} defaultYear={YEAR} />

          <BarTrendCard
            title={`${best + 1} 月读得最勤`}
            totalValue={MONTH_DAYS[best]!}
            unit="天"
            bars={MONTH_DAYS.map((value, month) => ({ label: String(month + 1), value, highlight: month === best }))}
            tone="sky"
          />
          <DonutChartCard
            title="读了什么"
            subtitle={`${GENRES[0]!.name}最多`}
            totalValue={String(BOOKS)}
            totalLabel="本"
            segments={GENRES.map(({ name, count, hue }) => ({ name, value: count, color: HUE_PALETTES[hue][500], display: `${count} 本` }))}
          />
          <StreakCard
            label={`${STREAK.from[0] + 1} 月 ${STREAK.from[1]} 日 – ${STREAK.to[0] + 1} 月 ${STREAK.to[1]} 日`}
            days={STREAK.days}
            week={Array.from({ length: 7 }, () => true)}
            tone="coral"
          />
          <RingCard label="晚上十点以后" percent={(LATE_HOURS / TOTAL_HOURS) * 100} description={`${LATE_HOURS} 小时`} tone="mint" />

          <ReadingClock />
          <BookQuoteCard quote="合上最后一页，才发现雨早就停了。" book="雨林来信" author="3 月 14 日" tone="lilac" />
          <BookShelves />
        </div>
      </div>
    </main>
  )
}
