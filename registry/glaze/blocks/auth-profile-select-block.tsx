import * as React from 'react'
import { ArrowLeftIcon, CircleNotchIcon, UserPlusIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { OTPField, OTPFieldInput } from '@/components/ui/otp-field'
import { Tile, type TileProps } from '@/components/ui/tile'
import { SCENES } from '@/lib/scenes'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface AuthProfileSelectBlockProps
  extends Omit<TileProps, 'title' | 'size' | 'tone' | 'render'> {
  /** Heading shown while no profile is picked */
  title?: string
  /** Profiles to choose from */
  profiles?: AuthProfile[]
  /** Fills the background */
  picture?: string
  /** Line below the PIN boxes, such as a hint */
  hint?: string
  /** Wrong tries allowed before the PIN is locked for 30 seconds */
  maxAttempts?: number
  /** Checks the PIN on your server; the sample accepts 1234 */
  onVerify?: (profileId: string, pin: string) => boolean | Promise<boolean>
  /** Called after the right PIN, or right away for a profile without one */
  onSignIn?: (profileId: string) => void
  /** Called when the guest button is pressed */
  onGuest?: () => void
}

export interface AuthProfile {
  /** Identifier passed to onVerify and onSignIn */
  id: string
  name: string
  /** Avatar color when there is no picture */
  hue: Hue
  /** Picture instead of the first letter */
  picture?: string
  /** Signs in without asking for a PIN */
  open?: boolean
}

const PIN_LENGTH = 4
const LOCK_SECONDS = 30

const DEFAULT_PROFILES: AuthProfile[] = [
  { id: 'ning', name: '阿宁', hue: 'peach', picture: SCENES.flowers },
  { id: 'zhou', name: '老周', hue: 'sky', picture: SCENES.lake },
  { id: 'tangyuan', name: '汤圆', hue: 'lemon', open: true },
  { id: 'grandma', name: '外婆', hue: 'rose' },
]

export function AuthProfileSelectBlock({
  title = '谁在用？',
  profiles = DEFAULT_PROFILES,
  picture = SCENES.night,
  hint = '示例密码 1234',
  maxAttempts = 3,
  onVerify = (_, pin) => pin === '1234',
  onSignIn,
  onGuest,
  className,
  ...props
}: AuthProfileSelectBlockProps) {
  const reducedMotion = useReducedMotion()
  const [profile, setProfile] = React.useState<AuthProfile | null>(null)
  const [pin, setPin] = React.useState('')
  const [state, setState] = React.useState<'idle' | 'checking' | 'wrong' | 'done'>('idle')
  const [attempts, setAttempts] = React.useState(0)
  const [lockLeft, setLockLeft] = React.useState(0)
  const [guest, setGuest] = React.useState(false)
  // Ignores the answer of a check that the user has already left
  const check = React.useRef(0)

  React.useEffect(() => {
    if (lockLeft === 0) return
    const timer = window.setTimeout(() => setLockLeft(lockLeft - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [lockLeft])

  const back = () => {
    check.current += 1
    setProfile(null)
    setGuest(false)
    setPin('')
    setState('idle')
  }

  const pick = (next: AuthProfile) => {
    if (next.id !== profile?.id) setAttempts(0)
    setProfile(next)
    setPin('')
    setState(next.open ? 'done' : 'idle')
    if (next.open) onSignIn?.(next.id)
  }

  const verify = async (value: string) => {
    if (!profile) return
    const id = ++check.current
    setState('checking')
    const ok = await onVerify(profile.id, value)
    if (id !== check.current) return
    if (ok) {
      setState('done')
      setAttempts(0)
      onSignIn?.(profile.id)
      return
    }
    const next = attempts + 1
    setState('wrong')
    setPin('')
    if (next >= maxAttempts) {
      setAttempts(0)
      setLockLeft(LOCK_SECONDS)
    } else {
      setAttempts(next)
    }
  }

  const done = state === 'done' || guest
  const message =
    lockLeft > 0
      ? `试错太多次，${lockLeft} 秒后再试`
      : state === 'wrong'
        ? `密码不对，还能试 ${maxAttempts - attempts} 次`
        : hint

  return (
    <Tile
      render={<section />}
      tone="ink"
      size="f"
      data-slot="auth-profile-select-block"
      className={cn('min-h-170 items-center justify-center p-6 sm:p-12', className)}
      {...props}
    >
      <img src={picture} alt="" className="absolute inset-0 size-full object-cover" />
      <span className={cn('absolute inset-0 transition-colors duration-300', profile || guest ? 'bg-glaze-ink/80' : 'bg-glaze-ink/55')} />

      {profile && !done && (
        <Button size="icon" variant="dark-surface" aria-label="返回" onClick={back} className="absolute top-6 start-6 z-10">
          <ArrowLeftIcon className="rtl:-scale-x-100" size={18} weight="bold" />
        </Button>
      )}

      <div className="relative flex w-full flex-col items-center gap-10">
        <h2 className="m-0 text-center font-glaze-display text-4xl font-semibold tracking-tight sm:text-5xl" aria-live="polite">
          {guest ? '访客模式' : done ? `${profile?.name}，欢迎回来` : (profile?.name ?? title)}
        </h2>

        <div className="flex max-w-4xl flex-wrap items-start justify-center gap-x-8 gap-y-8 sm:gap-x-12">
          <AnimatePresence mode="popLayout" initial={false}>
            {!guest &&
              (profile ? [profile] : profiles).map((item) => (
                <motion.button
                  key={item.id}
                  type="button"
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? undefined : { opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  disabled={!!profile}
                  onClick={() => pick(item)}
                  className="group flex cursor-pointer flex-col items-center gap-4 border-0 bg-transparent p-0 text-glaze-n0 outline-none disabled:cursor-default"
                >
                  <span
                    className="flex size-28 items-center justify-center overflow-hidden rounded-full font-glaze-display text-5xl font-semibold ring-4 ring-transparent transition-shadow duration-200 group-enabled:group-hover:ring-glaze-n0 group-focus-visible:ring-glaze-n0 sm:size-40 sm:text-6xl"
                    style={{ backgroundColor: HUE_PALETTES[item.hue][100], color: HUE_PALETTES[item.hue][700] }}
                  >
                    {item.picture ? <img src={item.picture} alt="" className="size-full object-cover" /> : item.name.slice(0, 1)}
                  </span>
                  {!profile && <span className="text-xl font-medium">{item.name}</span>}
                </motion.button>
              ))}
          </AnimatePresence>
        </div>

        {done ? (
          <Button size="lg" variant="dark-surface" onClick={back}>
            换个账号
          </Button>
        ) : profile ? (
          <div className="flex flex-col items-center gap-5">
            <motion.div
              // A new key per wrong try plays the shake again
              key={`${attempts}-${lockLeft > 0}`}
              animate={state === 'wrong' && !reducedMotion ? { x: [0, -10, 10, -6, 6, 0] } : { x: 0 }}
              transition={{ duration: 0.36 }}
            >
              <OTPField
                mask
                length={PIN_LENGTH}
                value={pin}
                disabled={state === 'checking' || lockLeft > 0}
                aria-label={`${profile.name}的密码`}
                onValueChange={(next) => {
                  setPin(next)
                  if (state === 'wrong') setState('idle')
                  if (next.length === PIN_LENGTH) void verify(next)
                }}
                className="gap-3"
              >
                {Array.from({ length: PIN_LENGTH }, (_, index) => (
                  <OTPFieldInput
                    key={index}
                    autoFocus={index === 0}
                    aria-label={`第 ${index + 1} 位`}
                    className={cn(
                      'h-16 w-14 bg-glaze-n0/15 text-3xl text-glaze-n0 hover:bg-glaze-n0/25 focus:bg-glaze-n0/25 focus:ring-glaze-n0 data-filled:bg-glaze-n0 data-filled:text-glaze-n900',
                      state === 'wrong' && 'ring-2 ring-glaze-coral-500 ring-inset',
                    )}
                  />
                ))}
              </OTPField>
            </motion.div>
            <span role="status" className={cn('flex h-6 items-center gap-2 text-base', state === 'wrong' || lockLeft > 0 ? 'text-glaze-coral-300' : 'text-(--tile-soft)')}>
              {state === 'checking' ? <CircleNotchIcon size={18} weight="bold" className="animate-spin" aria-label="正在核对" /> : message}
            </span>
          </div>
        ) : (
          <Button
            size="lg"
            variant="dark-surface"
            onClick={() => {
              setGuest(true)
              onGuest?.()
            }}
          >
            <UserPlusIcon size={18} weight="bold" />
            以访客身份进入
          </Button>
        )}
      </div>
    </Tile>
  )
}
