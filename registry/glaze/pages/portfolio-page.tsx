import * as React from 'react'
import { ArrowDownIcon, ArrowUpRightIcon, PaperPlaneTiltIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import PaletteIcon from 'kubai-icons-react/icons/palette'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Textarea } from '@/components/ui/textarea'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { SCENES } from '@/lib/scenes'

interface Project {
  id: string
  name: string
  client: string
  year: string
  work: string
  story: string
  /** How the section places its pictures */
  layout: 'half' | 'poster' | 'strip' | 'circle'
  /** Background and text of the whole section */
  tone: string
  pictures: string[]
}

const PROJECTS: Project[] = [
  {
    id: 'tides',
    name: '潮汐唱片',
    client: '独立厂牌',
    year: '2026',
    work: '品牌 · 封面 · 周边',
    story: '海浪、帆船、灯塔，每张唱片都从水边取景。',
    layout: 'strip',
    tone: 'bg-glaze-rose-300 text-glaze-rose-900',
    pictures: [SCENES.waves, SCENES.sunset, SCENES.coast],
  },
  {
    id: 'noon',
    name: '正午面馆',
    client: '连锁餐饮',
    year: '2025',
    work: '门店 · 菜单 · 包装',
    story: '菜单从六页删到一页，点单时间少了四十秒。',
    layout: 'circle',
    tone: 'bg-glaze-lemon-300 text-glaze-lemon-900',
    pictures: [SCENES.noodles],
  },
  {
    id: 'pine',
    name: '松针营地',
    client: '户外品牌',
    year: '2025',
    work: '导视 · 网站',
    story: '夜里也看得清的路牌：反光漆只刷在箭头上，不打扰看星星的人。',
    layout: 'half',
    tone: 'bg-glaze-mint-300 text-glaze-mint-900',
    pictures: [SCENES.night],
  },
  {
    id: 'block',
    name: '积木市集',
    client: '城市更新',
    year: '2024',
    work: '海报 · 展览',
    story: '把屋顶的轮廓印上海报，也做成了三十二个摊位的招牌。',
    layout: 'poster',
    tone: 'bg-glaze-sky-300 text-glaze-sky-900',
    pictures: [SCENES.blocks],
  },
]

const SERVICES = [
  { name: '品牌', price: '6 万起', time: '6–8 周' },
  { name: '包装', price: '3 万起', time: '4 周' },
  { name: '网站', price: '5 万起', time: '5–7 周' },
  { name: '海报与展览', price: '1.5 万起', time: '2 周' },
]

const BUDGETS = [
  { value: 'small', label: '5 万内' },
  { value: 'medium', label: '5–15 万' },
  { value: 'large', label: '15 万以上' },
]

const TITLE = 'm-0 font-glaze-display text-5xl font-semibold tracking-tight text-balance sm:text-6xl'

function ProjectPictures({ project }: { project: Project }) {
  const [first] = project.pictures
  switch (project.layout) {
    case 'strip':
      return (
        <div className="flex min-h-0 flex-1 gap-3 overflow-x-auto [scrollbar-width:none] lg:overflow-visible">
          {project.pictures.map((picture, index) => (
            <img
              key={picture}
              src={picture}
              alt={`${project.name}的作品 ${index + 1}`}
              className={cn('h-72 w-4/5 shrink-0 object-cover lg:h-full lg:w-auto lg:min-w-0 lg:shrink', index === 0 ? 'lg:flex-[2]' : 'lg:flex-1')}
            />
          ))}
        </div>
      )
    case 'circle':
      return (
        <div className="flex min-h-0 flex-1 items-center justify-center">
          <img src={first} alt={`${project.name}的作品`} className="aspect-square w-full max-w-lg rounded-full object-cover lg:h-full lg:w-auto lg:max-w-none" />
        </div>
      )
    case 'poster':
      return (
        <div className="relative flex min-h-0 flex-1 items-center justify-center py-6">
          <img src={first} alt="" className="absolute inset-y-10 left-0 hidden aspect-3/4 -rotate-6 object-cover opacity-60 lg:block" />
          <img src={first} alt={`${project.name}的作品`} className="relative aspect-3/4 w-3/5 rotate-3 object-cover object-left lg:h-full lg:w-auto" />
        </div>
      )
    default:
      return <img src={first} alt={`${project.name}的作品`} className="h-80 min-h-0 w-full flex-1 object-cover lg:h-full" />
  }
}

export function PortfolioPage() {
  const [openId, setOpenId] = React.useState<string | null>(null)
  const [budget, setBudget] = React.useState('medium')
  const [sentTo, setSentTo] = React.useState<string | null>(null)
  // Keeps the text in place while the dialog fades out
  const [shown, setShown] = React.useState<Project>(PROJECTS[0]!)

  const openProject = (project: Project) => {
    setShown(project)
    setOpenId(project.id)
  }

  const send = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSentTo(String(new FormData(event.currentTarget).get('email')))
  }

  return (
    <main className="glaze-accent-periwinkle min-h-screen bg-glaze-periwinkle-300 text-glaze-periwinkle-900">
      <section className="flex min-h-svh flex-col justify-between gap-10 px-5 py-5 sm:px-10 sm:py-8">
        <header className="flex items-center justify-between gap-4">
          <span className="text-base font-semibold">沈野，平面设计师</span>
          <nav className="flex items-center gap-1" aria-label="页面导航">
            <Button variant="ghost" className="text-current hover:bg-glaze-n0/40 max-sm:hidden" render={<a href="#portfolio-services" />} nativeButton={false}>
              服务
            </Button>
            <Button variant="ghost" className="text-current hover:bg-glaze-n0/40 max-sm:hidden" render={<a href="#portfolio-contact" />} nativeButton={false}>
              联系
            </Button>
            <ThemeToggle className="bg-transparent text-current hover:bg-glaze-n0/40" />
          </nav>
        </header>

        {/* Poster lettering that scales with the window, so it is drawn rather than set in the type scale */}
        <h1 className="m-0">
          <svg direction="ltr" viewBox="0 0 1200 520" role="img" aria-label="让招牌自己说话" className="block max-h-[60svh] w-full">
            <g className="font-glaze-display" fill="currentColor" fontWeight="700" letterSpacing="-6">
              <text x="0" y="220" fontSize="236">让招牌</text>
              <text x="1200" y="484" fontSize="236" textAnchor="end">自己说话</text>
            </g>
            <circle cx="960" cy="136" r="96" fill="var(--glaze-coral-500)" />
            <rect x="0" y="312" width="172" height="172" fill="var(--glaze-lemon-500)" />
          </svg>
        </h1>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <span className="text-lg">上海 · 2027 年 3 月起接新项目</span>
          <Button size="lg" render={<a href="#portfolio-work" />} nativeButton={false}>
            看作品
            <ArrowDownIcon size={18} />
          </Button>
        </div>
      </section>

      {/* On wide screens every project sticks and the next one slides over it */}
      <div id="portfolio-work">
        {PROJECTS.map((project, index) => {
          const sideBySide = project.layout === 'half' || project.layout === 'poster'
          return (
            <section
              key={project.id}
              aria-labelledby={`project-${project.id}`}
              className={cn(
                'flex flex-col gap-8 overflow-hidden px-5 py-12 sm:px-10 lg:sticky lg:top-0 lg:h-svh lg:min-h-160',
                sideBySide && 'lg:flex-row lg:gap-16',
                project.layout === 'half' && 'lg:py-0 lg:pe-0',
                project.tone,
              )}
            >
              <div className={cn('flex shrink-0 flex-col justify-between gap-8', sideBySide ? 'lg:w-5/12' : 'lg:flex-row lg:items-end', project.layout === 'half' && 'lg:py-12')}>
                <div className="flex flex-col gap-4">
                  <span className="text-lg font-medium tabular-nums">
                    {index + 1} / {PROJECTS.length}
                  </span>
                  <h2 id={`project-${project.id}`} className={TITLE}>
                    {project.name}
                  </h2>
                </div>
                <div className="flex flex-col items-start gap-4">
                  <span className="text-base">
                    {project.client} · {project.year}
                    <br />
                    {project.work}
                  </span>
                  <Button onClick={() => openProject(project)}>
                    项目经过
                    <ArrowUpRightIcon size={16} />
                  </Button>
                </div>
              </div>
              <ProjectPictures project={project} />
            </section>
          )
        })}
      </div>

      <section id="portfolio-services" className="relative bg-glaze-n0 px-5 py-20 text-glaze-n900 sm:px-10">
        <ul className="m-0 flex list-none flex-col p-0">
          {SERVICES.map((service) => (
            <li
              key={service.name}
              className="grid grid-cols-2 items-baseline gap-x-6 gap-y-1 border-t-2 border-glaze-n900 py-6 transition-colors last:border-b-2 hover:bg-glaze-accent-100 sm:grid-cols-[minmax(0,2fr)_1fr_1fr] sm:px-3"
            >
              <span className="col-span-2 font-glaze-display text-4xl font-semibold tracking-tight sm:col-span-1 sm:text-5xl">{service.name}</span>
              <span className="text-lg tabular-nums">{service.price}</span>
              <span className="text-end text-lg text-glaze-n600 tabular-nums">{service.time}</span>
            </li>
          ))}
        </ul>
      </section>

      <section id="portfolio-contact" className="relative grid min-h-svh gap-12 bg-glaze-coral-300 [--glaze-rail:var(--glaze-n50)] [--glaze-rail-hover:var(--glaze-n100)] px-5 py-16 text-glaze-coral-900 sm:px-10 lg:grid-cols-2 lg:gap-20">
        <div className="flex flex-col justify-between gap-10">
          <h2 className={TITLE}>有项目想聊？</h2>
          <FeatureIcon hue="periwinkle" surface="none" className="size-48 max-lg:hidden">
            <PaletteIcon />
          </FeatureIcon>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-2xl font-semibold tracking-tight">hi@shenye.example</span>
            <CopyButton size="icon" variant="ghost" value="hi@shenye.example" aria-label="复制邮箱" className="text-current hover:bg-glaze-n0/40" />
          </div>
        </div>

        {sentTo ? (
          <div className="flex flex-col items-start justify-center gap-5" role="status">
            <PaperPlaneTiltIcon size={56} weight="duotone" aria-hidden />
            <p className="m-0 text-3xl font-semibold tracking-tight text-balance">已收到，三天内回信到 {sentTo}</p>
            <Button variant="secondary" onClick={() => setSentTo(null)}>
              再写一封
            </Button>
          </div>
        ) : (
          <form onSubmit={send} className="flex flex-col justify-center gap-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field name="name">
                <FieldLabel className="text-current">怎么称呼</FieldLabel>
                <Input required surface="white" autoComplete="name" />
              </Field>
              <Field name="email">
                <FieldLabel className="text-current">邮箱</FieldLabel>
                <Input required type="email" surface="white" autoComplete="email" />
              </Field>
            </div>
            <div className="flex flex-col items-start gap-2">
              <span className="text-sm font-medium">预算</span>
              <SegmentedControl aria-label="预算" options={BUDGETS} value={budget} onValueChange={setBudget} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="portfolio-message" className="text-sm font-medium">
                想做什么
              </label>
              <Textarea id="portfolio-message" name="message" required rows={6} surface="white" placeholder="一家新开的面包店，需要招牌和包装" />
            </div>
            <Button type="submit" size="lg" className="self-start">
              发送
            </Button>
          </form>
        )}
      </section>

      <Dialog open={openId !== null} onOpenChange={(open) => !open && setOpenId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{shown.name}</DialogTitle>
            <DialogDescription>
              {shown.client} · {shown.year}
            </DialogDescription>
          </DialogHeader>
          <DialogBody className="flex flex-col gap-4">
            <img src={shown.pictures[0]} alt="" className="aspect-3/2 w-full rounded-inner object-cover" />
            <p className="m-0 text-base">{shown.story}</p>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </main>
  )
}
