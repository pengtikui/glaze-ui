import * as React from 'react'
import { cn } from 'cn'
import { EyeIcon, EyeSlashIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type TileTone, alpha, glass } from '@/lib/tokens'

export interface BankCardCardProps extends CardTileProps<'s' | 'w'> {
  /** Issuing bank name. */
  bank: string
  /** Cardholder name, not shown in `s` */
  holder: string
  /** Full card number (spaces optional); only the last group shows until revealed, and in `s` it is the only one shown */
  number: string
  /** Expiry in `MM/YY`, not shown in `s` */
  expiry: string
  /** Pre-formatted available balance, without currency sign. */
  balance: string
  /** Currency sign or code shown before the balance. */
  currency?: string
  /** Card network wordmark text (e.g. `UnionPay`, `VISA`). */
  network?: string
  /** Show the full number initially. */
  defaultRevealed?: boolean
  /** Fired when the eye toggle shows / hides the full number. */
  onRevealChange?: (revealed: boolean) => void
  /** Card background */
  tone?: TileTone
}

export function BankCardCard({
  bank,
  holder,
  number,
  expiry,
  balance,
  currency = '¥',
  network,
  defaultRevealed = false,
  onRevealChange,
  tone = 'ink',
  size = 'w',
  className,
  ...props
}: BankCardCardProps) {
  const theme = TILE_THEMES[tone]
  const [revealed, setRevealed] = React.useState(defaultRevealed)

  const groups = number.replace(/\s+/g, '').match(/.{1,4}/g) ?? []
  const small = size === 's'
  const display = (small ? ['••••', ...groups.slice(-1)] : groups)
    .map((g, i) => (small || revealed || i === groups.length - 1 ? g : '•'.repeat(g.length)))
    .join(' ')

  const pastel = !theme.dark && theme.id !== 'white'
  const chipLine = alpha(HUE_PALETTES.peach[900], 32)

  return (
    <Tile size={size} tone={tone} className={cn('gap-3', className)} data-slot="bank-card-card" {...props}>
      <span
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-14 h-60 w-60 rounded-full"
        style={{ backgroundColor: alpha(theme.accent, theme.dark ? 16 : 10) }}
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-28 -bottom-32 h-52 w-52 rounded-full"
        style={{ backgroundColor: alpha(theme.accent, theme.dark ? 10 : 7) }}
      />

      <div className="relative flex items-center justify-between gap-3">
        <span className="truncate font-glaze-display text-base font-semibold">{bank}</span>
        {network && (
          <span
            className="shrink-0 font-glaze-display text-sm font-semibold tracking-wide whitespace-nowrap italic"
            style={{ color: theme.soft }}
          >
            {network}
          </span>
        )}
      </div>

      <div className="relative flex items-center gap-3">
        <span
          aria-hidden
          className="relative h-7 w-9.5 shrink-0 overflow-hidden rounded-thumb"
          style={{
            backgroundImage: `linear-gradient(135deg, ${HUE_PALETTES.lemon[300]}, ${HUE_PALETTES.peach[300]})`,
          }}
        >
          <span
            className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2"
            style={{ backgroundColor: chipLine }}
          />
          <span className="absolute inset-y-0 left-1/3 w-px" style={{ backgroundColor: chipLine }} />
          <span
            className="absolute inset-y-0 right-1/3 w-px"
            style={{ backgroundColor: chipLine }}
          />
        </span>
        <span dir="ltr" className="min-w-0 flex-1 truncate font-glaze-mono text-xl font-semibold tracking-wide">
          {display}
        </span>
        {!small && (
          <Button
            size="icon"
            variant={theme.dark ? 'dark-surface' : 'secondary'}
            className={pastel ? 'h-8 w-8 hover:brightness-95' : 'h-8 w-8'}
            style={pastel ? { backgroundColor: glass(0.7), color: theme.ink } : undefined}
            aria-label={revealed ? '隐藏卡号' : '显示完整卡号'}
            aria-pressed={revealed}
            onClick={() => {
              const next = !revealed
              setRevealed(next)
              onRevealChange?.(next)
            }}
          >
            {revealed ? <EyeSlashIcon size={16} weight="bold" /> : <EyeIcon size={16} weight="bold" />}
          </Button>
        )}
      </div>

      <div className="relative flex flex-wrap items-end justify-between gap-x-4 gap-y-2">
        {!small && (
          <div className="flex min-w-0 items-end gap-5">
            <div className="min-w-0">
              <div className="text-xs" style={{ color: theme.soft }}>
                持卡人
              </div>
              <div className="truncate text-sm font-semibold">{holder}</div>
            </div>
            <div className="shrink-0">
              <div className="text-xs" style={{ color: theme.soft }}>
                有效期
              </div>
              <div className="font-glaze-mono text-sm font-semibold">{expiry}</div>
            </div>
          </div>
        )}
        <div className={cn('min-w-0', !small && 'text-end')}>
          <div className="text-xs" style={{ color: theme.soft }}>
            可用余额
          </div>
          <div dir="ltr" className="inline-flex max-w-full items-baseline gap-1 align-top">
            <span className="shrink-0 text-sm font-semibold" style={{ color: theme.soft }}>
              {currency}
            </span>
            <span className="truncate font-glaze-display text-3xl leading-8 font-bold tracking-tight tabular-nums">
              {balance}
            </span>
          </div>
        </div>
      </div>
    </Tile>
  )
}
