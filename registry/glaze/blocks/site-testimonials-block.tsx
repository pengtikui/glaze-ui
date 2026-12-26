import * as React from 'react'
import { ArrowLeftIcon, ArrowRightIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Tile } from '@/components/ui/tile'
import { SCENES } from '@/lib/scenes'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface SiteTestimonialsBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'defaultValue'> {
  /** Heading above the quotes, also the label of the carousel */
  title?: string
  /** One full-color panel per quote */
  testimonials?: SiteTestimonial[]
  /** Quote shown first, starting at 0 */
  defaultValue?: number
  /** Called with the index of the quote when another quote is shown */
  onValueChange?: (value: number) => void
}

export interface SiteTestimonial {
  /** Company or product name, shown in the row that switches quotes */
  company: string
  /** What the person said */
  quote: string
  /** Name of the person quoted */
  name: string
  /** Job title of the person quoted */
  role: string
  /** Avatar color */
  hue: Hue
  /** Panel background; give neighbors different ones */
  tone: TileTone
  /** One result in numbers */
  result?: { value: string; label: string }
  /** Fills the right side of the panel instead of the result */
  picture?: string
}

const DEFAULT_TESTIMONIALS: SiteTestimonial[] = [
  {
    company: '半山咖啡',
    quote: '以前周日晚上排班要两个小时，现在店长喝杯咖啡就排完了。',
    name: '顾念慈',
    role: '运营负责人',
    hue: 'peach',
    tone: 'peach',
    result: { value: '9 分钟', label: '排完一周的班' },
  },
  {
    company: '北岸健身',
    quote: '教练自己换课，前台不用再接三十个电话。',
    name: '陆野',
    role: '创始人',
    hue: 'sky',
    tone: 'sky-dark',
    picture: SCENES.gym,
  },
  {
    company: '小满花店',
    quote: '节日前一周最怕缺人，去年情人节第一次没有让客人等。',
    name: '许小满',
    role: '店主',
    hue: 'rose',
    tone: 'rose',
    picture: SCENES.flowers,
  },
  {
    company: '一间书店',
    quote: '工时和工资对得上，月底再也不用翻聊天记录。',
    name: '贺知秋',
    role: '财务',
    hue: 'mint',
    tone: 'mint',
    result: { value: '0 次', label: '今年的工资更正' },
  },
  {
    company: '禾木烘焙',
    quote: '新人第一天就知道几点到、站哪儿、找谁。',
    name: '温以宁',
    role: '门店经理',
    hue: 'lilac',
    tone: 'lilac',
    result: { value: '−38%', label: '三个月内离职' },
  },
]

export function SiteTestimonialsBlock({
  title = '店里的人怎么说',
  testimonials = DEFAULT_TESTIMONIALS,
  defaultValue = 0,
  onValueChange,
  className,
  ...props
}: SiteTestimonialsBlockProps) {
  const [value, setValue] = React.useState(defaultValue)

  const change = (next: number) => {
    setValue(next)
    onValueChange?.(next)
  }

  return (
    <section
      data-slot="site-testimonials-block"
      className={cn('w-full overflow-hidden text-glaze-n900', className)}
      {...props}
    >
      <Carousel
        value={value}
        onValueChange={change}
        opts={{ align: 'start', containScroll: false }}
        aria-label={title}
        className="flex flex-col gap-6"
      >
        <div className="flex items-end justify-between gap-4">
          <h2 className="m-0 font-glaze-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
          <div className="flex shrink-0 gap-2">
            <CarouselPrevious variant="primary" aria-label="上一条">
              <ArrowLeftIcon className="rtl:-scale-x-100" size={18} weight="bold" />
            </CarouselPrevious>
            <CarouselNext variant="primary" aria-label="下一条">
              <ArrowRightIcon className="rtl:-scale-x-100" size={18} weight="bold" />
            </CarouselNext>
          </div>
        </div>

        <CarouselContent>
          {testimonials.map((item, index) => {
            const { dark } = TILE_THEMES[item.tone]
            return (
              <CarouselItem key={item.company} className="basis-[92%] lg:basis-[84%]">
                <Tile
                  render={<figure />}
                  tone={item.tone}
                  size="f"
                  className={cn(
                    'm-0 grid h-full min-h-120 grid-cols-1 gap-0 p-0 transition-opacity duration-300 md:grid-cols-[1.7fr_1fr]',
                    index !== value && 'opacity-45',
                  )}
                >
                  <div className="flex flex-col justify-between gap-10 p-6 sm:p-12">
                    <blockquote className="m-0">
                      <p className="m-0 font-glaze-display text-3xl font-semibold tracking-tight text-pretty sm:text-5xl sm:leading-14">
                        {item.quote}
                      </p>
                    </blockquote>
                    <figcaption className="flex items-center gap-3">
                      <Avatar size="lg" hue={item.hue} className={dark ? undefined : 'bg-glaze-n0'}>
                        <AvatarFallback>{item.name.slice(0, 1)}</AvatarFallback>
                      </Avatar>
                      <span className="flex min-w-0 flex-col">
                        <span className="text-base font-semibold">{item.name}</span>
                        <span className="text-sm text-(--tile-soft)">
                          {item.company} · {item.role}
                        </span>
                      </span>
                    </figcaption>
                  </div>
                  {item.picture ? (
                    <img src={item.picture} alt="" draggable={false} className="h-56 w-full object-cover md:h-full" />
                  ) : (
                    item.result && (
                      <div className="flex flex-col justify-end gap-1 px-6 pb-8 sm:px-12 md:pb-12 md:ps-0">
                        <span className="font-glaze-display text-6xl font-bold tracking-tight whitespace-nowrap">
                          <bdi dir="ltr">{item.result.value}</bdi>
                        </span>
                        <span className="text-base text-(--tile-soft)">{item.result.label}</span>
                      </div>
                    )
                  )}
                </Tile>
              </CarouselItem>
            )
          })}
        </CarouselContent>

        <div className="flex flex-wrap gap-x-8 gap-y-2" role="group" aria-label="按品牌查看">
          {testimonials.map((item, index) => (
            <button
              key={item.company}
              type="button"
              aria-current={index === value ? 'true' : undefined}
              onClick={() => change(index)}
              className={cn(
                'glaze-focus cursor-pointer rounded-full py-2 font-glaze-display text-lg font-semibold transition-colors duration-150',
                index === value ? 'text-glaze-n900' : 'text-glaze-n400 hover:text-glaze-n700',
              )}
            >
              {item.company}
            </button>
          ))}
        </div>
      </Carousel>
    </section>
  )
}
