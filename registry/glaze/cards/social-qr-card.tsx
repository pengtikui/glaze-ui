import { cn } from 'cn'
import { CopyButton } from '@/components/ui/copy-button'
import { QrCode } from '@/components/ui/qr-code'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, TILE_THEMES, type TileTone, glass } from '@/lib/tokens'

export interface SocialQrCardProps extends CardTileProps<'s' | 't'> {
  /** Social platform preset (e.g. wechat, wechat-mp, xiaohongshu, bilibili, telegram) */
  platform?: SocialPlatformId
  /** Title (defaults to the platform name + card) */
  title?: string
  /** Account, WeChat ID or short profile link */
  handle: string
  /** Extra info under the account (optional) */
  hint?: string
  /** Text or link in the QR code, such as a profile URL; the account by default */
  value?: string
  /** Image of an official QR code, for platforms that only accept their own */
  qrImageSrc?: string
  /** Called when the account is copied */
  onCopy?: (handle: string) => void
  /** Card tone */
  tone?: TileTone
}

export function SocialQrCard({
  platform = 'wechat',
  title,
  handle,
  hint,
  value = handle,
  qrImageSrc,
  onCopy,
  tone = 'mint',
  size = 's',
  className,
  ...props
}: SocialQrCardProps) {
  const theme = TILE_THEMES[tone]
  const preset = getSocialPlatform(platform)

  const btnBg = theme.dark
    ? alpha(theme.ink, 16)
    : theme.id === 'white'
      ? 'var(--glaze-n50)'
      : glass(0.72)

  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="social-qr-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <SocialPlatformBadge platform={platform} size="sm" />
          <span className="truncate text-sm font-semibold">
            {title ?? `${preset.label}名片`}
          </span>
        </div>

        <CopyButton
          value={handle}
          onCopied={onCopy}
          aria-label="复制账号"
          className="h-7 gap-1 px-2.5 text-xs"
          style={{ backgroundColor: btnBg, color: theme.ink }}
        />
      </div>

      <div className={cn('flex items-center gap-3.5', tall && 'flex-1 flex-col justify-evenly text-center')}>
        {qrImageSrc ? (
          <img
            src={qrImageSrc}
            alt={`${preset.label} QR`}
            className={cn('light shrink-0 rounded-inner bg-glaze-n0 object-contain', tall ? 'size-52 p-4' : 'size-22 p-2')}
          />
        ) : (
          <QrCode value={value} aria-label={`${preset.label} QR`} className={tall ? 'size-52 p-4' : 'size-22 p-2'} />
        )}

        <div className={cn('flex min-w-0 flex-col gap-1', tall ? 'w-full' : 'flex-1')}>
          <span className="truncate font-glaze-mono text-sm font-semibold" style={{ color: theme.ink }}>
            {handle}
          </span>
          {hint && (
            <span className="line-clamp-2 text-xs leading-snug" style={{ color: theme.soft }}>
              {hint}
            </span>
          )}
        </div>
      </div>
    </Tile>
  )
}
