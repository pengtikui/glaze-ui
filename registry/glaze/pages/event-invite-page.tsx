import * as React from 'react'
import { ArrowDownIcon, CopyIcon, MapPinIcon, MinusIcon, PlusIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import CocktailIcon from 'kubai-icons-react/icons/cocktail'
import DressIcon from 'kubai-icons-react/icons/dress'
import MusicIcon from 'kubai-icons-react/icons/music'
import RingIcon from 'kubai-icons-react/icons/ring'
import UtensilsIcon from 'kubai-icons-react/icons/utensils'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
} from '@/components/ui/carousel'
import { ColorSwatch, ColorSwatchGroup } from '@/components/ui/color-swatch'
import { Confetti, type ConfettiActions } from '@/components/ui/confetti'
import { CopyButton } from '@/components/ui/copy-button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Input } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Textarea } from '@/components/ui/textarea'
import { SCENES } from '@/lib/scenes'
import type { Hue } from '@/lib/tokens'

const EVENT_TIME = new Date(2027, 4, 22, 16, 0).getTime()

const SCHEDULE: { time: string; title: string; hue: Hue; icon: React.ReactNode }[] = [
  { time: '16:00', title: '草坪仪式', hue: 'rose', icon: <RingIcon /> },
  { time: '17:00', title: '喝一杯', hue: 'lemon', icon: <CocktailIcon /> },
  { time: '18:30', title: '长桌晚餐', hue: 'coral', icon: <UtensilsIcon /> },
  { time: '20:30', title: '跳舞', hue: 'lilac', icon: <MusicIcon /> },
]

const DRESS_COLORS: { value: Hue; name: string; idea: string }[] = [
  { value: 'rose', name: '豆沙粉', idea: '连衣裙、领结' },
  { value: 'peach', name: '杏色', idea: '亚麻西装、长裙' },
  { value: 'lemon', name: '奶油黄', idea: '衬衫、丝巾' },
  { value: 'coral', name: '珊瑚橘', idea: '半裙、口袋巾' },
]

const PHOTOS = [
  { src: SCENES.lake, alt: '湖上的帆船', caption: '2021，第一次一起出门' },
  { src: SCENES.night, alt: '星空下的帐篷', caption: '2023，忘了带打火机的露营' },
  { src: SCENES.snow, alt: '雪山和缆车', caption: '2025，在山顶求的婚' },
]

const ADDRESS = '苏州市吴中区太湖大道 88 号 半亩花园'

const ANSWERS = [
  { value: 'yes', label: '一定到' },
  { value: 'no', label: '来不了' },
]

const HEADING = 'm-0 font-glaze-display text-3xl font-semibold tracking-tight'
const PANEL = 'flex flex-col items-center gap-10 px-6 py-20 text-center sm:px-14'

/** Days, hours, minutes and seconds left, updated every second; zeros once the day has come. */
function useCountdown(target: number) {
  // The clock is only read after mount, so server HTML matches the first render
  const [now, setNow] = React.useState(target)
  React.useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const timer = window.setInterval(tick, 1000)
    return () => window.clearInterval(timer)
  }, [])
  const seconds = Math.max(0, Math.floor((target - now) / 1000))
  return [
    { label: '天', value: Math.floor(seconds / 86400) },
    { label: '时', value: Math.floor(seconds / 3600) % 24 },
    { label: '分', value: Math.floor(seconds / 60) % 60 },
    { label: '秒', value: seconds % 60 },
  ]
}

export function EventInvitePage() {
  const countdown = useCountdown(EVENT_TIME)
  const [color, setColor] = React.useState('rose')
  const [answer, setAnswer] = React.useState('yes')
  const [guests, setGuests] = React.useState(1)
  const [name, setName] = React.useState('')
  const [sent, setSent] = React.useState(false)
  const confetti = React.useRef<ConfettiActions>(null)
  const dress = DRESS_COLORS.find((item) => item.value === color)!

  const reply = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
    if (answer === 'yes') confetti.current?.fire({ preset: 'cannons' })
  }

  return (
    <div className="glaze-accent-rose min-h-screen bg-glaze-rose-300 text-glaze-rose-900">
      <main className="mx-auto max-w-xl overflow-hidden bg-glaze-rose-100">
        <header className="glaze-on-dark relative flex min-h-svh flex-col items-center justify-between overflow-hidden px-6 py-12 text-center text-glaze-n0">
          <img src={SCENES.dawn} alt="" className="absolute inset-0 size-full object-cover" />
          {/* Evens out the picture so the white lettering reads everywhere on it */}
          <span aria-hidden="true" className="absolute inset-0 bg-glaze-ink/45" />
          <span className="relative text-lg font-medium">我们结婚了</span>
          <h1 className="relative m-0 flex flex-col items-center font-glaze-display text-6xl font-semibold tracking-tight">
            <span>林见夏</span>
            <span className="text-4xl font-normal">
              &
            </span>
            <span>周屿</span>
          </h1>
          <div className="relative flex flex-col items-center gap-6">
            <span className="flex flex-col gap-1">
              <span className="text-2xl font-semibold tracking-tight">2027 年 5 月 22 日</span>
              <span className="text-base">星期六 16:00 · 太湖边</span>
            </span>
            <Button size="lg" className="bg-glaze-n0 text-glaze-n900 hover:bg-glaze-rose-100" render={<a href="#invite-reply" />} nativeButton={false}>
              回复
              <ArrowDownIcon size={18} />
            </Button>
          </div>
        </header>

        <section aria-label="倒计时" className="grid grid-cols-4 bg-glaze-coral-300 text-glaze-coral-900">
          {countdown.map((unit, index) => (
            <span key={unit.label} className={cn('flex flex-col items-center gap-1 py-8', index % 2 === 1 && 'bg-glaze-n0/20')}>
              <span className="font-glaze-display text-4xl font-bold tracking-tight tabular-nums sm:text-5xl">{unit.value}</span>
              <span className="text-sm">{unit.label}</span>
            </span>
          ))}
        </section>

        <section className={PANEL}>
          <h2 className={HEADING}>当天</h2>
          <ol className="m-0 flex w-full list-none flex-col p-0">
            {SCHEDULE.map((item, index) => (
              <li key={item.time} className="grid grid-cols-[1fr_5rem_1fr] items-center gap-3">
                <span className={cn('text-2xl font-semibold tracking-tight tabular-nums', index % 2 === 0 ? 'text-right' : 'order-3 text-left')}>{item.time}</span>
                <span className={cn('order-2 flex flex-col items-center', index > 0 && 'before:h-8 before:w-0.5 before:bg-glaze-rose-300')}>
                  <FeatureIcon hue={item.hue} surface="none" className="my-2 size-16">
                    {item.icon}
                  </FeatureIcon>
                </span>
                <span className={cn('text-lg', index % 2 === 0 ? 'order-3 text-left' : 'order-1 text-right')}>{item.title}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="bg-glaze-lemon-100 text-glaze-lemon-900">
          <div className={PANEL}>
            <h2 className={HEADING}>穿什么</h2>
            <FeatureIcon hue={dress.value} surface="none" className="size-36">
              <DressIcon />
            </FeatureIcon>
            <ColorSwatchGroup aria-label="着装颜色" size="lg" value={color} onValueChange={setColor} className="justify-center gap-4">
              {DRESS_COLORS.map((item) => (
                <ColorSwatch key={item.value} value={item.value} aria-label={item.name} className="ring-offset-glaze-lemon-100" />
              ))}
            </ColorSwatchGroup>
            <span className="flex flex-col gap-1" aria-live="polite">
              <span className="text-2xl font-semibold tracking-tight">{dress.name}</span>
              <span className="text-base">{dress.idea}</span>
            </span>
          </div>
        </section>

        <section className="bg-glaze-peach-300 text-glaze-peach-900">
          <svg viewBox="0 0 600 360" className="block w-full" role="img" aria-label="花园在太湖大道和湖岸之间">
            <rect width="600" height="360" fill="var(--glaze-peach-100)" />
            <path d="M0 250C120 210 210 270 330 236S520 170 600 200V360H0Z" fill="var(--glaze-sky-300)" />
            <path d="M0 282C130 244 220 304 340 268S520 206 600 236V360H0Z" fill="var(--glaze-sky-100)" />
            <path d="M0 110C150 130 260 70 600 96" fill="none" stroke="var(--glaze-n0)" strokeWidth="22" />
            <path d="M190 0C200 60 220 90 240 108S300 150 306 176" fill="none" stroke="var(--glaze-n0)" strokeWidth="12" />
            <ellipse cx="312" cy="180" rx="76" ry="38" fill="var(--glaze-mint-300)" />
            {[[250, 176], [276, 152], [350, 152], [376, 178], [110, 170], [80, 40], [440, 40], [520, 142], [30, 190]].map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="13" fill="var(--glaze-mint-500)" />
            ))}
            <path d="M312 194C292 168 286 158 286 146A26 26 0 0 1 338 146C338 158 332 168 312 194Z" fill="var(--glaze-coral-500)" />
            <circle cx="312" cy="146" r="9" fill="var(--glaze-n0)" />
          </svg>
          <div className={cn(PANEL, 'gap-5 py-12')}>
            <h2 className={HEADING}>半亩花园</h2>
            <span className="flex items-start gap-2 text-base">
              <MapPinIcon size={20} className="mt-0.5 shrink-0" aria-hidden />
              {ADDRESS}
            </span>
            <CopyButton value={ADDRESS}>
              <CopyIcon size={14} weight="bold" />
              复制地址
            </CopyButton>
            <span className="text-sm">15:00 有接驳车从苏州站南广场出发</span>
          </div>
        </section>

        <section className="py-20">
          <Carousel aria-label="我们的照片" opts={{ loop: true }} className="gap-8">
            <CarouselContent>
              {PHOTOS.map((photo) => (
                <CarouselItem key={photo.alt} className="basis-4/5">
                  <figure className="m-0 flex flex-col items-center gap-5 text-center">
                    <img src={photo.src} alt={photo.alt} draggable={false} className="aspect-3/4 w-full rounded-t-full object-cover" />
                    <figcaption className="text-base">{photo.caption}</figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselControls>
              <CarouselIndicators />
            </CarouselControls>
          </Carousel>
        </section>

        <section id="invite-reply" className="glaze-on-dark relative bg-glaze-rose-700 text-glaze-n0">
          <div className={cn(PANEL, 'min-h-160 justify-center')}>
            {sent ? (
              <div role="status" className="flex flex-col items-center gap-6">
                <span className="font-glaze-display text-5xl font-semibold tracking-tight text-balance">
                  {answer === 'yes' ? `${name}，到时见` : `${name}，下次聚`}
                </span>
                {answer === 'yes' && <span className="text-lg">已留 {guests} 个座位</span>}
                <Button variant="dark-surface" onClick={() => setSent(false)}>
                  修改回复
                </Button>
              </div>
            ) : (
              <>
                <h2 className={HEADING}>来吗？</h2>
                <form onSubmit={reply} className="flex w-full max-w-sm flex-col items-stretch gap-5 text-left">
                  <SegmentedControl dark aria-label="是否出席" options={ANSWERS} value={answer} onValueChange={setAnswer} className="self-center" />
                  <label className="flex flex-col gap-2 text-sm font-medium">
                    姓名
                    <Input required surface="white" value={name} onValueChange={setName} autoComplete="name" />
                  </label>
                  {answer === 'yes' && (
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">几位</span>
                      <span className="flex items-center gap-2">
                        <Button size="icon" variant="dark-surface" aria-label="减少一位" disabled={guests === 1} onClick={() => setGuests(guests - 1)}>
                          <MinusIcon size={16} />
                        </Button>
                        <span className="w-8 text-center text-xl font-semibold tabular-nums" aria-live="polite">
                          {guests}
                        </span>
                        <Button size="icon" variant="dark-surface" aria-label="增加一位" disabled={guests === 5} onClick={() => setGuests(guests + 1)}>
                          <PlusIcon size={16} />
                        </Button>
                      </span>
                    </div>
                  )}
                  <label className="flex flex-col gap-2 text-sm font-medium">
                    {answer === 'yes' ? '忌口' : '留句话'}
                    <Textarea surface="white" rows={2} />
                  </label>
                  <Button type="submit" size="lg" className="bg-glaze-n0 text-glaze-n900 hover:bg-glaze-rose-100">
                    回复
                  </Button>
                </form>
              </>
            )}
          </div>
          <Confetti actionsRef={confetti} className="pointer-events-none absolute inset-0 size-full" />
        </section>
      </main>
    </div>
  )
}
