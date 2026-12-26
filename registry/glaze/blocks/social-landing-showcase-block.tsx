import * as React from 'react'
import { ArrowRightIcon, CheckCircleIcon, PlayCircleIcon, QuotesIcon, SparkleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { RatingCard } from '@/components/cards/rating-card'
import GlobeIcon from 'kubai-icons-react/icons/globe'
import LayersIcon from 'kubai-icons-react/icons/layers'
import RocketIcon from 'kubai-icons-react/icons/rocket'
import ShieldCheckIcon from 'kubai-icons-react/icons/shield-check'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Grid } from '@/components/ui/grid'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { TILE_THEMES, alpha, type Hue, type TileTone } from '@/lib/tokens'

export interface SocialLandingShowcaseBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Optional block title (omit to start with the hero card) */
  title?: string
  /** Optional block subtitle */
  subtitle?: string
  /** Hero badge text */
  heroBadge?: string
  /** Hero headline */
  heroHeadline?: string
  /** Hero summary text */
  heroDescription?: string
  /** Hero card background (defaults to dark `ink`) */
  heroTone?: TileTone
  /** Primary button text */
  primaryActionLabel?: string
  /** Secondary button text */
  secondaryActionLabel?: string
  /** Hero key metrics */
  heroMetrics?: { label: string; value: string }[]
  /** 4 key feature cards */
  features?: ShowcaseFeatureItem[]
  /** Rating card data */
  rating?: { label: string; score: string; reviews: string }
  /** Customer testimonials */
  testimonials?: ShowcaseTestimonial[]
  /** Bottom CTA banner title */
  ctaHeadline?: string
  /** Bottom CTA banner subtitle */
  ctaSubtext?: string
  /** Bottom CTA primary button text */
  ctaActionLabel?: string
  /** Called when the primary action button is clicked */
  onPrimaryAction?: () => void
  /** Called when the secondary action button is clicked */
  onSecondaryAction?: () => void
  /** Called with the feature when its card is clicked */
  onFeatureSelect?: (feature: ShowcaseFeatureItem) => void
}

export interface ShowcaseFeatureItem {
  /** Unique feature ID */
  id: string
  /** Feature title */
  title: string
  /** Feature description */
  description: string
  /** Metric label */
  metric: string
  /** Glaze icon component */
  icon: React.ReactNode
  /** Icon and tag color */
  hue: Hue
  /** Card background */
  tone: TileTone
}

export interface ShowcaseTestimonial {
  /** Testimonial ID */
  id: string
  /** Testimonial body */
  quote: string
  /** Customer name */
  author: string
  /** Title and team */
  role: string
  /** Avatar initials */
  initials: string
  /** Avatar hue */
  hue: Hue
}

const DEFAULT_HERO_METRICS = [
  { label: '上线团队', value: '3,800+' },
  { label: '全球边缘节点', value: '64' },
  { label: '平均可用性', value: '99.98%' },
]

const DEFAULT_FEATURES: ShowcaseFeatureItem[] = [
  {
    id: 'launch',
    title: '分钟级发布上线',
    description: '连接代码仓库后自动构建与灰度切流，每次提交都有独立预览链接。',
    metric: '平均 42 秒',
    icon: <RocketIcon />,
    hue: 'sky',
    tone: 'sky',
  },
  {
    id: 'compose',
    title: '模块化积木拼装',
    description: '统一色彩变量与排版层级，业务页面从原型到交付保持一致观感。',
    metric: '120+ 模块',
    icon: <LayersIcon />,
    hue: 'lilac',
    tone: 'white',
  },
  {
    id: 'security',
    title: '细粒度权限与审计',
    description: '角色策略、操作日志与敏感操作二次确认默认齐备，合规省心。',
    metric: 'SOC2 就绪',
    icon: <ShieldCheckIcon />,
    hue: 'mint',
    tone: 'mint',
  },
  {
    id: 'global',
    title: '多区域就近加速',
    description: '静态资源与边缘函数自动分发至最近节点，跨区访问同样流畅。',
    metric: '< 35ms TTFB',
    icon: <GlobeIcon />,
    hue: 'peach',
    tone: 'peach',
  },
]

const DEFAULT_RATING = {
  label: '产品综合评分',
  score: '4.9',
  reviews: '来自 1,280 位付费团队负责人',
}

const DEFAULT_TESTIMONIALS: ShowcaseTestimonial[] = [
  {
    id: 't-1',
    quote: '把 6 个内部运营后台迁过来只用了两周，设计师不再反复核对间距和暗色配色。',
    author: '沈嘉宁',
    role: '产品设计负责人 · 澄明数据',
    initials: '沈',
    hue: 'periwinkle',
  },
  {
    id: 't-2',
    quote: '新同学入职第一天就能照着现有区块拼出完整的管理台，代码审查轻松太多。',
    author: '顾行舟',
    role: '前端架构师 · 轻帆科技',
    initials: '顾',
    hue: 'sky',
  },
  {
    id: 't-3',
    quote: '灰度发布与权限审计都在一个工作台里，上线前的沟通成本明显降下来了。',
    author: '梁知遥',
    role: '研发总监 · 禾木零售',
    initials: '梁',
    hue: 'peach',
  },
]

export function SocialLandingShowcaseBlock({
  title,
  subtitle,
  heroBadge = '2026 春季版上线',
  heroHeadline = '把复杂业务系统，做成轻盈顺手的日常工具',
  heroDescription = '面向产品、设计与研发团队的一体化交付平台，从界面拼装、协同评审到边缘部署顺畅衔接。',
  heroTone = 'ink',
  primaryActionLabel = '免费开始使用',
  secondaryActionLabel = '预约产品演示',
  heroMetrics = DEFAULT_HERO_METRICS,
  features = DEFAULT_FEATURES,
  rating = DEFAULT_RATING,
  testimonials = DEFAULT_TESTIMONIALS,
  ctaHeadline = '准备好和团队一起提速了吗？',
  ctaSubtext = '14 天全功能试用，无需绑定信用卡。',
  ctaActionLabel = '创建工作空间',
  onPrimaryAction,
  onSecondaryAction,
  onFeatureSelect,
  className,
  ...props
}: SocialLandingShowcaseBlockProps) {
  const toast = useToast()
  const [selectedFeatureId, setSelectedFeatureId] = React.useState<string>(
    features[0]?.id ?? 'launch',
  )
  const heroTheme = TILE_THEMES[heroTone]

  const triggerPrimary = () => {
    onPrimaryAction?.()
    toast({
      title: '正在创建工作空间',
      description: '已为你准备好 14 天试用环境',
      status: 'normal',
    })
  }

  const triggerSecondary = () => {
    onSecondaryAction?.()
    toast({
      title: '演示预约已受理',
      description: '产品顾问将在 1 个工作日内联系你',
      status: 'info',
    })
  }

  return (
    <section
      data-slot="social-landing-showcase-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      {(title || subtitle) && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            {title && (
              <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold tracking-tight text-glaze-n900">
                {title}
              </h2>
            )}
            {subtitle && <p className="mt-0.5 mb-0 text-sm text-glaze-n600">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" onClick={triggerSecondary}>
              {secondaryActionLabel}
            </Button>
            <Button size="sm" onClick={triggerPrimary}>
              {primaryActionLabel}
            </Button>
          </div>
        </div>
      )}

      <Grid>
        <Tile tone={heroTone} size="f" className="gap-8 p-7 sm:p-9">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-4">
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: alpha(heroTheme.ink, heroTheme.dark ? 14 : 10),
                    color: heroTheme.ink,
                  }}
                >
                  <SparkleIcon size={13} weight="fill" />
                  <span>{heroBadge}</span>
                </span>
              </div>

              <h3 className="m-0 font-glaze-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                {heroHeadline}
              </h3>

              <p
                className="m-0 max-w-xl text-base leading-relaxed"
                style={{ color: heroTheme.soft }}
              >
                {heroDescription}
              </p>

              <div className="mt-1 flex flex-wrap items-center gap-2.5">
                <Button
                  size="lg"
                  variant={heroTheme.dark ? 'secondary' : 'primary'}
                  className={heroTheme.dark ? 'bg-glaze-n0 text-glaze-n900 hover:bg-glaze-n50' : undefined}
                  onClick={triggerPrimary}
                >
                  <span>{primaryActionLabel}</span>
                  <ArrowRightIcon className="rtl:-scale-x-100" size={16} weight="bold" />
                </Button>
                <Button
                  size="lg"
                  variant={heroTheme.dark ? 'dark-surface' : 'secondary'}
                  onClick={triggerSecondary}
                >
                  <PlayCircleIcon size={17} weight="duotone" />
                  <span>{secondaryActionLabel}</span>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 lg:min-w-80">
              {heroMetrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-inner p-3.5"
                  style={{
                    backgroundColor: alpha(heroTheme.ink, heroTheme.dark ? 10 : 6),
                  }}
                >
                  <div className="font-glaze-display text-2xl leading-7 font-semibold tracking-tight tabular-nums">
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs" style={{ color: heroTheme.soft }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Tile>

        {features.slice(0, 4).map((feature) => {
          const active = selectedFeatureId === feature.id
          return (
            <Tile
              key={feature.id}
              tone={feature.tone}
              size="s"
              interactive
              onClick={() => {
                setSelectedFeatureId(feature.id)
                onFeatureSelect?.(feature)
                toast({
                  title: feature.title,
                  description: feature.metric,
                  status: 'info',
                })
              }}
              className={cn(
                'justify-between gap-4',
                active && 'ring-2 ring-inset ring-glaze-accent-500',
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <FeatureIcon hue={feature.hue} surface="tinted">{feature.icon}</FeatureIcon>
                <HueTag hue={feature.hue} size="xs">
                  {feature.metric}
                </HueTag>
              </div>

              <div className="flex flex-col gap-1">
                <div className="font-glaze-display text-base leading-snug font-semibold">
                  {feature.title}
                </div>
                <p className="m-0 text-sm leading-relaxed text-(--tile-soft)">
                  {feature.description}
                </p>
              </div>
            </Tile>
          )
        })}

        <RatingCard
          label={rating.label}
          score={rating.score}
          reviews={rating.reviews}
          tone="lemon"
          size="s"
        />

        {testimonials.slice(0, 3).map((item) => (
          <Tile key={item.id} tone="white" size="s" className="justify-between gap-4">
            <div className="flex flex-col gap-2.5">
              <QuotesIcon size={18} weight="fill" className="text-glaze-periwinkle-300" />
              <p className="m-0 text-sm leading-relaxed text-glaze-n900">{item.quote}</p>
            </div>
            <div className="flex items-center gap-2.5">
              <Avatar hue={item.hue} size="sm">
                <AvatarFallback>{item.initials}</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-glaze-n900">{item.author}</div>
                <div className="truncate text-xs text-glaze-n600">{item.role}</div>
              </div>
            </div>
          </Tile>
        ))}

        <Tile tone="periwinkle" size="f" className="p-6 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <CheckCircleIcon size={18} weight="fill" className="text-glaze-periwinkle-700" />
                <span className="font-glaze-display text-xl leading-7 font-semibold tracking-tight">
                  {ctaHeadline}
                </span>
              </div>
              <p className="m-0 text-sm text-(--tile-soft)">{ctaSubtext}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button variant="secondary" onClick={triggerSecondary}>
                {secondaryActionLabel}
              </Button>
              <Button onClick={triggerPrimary}>
                <span>{ctaActionLabel}</span>
                <ArrowRightIcon className="rtl:-scale-x-100" size={15} weight="bold" />
              </Button>
            </div>
          </div>
        </Tile>
      </Grid>
    </section>
  )
}
