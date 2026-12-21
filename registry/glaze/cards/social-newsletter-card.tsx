import * as React from 'react'
import { cn } from 'cn'
import { ArrowRight, Check } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@/components/ui/avatar'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, SEMANTIC_TOKENS, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface SocialNewsletterCardProps extends CardTileProps {
  /** Platform preset (default newsletter; also substack / wechat-mp / medium / rss) */
  platform?: SocialPlatformId
  /** Newsletter or column title */
  title: string
  /** Short intro */
  description?: string
  /** Subscriber count text, e.g. 18.4K readers */
  subscribers: string
  /** Publishing frequency, e.g. Every Friday */
  cadence?: string
  /** Latest issue tag, e.g. Issue 42 */
  latestIssue?: string
  /** Subscriber avatars */
  readerAvatars?: { label: string; hue: Hue; src?: string }[]
  /** Input placeholder */
  placeholder?: string
  /** Button text */
  submitLabel?: string
  /** Called when an email is submitted */
  onSubscribe?: (email: string) => void
  /** Card tone */
  tone?: TileTone
}

const DEFAULT_READERS: { label: string; hue: Hue; src?: string }[] = [
  { label: '林', hue: 'periwinkle' },
  { label: '周', hue: 'rose' },
  { label: '陈', hue: 'mint' },
]

export function SocialNewsletterCard({
  platform = 'newsletter',
  title,
  description,
  subscribers,
  cadence = '每周更新',
  latestIssue = '第 42 期',
  readerAvatars = DEFAULT_READERS,
  placeholder = '邮箱地址',
  submitLabel = '订阅',
  onSubscribe,
  tone = 'sky',
  size = 'w',
  className,
  ...props
}: SocialNewsletterCardProps) {
  const [email, setEmail] = React.useState('')
  const [subscribed, setSubscribed] = React.useState(false)
  const theme = TILE_THEMES[tone]

  const inputBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.82)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) return
    setSubscribed(true)
    onSubscribe?.(trimmed)
    setEmail('')
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-4', className)} data-slot="social-newsletter-card" {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <SocialPlatformBadge platform={platform} size="md" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="truncate font-glaze-display text-[17px] leading-snug font-semibold">
                {title}
              </span>
              {latestIssue && (
                <span
                  className="hidden shrink-0 rounded-full px-2 py-0.5 text-[12px] font-semibold sm:inline-flex"
                  style={{ backgroundColor: inputBg, color: theme.ink }}
                >
                  {latestIssue}
                </span>
              )}
            </div>
            {description && (
              <div className="truncate text-[12px]" style={{ color: theme.soft }}>
                {description}
              </div>
            )}
          </div>
        </div>

        <div className="flex shrink-0 flex-col items-end gap-1 text-right">
          <div className="flex items-center gap-1.5">
            <AvatarGroup>
              {readerAvatars.slice(0, 3).map((m, idx) => (
                <Avatar key={idx} hue={m.hue} size="xs">
                  {m.src && <AvatarImage src={m.src} alt={m.label} />}
                  <AvatarFallback>{m.label}</AvatarFallback>
                </Avatar>
              ))}
              {readerAvatars.length > 3 && (
                <AvatarGroupCount size="xs" style={{ backgroundColor: inputBg, color: theme.ink }}>
                  +{readerAvatars.length - 3}
                </AvatarGroupCount>
              )}
            </AvatarGroup>
            <span className="font-glaze-mono text-[12px] font-semibold tabular-nums">
              {subscribers}
            </span>
          </div>
          <span className="text-[12px] font-medium" style={{ color: theme.soft }}>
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
          placeholder={subscribed ? '已订阅，请查收确认邮件' : placeholder}
          aria-label="订阅邮箱"
          className="h-11 min-w-0 flex-1 rounded-full border-0 px-4 text-[14px] font-medium outline-none glaze-focus"
          style={{
            backgroundColor: inputBg,
            color: theme.ink,
          }}
        />
        <button
          type="submit"
          className={`inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[14px] font-bold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor: subscribed
              ? theme.dark
                ? alpha(theme.ink, 20)
                : SEMANTIC_TOKENS.normal.pillBg
              : theme.ink,
            color: subscribed
              ? theme.dark
                ? theme.ink
                : SEMANTIC_TOKENS.normal.ink
              : theme.onInk,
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
