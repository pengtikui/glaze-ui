import { ArrowUpRight, SealCheck } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface SocialLinksStackItem {
  id: string
  title: string
  subtitle?: string
  platform?: SocialPlatformId
  hue?: Hue
  badge?: string
  href?: string
}

export interface SocialLinksStackCardProps extends CardTileProps {
  /** Creator name */
  name: string
  /** Handle or one-line subtitle */
  handle: string
  /** Avatar image URL (optional) */
  avatarSrc?: string
  /** Avatar initials */
  initials: string
  /** Avatar color */
  avatarHue?: Hue
  /** Verified badge */
  verified?: boolean
  /** Featured links shown stacked (4–5 recommended) */
  links: SocialLinksStackItem[]
  /** Social icon platforms at the bottom (65 platform presets available) */
  socialBar?: SocialPlatformId[]
  /** Called when a link is clicked */
  onLinkClick?: (item: SocialLinksStackItem) => void
  /** Called when a social icon at the bottom is clicked */
  onSocialClick?: (platform: SocialPlatformId) => void
  /** Card tone */
  tone?: TileTone
}

export function SocialLinksStackCard({
  name,
  handle,
  avatarSrc,
  initials,
  avatarHue = 'periwinkle',
  verified = true,
  links,
  socialBar = ['x', 'github', 'bilibili', 'xiaohongshu', 'wechat'],
  onLinkClick,
  onSocialClick,
  tone = 'white',
  size = 't',
  className,
  ...props
}: SocialLinksStackCardProps) {
  const theme = TILE_THEMES[tone]

  const itemBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  const badgeBg = theme.dark
    ? alpha(theme.ink, 16)
    : theme.id === 'white'
      ? 'var(--glaze-n0)'
      : glass(0.82)

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-4', className)} data-slot="social-links-stack-card" {...props}>
      <div className="flex flex-col items-center gap-2 text-center">
        <Avatar hue={avatarHue} size="lg"><AvatarImage src={avatarSrc} alt={name} /><AvatarFallback>{initials}</AvatarFallback></Avatar>
        <div className="flex max-w-full flex-col items-center gap-0.5">
          <div className="flex max-w-full items-center gap-1">
            <span className="truncate font-glaze-display text-[17px] font-semibold">{name}</span>
            {verified && (
              <SealCheck
                size={15}
                weight="fill"
                className="shrink-0"
                style={{ color: theme.dark ? theme.ink : HUE_PALETTES.sky[500] }}
              />
            )}
          </div>
          <span className="truncate font-glaze-mono text-[12px]" style={{ color: theme.soft }}>
            {handle}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-2">
        {links.slice(0, 5).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              onLinkClick?.(item)
              if (item.href) {
                window.open(item.href, '_blank', 'noopener,noreferrer')
              }
            }}
            className="group flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-full py-1.5 pr-3 pl-1.5 text-left transition-colors hover:brightness-[0.97] glaze-focus"
            style={{ backgroundColor: itemBg }}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <SocialPlatformBadge platform={item.platform ?? 'website'} size="xs" />
              <div className="min-w-0">
                <div className="truncate text-[14px] font-bold" style={{ color: theme.ink }}>
                  {item.title}
                </div>
                {item.subtitle && (
                  <div className="truncate text-[12px]" style={{ color: theme.soft }}>
                    {item.subtitle}
                  </div>
                )}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {item.badge && (
                <span
                  className="rounded-full px-2 py-0.5 font-glaze-mono text-[12px] font-semibold whitespace-nowrap"
                  style={{ backgroundColor: badgeBg, color: theme.ink }}
                >
                  {item.badge}
                </span>
              )}
              <ArrowUpRight
                size={14}
                weight="bold"
                className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: theme.soft }}
              />
            </div>
          </button>
        ))}
      </div>

      {socialBar.length > 0 && (
        <div className="flex items-center justify-center gap-2 pt-1">
          {socialBar.slice(0, 5).map((key) => {
            const preset = getSocialPlatform(key)
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSocialClick?.(key)}
                className="cursor-pointer border-0 bg-transparent p-0 transition-transform duration-150 hover:scale-108 glaze-focus rounded-full"
                title={preset.label}
                aria-label={preset.label}
              >
                <SocialPlatformBadge platform={key} size="xs" />
              </button>
            )
          })}
        </div>
      )}
    </Tile>
  )
}
