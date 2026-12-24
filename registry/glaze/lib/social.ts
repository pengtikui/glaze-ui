import * as React from 'react'
import {
  BookOpenIcon,
  ChatTeardropDotsIcon,
  CodepenLogoIcon,
  EnvelopeSimpleIcon,
  GlobeIcon,
  LinkedinLogoIcon,
  MicrophoneStageIcon,
  NewspaperIcon,
  PlanetIcon,
  ReadCvLogoIcon,
  SlackLogoIcon,
  SparkleIcon,
  StorefrontIcon,
  TwitterLogoIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { SIMPLE_ICONS, type SimpleIconSlug } from '@/lib/social-icons'
import { HUE_PALETTES, alpha, glazeVar, type Hue } from '@/lib/tokens'

export type SocialPlatformCategory = 'global' | 'china' | 'dev' | 'media' | 'creator'

export type SocialBadgeShape = 'squircle' | 'circle' | 'pill'

export type SocialPlatformIconComponent = React.ComponentType<{
  size?: number
  weight?: 'thin' | 'light' | 'regular' | 'bold' | 'fill' | 'duotone'
  className?: string
  style?: React.CSSProperties
}>

export interface SocialPlatformMeta {
  id: SocialPlatformId
  label: string
  enLabel: string
  hue: Hue
  category: SocialPlatformCategory
  defaultMetricLabel: string
  /** Default action verb, e.g. Follow / Subscribe / Star / Join */
  defaultActionLabel: string
  /** Completed-state verb, e.g. Following / Subscribed / Starred / Joined */
  defaultActiveActionLabel: string
  /** Official Simple Icons slug (stored in registry/glaze/assets/simple-icons/*.svg) */
  simpleIcon?: SimpleIconSlug
  /** Official brand badge color (Simple Icons official hex preferred) */
  brandBg: string
  /** Brand badge foreground color (contrast picked from background luminance) */
  brandFg: string
  /** Brand badge style */
  badgeShape: SocialBadgeShape
  /** Platform icon component (renders the official Simple Icons SVG when available) */
  Icon: SocialPlatformIconComponent
}

export type SocialPlatformId =
  // Global Social & Messaging
  | 'x'
  | 'twitter'
  | 'instagram'
  | 'threads'
  | 'facebook'
  | 'linkedin'
  | 'tiktok'
  | 'snapchat'
  | 'pinterest'
  | 'reddit'
  | 'mastodon'
  | 'bluesky'
  | 'tumblr'
  | 'discord'
  | 'telegram'
  | 'whatsapp'
  | 'messenger'
  | 'slack'
  | 'line'
  // China & Asia Platforms
  | 'wechat'
  | 'wechat-mp'
  | 'xiaohongshu'
  | 'bilibili'
  | 'douyin'
  | 'kuaishou'
  | 'weibo'
  | 'zhihu'
  | 'jike'
  | 'juejin'
  | 'douban'
  | 'netease-music'
  | 'qq'
  | 'feishu'
  | 'zsxq'
  | 'xiaoyuzhou'
  | 'afdian'
  | 'gitee'
  | 'csdn'
  // Developer & Design Communities
  | 'github'
  | 'gitlab'
  | 'dribbble'
  | 'behance'
  | 'figma'
  | 'framer'
  | 'sketch'
  | 'webflow'
  | 'artstation'
  | 'deviantart'
  | 'unsplash'
  | 'vsco'
  | 'codepen'
  | 'devto'
  | 'stackoverflow'
  | 'notion'
  | 'readcv'
  | 'producthunt'
  | 'huggingface'
  | 'linear'
  | 'ycombinator'
  // Video, Audio, Streaming & Gaming
  | 'youtube'
  | 'twitch'
  | 'spotify'
  | 'apple-music'
  | 'apple-podcasts'
  | 'soundcloud'
  | 'tidal'
  | 'lastfm'
  | 'bandcamp'
  | 'vimeo'
  | 'letterboxd'
  | 'steam'
  // Publishing, Support & App Stores
  | 'medium'
  | 'substack'
  | 'patreon'
  | 'goodreads'
  | 'coffee'
  | 'kofi'
  | 'gumroad'
  | 'newsletter'
  | 'blog'
  | 'rss'
  | 'shop'
  | 'appstore'
  | 'googleplay'
  | 'website'
  | 'custom'

/** Compute relative luminance of a #RRGGBB hex string to pick legible dark/light foreground */
function contrastInkForHex(hex: string): string {
  const clean = hex.replace('#', '')
  if (clean.length !== 6) return glazeVar('on-accent')
  const r = parseInt(clean.slice(0, 2), 16) / 255
  const g = parseInt(clean.slice(2, 4), 16) / 255
  const b = parseInt(clean.slice(4, 6), 16) / 255
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return lum > 0.66 ? glazeVar('ink') : glazeVar('on-accent')
}

/** Factory returning an icon component backed directly by an official saved Simple Icons SVG path */
function createSimpleIconComponent(slug: SimpleIconSlug): SocialPlatformIconComponent {
  const data = SIMPLE_ICONS[slug]
  const Comp: SocialPlatformIconComponent = function SimpleIconSvg({ size = 20, className, style }) {
    return React.createElement(
      'svg',
      {
        role: 'img',
        'aria-label': data.title,
        viewBox: '0 0 24 24',
        width: size,
        height: size,
        fill: 'currentColor',
        className,
        style,
      },
      React.createElement('path', { d: data.path }),
    )
  }
  Comp.displayName = `SimpleIcon_${slug}`
  return Comp
}

interface RawPlatformSpec {
  id: SocialPlatformId
  label: string
  enLabel: string
  hue: Hue
  category: SocialPlatformCategory
  defaultMetricLabel: string
  defaultActionLabel: string
  defaultActiveActionLabel: string
  badgeShape?: SocialBadgeShape
  simpleIcon?: SimpleIconSlug
  fallbackIcon?: SocialPlatformIconComponent
  fallbackBg?: string
}

function definePlatform(spec: RawPlatformSpec): SocialPlatformMeta {
  if (spec.simpleIcon) {
    const si = SIMPLE_ICONS[spec.simpleIcon]
    const bg = si.hex
    return {
      id: spec.id,
      label: spec.label,
      enLabel: spec.enLabel,
      hue: spec.hue,
      category: spec.category,
      defaultMetricLabel: spec.defaultMetricLabel,
      defaultActionLabel: spec.defaultActionLabel,
      defaultActiveActionLabel: spec.defaultActiveActionLabel,
      simpleIcon: spec.simpleIcon,
      brandBg: bg,
      brandFg: contrastInkForHex(bg),
      badgeShape: spec.badgeShape ?? 'squircle',
      Icon: createSimpleIconComponent(spec.simpleIcon),
    }
  }
  const bg = spec.fallbackBg ?? HUE_PALETTES[spec.hue][500]
  return {
    id: spec.id,
    label: spec.label,
    enLabel: spec.enLabel,
    hue: spec.hue,
    category: spec.category,
    defaultMetricLabel: spec.defaultMetricLabel,
    defaultActionLabel: spec.defaultActionLabel,
    defaultActiveActionLabel: spec.defaultActiveActionLabel,
    brandBg: bg,
    brandFg: contrastInkForHex(bg),
    badgeShape: spec.badgeShape ?? 'squircle',
    Icon: spec.fallbackIcon ?? GlobeIcon,
  }
}

const RAW_PLATFORMS: RawPlatformSpec[] = [
  // Global Social & Messaging
  { id: 'x', label: 'X', enLabel: 'X', hue: 'periwinkle', category: 'global', defaultMetricLabel: '关注者', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', badgeShape: 'circle', simpleIcon: 'x' },
  { id: 'twitter', label: 'Twitter', enLabel: 'Twitter', hue: 'sky', category: 'global', defaultMetricLabel: 'Followers', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', badgeShape: 'circle', fallbackIcon: TwitterLogoIcon, fallbackBg: '#1DA1F2' },
  { id: 'instagram', label: 'Instagram', enLabel: 'Instagram', hue: 'rose', category: 'global', defaultMetricLabel: '粉丝', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'instagram' },
  { id: 'threads', label: 'Threads', enLabel: 'Threads', hue: 'lilac', category: 'global', defaultMetricLabel: '粉丝', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'threads' },
  { id: 'facebook', label: 'Facebook', enLabel: 'Facebook', hue: 'sky', category: 'global', defaultMetricLabel: '好友与粉丝', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', badgeShape: 'circle', simpleIcon: 'facebook' },
  { id: 'linkedin', label: 'LinkedIn', enLabel: 'LinkedIn', hue: 'sky', category: 'global', defaultMetricLabel: '人脉', defaultActionLabel: '建立联系', defaultActiveActionLabel: '已联系', fallbackIcon: LinkedinLogoIcon, fallbackBg: '#0A66C2' },
  { id: 'tiktok', label: 'TikTok', enLabel: 'TikTok', hue: 'aqua', category: 'global', defaultMetricLabel: '粉丝', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'tiktok' },
  { id: 'snapchat', label: 'Snapchat', enLabel: 'Snapchat', hue: 'lemon', category: 'global', defaultMetricLabel: '订阅者', defaultActionLabel: '订阅', defaultActiveActionLabel: '已订阅', simpleIcon: 'snapchat' },
  { id: 'pinterest', label: 'Pinterest', enLabel: 'Pinterest', hue: 'coral', category: 'global', defaultMetricLabel: '月浏览', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', badgeShape: 'circle', simpleIcon: 'pinterest' },
  { id: 'reddit', label: 'Reddit', enLabel: 'Reddit', hue: 'coral', category: 'global', defaultMetricLabel: 'Karma', defaultActionLabel: '加入', defaultActiveActionLabel: '已加入', badgeShape: 'circle', simpleIcon: 'reddit' },
  { id: 'mastodon', label: 'Mastodon', enLabel: 'Mastodon', hue: 'periwinkle', category: 'global', defaultMetricLabel: '关注者', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'mastodon' },
  { id: 'bluesky', label: 'Bluesky', enLabel: 'Bluesky', hue: 'sky', category: 'global', defaultMetricLabel: 'Followers', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', badgeShape: 'circle', simpleIcon: 'bluesky' },
  { id: 'tumblr', label: 'Tumblr', enLabel: 'Tumblr', hue: 'periwinkle', category: 'global', defaultMetricLabel: '关注者', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'tumblr' },
  { id: 'discord', label: 'Discord', enLabel: 'Discord', hue: 'periwinkle', category: 'global', defaultMetricLabel: '社区成员', defaultActionLabel: '加入社区', defaultActiveActionLabel: '已加入', simpleIcon: 'discord' },
  { id: 'telegram', label: 'Telegram', enLabel: 'Telegram', hue: 'sky', category: 'global', defaultMetricLabel: '频道订阅', defaultActionLabel: '加入频道', defaultActiveActionLabel: '已加入', badgeShape: 'circle', simpleIcon: 'telegram' },
  { id: 'whatsapp', label: 'WhatsApp', enLabel: 'WhatsApp', hue: 'mint', category: 'global', defaultMetricLabel: '频道关注', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', badgeShape: 'circle', simpleIcon: 'whatsapp' },
  { id: 'messenger', label: 'Messenger', enLabel: 'Messenger', hue: 'sky', category: 'global', defaultMetricLabel: '联系人', defaultActionLabel: '发消息', defaultActiveActionLabel: '已连接', badgeShape: 'circle', simpleIcon: 'messenger' },
  { id: 'slack', label: 'Slack', enLabel: 'Slack', hue: 'lilac', category: 'global', defaultMetricLabel: '社区成员', defaultActionLabel: '加入', defaultActiveActionLabel: '已加入', fallbackIcon: SlackLogoIcon, fallbackBg: '#4A154B' },
  { id: 'line', label: 'LINE', enLabel: 'LINE', hue: 'mint', category: 'global', defaultMetricLabel: '好友', defaultActionLabel: '添加', defaultActiveActionLabel: '已添加', simpleIcon: 'line' },

  // China & Asia Mainstream Platforms
  { id: 'wechat', label: '微信', enLabel: 'WeChat', hue: 'mint', category: 'china', defaultMetricLabel: '好友', defaultActionLabel: '加好友', defaultActiveActionLabel: '已添加', simpleIcon: 'wechat' },
  { id: 'wechat-mp', label: '公众号', enLabel: 'WeChat OA', hue: 'mint', category: 'china', defaultMetricLabel: '订阅读者', defaultActionLabel: '关注公众号', defaultActiveActionLabel: '已关注', simpleIcon: 'wechat' },
  { id: 'xiaohongshu', label: '小红书', enLabel: 'Xiaohongshu', hue: 'rose', category: 'china', defaultMetricLabel: '粉丝与获赞', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'xiaohongshu' },
  { id: 'bilibili', label: 'B站', enLabel: 'Bilibili', hue: 'sky', category: 'china', defaultMetricLabel: '粉丝', defaultActionLabel: '关注 UP', defaultActiveActionLabel: '已关注', simpleIcon: 'bilibili' },
  { id: 'douyin', label: '抖音', enLabel: 'Douyin', hue: 'aqua', category: 'china', defaultMetricLabel: '粉丝', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'tiktok' },
  { id: 'kuaishou', label: '快手', enLabel: 'Kuaishou', hue: 'coral', category: 'china', defaultMetricLabel: '粉丝', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'kuaishou' },
  { id: 'weibo', label: '微博', enLabel: 'Sina Weibo', hue: 'coral', category: 'china', defaultMetricLabel: '粉丝', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', badgeShape: 'circle', simpleIcon: 'sinaweibo' },
  { id: 'zhihu', label: '知乎', enLabel: 'Zhihu', hue: 'sky', category: 'china', defaultMetricLabel: '关注者', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'zhihu' },
  { id: 'jike', label: '即刻', enLabel: 'Jike', hue: 'lemon', category: 'china', defaultMetricLabel: '关注者', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', badgeShape: 'circle', fallbackIcon: SparkleIcon, fallbackBg: '#FFE411' },
  { id: 'juejin', label: '稀土掘金', enLabel: 'Juejin', hue: 'sky', category: 'china', defaultMetricLabel: '关注者', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'juejin' },
  { id: 'douban', label: '豆瓣', enLabel: 'Douban', hue: 'mint', category: 'china', defaultMetricLabel: '友邻', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'douban' },
  { id: 'netease-music', label: '网易云音乐', enLabel: 'NetEase Cloud Music', hue: 'coral', category: 'china', defaultMetricLabel: '听众', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', badgeShape: 'circle', simpleIcon: 'neteasecloudmusic' },
  { id: 'qq', label: 'QQ 频道', enLabel: 'QQ', hue: 'sky', category: 'china', defaultMetricLabel: '频道成员', defaultActionLabel: '加入频道', defaultActiveActionLabel: '已加入', badgeShape: 'circle', simpleIcon: 'qq' },
  { id: 'feishu', label: '飞书', enLabel: 'Feishu', hue: 'aqua', category: 'china', defaultMetricLabel: '协作成员', defaultActionLabel: '加入', defaultActiveActionLabel: '已加入', fallbackIcon: ChatTeardropDotsIcon, fallbackBg: '#3370FF' },
  { id: 'zsxq', label: '知识星球', enLabel: 'ZSXQ', hue: 'aqua', category: 'china', defaultMetricLabel: '星友', defaultActionLabel: '加入星球', defaultActiveActionLabel: '已加入', badgeShape: 'circle', fallbackIcon: PlanetIcon, fallbackBg: '#16B998' },
  { id: 'xiaoyuzhou', label: '小宇宙', enLabel: 'Xiaoyuzhou', hue: 'periwinkle', category: 'china', defaultMetricLabel: '播客订阅', defaultActionLabel: '订阅播客', defaultActiveActionLabel: '已订阅', badgeShape: 'circle', fallbackIcon: MicrophoneStageIcon, fallbackBg: '#5C82F5' },
  { id: 'afdian', label: '爱发电', enLabel: 'AFDIAN', hue: 'lilac', category: 'china', defaultMetricLabel: '发电支持者', defaultActionLabel: '发电支持', defaultActiveActionLabel: '已发电', simpleIcon: 'afdian' },
  { id: 'gitee', label: 'Gitee', enLabel: 'Gitee', hue: 'coral', category: 'china', defaultMetricLabel: 'Stars', defaultActionLabel: 'Star', defaultActiveActionLabel: 'Starred', simpleIcon: 'gitee' },
  { id: 'csdn', label: 'CSDN', enLabel: 'CSDN', hue: 'coral', category: 'china', defaultMetricLabel: '粉丝', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'csdn' },

  // Developer & Design Communities
  { id: 'github', label: 'GitHub', enLabel: 'GitHub', hue: 'periwinkle', category: 'dev', defaultMetricLabel: 'Followers', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', badgeShape: 'circle', simpleIcon: 'github' },
  { id: 'gitlab', label: 'GitLab', enLabel: 'GitLab', hue: 'peach', category: 'dev', defaultMetricLabel: 'Stars', defaultActionLabel: 'Star', defaultActiveActionLabel: 'Starred', simpleIcon: 'gitlab' },
  { id: 'dribbble', label: 'Dribbble', enLabel: 'Dribbble', hue: 'rose', category: 'dev', defaultMetricLabel: 'Followers', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', badgeShape: 'circle', simpleIcon: 'dribbble' },
  { id: 'behance', label: 'Behance', enLabel: 'Behance', hue: 'sky', category: 'dev', defaultMetricLabel: '欣赏数', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', simpleIcon: 'behance' },
  { id: 'figma', label: 'Figma 社区', enLabel: 'Figma', hue: 'peach', category: 'dev', defaultMetricLabel: '复用次数', defaultActionLabel: '关注作者', defaultActiveActionLabel: '已关注', simpleIcon: 'figma' },
  { id: 'framer', label: 'Framer', enLabel: 'Framer', hue: 'periwinkle', category: 'dev', defaultMetricLabel: '模板安装', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'framer' },
  { id: 'sketch', label: 'Sketch', enLabel: 'Sketch', hue: 'lemon', category: 'dev', defaultMetricLabel: '资源库', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'sketch' },
  { id: 'webflow', label: 'Webflow', enLabel: 'Webflow', hue: 'sky', category: 'dev', defaultMetricLabel: '克隆数', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', simpleIcon: 'webflow' },
  { id: 'artstation', label: 'ArtStation', enLabel: 'ArtStation', hue: 'sky', category: 'dev', defaultMetricLabel: 'Followers', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', simpleIcon: 'artstation' },
  { id: 'deviantart', label: 'DeviantArt', enLabel: 'DeviantArt', hue: 'mint', category: 'dev', defaultMetricLabel: 'Watchers', defaultActionLabel: 'Watch', defaultActiveActionLabel: 'Watching', simpleIcon: 'deviantart' },
  { id: 'unsplash', label: 'Unsplash', enLabel: 'Unsplash', hue: 'periwinkle', category: 'dev', defaultMetricLabel: '下载量', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', simpleIcon: 'unsplash' },
  { id: 'vsco', label: 'VSCO', enLabel: 'VSCO', hue: 'periwinkle', category: 'dev', defaultMetricLabel: '摄影作品', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', badgeShape: 'circle', simpleIcon: 'vsco' },
  { id: 'codepen', label: 'CodePen', enLabel: 'CodePen', hue: 'aqua', category: 'dev', defaultMetricLabel: 'Followers', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', fallbackIcon: CodepenLogoIcon, fallbackBg: '#1B1F27' },
  { id: 'devto', label: 'DEV', enLabel: 'dev.to', hue: 'periwinkle', category: 'dev', defaultMetricLabel: '读者', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', simpleIcon: 'devdotto' },
  { id: 'stackoverflow', label: 'Stack Overflow', enLabel: 'Stack Overflow', hue: 'peach', category: 'dev', defaultMetricLabel: '声望', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'stackoverflow' },
  { id: 'notion', label: 'Notion', enLabel: 'Notion', hue: 'lemon', category: 'dev', defaultMetricLabel: '公开页面', defaultActionLabel: '浏览', defaultActiveActionLabel: '已收藏', simpleIcon: 'notion' },
  { id: 'readcv', label: 'Read.cv', enLabel: 'Read.cv', hue: 'aqua', category: 'dev', defaultMetricLabel: '个人履历', defaultActionLabel: '查看履历', defaultActiveActionLabel: '已关注', fallbackIcon: ReadCvLogoIcon, fallbackBg: '#17625B' },
  { id: 'producthunt', label: 'Product Hunt', enLabel: 'Product Hunt', hue: 'coral', category: 'dev', defaultMetricLabel: 'Upvotes', defaultActionLabel: 'Upvote', defaultActiveActionLabel: 'Upvoted', badgeShape: 'circle', simpleIcon: 'producthunt' },
  { id: 'huggingface', label: 'Hugging Face', enLabel: 'Hugging Face', hue: 'lemon', category: 'dev', defaultMetricLabel: 'Likes', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', badgeShape: 'circle', simpleIcon: 'huggingface' },
  { id: 'linear', label: 'Linear', enLabel: 'Linear', hue: 'periwinkle', category: 'dev', defaultMetricLabel: '公开路线图', defaultActionLabel: '查看', defaultActiveActionLabel: '已关注', badgeShape: 'circle', simpleIcon: 'linear' },
  { id: 'ycombinator', label: 'Hacker News', enLabel: 'Y Combinator', hue: 'peach', category: 'dev', defaultMetricLabel: 'Karma', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'ycombinator' },

  // Video, Audio, Streaming & Gaming
  { id: 'youtube', label: 'YouTube', enLabel: 'YouTube', hue: 'coral', category: 'media', defaultMetricLabel: '订阅者', defaultActionLabel: '订阅', defaultActiveActionLabel: '已订阅', badgeShape: 'pill', simpleIcon: 'youtube' },
  { id: 'twitch', label: 'Twitch', enLabel: 'Twitch', hue: 'lilac', category: 'media', defaultMetricLabel: '追随者', defaultActionLabel: '追随', defaultActiveActionLabel: '已追随', simpleIcon: 'twitch' },
  { id: 'spotify', label: 'Spotify', enLabel: 'Spotify', hue: 'mint', category: 'media', defaultMetricLabel: '月听众', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', badgeShape: 'circle', simpleIcon: 'spotify' },
  { id: 'apple-music', label: 'Apple Music', enLabel: 'Apple Music', hue: 'rose', category: 'media', defaultMetricLabel: '歌单听众', defaultActionLabel: '收藏', defaultActiveActionLabel: '已收藏', simpleIcon: 'applemusic' },
  { id: 'apple-podcasts', label: 'Apple 播客', enLabel: 'Apple Podcasts', hue: 'lilac', category: 'media', defaultMetricLabel: '订阅听众', defaultActionLabel: '订阅', defaultActiveActionLabel: '已订阅', simpleIcon: 'applepodcasts' },
  { id: 'soundcloud', label: 'SoundCloud', enLabel: 'SoundCloud', hue: 'peach', category: 'media', defaultMetricLabel: '播放量', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', badgeShape: 'pill', simpleIcon: 'soundcloud' },
  { id: 'tidal', label: 'TIDAL', enLabel: 'TIDAL', hue: 'aqua', category: 'media', defaultMetricLabel: '歌单收藏', defaultActionLabel: '收藏', defaultActiveActionLabel: '已收藏', simpleIcon: 'tidal' },
  { id: 'lastfm', label: 'Last.fm', enLabel: 'Last.fm', hue: 'rose', category: 'media', defaultMetricLabel: 'Scrobbles', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', badgeShape: 'circle', simpleIcon: 'lastdotfm' },
  { id: 'bandcamp', label: 'Bandcamp', enLabel: 'Bandcamp', hue: 'sky', category: 'media', defaultMetricLabel: '乐迷', defaultActionLabel: '支持', defaultActiveActionLabel: '已支持', simpleIcon: 'bandcamp' },
  { id: 'vimeo', label: 'Vimeo', enLabel: 'Vimeo', hue: 'sky', category: 'media', defaultMetricLabel: '播放量', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', simpleIcon: 'vimeo' },
  { id: 'letterboxd', label: 'Letterboxd', enLabel: 'Letterboxd', hue: 'mint', category: 'media', defaultMetricLabel: '观影记录', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', badgeShape: 'circle', simpleIcon: 'letterboxd' },
  { id: 'steam', label: 'Steam', enLabel: 'Steam', hue: 'sky', category: 'media', defaultMetricLabel: '好友与评测', defaultActionLabel: '加好友', defaultActiveActionLabel: '已发送', badgeShape: 'circle', simpleIcon: 'steam' },

  // Publishing, Support & App Stores
  { id: 'medium', label: 'Medium', enLabel: 'Medium', hue: 'lemon', category: 'creator', defaultMetricLabel: '读者', defaultActionLabel: 'Follow', defaultActiveActionLabel: 'Following', badgeShape: 'circle', simpleIcon: 'medium' },
  { id: 'substack', label: 'Substack', enLabel: 'Substack', hue: 'peach', category: 'creator', defaultMetricLabel: '邮件订阅', defaultActionLabel: '订阅', defaultActiveActionLabel: '已订阅', simpleIcon: 'substack' },
  { id: 'patreon', label: 'Patreon', enLabel: 'Patreon', hue: 'coral', category: 'creator', defaultMetricLabel: '赞助会员', defaultActionLabel: '赞助', defaultActiveActionLabel: '已赞助', badgeShape: 'circle', simpleIcon: 'patreon' },
  { id: 'goodreads', label: 'Goodreads', enLabel: 'Goodreads', hue: 'peach', category: 'creator', defaultMetricLabel: '书友', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', simpleIcon: 'goodreads' },
  { id: 'coffee', label: 'Buy Me a Coffee', enLabel: 'Buy Me a Coffee', hue: 'lemon', category: 'creator', defaultMetricLabel: '支持者', defaultActionLabel: '支持', defaultActiveActionLabel: '已支持', badgeShape: 'circle', simpleIcon: 'buymeacoffee' },
  { id: 'kofi', label: 'Ko-fi', enLabel: 'Ko-fi', hue: 'coral', category: 'creator', defaultMetricLabel: '支持者', defaultActionLabel: '支持', defaultActiveActionLabel: '已支持', badgeShape: 'circle', simpleIcon: 'kofi' },
  { id: 'gumroad', label: 'Gumroad', enLabel: 'Gumroad', hue: 'rose', category: 'creator', defaultMetricLabel: '数字商品', defaultActionLabel: '购买', defaultActiveActionLabel: '已收藏', badgeShape: 'circle', simpleIcon: 'gumroad' },
  { id: 'newsletter', label: '周刊订阅', enLabel: 'Newsletter', hue: 'peach', category: 'creator', defaultMetricLabel: '订阅者', defaultActionLabel: '订阅', defaultActiveActionLabel: '已订阅', fallbackIcon: EnvelopeSimpleIcon, fallbackBg: HUE_PALETTES.peach[500] },
  { id: 'blog', label: '个人博客', enLabel: 'Blog', hue: 'aqua', category: 'creator', defaultMetricLabel: '文章', defaultActionLabel: '订阅', defaultActiveActionLabel: '已订阅', fallbackIcon: BookOpenIcon, fallbackBg: HUE_PALETTES.aqua[500] },
  { id: 'rss', label: 'RSS 订阅', enLabel: 'RSS', hue: 'peach', category: 'creator', defaultMetricLabel: '订阅源', defaultActionLabel: '订阅 RSS', defaultActiveActionLabel: '已复制', simpleIcon: 'rss' },
  { id: 'shop', label: '数字商店', enLabel: 'Shop', hue: 'rose', category: 'creator', defaultMetricLabel: '数字商品', defaultActionLabel: '逛逛', defaultActiveActionLabel: '已收藏', fallbackIcon: StorefrontIcon, fallbackBg: HUE_PALETTES.rose[500] },
  { id: 'appstore', label: 'App Store', enLabel: 'App Store', hue: 'sky', category: 'creator', defaultMetricLabel: 'iOS 应用', defaultActionLabel: '获取', defaultActiveActionLabel: '已获取', simpleIcon: 'appstore' },
  { id: 'googleplay', label: 'Google Play', enLabel: 'Google Play', hue: 'mint', category: 'creator', defaultMetricLabel: 'Android 应用', defaultActionLabel: '安装', defaultActiveActionLabel: '已安装', simpleIcon: 'googleplay' },
  { id: 'website', label: '个人官网', enLabel: 'Website', hue: 'periwinkle', category: 'creator', defaultMetricLabel: '访问主页', defaultActionLabel: '访问', defaultActiveActionLabel: '已访问', badgeShape: 'circle', fallbackIcon: GlobeIcon, fallbackBg: HUE_PALETTES.periwinkle[500] },
  { id: 'custom', label: '社交主页', enLabel: 'Social', hue: 'sky', category: 'creator', defaultMetricLabel: '粉丝', defaultActionLabel: '关注', defaultActiveActionLabel: '已关注', fallbackIcon: NewspaperIcon, fallbackBg: HUE_PALETTES.sky[500] },
]

/**
 * Unified catalog of 86 global & domestic social, creator, developer, design,
 * audio/video, and community platforms backed by official saved Simple Icons SVGs.
 */
export const SOCIAL_PLATFORMS: Record<SocialPlatformId, SocialPlatformMeta> = Object.fromEntries(
  RAW_PLATFORMS.map((spec) => [spec.id, definePlatform(spec)]),
) as Record<SocialPlatformId, SocialPlatformMeta>

export function getSocialPlatform(platform: SocialPlatformId = 'custom'): SocialPlatformMeta {
  return SOCIAL_PLATFORMS[platform] ?? SOCIAL_PLATFORMS.custom
}

export interface SocialPlatformBadgeProps {
  platform: SocialPlatformId
  size?: 'xs' | 'sm' | 'md' | 'lg'
  /** brand: official Simple Icons brand color background | soft: low-saturation pastel background | glass: frosted glass on dark cards */
  variant?: 'brand' | 'soft' | 'glass'
  /** Custom icon override */
  icon?: React.ReactNode
  className?: string
}

const BADGE_SIZE_MAP = {
  xs: { box: 'h-7 w-7', pill: 'h-7 w-8.5', icon: 14 },
  sm: { box: 'h-8 w-8', pill: 'h-8 w-10', icon: 16 },
  md: { box: 'h-10 w-10', pill: 'h-10 w-12', icon: 20 },
  lg: { box: 'h-12 w-12', pill: 'h-12 w-14', icon: 24 },
} as const

/**
 * Platform brand badge rendered with official saved Simple Icons SVGs & official brand colors.
 */
export function SocialPlatformBadge({
  platform,
  size = 'md',
  variant = 'brand',
  icon,
  className,
}: SocialPlatformBadgeProps) {
  const meta = getSocialPlatform(platform)
  const dims = BADGE_SIZE_MAP[size]
  const PlatformIcon = meta.Icon

  const radiusClass =
    meta.badgeShape === 'circle'
      ? 'rounded-full'
      : meta.badgeShape === 'pill'
        ? 'rounded-inner'
        : size === 'xs' || size === 'sm'
          ? 'rounded-icon'
          : 'rounded-control'

  const sizeClass = meta.badgeShape === 'pill' ? dims.pill : dims.box

  const style: React.CSSProperties =
    variant === 'glass'
      ? { backgroundColor: alpha(glazeVar('on-accent'), 16), color: glazeVar('on-accent') }
      : variant === 'soft'
        ? { backgroundColor: HUE_PALETTES[meta.hue][100], color: HUE_PALETTES[meta.hue][700] }
        : { backgroundColor: meta.brandBg, color: meta.brandFg }

  const glyph = icon ?? React.createElement(PlatformIcon, { size: dims.icon, weight: 'fill' })

  return React.createElement(
    'span',
    {
      'data-platform': meta.id,
      className: cn(
        'relative inline-flex shrink-0 items-center justify-center select-none',
        sizeClass,
        radiusClass,
        className,
      ),
      style,
    },
    glyph,
  )
}
