import * as React from 'react'
import { BookmarkSimpleIcon, CopyIcon, HeartIcon, TextAaIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { SocialNewsletterCard } from '@/components/cards/social-newsletter-card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { BarChart } from '@/components/ui/bar-chart'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import { HueTag } from '@/components/ui/hue-tag'
import { Menu, MenuContent, MenuRadioGroup, MenuRadioItem, MenuTrigger } from '@/components/ui/menu'
import { Progress } from '@/components/ui/progress'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'

const SECTIONS = [
  { id: 'gap', title: '消失的三十米' },
  { id: 'why', title: '为什么总在路口断开' },
  { id: 'numbers', title: '接上之后' },
  { id: 'how', title: '三种接法' },
]

const CROSSINGS = [
  { road: '桂林路', before: 14, after: 5 },
  { road: '漕溪路', before: 11, after: 4 },
  { road: '天目西路', before: 9, after: 6 },
  { road: '中山北路', before: 17, after: 6 },
]

const MORE = [
  { title: '公交站台该有多长', meta: '6 分钟 · 11 月 12 日', topic: '公共交通' },
  { title: '一条街的树荫账', meta: '9 分钟 · 10 月 29 日', topic: '街道' },
  { title: '晚上十点后的地铁口', meta: '7 分钟 · 10 月 15 日', topic: '夜间' },
]

const TEXT_SIZES = { small: '1rem', medium: '1.125rem', large: '1.25rem' }
type TextSize = keyof typeof TEXT_SIZES

/** Share of the article above the bottom edge of the window, and the section being read. */
function useReadingPosition(ref: React.RefObject<HTMLElement | null>) {
  const [progress, setProgress] = React.useState(0)
  const [section, setSection] = React.useState(SECTIONS[0]!.id)

  React.useEffect(() => {
    const update = () => {
      const article = ref.current
      if (!article) return
      const { top, height } = article.getBoundingClientRect()
      const readable = Math.max(1, height - window.innerHeight * 0.6)
      setProgress(Math.min(100, Math.max(0, Math.round((-top / readable) * 100))))
      const current = SECTIONS.findLast(({ id }) => {
        const heading = document.getElementById(id)
        return heading && heading.getBoundingClientRect().top < 160
      })
      setSection(current?.id ?? SECTIONS[0]!.id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ref])

  return { progress, section }
}

export function ArticleReaderPage() {
  const toast = useToast()
  const articleRef = React.useRef<HTMLElement>(null)
  const { progress, section } = useReadingPosition(articleRef)
  const [textSize, setTextSize] = React.useState<TextSize>('medium')
  const [liked, setLiked] = React.useState(false)
  const [saved, setSaved] = React.useState(false)

  const toggleSaved = () => {
    setSaved(!saved)
    toast({ title: saved ? '已取消收藏' : '已收藏', status: 'normal' })
  }

  const actions = (
    <>
      <Button variant="secondary" aria-pressed={liked} onClick={() => setLiked(!liked)}>
        <HeartIcon size={18} weight={liked ? 'fill' : 'regular'} className={cn(liked && 'text-glaze-coral-500')} />
        {248 + (liked ? 1 : 0)}
      </Button>
      <Button variant="secondary" aria-pressed={saved} onClick={toggleSaved}>
        <BookmarkSimpleIcon size={18} weight={saved ? 'fill' : 'regular'} className={cn(saved && 'text-glaze-accent-700')} />
        {saved ? '已收藏' : '收藏'}
      </Button>
      <CopyButton
        size="md"
        variant="secondary"
        value={() => window.location.href}
      >
        <CopyIcon size={14} weight="bold" />
        复制链接
      </CopyButton>
    </>
  )

  return (
    <div className="glaze-accent-mint min-h-screen bg-glaze-canvas text-glaze-n900">
      <header className="sticky top-0 z-30 bg-glaze-canvas/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-312 items-center justify-between gap-4 px-4 sm:px-6">
          <span className="font-glaze-display text-xl font-semibold tracking-tight">街道笔记</span>
          <div className="flex items-center gap-1">
            <Menu>
              <MenuTrigger
                render={
                  <Button size="icon" variant="ghost" aria-label="字号">
                    <TextAaIcon size={20} />
                  </Button>
                }
              />
              <MenuContent align="end">
                <MenuRadioGroup value={textSize} onValueChange={setTextSize}>
                  <MenuRadioItem value="small">小</MenuRadioItem>
                  <MenuRadioItem value="medium">标准</MenuRadioItem>
                  <MenuRadioItem value="large">大</MenuRadioItem>
                </MenuRadioGroup>
              </MenuContent>
            </Menu>
            <Button size="icon" variant="ghost" aria-label="收藏" aria-pressed={saved} onClick={toggleSaved}>
              <BookmarkSimpleIcon size={20} weight={saved ? 'fill' : 'regular'} />
            </Button>
          </div>
        </div>
        <Progress size="sm" value={progress} aria-label="阅读进度" className="[&_[data-slot=progress-track]]:h-0.5 [&_[data-slot=progress-track]]:rounded-none" />
      </header>

      <main className="mx-auto grid max-w-312 grid-cols-1 gap-12 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_240px]">
        <article ref={articleRef} className="mx-auto flex w-full max-w-[68ch] flex-col gap-10">
          <header className="flex flex-col gap-6">
            <HueTag size="md" className="self-start">
              骑行
            </HueTag>
            <h1 className="m-0 font-glaze-display text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl sm:leading-tight">
              骑行道为什么总在路口消失
            </h1>
            <div className="flex items-center gap-3">
              <Avatar hue="mint">
                <AvatarFallback>闻</AvatarFallback>
              </Avatar>
              <span className="flex flex-col">
                <span className="font-medium">闻竹青</span>
                <span className="text-sm text-glaze-n600">11 月 26 日 · 8 分钟</span>
              </span>
            </div>
          </header>

          <div
            className="typeset typeset-reading"
            style={{ '--typeset-size': TEXT_SIZES[textSize] } as React.CSSProperties}
          >
            <p>
              从家到地铁站三公里，我每天骑同一条路。绿色的骑行道一路平整，直到离路口还剩三十米，它变成一段虚线，然后什么都没有了。
            </p>
            <p>
              接下来的事每个骑车的人都熟悉：回头看一眼右转的车，挤进直行车和路缘之间，祈祷前面那辆公交车不要这时靠站。
            </p>

            <h2 id="gap" className="scroll-mt-24">
              消失的三十米
            </h2>
            <p>
              今年秋天，我带着卷尺走了四条路、二十六个路口。十九个路口的骑行道在停止线之前就断了，平均断开 <strong>31 米</strong>
              。剩下的七个里，有三个把骑行道引到了人行道上。
            </p>
            <blockquote>
              <p>路段上修得再宽，骑的人记住的还是路口那几秒。</p>
            </blockquote>

            <h2 id="why" className="scroll-mt-24">
              为什么总在路口断开
            </h2>
            <p>原因并不复杂，几位做过交叉口设计的工程师给出的答案几乎一样：</p>
            <ul>
              <li>路口要加右转车道，道路总宽不变，被占掉的往往是骑行道。</li>
              <li>路段和路口常常分属两个项目，图纸在停止线前就结束了。</li>
              <li>验收看的是连续长度，路口的缺口按规定可以不计入。</li>
            </ul>

            <h2 id="numbers" className="scroll-mt-24">
              接上之后
            </h2>
            <p>其中四个路口在去年春天补上了标线和前置等候区。下面是改造前后各十二个月的骑行事故数。</p>
            <Tile className="not-typeset my-8 min-h-0 gap-5 text-base">
              <span className="font-semibold">路口骑行事故（起）</span>
              <BarChart
                className="h-64"
                data={CROSSINGS}
                xKey="road"
                series={[
                  { dataKey: 'before', label: '改造前', color: 'var(--glaze-n300)' },
                  { dataKey: 'after', label: '改造后', hue: 'accent' },
                ]}
                showLegend
              />
            </Tile>
            <p>
              四个路口合计从 51 起降到 21 起。天目西路降得最少，因为公交站台仍在停止线前 15 米，骑车的人还是得绕到机动车道上。
            </p>

            <h2 id="how" className="scroll-mt-24">
              三种接法
            </h2>
            <div className="typeset-scroll">
              <table>
                <thead>
                  <tr>
                    <th>做法</th>
                    <th>适合</th>
                    <th>每个路口造价</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>彩色连续标线</td>
                    <td>右转车少于每小时 150 辆</td>
                    <td>约 2 万元</td>
                  </tr>
                  <tr>
                    <td>前置等候区</td>
                    <td>左转骑行较多</td>
                    <td>约 3.5 万元</td>
                  </tr>
                  <tr>
                    <td>路口安全岛</td>
                    <td>四车道以上</td>
                    <td>约 28 万元</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>最便宜的办法只需要油漆。那三十米缺的不是钱，是有人把两张图纸拼在一起看。</p>
          </div>

          <div className="flex flex-wrap gap-2.5 border-t border-glaze-n100 pt-8">{actions}</div>
        </article>

        <aside className="hidden lg:block">
          <nav aria-label="目录" className="sticky top-28 flex flex-col gap-1">
            {SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={section === item.id ? 'location' : undefined}
                className={cn(
                  'rounded-control px-3 py-2 text-sm text-glaze-n600 no-underline transition-colors hover:text-glaze-n900',
                  section === item.id && 'bg-glaze-accent-100 font-medium text-glaze-accent-700 hover:text-glaze-accent-700',
                )}
              >
                {item.title}
              </a>
            ))}
          </nav>
        </aside>
      </main>

      <section aria-label="更多文章" className="mx-auto grid max-w-312 grid-cols-1 gap-4 px-4 pb-16 sm:px-6 md:grid-cols-2 lg:grid-cols-5">
        <Tile className="min-h-0 justify-start gap-2 lg:col-span-3">
          <h2 className="m-0 px-3 text-lg font-semibold">接着读</h2>
          <ul className="m-0 flex list-none flex-col p-0">
            {MORE.map((item) => (
              <li key={item.title}>
                <a
                  href="#gap"
                  className="flex items-center justify-between gap-4 rounded-control px-3 py-3 text-glaze-n900 no-underline transition-colors hover:bg-glaze-n25"
                >
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate text-base font-medium">{item.title}</span>
                    <span className="text-sm text-glaze-n600">{item.meta}</span>
                  </span>
                  <HueTag tone="neutral" size="sm">
                    {item.topic}
                  </HueTag>
                </a>
              </li>
            ))}
          </ul>
        </Tile>
        <SocialNewsletterCard
          className="lg:col-span-2"
          tone="accent"
          title="街道笔记周刊"
          subscribers="1.8 万读者"
          cadence="每周四"
          latestIssue="第 64 期"
          readerAvatars={[
            { label: '林', hue: 'periwinkle' },
            { label: '周', hue: 'rose' },
            { label: '陈', hue: 'mint' },
          ]}
          placeholder="邮箱"
          submitLabel="订阅"
          onSubscribe={(email) => toast({ title: '订阅成功', description: email, status: 'normal' })}
        />
      </section>
    </div>
  )
}
