import * as React from 'react'
import { cn } from 'cn'
import { ArrowRightIcon, CheckIcon } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@/components/ui/avatar'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, SEMANTIC_TOKENS, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface SocialNewsletterCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Platform preset (default newsletter; also substack / wechat-mp / medium / rss) */
  platform?: SocialPlatformId
  /** Newsletter or column title */
  title: string
  /** Short intro */
  description?: string
  /** Subscriber count text, e.g. 18.4K readers */
  subscribers: string
  /** Publishing frequency, e.g. Every Friday; omit to hide it */
  cadence?: string
  /** Latest issue tag, e.g. Issue 42; omit to hide it; not shown in `s` */
  latestIssue?: string
  /** Subscriber avatars; omit to hide them; not shown in `s` */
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

export function SocialNewsletterCard({
  platform = 'newsletter',
  title,
  description,
  subscribers,
  cadence,
  latestIssue,
  readerAvatars = [],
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

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault()
    const trimmed = email.trim()
    if (!trimmed) return
    setSubscribed(true)
    onSubscribe?.(trimmed)
    setEmail('')
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between', size === 's' ? 'gap-3' : 'gap-4', className)} data-slot="social-newsletter-card" {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <SocialPlatformBadge platform={platform} size="md" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className={cn('font-glaze-display text-base leading-snug font-semibold', size === 's' ? 'line-clamp-2' : 'truncate')}>
                {title}
              </span>
              {latestIssue && size !== 's' && (
                <span
                  className="hidden shrink-0 rounded-full px-2 py-0.5 text-xs font-medium sm:inline-flex"
                  style={{ backgroundColor: inputBg, color: theme.ink }}
                >
                  {latestIssue}
                </span>
              )}
            </div>
            {description && (
              <div className="truncate text-sm" style={{ color: theme.soft }}>
                {description}
              </div>
            )}
          </div>
        </div>

        {size !== 's' && (
          <div className="flex shrink-0 flex-col items-end gap-1 text-end">
            <div className="flex items-center gap-1.5">
              {readerAvatars.length > 0 && (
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
              )}
              <span className="text-xs font-medium tabular-nums">
                {subscribers}
              </span>
            </div>
            {cadence && (
              <span className="text-xs font-medium" style={{ color: theme.soft }}>
                {cadence}
              </span>
            )}
          </div>
        )}
      </div>

      {size === 's' && (
        <span className="truncate text-xs font-medium tabular-nums" style={{ color: theme.soft }}>
          {cadence ? `${subscribers} · ${cadence}` : subscribers}
        </span>
      )}

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            if (subscribed) setSubscribed(false)
          }}
          placeholder={subscribed ? (size === 's' ? '请查收邮件' : '已订阅，请查收确认邮件') : placeholder}
          aria-label="订阅邮箱"
          className="h-11 min-w-0 flex-1 rounded-full border-0 px-4 text-sm font-medium outline-none glaze-focus"
          style={{
            backgroundColor: inputBg,
            color: theme.ink,
          }}
        />
        <button
          type="submit"
          className={`inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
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
              <CheckIcon size={14} weight="bold" />
              <span>已订阅</span>
            </>
          ) : (
            <>
              <span>{submitLabel}</span>
              {size !== 's' && <ArrowRightIcon className="rtl:-scale-x-100" size={14} weight="bold" />}
            </>
          )}
        </button>
      </form>
    </Tile>
  )
}
