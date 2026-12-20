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
  /** 区块标题（不传时省略顶部标题栏，直接展示创作者名片） */
  title?: string
  /** 区块副标题 */
  subtitle?: string
  /** 创作者基础档案与多平台矩阵 */
  profile?: CreatorHubProfile
  /** 作品集画廊配置 */
  gallery?: CreatorHubGallery
  /** 多平台涨粉趋势序列 */
  audienceChannels?: SocialAudienceTrendSeries[]
  /** 专栏周刊订阅卡片配置 */
  newsletter?: CreatorHubNewsletter
  /** 赞助支持卡片配置 */
  support?: CreatorHubSupport
  /** 合作档期状态卡片配置 */
  availability?: CreatorHubAvailability
  /** 点击平台卡片时回调 */
  onPlatformClick?: (item: SocialHubPlatformItem) => void
  /** 提交周刊订阅邮箱时回调 */
  onSubscribe?: (email: string) => void
  /** 点击赞助支持时回调 */
  onSupport?: (tier: string) => void
}

export interface CreatorHubProfile {
  /** 创作者姓名 */
  name: string
  /** 主账号 Handle */
  handle: string
  /** 个人简介 */
  bio: string
  /** 头像缩写 */
  initials: string
  /** 头像色系 */
  avatarHue?: Hue
  /** 是否认证 */
  verified?: boolean
  /** 所在城市 */
  location?: string
  /** 身份标签 */
  tags?: string[]
  /** 在线状态 */
  status?: Status
  /** 状态文案 */
  statusLabel?: string
  /** 全网粉丝总数 */
  totalAudience: string
  /** 近 30 日涨粉 */
  audienceDelta?: string
  /** 分享链接 */
  profileUrl?: string
  /** 多平台账号列表 */
  platforms: SocialHubPlatformItem[]
  /** 底部置顶精选链接 */
  featured?: SocialHubFeaturedLink
}

export interface CreatorHubGallery {
  /** 画廊标题 */
  title: string
  /** 副标题数据 */
  subtitle?: string
  /** 关联设计平台 */
  platform?: SocialPlatformId
  /** 作品列表 */
  items: GalleryShowcaseItem[]
}

export interface CreatorHubNewsletter {
  /** 平台预设 */
  platform?: SocialPlatformId
  /** 周刊标题 */
  title: string
  /** 一句话说明 */
  description?: string
  /** 订阅人数 */
  subscribers: string
  /** 更新频率 */
  cadence?: string
  /** 最新期号 */
  latestIssue?: string
}

export interface CreatorHubSupport {
  /** 平台预设 */
  platform?: SocialPlatformId
  /** 标题 */
  title: string
  /** 副说明 */
  subtitle?: string
  /** 支持档位 */
  tiers?: string[]
  /** 累计支持人数 */
  supporters?: number
  /** 目标达成率 */
  goalPercent?: number
}

export interface CreatorHubAvailability {
  /** 状态卡标签 */
  label: string
  /** 核心状态字 */
  statusText: string
  /** 补充说明 */
  description: string
  /** 状态语义 */
  status?: Status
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
}

const DEFAULT_SUPPORT: CreatorHubSupport = {
  platform: 'coffee',
  title: '请我喝杯手冲',
  subtitle: '支持开源工具持续维护',
  tiers: ['1 杯', '3 杯', '5 杯'],
  supporters: 248,
  goalPercent: 78,
}

const DEFAULT_AVAILABILITY: CreatorHubAvailability = {
  label: '商业合作档期',
  statusText: '可预约',
  description: 'Q1 余 2 个设计咨询名额',
  status: 'normal',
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
  onSubscribe,
  onSupport,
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
                <h2 className="m-0 font-glaze-display text-[22px] leading-7 font-semibold text-glaze-n900">
                  {title}
                </h2>
                <HueTag hue="periwinkle" size="sm">
                  {profile.platforms.length} 个平台
                </HueTag>
              </div>
            )}
            {subtitle && (
              <p className="m-0 mt-1 text-[14px] leading-5 text-glaze-n600">{subtitle}</p>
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
          onShare={() => toast({ title: '创作者主页链接已复制', status: 'normal' })}
          onFollowChange={(following) =>
            toast({
              title: following ? `已关注 ${profile.name} 全平台账号` : '已取消全部关注',
              status: following ? 'normal' : 'info',
            })
          }
        />

        <GalleryShowcaseCard
          size="l"
          tone="white"
          title={gallery.title}
          subtitle={gallery.subtitle}
          platform={gallery.platform}
          items={gallery.items}
          onSelect={(item) =>
            toast({ title: `已打开作品「${item.title}」`, status: 'info' })
          }
          onLikeChange={(_, liked) =>
            toast({ title: liked ? '已点赞该作品' : '已取消点赞', status: 'info' })
          }
          onFollowChange={(following) =>
            toast({
              title: following ? '已关注作品集更新' : '已取消关注作品集',
              status: following ? 'normal' : 'info',
            })
          }
        />

        <SocialAudienceTrendCard
          size="l"
          tone="white"
          title="全网涨粉趋势"
          channels={audienceChannels}
        />

        <SocialNewsletterCard
          size="w"
          tone="sky"
          platform={newsletter.platform}
          title={newsletter.title}
          description={newsletter.description}
          subscribers={newsletter.subscribers}
          cadence={newsletter.cadence}
          latestIssue={newsletter.latestIssue}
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
          tone="peach"
          platform={support.platform}
          title={support.title}
          subtitle={support.subtitle}
          tiers={support.tiers}
          supporters={support.supporters}
          goalPercent={support.goalPercent}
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
          onClick={() =>
            toast({
              title: '已复制合作联系邮箱',
              description: 'hello@linqi.design',
              status: 'info',
            })
          }
        />
      </Grid>
    </section>
  )
}
