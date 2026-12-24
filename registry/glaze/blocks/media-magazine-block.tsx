import * as React from 'react'
import { cn } from 'cn'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { OverflowList, OverflowListCount } from '@/components/ui/overflow-list'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from '@/components/ui/preview-card'
import { SCENES } from '@/lib/scenes'
import type { Hue } from '@/lib/tokens'

export interface MediaMagazineBlockProps extends Omit<React.ComponentProps<'section'>, 'title'> {
  /** Name of the publication */
  title?: string
  /** Issue number and date beside the name */
  issue?: string
  /** Story at the top, with the largest headline */
  lead?: MediaStory
  /** Ranked list beside the lead story */
  popular?: { title: string; href: string; minutes: number }[]
  /** Stories in the columns below; topics are read from them */
  stories?: MediaStory[]
  /** People looked up by a story's `author` */
  authors?: MediaAuthor[]
  /** Stories per page */
  pageSize?: number
}

export interface MediaStory {
  /** Headline; also the key of the story, so keep it unique */
  title: string
  /** One or two sentences under the headline */
  summary: string
  /** Link of the headline */
  href: string
  /** Topic the story is filed under, used by the topic filter */
  topic: string
  /** `id` of an entry in `authors` */
  author: string
  /** Reading time in minutes */
  minutes: number
  /** Picture URL; a story without one gets a larger headline */
  picture?: string
}

export interface MediaAuthor {
  /** Unique author id, referenced by a story's `author` */
  id: string
  /** Name in the byline */
  name: string
  /** Job title in the preview card */
  role: string
  /** Short biography in the preview card */
  bio: string
  /** Number of articles published */
  articles: number
  /** Avatar color */
  hue: Hue
}

const DEFAULT_AUTHORS: MediaAuthor[] = [
  { id: 'wen', name: '闻竹青', role: '专栏作者', bio: '写城市里不被注意的角落，骑车上班第九年。', articles: 42, hue: 'mint' },
  { id: 'jiang', name: '江听雨', role: '特约记者', bio: '常驻海岛，关心渔船、潮汐和小学。', articles: 17, hue: 'sky' },
  { id: 'bai', name: '白鹭', role: '美食编辑', bio: '吃过三百家面馆，仍然相信下一家。', articles: 58, hue: 'coral' },
]

const DEFAULT_LEAD: MediaStory = {
  title: '灯塔看守人的最后一个冬天',
  summary: '东极岛的灯塔将在三月改为自动控制。守了二十六年灯的人，正在教一台机器认识雾。',
  href: '#lighthouse',
  topic: '人物',
  author: 'jiang',
  minutes: 18,
  picture: SCENES.lake,
}

const DEFAULT_POPULAR = [
  { title: '为什么老小区的树长得更好', href: '#trees', minutes: 6 },
  { title: '一碗面的四个时区', href: '#noodle-time', minutes: 9 },
  { title: '夜班公交上的常客', href: '#night-bus', minutes: 12 },
  { title: '把阳台还给风', href: '#balcony', minutes: 5 },
  { title: '最后一家钟表铺', href: '#watches', minutes: 8 },
]

const DEFAULT_STORIES: MediaStory[] = [
  { title: '山里来了一位建筑师', summary: '他不肯画图纸，先和木匠住了三个月。', href: '#architect', topic: '建筑', author: 'wen', minutes: 11, picture: SCENES.cabin },
  { title: '凌晨四点的面馆', summary: '出租车司机、护士和刚下飞机的人。', href: '#four-am', topic: '吃', author: 'bai', minutes: 7, picture: SCENES.noodles },
  { title: '天际线是谁画的', summary: '一座城市的高度，藏在一张三十年前的表格里。', href: '#skyline', topic: '城市', author: 'wen', minutes: 14 },
  { title: '种花的人不看花', summary: '花田的主人一年只有两天闲下来。', href: '#flowers', topic: '人物', author: 'jiang', minutes: 9, picture: SCENES.field },
  { title: '等雪的缆车', summary: '今年的雪晚了二十三天，山上的人都在算账。', href: '#snow', topic: '气候', author: 'jiang', minutes: 10, picture: SCENES.snow },
  { title: '蛋糕为什么越来越不甜', summary: '从配方纸上消失的四十克糖。', href: '#sugar', topic: '吃', author: 'bai', minutes: 6 },
  { title: '一条路修了三次', summary: '每次都说是最后一次。', href: '#road', topic: '城市', author: 'wen', minutes: 8 },
  { title: '沙丘往南走了四米', summary: '治沙站的人用脚步量了一整年。', href: '#dunes', topic: '气候', author: 'jiang', minutes: 13, picture: SCENES.dunes },
  { title: '客厅里不放电视之后', summary: '六个家庭，六种坐法。', href: '#living-room', topic: '居住', author: 'bai', minutes: 5, picture: SCENES.room },
  { title: '图书馆的二楼', summary: '那里坐着整座城市最安静的下午。', href: '#library', topic: '阅读', author: 'wen', minutes: 7 },
]

const topicClass = (active: boolean) =>
  cn(
    'glaze-focus shrink-0 cursor-pointer rounded-thumb border-0 bg-transparent px-0 py-1 text-base whitespace-nowrap transition-colors',
    active ? 'font-semibold text-glaze-n900 underline decoration-2 underline-offset-8' : 'text-glaze-n600 hover:text-glaze-n900',
  )

const HEADLINE_LINK = 'glaze-focus rounded-thumb text-inherit no-underline decoration-2 underline-offset-4 hover:underline'

export function MediaMagazineBlock({
  title = '慢读',
  issue = '第 128 期 · 12 月 24 日',
  lead = DEFAULT_LEAD,
  popular = DEFAULT_POPULAR,
  stories = DEFAULT_STORIES,
  authors = DEFAULT_AUTHORS,
  pageSize = 4,
  className,
  ...props
}: MediaMagazineBlockProps) {
  const [topic, setTopic] = React.useState<string | null>(null)
  const [page, setPage] = React.useState(1)
  const topics = [null, ...new Set(stories.map((story) => story.topic))]
  const matching = topic ? stories.filter((story) => story.topic === topic) : stories
  const pages = Math.max(1, Math.ceil(matching.length / pageSize))
  const shown = matching.slice((page - 1) * pageSize, page * pageSize)

  const pickTopic = (next: string | null) => {
    setTopic(next)
    setPage(1)
  }

  const byline = (story: MediaStory) => {
    const author = authors.find((person) => person.id === story.author)
    return (
      <span className="text-sm text-glaze-n600">
        {author && (
          <>
            <AuthorName author={author} />
            {' · '}
          </>
        )}
        {story.minutes} 分钟
      </span>
    )
  }

  return (
    <section
      data-slot="media-magazine-block"
      className={cn('flex w-full flex-col text-glaze-n900', className)}
      {...props}
    >
      <header className="flex items-end justify-between gap-4 border-b-4 border-glaze-n900 pb-3">
        <h2 className="m-0 font-glaze-display text-5xl font-bold tracking-tight sm:text-6xl">{title}</h2>
        <span className="pb-1 text-right text-sm text-glaze-n600">{issue}</span>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <article className="flex flex-col gap-6 py-8 lg:col-span-8 lg:border-r lg:border-glaze-n300 lg:pr-10">
          <h3 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            <a href={lead.href} className={HEADLINE_LINK}>
              {lead.title}
            </a>
          </h3>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-[1fr_2.4fr]">
            <div className="order-last flex flex-col gap-3 sm:order-first">
              <span className="text-sm font-medium text-glaze-coral-700">{lead.topic}</span>
              <p className="m-0 text-lg text-glaze-n800">{lead.summary}</p>
              {byline(lead)}
            </div>
            {lead.picture && (
              <AspectRatio ratio={3 / 2}>
                <img src={lead.picture} alt="" className="size-full object-cover" />
              </AspectRatio>
            )}
          </div>
        </article>

        <aside className="border-t border-glaze-n300 py-8 lg:col-span-4 lg:border-0 lg:pl-10">
          <h3 className="m-0 text-base font-semibold">本周读得最多</h3>
          <ol className="m-0 flex list-none flex-col p-0">
            {popular.map((item, index) => (
              <li key={item.title} className="grid grid-cols-[3rem_1fr] items-baseline border-b border-glaze-n150 py-4 last:border-0">
                <span className="font-glaze-display text-4xl font-bold tracking-tight text-glaze-coral-500">{index + 1}</span>
                <span className="flex flex-col gap-1">
                  <a href={item.href} className={cn(HEADLINE_LINK, 'text-lg font-semibold')}>
                    {item.title}
                  </a>
                  <span className="text-xs text-glaze-n600">{item.minutes} 分钟</span>
                </span>
              </li>
            ))}
          </ol>
        </aside>
      </div>

      <nav aria-label="话题" className="border-y border-glaze-n900 py-2.5">
        <OverflowList
          items={topics}
          itemToKey={(item) => item ?? 'all'}
          className="gap-6"
          renderOverflow={(hidden) => (
            <Menu>
              <MenuTrigger render={<OverflowListCount count={hidden.length} />} />
              <MenuContent align="end">
                {hidden.map((item) => (
                  <MenuItem key={item ?? 'all'} onClick={() => pickTopic(item)}>
                    {item ?? '全部'}
                  </MenuItem>
                ))}
              </MenuContent>
            </Menu>
          )}
        >
          {(item) => (
            <button type="button" aria-pressed={topic === item} className={topicClass(topic === item)} onClick={() => pickTopic(item)}>
              {item ?? '全部'}
            </button>
          )}
        </OverflowList>
      </nav>

      {/* Text-only stories get a larger headline, so columns stay uneven on purpose */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:min-h-100 lg:grid-cols-4">
        {shown.map((story) => (
          <article
            key={story.title}
            className="flex flex-col gap-3 border-b border-glaze-n300 py-6 sm:px-5 sm:odd:border-r sm:odd:pl-0 lg:border-r lg:border-b-0 lg:odd:pl-5 lg:first:pl-0 lg:nth-[4n]:border-r-0"
          >
            {story.picture && (
              <AspectRatio ratio={4 / 3}>
                <img src={story.picture} alt="" className="size-full object-cover" />
              </AspectRatio>
            )}
            <span className="text-sm font-medium text-glaze-coral-700">{story.topic}</span>
            <h4 className={cn('m-0 font-glaze-display font-semibold text-balance', story.picture ? 'text-xl' : 'text-3xl tracking-tight')}>
              <a href={story.href} className={HEADLINE_LINK}>
                {story.title}
              </a>
            </h4>
            <p className="m-0 text-sm text-glaze-n700">{story.summary}</p>
            {byline(story)}
          </article>
        ))}
      </div>

      <Pagination className="border-t border-glaze-n300 pt-6">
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
    </section>
  )
}

function AuthorName({ author }: { author: MediaAuthor }) {
  return (
    <PreviewCard>
      <PreviewCardTrigger
        href={`#${author.id}`}
        className="glaze-focus rounded-thumb font-medium text-glaze-n900 underline decoration-glaze-n300 underline-offset-4 hover:decoration-glaze-n900"
      >
        {author.name}
      </PreviewCardTrigger>
      <PreviewCardContent className="flex flex-col gap-3">
        <span className="flex items-center gap-3">
          <Avatar hue={author.hue}>
            <AvatarFallback>{author.name.slice(0, 1)}</AvatarFallback>
          </Avatar>
          <span className="flex flex-col">
            <span className="text-base font-semibold text-glaze-n900">{author.name}</span>
            <span className="text-xs text-glaze-n600">
              {author.role} · {author.articles} 篇
            </span>
          </span>
        </span>
        <span className="text-sm text-glaze-n700">{author.bio}</span>
      </PreviewCardContent>
    </PreviewCard>
  )
}
