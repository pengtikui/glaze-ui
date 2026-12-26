import * as React from 'react'
import { ArrowRightIcon, BookmarkSimpleIcon, CopyIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { Input } from '@/components/ui/input'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { OverflowList } from '@/components/ui/overflow-list'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from '@/components/ui/preview-card'
import { useToast } from '@/components/ui/toast'
import { SCENES } from '@/lib/scenes'
import type { Hue } from '@/lib/tokens'

interface Author {
  name: string
  hue: Hue
  role: string
  stories: number
}

interface Story {
  id: string
  title: string
  summary: string
  topic: string
  author: keyof typeof AUTHORS
  date: string
  minutes: number
  cover: string
}

const AUTHORS = {
  ye: { name: '叶小满', hue: 'mint', role: '写植物、市集和手艺人', stories: 38 },
  gu: { name: '顾北', hue: 'sky', role: '摄影师，常年在路上', stories: 21 },
  tan: { name: '谭一', hue: 'peach', role: '前厨师，现在写吃的', stories: 46 },
} satisfies Record<string, Author>

const STORIES: Story[] = [
  { id: 'boat', title: '在湖上住了三十天以后', summary: '没有地址，快递送到码头。船主老秦说，最难习惯的是夜里太安静。', topic: '远行', author: 'gu', date: '12 月 20 日', minutes: 14, cover: SCENES.lake },
  { id: 'noodle', title: '一碗面里的二十四个小时', summary: '凌晨四点熬汤，中午十二点卖完。我们跟着面馆老板过了一整天。', topic: '餐桌', author: 'tan', date: '12 月 18 日', minutes: 9, cover: SCENES.noodles },
  { id: 'vase', title: '花市收摊前的半小时', summary: '剩下的花不会便宜，但老板会多送你一枝。', topic: '手艺', author: 'ye', date: '12 月 17 日', minutes: 6, cover: SCENES.flowers },
  { id: 'chair', title: '把旧沙发留下来', summary: '换面料、换海绵、换一条腿，比买新的贵，也值得。', topic: '居住', author: 'ye', date: '12 月 15 日', minutes: 7, cover: SCENES.sofa },
  { id: 'snow', title: '缆车停运的那个下午', summary: '山顶困了四十个人，有人开始煮姜茶。', topic: '远行', author: 'gu', date: '12 月 12 日', minutes: 11, cover: SCENES.snow },
  { id: 'cake', title: '草莓蛋糕该在几月吃', summary: '一月的草莓最甜，五月的最香。', topic: '餐桌', author: 'tan', date: '12 月 10 日', minutes: 5, cover: SCENES.cake },
  { id: 'cabin', title: '自己盖一间木屋要多少钱', summary: '账本摊开给你看，最贵的是那条路。', topic: '居住', author: 'gu', date: '12 月 8 日', minutes: 13, cover: SCENES.cabin },
  { id: 'coffee', title: '第三次续杯的人', summary: '咖啡馆老板记得每一个坐到打烊的客人。', topic: '城市', author: 'tan', date: '12 月 5 日', minutes: 8, cover: SCENES.coffee },
  { id: 'dusk', title: '办公楼熄灯的顺序', summary: '我们数了一栋楼，从傍晚六点到凌晨两点。', topic: '城市', author: 'gu', date: '12 月 2 日', minutes: 10, cover: SCENES.city },
  { id: 'field', title: '种花的人不过花期', summary: '花开那两周，花农在睡觉。', topic: '手艺', author: 'ye', date: '11 月 28 日', minutes: 9, cover: SCENES.field },
  { id: 'tent', title: '第一次露营带错了什么', summary: '带了三口锅，忘了打火机。', topic: '远行', author: 'tan', date: '11 月 25 日', minutes: 6, cover: SCENES.night },
]

const TOPICS = ['全部', '远行', '餐桌', '居住', '手艺', '城市']

const PAST_ISSUES = [
  { issue: '第 17 期', title: '修补' },
  { issue: '第 16 期', title: '早起的人' },
  { issue: '第 15 期', title: '一个人吃饭' },
]

const PAGE_SIZE = 4

function Headline({ className, ...props }: React.ComponentProps<'button'>) {
  return (
    <h2 className={cn('m-0 font-glaze-display font-semibold tracking-tight text-balance', className)}>
      <button
        type="button"
        className="cursor-pointer rounded-thumb text-start outline-none decoration-2 underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
        {...props}
      />
    </h2>
  )
}

function Byline({ story, className }: { story: Story; className?: string }) {
  const author = AUTHORS[story.author]
  return (
    <span className={cn('flex flex-wrap items-center gap-x-2 text-sm text-glaze-n600', className)}>
      <PreviewCard>
        <PreviewCardTrigger
          render={<button type="button" />}
          className="cursor-pointer rounded-thumb font-medium text-glaze-n900 underline decoration-glaze-accent-500 underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
        >
          {author.name}
        </PreviewCardTrigger>
        <PreviewCardContent side="bottom" align="start">
          <span className="flex items-center gap-3">
            <Avatar hue={author.hue} size="lg">
              <AvatarFallback>{author.name.slice(0, 1)}</AvatarFallback>
            </Avatar>
            <span className="flex min-w-0 flex-col">
              <span className="text-base font-semibold">{author.name}</span>
              <span className="text-sm text-glaze-n700">{author.role}</span>
              <span className="text-xs text-glaze-n600">{author.stories} 篇文章</span>
            </span>
          </span>
        </PreviewCardContent>
      </PreviewCard>
      <span className="tabular-nums">
        {story.date} · {story.minutes} 分钟
      </span>
    </span>
  )
}

export function MagazinePage() {
  const toast = useToast()
  const [topic, setTopic] = React.useState('全部')
  const [page, setPage] = React.useState(1)
  const [saved, setSaved] = React.useState<string[]>(['chair'])
  const [open, setOpen] = React.useState(false)
  const [reading, setReading] = React.useState<Story>(STORIES[0]!)
  const listRef = React.useRef<HTMLElement>(null)

  const [lead, second, third, fourth] = STORIES as [Story, Story, Story, Story]
  const matches = topic === '全部' ? STORIES : STORIES.filter((story) => story.topic === topic)
  const totalPages = Math.ceil(matches.length / PAGE_SIZE)
  const rows = matches.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  const read = (story: Story) => {
    setReading(story)
    setOpen(true)
  }

  const chooseTopic = (next: string) => {
    setTopic(next)
    setPage(1)
    listRef.current?.scrollIntoView({ block: 'start' })
  }

  const toggleSaved = (story: Story) => {
    const isSaved = saved.includes(story.id)
    setSaved(isSaved ? saved.filter((id) => id !== story.id) : [...saved, story.id])
    toast({ title: isSaved ? '已取消收藏' : '已收藏', description: story.title, status: 'normal' })
  }

  const subscribe = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    event.currentTarget.reset()
    toast({ title: '订阅成功', description: '下一期 1 月 5 日寄出', status: 'normal' })
  }

  return (
    <div className="glaze-accent-coral min-h-screen bg-glaze-peach-50 text-glaze-n900">
      <header className="mx-auto max-w-312 px-4 pt-5 sm:px-8">
        <div className="flex items-center justify-between text-sm text-glaze-n700">
          <span>第 18 期</span>
          <span>2026 年冬</span>
        </div>
        {/* The name fills the width like a printed masthead, so it is drawn rather than set in the type scale */}
        <h1 className="m-0">
          <svg viewBox="0 -14 1200 262" role="img" aria-label="半日闲" className="block w-full">
            <text x="600" y="196" textAnchor="middle" fontSize="236" letterSpacing="150" dx="75" fontWeight="700" fill="currentColor" className="font-glaze-display">
              半日闲
            </text>
          </svg>
        </h1>
        <div className="flex items-center justify-between gap-4 border-y border-glaze-n900 py-2">
          <NavigationMenu>
            <NavigationMenuList className="bg-transparent p-0">
              <NavigationMenuItem value="past">
                <NavigationMenuTrigger>往期</NavigationMenuTrigger>
                <NavigationMenuContent>
                  {PAST_ISSUES.map((item) => (
                    <NavigationMenuLink
                      key={item.issue}
                      render={<button type="button" />}
                      onClick={() => toast({ title: item.title, description: item.issue, status: 'info' })}
                    >
                      <span className="text-base font-semibold">{item.title}</span>
                      <span className="text-xs text-glaze-n600">{item.issue}</span>
                    </NavigationMenuLink>
                  ))}
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem value="authors">
                <NavigationMenuTrigger>作者</NavigationMenuTrigger>
                <NavigationMenuContent>
                  {Object.entries(AUTHORS).map(([id, author]) => (
                    <NavigationMenuLink
                      key={id}
                      render={<button type="button" />}
                      onClick={() => read(STORIES.find((story) => story.author === id)!)}
                    >
                      <span className="text-sm font-semibold">{author.name}</span>
                      <span className="text-sm text-glaze-n600">{author.role}</span>
                    </NavigationMenuLink>
                  ))}
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem value="subscribe">
                <NavigationMenuLink href="#magazine-subscribe" className={navigationMenuTriggerStyle()}>
                  订阅
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <OverflowList items={TOPICS.slice(1)} className="hidden max-w-80 min-w-0 flex-1 justify-end gap-1 sm:flex">
            {(item) => (
              <Button size="sm" variant="ghost" onClick={() => chooseTopic(item)}>
                {item}
              </Button>
            )}
          </OverflowList>
        </div>
      </header>

      <main>
        <section className="mx-auto grid max-w-312 gap-x-8 gap-y-10 px-4 py-8 sm:px-8 lg:grid-cols-12">
          <article className="flex flex-col gap-5 lg:col-span-8 lg:border-e lg:border-glaze-n300 lg:pe-8">
            <img src={lead.cover} alt="湖上的一条帆船" className="aspect-3/2 w-full object-cover" />
            <Headline onClick={() => read(lead)} className="text-4xl sm:text-6xl">
              {lead.title}
            </Headline>
            <p className="m-0 max-w-[36em] text-lg text-glaze-n800">{lead.summary}</p>
            <Byline story={lead} />
          </article>

          <div className="flex flex-col gap-8 lg:col-span-4">
            <article className="flex flex-col gap-3 border-b border-glaze-n300 pb-8">
              <img src={second.cover} alt="一碗汤面" className="aspect-4/3 w-full object-cover" />
              <Headline onClick={() => read(second)} className="text-2xl">
                {second.title}
              </Headline>
              <Byline story={second} />
            </article>
            {[third, fourth].map((story) => (
              <article key={story.id} className="flex flex-col gap-2 border-b border-glaze-n300 pb-8 last:border-0 last:pb-0">
                <Headline onClick={() => read(story)} className="text-xl">
                  {story.title}
                </Headline>
                <p className="m-0 text-sm text-glaze-n700">{story.summary}</p>
                <Byline story={story} />
              </article>
            ))}
          </div>
        </section>

        <section className="bg-glaze-coral-300 text-glaze-coral-900">
          <div className="mx-auto grid max-w-312 items-stretch md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="flex flex-col justify-between gap-12 px-4 py-12 sm:px-8 sm:py-20">
              <span className="text-sm font-medium">封面访谈</span>
              <blockquote className="m-0 font-glaze-display text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-6xl sm:leading-tight">
                “花不等人，所以我也不等花。”
              </blockquote>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="lg" onClick={() => read(STORIES[9]!)}>
                  读访谈
                  <ArrowRightIcon className="rtl:-scale-x-100" size={18} />
                </Button>
                <span className="text-sm">花农 · 陶阿姨，种了二十六年郁金香</span>
              </div>
            </div>
            <img src={SCENES.field} alt="一垄垄盛开的花田" className="h-72 w-full object-cover md:h-full" />
          </div>
        </section>

        <section ref={listRef} className="mx-auto flex max-w-312 scroll-mt-4 flex-col gap-6 px-4 py-14 sm:px-8 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight">全部文章</h2>
            <div role="group" aria-label="栏目" className="-mx-1 flex max-w-full gap-1 overflow-x-auto p-1">
              {TOPICS.map((item) => (
                <Button key={item} size="sm" variant={item === topic ? 'primary' : 'ghost'} aria-pressed={item === topic} onClick={() => chooseTopic(item)}>
                  {item}
                </Button>
              ))}
            </div>
          </div>

          <ol className="m-0 flex list-none flex-col border-t border-glaze-n900 p-0">
            {rows.map((story, position) => {
              const isSaved = saved.includes(story.id)
              return (
                <li key={story.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-5 gap-y-3 border-b border-glaze-n300 py-6 sm:grid-cols-[4rem_minmax(0,1fr)_11rem_auto]">
                  <span className="hidden text-3xl font-bold text-glaze-accent-500 tabular-nums sm:block" aria-hidden="true">
                    {(page - 1) * PAGE_SIZE + position + 1}
                  </span>
                  <div className="flex min-w-0 flex-col gap-2">
                    <Headline onClick={() => read(story)} className="text-2xl sm:text-3xl">
                      {story.title}
                    </Headline>
                    <p className="m-0 text-base text-glaze-n700">{story.summary}</p>
                    <Byline story={story} />
                  </div>
                  <img src={story.cover} alt="" className="col-start-1 row-start-2 aspect-3/2 w-full object-cover sm:col-start-3 sm:row-start-1" />
                  <Button size="icon" variant="ghost" aria-label={`收藏《${story.title}》`} aria-pressed={isSaved} onClick={() => toggleSaved(story)}>
                    <BookmarkSimpleIcon size={20} weight={isSaved ? 'fill' : 'regular'} />
                  </Button>
                </li>
              )
            })}
          </ol>

          {totalPages > 1 && (
            <Pagination className="self-center">
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious disabled={page === 1} onClick={() => setPage(page - 1)} />
                </PaginationItem>
                {Array.from({ length: totalPages }, (_, position) => (
                  <PaginationItem key={position}>
                    <PaginationLink active={page === position + 1} onClick={() => setPage(position + 1)}>
                      {position + 1}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext disabled={page === totalPages} onClick={() => setPage(page + 1)} />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </section>
      </main>

      <footer id="magazine-subscribe" className="bg-glaze-lemon-300 text-glaze-lemon-900">
        <div className="mx-auto flex max-w-312 flex-wrap items-end justify-between gap-8 px-4 py-14 sm:px-8">
          <h2 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight sm:text-5xl">每季一本，寄到家</h2>
          <form onSubmit={subscribe} className="flex w-full max-w-md gap-2">
            <Input type="email" required surface="white" aria-label="邮箱" placeholder="邮箱" className="min-w-0 flex-1" />
            <Button type="submit">订阅 ¥168 / 年</Button>
          </form>
        </div>
      </footer>

      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{reading.title}</DrawerTitle>
            <DrawerDescription>
              {AUTHORS[reading.author].name} · {reading.minutes} 分钟
            </DrawerDescription>
          </DrawerHeader>
          <DrawerBody>
            <img src={reading.cover} alt="" className="aspect-3/2 w-full rounded-inner object-cover" />
            <p className="mt-5 mb-0 text-lg">{reading.summary}</p>
          </DrawerBody>
          <DrawerFooter>
            <CopyButton variant="secondary" value={`https://example.com/stories/${reading.id}`}>
              <CopyIcon size={14} weight="bold" />
              复制链接
            </CopyButton>
            <Button onClick={() => toggleSaved(reading)}>{saved.includes(reading.id) ? '取消收藏' : '收藏'}</Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
