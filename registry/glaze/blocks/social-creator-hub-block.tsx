import * as React from 'react'
import { cn } from 'cn'
import {
  GalleryShowcaseCard,
  type GalleryShowcaseItem,
} from '@/components/cards/gallery-showcase-card'
import {
  SocialAudienceTrendCard,
  type SocialAudienceTrendSeries,
} from '@/components/cards/social-audience-trend-card'
import {
  SocialHubBannerCard,
  type SocialHubFeaturedLink,
  type SocialHubPlatformItem,
} from '@/components/cards/social-hub-banner-card'
import { SocialNewsletterCard } from '@/components/cards/social-newsletter-card'
import { SocialSupportCard } from '@/components/cards/social-support-card'
import { StatusCard } from '@/components/cards/status-card'
import { Grid } from '@/components/ui/grid'
import { HueTag } from '@/components/ui/hue-tag'
import { useToast } from '@/components/ui/toast'
import type { SocialPlatformId } from '@/lib/social'
import type { Hue, Status } from '@/lib/tokens'

export interface SocialCreatorHubBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title (omit to skip the header bar and show the creator profile directly) */
  title?: string
  /** Block subtitle */
  subtitle?: string
  /** Creator profile and cross-platform accounts */
  profile?: CreatorHubProfile
  /** Portfolio gallery config */
  gallery?: CreatorHubGallery
  /** Follower growth series per platform */
  audienceChannels?: SocialAudienceTrendSeries[]
  /** Newsletter subscription card config */
  newsletter?: CreatorHubNewsletter
  /** Sponsorship card config */
  support?: CreatorHubSupport
  /** Collaboration availability card config */
  availability?: CreatorHubAvailability
  /** Called when a platform card is clicked */
  onPlatformClick?: (item: SocialHubPlatformItem) => void
  /** Called with the profile link when share is pressed */
  onShare?: (url: string) => void
  /** Called when the creator is followed or unfollowed */
  onFollowChange?: (following: boolean) => void
  /** Called with the work when a gallery item is opened */
  onWorkSelect?: (item: GalleryShowcaseItem) => void
  /** Called with the work ID when a gallery item is liked or unliked */
  onWorkLikeChange?: (id: string, liked: boolean) => void
  /** Called when the gallery is followed or unfollowed */
  onGalleryFollowChange?: (following: boolean) => void
  /** Called when a newsletter email is submitted */
  onSubscribe?: (email: string) => void
  /** Called when Sponsor is clicked */
  onSupport?: (tier: string) => void
  /** Called with the contact email when the availability card is pressed */
  onContact?: (email?: string) => void
}

export interface CreatorHubProfile {
  /** Creator name */
  name: string
  /** Main account handle */
  handle: string
  /** Bio */
  bio: string
  /** Avatar initials */
  initials: string
  /** Avatar hue */
  avatarHue?: Hue
  /** Whether verified */
  verified?: boolean
  /** City */
  location?: string
  /** Role tags */
  tags?: string[]
  /** Online status */
  status?: Status
  /** Status text */
  statusLabel?: string
  /** Total followers across platforms */
  totalAudience: string
  /** Followers gained in the last 30 days */
  audienceDelta?: string
  /** Share link */
  profileUrl?: string
  /** Platform accounts */
  platforms: SocialHubPlatformItem[]
  /** Pinned featured links at the bottom */
  featured?: SocialHubFeaturedLink
}

export interface CreatorHubGallery {
  /** Gallery title */
  title: string
  /** Subtitle data */
  subtitle?: string
  /** Linked design platform */
  platform?: SocialPlatformId
  /** Works */
  items: GalleryShowcaseItem[]
}

export interface CreatorHubNewsletter {
  /** Platform preset */
  platform?: SocialPlatformId
  /** Newsletter title */
  title: string
  /** One-line description */
  description?: string
  /** Subscriber count */
  subscribers: string
  /** Publishing frequency */
  cadence?: string
  /** Latest issue number */
  latestIssue?: string
  /** Subscriber avatars */
  readers?: { label: string; hue: Hue; src?: string }[]
}

export interface CreatorHubSupport {
  /** Platform preset */
  platform?: SocialPlatformId
  /** Title */
  title: string
  /** Secondary text */
  subtitle?: string
  /** Support tiers */
  tiers: string[]
  /** Total supporters */
  supporters?: number
  /** Goal completion rate */
  goalPercent?: number
  /** Recent supporter avatars */
  recentSupporters?: { label: string; hue: Hue; src?: string }[]
}

export interface CreatorHubAvailability {
  /** Status card label */
  label: string
  /** Main status text */
  statusText: string
  /** Additional note */
  description: string
  /** Status semantics */
  status?: Status
  /** Contact email shown after the card is pressed */
  email?: string
}

const DEFAULT_PROFILE: CreatorHubProfile = {
  name: '林栖 Studio',
  handle: '@linqi.design',
  bio: '独立产品设计师与前端工程师，记录界面工艺、独立软件与视觉实验，每周更新一篇长文与开源组件。',
  initials: '林',
  avatarHue: 'periwinkle',
  verified: true,
  location: '上海 · 静安',
  tags: ['产品设计', '设计工程', '独立开发'],
  status: 'normal',
  statusLabel: '开放合作',
  totalAudience: '186.4K',
  audienceDelta: '+14.2%',
  profileUrl: 'https://linqi.design',
  platforms: [
    {
      id: 'p-xhs',
      platform: 'xiaohongshu',
      handle: '@林栖设计笔记',
      followers: '68.2K',
      delta: '+6.4%',
      status: 'normal',
      statusText: '周更中',
    },
    {
      id: 'p-bili',
      platform: 'bilibili',
      handle: '林栖的界面实验室',
      followers: '52.8K',
      delta: '+9.1%',
      status: 'info',
      statusText: '新视频',
    },
    {
      id: 'p-gh',
      platform: 'github',
      handle: '@linqi-lab',
      followers: '34.5K',
      delta: '+4.8%',
      status: 'normal',
      statusText: '活跃',
    },
    {
      id: 'p-x',
      platform: 'x',
      handle: '@linqi_design',
      followers: '30.9K',
      delta: '+11.3%',
    },
  ],
  featured: {
    badge: '最新开源',
    title: 'ColorCraft 调色盘工作台 v2.4',
    subtitle: '感知均匀色阶生成与暗色模式对比度校对工具 · 4.2K Stars',
  },
}

const DEFAULT_GALLERY: CreatorHubGallery = {
  title: '精选作品集',
  subtitle: '24 个开源文件 · 38K 复用',
  platform: 'figma',
  items: [
    {
      id: 'work-1',
      title: '金融行情看板套件',
      subtitle: 'UI Kit',
      hue: 'sky',
      artStyle: 'ui-grid',
      likes: 428,
      views: '14.2K',
    },
    {
      id: 'work-2',
      title: '移动端记账实验',
      subtitle: 'iOS',
      hue: 'mint',
      artStyle: 'mobile-app',
      likes: 316,
      views: '9.8K',
    },
    {
      id: 'work-3',
      title: '柔和陶釉色板系统',
      subtitle: 'Tokens',
      hue: 'peach',
      artStyle: 'palette',
      likes: 512,
      views: '18.6K',
    },
    {
      id: 'work-4',
      title: '中文排版比例手册',
      subtitle: 'Type',
      hue: 'lilac',
      artStyle: 'typography',
      likes: 274,
      views: '7.4K',
    },
  ],
}

const DEFAULT_CHANNELS: SocialAudienceTrendSeries[] = [
  {
    id: 'xhs',
    platform: 'xiaohongshu',
    label: '小红书',
    totalFollowers: '68.2K',
    delta: '+6.4%',
    engagementRate: '7.8%',
    dailyAvg: '+142',
    data: [
      { date: '11-25', followers: 63400 },
      { date: '11-30', followers: 64100 },
      { date: '12-05', followers: 65200 },
      { date: '12-10', followers: 66300 },
      { date: '12-15', followers: 67400 },
      { date: '12-20', followers: 68200 },
    ],
  },
  {
    id: 'bili',
    platform: 'bilibili',
    label: 'B 站',
    totalFollowers: '52.8K',
    delta: '+9.1%',
    engagementRate: '6.2%',
    dailyAvg: '+165',
    data: [
      { date: '11-25', followers: 48200 },
      { date: '11-30', followers: 49000 },
      { date: '12-05', followers: 50100 },
      { date: '12-10', followers: 51100 },
      { date: '12-15', followers: 52000 },
      { date: '12-20', followers: 52800 },
    ],
  },
  {
    id: 'gh',
    platform: 'github',
    label: 'GitHub',
    totalFollowers: '34.5K',
    delta: '+4.8%',
    engagementRate: '4.5%',
    dailyAvg: '+68',
    data: [
      { date: '11-25', followers: 32800 },
      { date: '11-30', followers: 33100 },
      { date: '12-05', followers: 33500 },
      { date: '12-10', followers: 33800 },
      { date: '12-15', followers: 34200 },
      { date: '12-20', followers: 34500 },
    ],
  },
]

const DEFAULT_NEWSLETTER: CreatorHubNewsletter = {
  platform: 'newsletter',
  title: '设计工程周报',
  description: '界面细节拆解、开源项目与设计系统手记',
  subscribers: '19.6K 读者',
  cadence: '每周五发送',
  latestIssue: '第 64 期',
  readers: [
    { label: '林', hue: 'periwinkle' },
    { label: '周', hue: 'rose' },
    { label: '陈', hue: 'mint' },
  ],
}

const DEFAULT_SUPPORT: CreatorHubSupport = {
  platform: 'coffee',
  title: '请我喝杯手冲',
  subtitle: '支持开源工具持续维护',
  tiers: ['1 杯', '3 杯', '5 杯'],
  supporters: 248,
  goalPercent: 78,
  recentSupporters: [
    { label: '苏', hue: 'rose' },
    { label: '陆', hue: 'sky' },
    { label: '沈', hue: 'mint' },
  ],
}

const DEFAULT_AVAILABILITY: CreatorHubAvailability = {
  label: '商业合作档期',
  statusText: '可预约',
  description: 'Q1 余 2 个设计咨询名额',
  status: 'normal',
  email: 'hello@linqi.design',
}

export function SocialCreatorHubBlock({
  title,
  subtitle,
  profile = DEFAULT_PROFILE,
  gallery = DEFAULT_GALLERY,
  audienceChannels = DEFAULT_CHANNELS,
  newsletter = DEFAULT_NEWSLETTER,
  support = DEFAULT_SUPPORT,
  availability = DEFAULT_AVAILABILITY,
  onPlatformClick,
  onShare,
  onFollowChange,
  onWorkSelect,
  onWorkLikeChange,
  onGalleryFollowChange,
  onSubscribe,
  onSupport,
  onContact,
  className,
  ...props
}: SocialCreatorHubBlockProps) {
  const toast = useToast()

  return (
    <section
      data-slot="social-creator-hub-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      {(title || subtitle) && (
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            {title && (
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
                  {title}
                </h2>
                <HueTag hue="periwinkle" size="sm">
                  {profile.platforms.length} 个平台
                </HueTag>
              </div>
            )}
            {subtitle && (
              <p className="m-0 mt-1 text-sm leading-5 text-glaze-n600">{subtitle}</p>
            )}
          </div>
        </div>
      )}

      <Grid>
        <SocialHubBannerCard
          size="f"
          tone="white"
          name={profile.name}
          handle={profile.handle}
          bio={profile.bio}
          initials={profile.initials}
          avatarHue={profile.avatarHue}
          verified={profile.verified}
          location={profile.location}
          tags={profile.tags}
          status={profile.status}
          statusLabel={profile.statusLabel}
          totalAudience={profile.totalAudience}
          audienceDelta={profile.audienceDelta}
          profileUrl={profile.profileUrl}
          platforms={profile.platforms}
          featured={profile.featured}
          onPlatformClick={(item) => {
            onPlatformClick?.(item)
            toast({
              title: `正在前往 ${item.name ?? item.handle}`,
              description: `${item.followers} 关注者`,
              status: 'info',
            })
          }}
          onShare={(url) => {
            onShare?.(url)
            toast({ title: '创作者主页链接已复制', status: 'normal' })
          }}
          onFollowChange={(following) => {
            onFollowChange?.(following)
            toast({
              title: following ? `已关注 ${profile.name} 全平台账号` : '已取消全部关注',
              status: following ? 'normal' : 'info',
            })
          }}
        />

        <GalleryShowcaseCard
          size="l"
          tone="white"
          title={gallery.title}
          subtitle={gallery.subtitle}
          platform={gallery.platform}
          items={gallery.items}
          onSelect={(item) => {
            onWorkSelect?.(item)
            toast({ title: `已打开作品「${item.title}」`, status: 'info' })
          }}
          onLikeChange={(id, liked) => {
            onWorkLikeChange?.(id, liked)
            toast({ title: liked ? '已点赞该作品' : '已取消点赞', status: 'info' })
          }}
          onFollowChange={(following) => {
            onGalleryFollowChange?.(following)
            toast({
              title: following ? '已关注作品集更新' : '已取消关注作品集',
              status: following ? 'normal' : 'info',
            })
          }}
        />

        <SocialAudienceTrendCard
          size="l"
          tone="white"
          title="全网涨粉趋势"
          channels={audienceChannels}
        />

        <SocialNewsletterCard
          size="w"
          tone="accent"
          platform={newsletter.platform}
          title={newsletter.title}
          description={newsletter.description}
          subscribers={newsletter.subscribers}
          cadence={newsletter.cadence}
          latestIssue={newsletter.latestIssue}
          readerAvatars={newsletter.readers}
          onSubscribe={(email) => {
            onSubscribe?.(email)
            toast({
              title: '订阅成功',
              description: `确认邮件已发送至 ${email}`,
              status: 'normal',
            })
          }}
        />

        <SocialSupportCard
          size="s"
          tone="white"
          platform={support.platform}
          title={support.title}
          subtitle={support.subtitle}
          tiers={support.tiers}
          supporters={support.supporters}
          goalPercent={support.goalPercent}
          recentSupporters={support.recentSupporters}
          onSupport={(tier) => {
            onSupport?.(tier)
            toast({
              title: `感谢支持 ${tier}`,
              description: `${profile.name} 已收到你的赞助`,
              status: 'normal',
            })
          }}
        />

        <StatusCard
          size="s"
          tone="ink"
          label={availability.label}
          statusText={availability.statusText}
          description={availability.description}
          status={availability.status}
          onClick={() => {
            onContact?.(availability.email)
            toast({
              title: '已复制合作联系邮箱',
              description: availability.email,
              status: 'info',
            })
          }}
        />
      </Grid>
    </section>
  )
}
