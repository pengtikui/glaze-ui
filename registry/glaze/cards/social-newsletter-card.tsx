import * as React from 'react'
import { ArrowRight, Check } from '@phosphor-icons/react'
import { AvatarGroup, type AvatarGroupItem } from '@/components/ui/avatar'
import { Tile } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { SEMANTIC_TOKENS, TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface SocialNewsletterCardProps {
  /** 平台预设（默认 newsletter，也支持 substack / wechat-mp / medium / rss） */
  platform?: SocialPlatformId
  /** 专栏 / 周刊标题 */
  title: string
  /** 简短介绍 */
  description: string
  /** 订阅人数展示，如 18.4K 读者 */
  subscribers: string
  /** 更新频率，如 每周五发送 */
  cadence?: string
  /** 最新一期标签，如 第 42 期 */
  latestIssue?: string
  /** 订阅读者头像组 */
  readerAvatars?: AvatarGroupItem[]
  /** 输入框占位提示 */
  placeholder?: string
  /** 按钮文案 */
  submitLabel?: string
  /** 提交邮箱回调 */
  onSubscribe?: (email: string) => void
  /** 卡片色调 */
  tone?: TileTone
}

const DEFAULT_READERS: AvatarGroupItem[] = [
  { label: '林', hue: 'periwinkle' },
  { label: '周', hue: 'rose' },
  { label: '陈', hue: 'mint' },
]

export function SocialNewsletterCard({
  platform = 'newsletter',
  title,
  description,
  subscribers,
  cadence = '每周精选',
  latestIssue = '最新第 42 期',
  readerAvatars = DEFAULT_READERS,
  placeholder = '输入你的邮箱地址...',
  submitLabel = '免费订阅',
  onSubscribe,
  tone = 'sky',
}: SocialNewsletterCardProps) {
  const [email, setEmail] = React.useState('')
  const [subscribed, setSubscribed] = React.useState(false)
  const theme = TILE_THEMES[tone]

  const inputBg = theme.dark
    ? 'rgba(255,255,255,0.14)'
    : theme.bg === '#FFFFFF'
      ? '#F6F7F9'
      : 'rgba(255,255,255,0.82)'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) return
    setSubscribed(true)
    onSubscribe?.(trimmed)
    setEmail('')
  }

  return (
    <Tile size="w" tone={tone} className="justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <SocialPlatformBadge platform={platform} size="md" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate font-glaze-display text-[18px] leading-snug font-extrabold">
                {title}
              </span>
              {latestIssue && (
                <span
                  className="hidden shrink-0 rounded-full px-2 py-0.5 text-[10.5px] font-bold sm:inline-flex"
                  style={{ backgroundColor: inputBg, color: theme.ink }}
                >
                  {latestIssue}
                </span>
              )}
            </div>
            <div className="truncate text-[12.5px]" style={{ color: theme.soft }}>
              {description}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1 text-right">
          <div className="flex items-center gap-1.5">
            <AvatarGroup
              items={readerAvatars}
              max={3}
              size="xs"
              ringColor={theme.bg}
              overflowBg={inputBg}
              overflowFg={theme.ink}
            />
            <span className="font-glaze-mono text-[12.5px] font-extrabold tabular-nums">
              {subscribers}
            </span>
          </div>
          <span className="text-[11px] font-medium" style={{ color: theme.soft }}>
            {cadence}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (subscribed) setSubscribed(false)
          }}
          placeholder={subscribed ? '已加入订阅清单，欢迎查收确认邮件' : placeholder}
          aria-label="订阅邮箱"
          className="h-11 min-w-0 flex-1 rounded-full border-0 px-4 text-[13px] font-medium outline-none glaze-focus"
          style={{
            backgroundColor: inputBg,
            color: theme.ink,
          }}
        />
        <button
          type="submit"
          className={`inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13px] font-bold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor: subscribed
              ? theme.dark
                ? 'rgba(255,255,255,0.2)'
                : SEMANTIC_TOKENS.normal.pillBg
              : theme.dark
                ? '#FFFFFF'
                : theme.ink,
            color: subscribed
              ? theme.dark
                ? '#FFFFFF'
                : SEMANTIC_TOKENS.normal.ink
              : theme.dark
                ? '#1B1F27'
                : '#FFFFFF',
          }}
        >
          {subscribed ? (
            <>
              <Check size={14} weight="bold" />
              <span>已订阅</span>
            </>
          ) : (
            <>
              <span>{submitLabel}</span>
              <ArrowRight size={14} weight="bold" />
            </>
          )}
        </button>
      </form>
    </Tile>
  )
}
