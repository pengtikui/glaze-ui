import * as React from 'react'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button as BaseButton } from '@base-ui/react/button'
import { useDirection } from '@base-ui/react/direction-provider'
import { mergeProps } from '@base-ui/react/merge-props'
import { CaretDoubleRightIcon, CheckIcon, CircleNotchIcon, XIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  createChangeEventDetails,
  useControllableState,
  useMergedRefs,
  type ChangeEventDetails,
} from '@/lib/controllable'

export type SwipeToConfirmStatus = 'idle' | 'pending' | 'confirmed' | 'error'
export type SwipeToConfirmVariant = 'primary' | 'danger' | 'secondary'
export type SwipeToConfirmSize = 'md' | 'lg'

/** `none` when the status goes back to idle by itself */
export type SwipeToConfirmChangeEventDetails = ChangeEventDetails<'drag' | 'item-press' | 'keyboard' | 'none'>

export interface SwipeToConfirmProps extends React.ComponentProps<'div'> {
  /** Runs when the thumb reaches the end. Return a promise to stay pending until it settles; a rejection shows the error state */
  onConfirm?: () => void | Promise<unknown>
  /** Status (controlled) */
  status?: SwipeToConfirmStatus
  /** Initial status (uncontrolled) */
  defaultStatus?: SwipeToConfirmStatus
  /** Called when the status changes */
  onStatusChange?: (status: SwipeToConfirmStatus, eventDetails: SwipeToConfirmChangeEventDetails) => void
  /** Share of the track (0.5 to 1) the thumb must pass before letting go confirms */
  threshold?: number
  /** Milliseconds from confirmed back to idle, for actions that can repeat */
  resetAfter?: number
  /** Color of the track and the fill */
  variant?: SwipeToConfirmVariant
  /** Height: md 48px, lg 56px */
  size?: SwipeToConfirmSize
  /** Stops the thumb from being dragged or pressed */
  disabled?: boolean
}

const TRACK_VARIANT: Record<SwipeToConfirmVariant, string> = {
  primary: 'bg-glaze-n50 text-glaze-n700',
  danger: 'bg-glaze-coral-100 text-glaze-coral-700',
  secondary: 'bg-glaze-accent-100 text-glaze-accent-900',
}

const FILL_VARIANT: Record<SwipeToConfirmVariant, string> = {
  primary: 'bg-glaze-inverse text-glaze-on-inverse',
  danger: 'bg-glaze-coral-700 text-glaze-on-inverse',
  secondary: 'bg-glaze-accent-700 text-glaze-on-inverse',
}

const THUMB_ICON_VARIANT: Record<SwipeToConfirmVariant, string> = {
  primary: 'text-glaze-n900',
  danger: 'text-glaze-coral-700',
  secondary: 'text-glaze-accent-700',
}

const TRACK_SIZE: Record<SwipeToConfirmSize, string> = {
  md: 'h-12 text-sm [--swipe-thumb:2.5rem]',
  lg: 'h-14 text-base [--swipe-thumb:3rem]',
}

/** Gap between the thumb and the track edge (px); matches `left-1` and `top-1` */
const INSET = 4

interface SwipeToConfirmContextValue {
  status: SwipeToConfirmStatus
  variant: SwipeToConfirmVariant
  disabled: boolean
  /** Waiting for a result, or done */
  locked: boolean
  dragging: boolean
  rtl: boolean
  labelId: string
  thumbRef: React.RefObject<HTMLElement | null>
  /** Where the thumb rests at the start edge, moves with the pointer, or stays at the end edge */
  position: number | 'end'
  startDrag: (clientX: number) => void
  drag: (clientX: number) => void
  endDrag: (event: React.PointerEvent, cancelled: boolean) => void
  confirm: (event: React.MouseEvent) => void
}

const SwipeToConfirmContext = React.createContext<SwipeToConfirmContextValue | null>(null)

function useSwipeToConfirm() {
  const context = React.useContext(SwipeToConfirmContext)
  if (!context) throw new Error('SwipeToConfirm parts must be used inside <SwipeToConfirm>.')
  return context
}

/**
 * Slide the thumb to the end to confirm something that is hard to undo.
 * Enter or Space on the thumb confirms too, so it works without dragging.
 */
export function SwipeToConfirm({
  onConfirm,
  status: statusProp,
  defaultStatus = 'idle',
  onStatusChange,
  threshold = 0.9,
  resetAfter,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className,
  children,
  ref,
  ...props
}: SwipeToConfirmProps) {
  const [status, setStatus] = useControllableState(statusProp, defaultStatus, onStatusChange)

  const trackRef = React.useRef<HTMLDivElement>(null)
  const mergedRef = useMergedRefs(trackRef, ref)
  const thumbRef = React.useRef<HTMLElement>(null)
  const labelId = React.useId()
  const rtl = useDirection() === 'rtl'
  const [reviewing, setReviewing] = React.useState(false)
  const movedRef = React.useRef(false)
  const [dragging, setDragging] = React.useState(false)
  // Distance from the start edge while dragging; at rest the status decides where the thumb is
  const [offset, setOffset] = React.useState(0)
  const gestureRef = React.useRef<{ startX: number; travel: number } | null>(null)
  const runRef = React.useRef(0)

  const finished = status === 'pending' || status === 'confirmed'
  const locked = disabled || finished

  React.useEffect(() => {
    if (locked) setReviewing(false)
  }, [locked])

  // A pending result must not land after unmount
  React.useEffect(
    () => () => {
      runRef.current += 1
    },
    [],
  )

  React.useEffect(() => {
    if (status !== 'confirmed' || resetAfter === undefined) return
    const timer = window.setTimeout(
      () => setStatus('idle', createChangeEventDetails('none')),
      resetAfter,
    )
    return () => window.clearTimeout(timer)
  }, [status, resetAfter, setStatus])

  async function confirm(reason: 'drag' | 'item-press' | 'keyboard', event: React.SyntheticEvent) {
    if (locked) return
    const update = (next: SwipeToConfirmStatus) => setStatus(next, createChangeEventDetails(reason, event))
    const run = ++runRef.current
    try {
      const result = onConfirm?.()
      if (result instanceof Promise) {
        update('pending')
        await result
      }
      if (runRef.current === run) update('confirmed')
    } catch {
      if (runRef.current === run) update('error')
    }
  }

  const context: SwipeToConfirmContextValue = {
    status,
    variant,
    disabled,
    locked,
    dragging,
    rtl,
    labelId,
    thumbRef,
    position: finished ? 'end' : offset,
    startDrag(clientX) {
      if (locked) return
      movedRef.current = false
      const track = trackRef.current?.offsetWidth ?? 0
      const thumb = thumbRef.current?.offsetWidth ?? 0
      gestureRef.current = { startX: clientX, travel: Math.max(track - thumb - INSET * 2, 0) }
      setDragging(true)
    },
    drag(clientX) {
      const gesture = gestureRef.current
      if (!gesture) return
      const moved = (clientX - gesture.startX) * (rtl ? -1 : 1)
      if (Math.abs(moved) > 5) movedRef.current = true
      setOffset(Math.min(Math.max(moved, 0), gesture.travel))
    },
    endDrag(event, cancelled) {
      const gesture = gestureRef.current
      if (!gesture) return
      gestureRef.current = null
      setDragging(false)
      setOffset(0)
      const distance = (event.clientX - gesture.startX) * (rtl ? -1 : 1)
      if (cancelled || Math.abs(distance) > 5) movedRef.current = true
      if (!cancelled && gesture.travel > 0 && distance >= gesture.travel * threshold) {
        movedRef.current = true
        navigator.vibrate?.(10)
        void confirm('drag', event)
      }
    },
    confirm(event) {
      if (locked) return
      if (event.detail === 0) void confirm('keyboard', event)
      else if (!movedRef.current) setReviewing(true)
    },
  }

  return (
    <SwipeToConfirmContext.Provider value={context}>
      <div
        ref={mergedRef}
        data-slot="swipe-to-confirm"
        data-status={status}
        data-variant={variant}
        data-dragging={dragging ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        className={cn(
          'relative w-full min-w-0 rounded-full font-medium select-none data-disabled:opacity-45',
          TRACK_SIZE[size],
          TRACK_VARIANT[variant],
          className,
        )}
        {...props}
      >
        {children ?? (
          <>
            <SwipeToConfirmLabel />
            <SwipeToConfirmThumb />
          </>
        )}
      </div>
      <AlertDialog open={reviewing && !locked} onOpenChange={setReviewing}>
        <AlertDialogContent finalFocus={thumbRef}>
          <AlertDialogTitle>确认操作</AlertDialogTitle>
          <AlertDialogDescription className="mt-2">
            {trackRef.current?.ownerDocument.getElementById(labelId)?.textContent}
          </AlertDialogDescription>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction onClick={(event) => void confirm('item-press', event)}>确认</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </SwipeToConfirmContext.Provider>
  )
}

/** Content for the resting state, or a function for every state. `undefined` keeps the default. */
type StatusContent = React.ReactNode | ((status: SwipeToConfirmStatus) => React.ReactNode)

function getContent(
  content: StatusContent,
  status: SwipeToConfirmStatus,
  defaults: Record<SwipeToConfirmStatus, React.ReactNode>,
) {
  const own = typeof content === 'function' ? content(status) : status === 'idle' ? content : undefined
  return own === undefined ? defaults[status] : own
}

const getEasing = (dragging: boolean) =>
  dragging
    ? 'none'
    : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1), clip-path 220ms cubic-bezier(0.22, 1, 0.36, 1)'

const LABELS: Record<SwipeToConfirmStatus, string> = {
  idle: '滑动确认',
  pending: '处理中…',
  confirmed: '已确认',
  error: '没有成功，请重试',
}

export interface SwipeToConfirmLabelProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Text at rest, or a function that gets the status and returns the text; `undefined` keeps the default */
  children?: StatusContent
}

/** Text on the track. Changes color as the thumb passes over it. */
export function SwipeToConfirmLabel({ className, children, ...props }: SwipeToConfirmLabelProps) {
  const { status, variant, dragging, rtl, labelId, position } = useSwipeToConfirm()
  const label = getContent(children, status, LABELS)

  // What the fill still leaves uncovered, measured from the end edge
  const uncovered =
    position === 'end'
      ? '0%'
      : dragging
        ? `calc(100% - ${position}px - var(--swipe-thumb) - 0.5rem)`
        : '100%'
  const layer =
    'absolute inset-0 flex items-center justify-center rounded-full px-[calc(var(--swipe-thumb)+0.75rem)]'

  return (
    <div data-slot="swipe-to-confirm-label" className={cn('absolute inset-0', className)} {...props}>
      <span id={labelId} className={layer}>
        <span className="truncate">{label}</span>
      </span>
      {/* The same label again in the fill's text color, revealed as the thumb passes over it */}
      <span
        data-slot="swipe-to-confirm-fill"
        aria-hidden="true"
        className={cn(layer, 'pointer-events-none motion-reduce:transition-none!', FILL_VARIANT[variant])}
        style={{
          clipPath: rtl
            ? `inset(0 0 0 ${uncovered} round 9999px)`
            : `inset(0 ${uncovered} 0 0 round 9999px)`,
          transition: getEasing(dragging),
        }}
      >
        <span className="truncate">{label}</span>
      </span>
      <span role="status" className="sr-only">
        {status === 'idle' ? null : label}
      </span>
    </div>
  )
}

const ICONS: Record<SwipeToConfirmStatus, React.ReactNode> = {
  idle: <CaretDoubleRightIcon size={18} weight="bold" className="rtl:-scale-x-100" />,
  pending: <CircleNotchIcon size={18} weight="bold" className="animate-spin" />,
  confirmed: <CheckIcon size={18} weight="bold" />,
  error: <XIcon size={18} weight="bold" />,
}

export interface SwipeToConfirmThumbProps
  extends Omit<React.ComponentProps<typeof BaseButton>, 'children'> {
  /** Icon at rest, or a function that gets the status and returns the icon; `undefined` keeps the default */
  children?: StatusContent
}

/** Round button to drag, or to press with Enter or Space. */
export function SwipeToConfirmThumb({ className, children, ref, ...props }: SwipeToConfirmThumbProps) {
  const { status, variant, disabled, locked, dragging, rtl, labelId, thumbRef, position, ...swipe } =
    useSwipeToConfirm()
  const mergedRef = useMergedRefs(thumbRef, ref)

  return (
    <div
      className="pointer-events-none absolute inset-x-1 top-1 motion-reduce:transition-none!"
      style={{
        transform:
          position === 'end'
            ? `translateX(${rtl ? '-' : ''}calc(100% - var(--swipe-thumb)))`
            : `translateX(${rtl ? -position : position}px)`,
        transition: getEasing(dragging),
      }}
    >
      <BaseButton
        ref={mergedRef}
        data-slot="swipe-to-confirm-thumb"
        disabled={locked}
        // Keeps focus on the thumb while the action runs
        focusableWhenDisabled={!disabled}
        aria-labelledby={labelId}
        aria-busy={status === 'pending' || undefined}
        className={cn(
          'pointer-events-auto flex size-(--swipe-thumb) cursor-grab touch-none items-center justify-center rounded-full bg-glaze-raised shadow-glaze-knob outline-none active:cursor-grabbing',
          'focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2 data-disabled:cursor-default',
          THUMB_ICON_VARIANT[variant],
          className,
        )}
        {...mergeProps<typeof BaseButton>(
          {
            onClick: swipe.confirm,
            onPointerDown(event) {
              if (locked || event.button !== 0) return
              event.currentTarget.setPointerCapture(event.pointerId)
              swipe.startDrag(event.clientX)
            },
            onPointerMove: (event) => swipe.drag(event.clientX),
            onPointerUp: (event) => swipe.endDrag(event, false),
            onPointerCancel: (event) => swipe.endDrag(event, true),
            onLostPointerCapture: (event) => swipe.endDrag(event, true),
          },
          props,
        )}
      >
        {getContent(children, dragging ? 'idle' : status, ICONS)}
      </BaseButton>
    </div>
  )
}
