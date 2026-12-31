import * as React from 'react'
import { BackspaceIcon, LockKeyIcon, LockKeyOpenIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface KeypadCardProps extends CardTileProps<'t'> {
  /** Place the code opens */
  name: string
  /** Digits to enter */
  length?: number
  /** Checks a full code; resolve to true to open */
  onSubmit?: (code: string) => boolean | Promise<boolean>
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9']

/** Door keypad. Also takes digits and Backspace from the keyboard while focused. */
export function KeypadCard({
  name,
  length = 4,
  onSubmit,
  size = 't',
  tone = 'ink',
  className,
  ...props
}: KeypadCardProps) {
  const [code, setCode] = React.useState('')
  const [state, setState] = React.useState<'idle' | 'checking' | 'open' | 'wrong'>('idle')

  React.useEffect(() => {
    if (state !== 'open' && state !== 'wrong') return
    const timer = window.setTimeout(
      () => {
        setCode('')
        setState('idle')
      },
      state === 'open' ? 2600 : 700,
    )
    return () => window.clearTimeout(timer)
  }, [state])

  const press = async (digit: string) => {
    if (state !== 'idle') return
    const next = code + digit
    setCode(next)
    if (next.length < length) return
    setState('checking')
    const right = await (onSubmit?.(next) ?? true)
    setState(right ? 'open' : 'wrong')
  }

  const key =
    'flex aspect-square w-full max-w-16 cursor-pointer items-center justify-center rounded-full bg-(--tile-track) text-2xl font-medium outline-none transition-colors select-none hover:bg-(--tile-ink)/25 focus-visible:ring-2 focus-visible:ring-(--tile-ink) active:bg-(--tile-ink) active:text-(--tile-bg)'

  return (
    <Tile
      size={size}
      tone={state === 'open' ? 'mint' : tone}
      data-slot="keypad-card"
      className={cn('items-center gap-5 transition-colors duration-300', className)}
      onKeyDown={(event) => {
        if (/^\d$/.test(event.key)) press(event.key)
        else if (event.key === 'Backspace') setCode(code.slice(0, -1))
      }}
      {...props}
    >
      <div className="flex flex-col items-center gap-4">
        <span className="flex items-center gap-2 text-base font-semibold" aria-live="polite">
          {state === 'open' ? <LockKeyOpenIcon size={18} weight="fill" /> : <LockKeyIcon size={18} weight="fill" />}
          {state === 'open' ? '已开门' : state === 'wrong' ? '密码不对' : name}
        </span>
        <span
          dir="ltr"
          role="img"
          aria-label={`已输入 ${code.length} 位，共 ${length} 位`}
          className={cn('flex gap-3.5', state === 'wrong' && 'animate-[glaze-blink_0.3s_ease_2] text-glaze-coral-500')}
        >
          {Array.from({ length }, (_, i) => (
            <span key={i} className={cn('size-3 rounded-full bg-current transition-opacity', i >= code.length && 'opacity-25')} />
          ))}
        </span>
      </div>
      <div dir="ltr" className="grid w-full max-w-56 grid-cols-3 justify-items-center gap-3">
        {KEYS.map((digit) => (
          <button key={digit} type="button" className={key} onClick={() => press(digit)}>
            {digit}
          </button>
        ))}
        <span />
        <button type="button" className={key} onClick={() => press('0')}>
          0
        </button>
        <button type="button" aria-label="删除" className={cn(key, 'bg-transparent')} onClick={() => setCode(code.slice(0, -1))}>
          <BackspaceIcon size={24} />
        </button>
      </div>
    </Tile>
  )
}
