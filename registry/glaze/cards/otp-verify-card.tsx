import * as React from 'react'
import { cn } from 'cn'
import { ShieldCheckIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { ItemIcon } from '@/components/ui/item-icon'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface OtpVerifyCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Instruction under the heading */
  subtitle?: string
  /** Code accepted as correct, also shown on the card as a hint; any 6 digits pass when omitted */
  expectedCode?: string
  /** Color of the shield icon */
  iconHue?: Hue
  /** Card background */
  tone?: TileTone
  /** Called on submit with the entered code and whether it matched */
  onVerify?: (code: string, ok: boolean) => void
}

export function OtpVerifyCard({
  title = '两步验证',
  subtitle = '输入验证器中的 6 位验证码',
  expectedCode,
  iconHue = 'accent',
  tone = 'white',
  onVerify,
  size = 'w',
  className,
  ...props
}: OtpVerifyCardProps) {
  const theme = TILE_THEMES[tone]
  const [code, setCode] = React.useState('')
  const [state, setState] = React.useState<'idle' | 'verified' | 'error'>('idle')

  const handleSubmit = () => {
    const ok = code.length === 6 && (!expectedCode || code === expectedCode)
    setState(ok ? 'verified' : 'error')
    onVerify?.(code, ok)
  }

  const small = size === 's'

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="otp-verify-card" {...props}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <ItemIcon hue={iconHue} size="sm">
            <ShieldCheckIcon weight="fill" />
          </ItemIcon>
          <div className="flex min-w-0 flex-col">
            <span className="font-glaze-display text-base font-semibold">{title}</span>
            <span className="text-xs" style={{ color: theme.soft }}>
              {subtitle}
            </span>
          </div>
        </div>
        {small ? null : state === 'verified' ? (
          <StatusPill status="normal" size="sm">验证通过</StatusPill>
        ) : state === 'error' ? (
          <StatusPill status="error" size="sm">验证码错误</StatusPill>
        ) : expectedCode ? (
          <StatusPill status="info" size="sm">{`示例 ${expectedCode}`}</StatusPill>
        ) : null}
      </div>

      <div className={cn('flex gap-3', small ? 'flex-col' : 'flex-wrap items-center justify-between')}>
        <OTPField
          className={small ? 'gap-1.5' : undefined}
          length={6}
          value={code}
          onValueChange={(next) => {
            setCode(next)
            if (state !== 'idle') setState('idle')
          }}
        >
          <OTPFieldInput className={small ? 'h-10' : undefined} />
          <OTPFieldInput className={small ? 'h-10' : undefined} />
          <OTPFieldInput className={small ? 'h-10' : undefined} />
          <OTPFieldSeparator />
          <OTPFieldInput className={small ? 'h-10' : undefined} />
          <OTPFieldInput className={small ? 'h-10' : undefined} />
          <OTPFieldInput className={small ? 'h-10' : undefined} />
        </OTPField>
        <Button
          variant="primary"
          size="sm"
          disabled={code.length < 6}
          onClick={handleSubmit}
        >
          {small && state !== 'idle' ? (state === 'verified' ? '验证通过' : '验证码错误') : '验证'}
        </Button>
      </div>
    </Tile>
  )
}
