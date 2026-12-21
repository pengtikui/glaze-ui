import * as React from 'react'
import { cn } from 'cn'
import type { Hue } from '@/lib/tokens'

export type GlazeIconTone = 'back' | 'body' | 'deep' | 'paper' | 'glint'

/**
 * One layer: [tone, path, options]. Options: w stroke width (stroke layer), e even-odd fill, s glaze gradient overlay,
 * k knocks out the gap around the badge (1 uses knock, 2 uses the wider knockWide)
 */
export type GlazeIconLayer =
  | [GlazeIconTone, string]
  | [GlazeIconTone, string, { w?: number; e?: 1; s?: 1; k?: 1 | 2 }]

type MoveKey = 'x' | 'y' | 'r' | 's' | 'sx' | 'sy' | 'a' | 'w'

/**
 * Hover motion of one part. x, y translate, r rotate (degrees), s, sx, sy scale, a opacity, w drawn stroke ratio;
 * each key is a hold value or a list of keyframes. o is the rotation and scale origin, rest is the resting pose.
 */
export type GlazeIconMove = Partial<Record<MoveKey, number | readonly number[]>> & {
  o?: readonly [number, number]
  rest?: Partial<Record<MoveKey, number>>
}

export interface GlazeIconMotion {
  /** Layer index (several layers moving together: '0,2', the whole icon: 'all', parts that only appear in the motion: 'e0') → motion */
  moves: Record<string, GlazeIconMove>
  /** Total hover motion duration, 480ms by default plus 110ms per extra keyframe */
  ms?: number
  /** Parts that only appear in the motion; at is the layer index to insert before */
  extra?: { at: number; layer: GlazeIconLayer }[]
}

export interface GlazeIconData {
  name: string
  /** Default color (the color of the icon's category) */
  hue: Hue
  layers: GlazeIconLayer[]
  /** Area knocked out around the badge */
  knock?: string
  /** Area knocked out for details, paper and glaze highlights; one ring wider than knock */
  knockWide?: string
  /** Hover motion */
  motion?: GlazeIconMotion
}

export type GlazeIconVariant = 'glaze' | 'flat' | 'mono'

/** Motion trigger: hover hovers the icon itself; parent hovers an outer element (e.g. backplate, button); none doesn't play */
export type GlazeIconTrigger = 'hover' | 'parent' | 'none'

export interface GlazeIconProps extends Omit<React.ComponentProps<'svg'>, 'color'> {
  /** One of the 9 hues; defaults to the color of the icon's category */
  hue?: Hue
  /** Side length, 24 by default; 16 and below switch to flat fill automatically */
  size?: number | string
  /**
   * `glaze` glazed (default); `flat` keeps the tones without glaze;
   * `mono` single color, body uses the current text color, for solid backplates
   */
  variant?: GlazeIconVariant
  /** Accessible title; the icon is aria-hidden when omitted */
  title?: string
  /** Hover motion trigger, `hover` by default */
  trigger?: GlazeIconTrigger
  /** Controlled motion state: when passed, follows only this value and stops listening for hover */
  hover?: boolean
}

export type GlazeIconComponent = ((props: GlazeIconProps) => React.JSX.Element) & {
  icon: GlazeIconData
  displayName?: string
}

const STEPS = [50, 100, 300, 500, 700, 900] as const

/** Glaze gradient: lightens the top, darkens the bottom; coordinates are in canvas space, one light source for the whole icon */
function SheenGradient({ id }: { id: string }) {
  return (
    <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="2" x2="0" y2="22">
      <stop offset="0" style={{ stopColor: 'var(--gi-sheen-top)' }} />
      <stop offset="0.5" style={{ stopColor: 'var(--gi-sheen-top)', stopOpacity: 0 }} />
      <stop offset="0.6" style={{ stopColor: 'var(--gi-sheen-bottom)', stopOpacity: 0 }} />
      <stop offset="1" style={{ stopColor: 'var(--gi-sheen-bottom)' }} />
    </linearGradient>
  )
}

// ---------- Motion (same algorithm as glaze-icons/motion.mjs) ----------

const DURATION = 480
const STEP = 110
const BACK = 360
const REST: Record<MoveKey, number> = { x: 0, y: 0, r: 0, s: 1, sx: 1, sy: 1, a: 1, w: 1 }
const KEYS = Object.keys(REST) as MoveKey[]
type Pose = Partial<Record<MoveKey, number>>

function bezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1
  const bx = 3 * (x2 - x1) - cx
  const ax = 1 - cx - bx
  const cy = 3 * y1
  const by = 3 * (y2 - y1) - cy
  const ay = 1 - cy - by
  const sx = (t: number) => ((ax * t + bx) * t + cx) * t
  const sy = (t: number) => ((ay * t + by) * t + cy) * t
  const dx = (t: number) => (3 * ax * t + 2 * bx) * t + cx
  return (x: number) => {
    if (x <= 0) return 0
    if (x >= 1) return 1
    let t = x
    for (let i = 0; i < 8; i++) {
      const e = sx(t) - x
      if (Math.abs(e) < 1e-5) break
      const d = dx(t)
      if (Math.abs(d) < 1e-6) break
      t -= e / d
    }
    return sy(t)
  }
}
// Overshoots slightly and springs back on hover; returns directly on leave
const EASE = bezier(0.34, 1.56, 0.64, 1)
const EASE_BACK = bezier(0.33, 1, 0.68, 1)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const restOf = (p: GlazeIconMove): Record<MoveKey, number> => ({ ...REST, ...p.rest })

// Keyframes are evenly spaced in time; consecutive segments in the same direction join into one, easing only where it turns or stops
function track(from: number, v: number | readonly number[], q: number, ease: (t: number) => number) {
  const pts = [from, ...(typeof v === 'number' ? [v] : v)]
  const m = pts.length - 1
  if (m === 1) return from + (pts[1] - from) * ease(q)
  const k = Math.min(m - 1e-9, Math.max(0, q * m))
  const way = (j: number) => Math.sign(pts[j + 1] - pts[j])
  let a = Math.floor(k)
  let b = a + 1
  const d = way(a)
  if (d) {
    while (a > 0 && way(a - 1) === d) a--
    while (b < m && way(b) === d) b++
  }
  const t = (k - a) / (b - a)
  return pts[a] + (pts[b] - pts[a]) * (b === m ? ease(t) : inOut(t))
}

function valuesAt(p: GlazeIconMove, q: number, from: Pose | null, on: boolean): Pose {
  const r = restOf(p)
  const o: Pose = {}
  for (const k of KEYS) {
    if (!(k in p) && !(p.rest && k in p.rest)) continue
    const held = p[k]
    const target = on && held !== undefined ? held : r[k]
    o[k] = track(from?.[k] ?? r[k], target, q, on ? EASE : EASE_BACK)
  }
  return o
}

const frames = (p: GlazeIconMove) =>
  Math.max(1, ...KEYS.map((k) => p[k]).map((v) => (v !== undefined && typeof v !== 'number' ? v.length : 1)))
const durationOf = (m: GlazeIconMotion) =>
  m.ms ?? DURATION + STEP * (Math.max(1, ...Object.values(m.moves).map(frames)) - 1)

const round = (v: number) => Math.round(v * 1000) / 1000
const unit = (v: number) => round(Math.min(1, Math.max(0, v)))

function attrsOf(p: GlazeIconMove, v: Pose) {
  const g = (k: MoveKey) => v[k] ?? REST[k]
  const [ox, oy] = p.o ?? [12, 12]
  const s = g('s')
  return {
    transform: `translate(${round(g('x') + ox)} ${round(g('y') + oy)}) rotate(${round(g('r'))}) scale(${round(s * g('sx'))} ${round(s * g('sy'))}) translate(${-ox} ${-oy})`,
    opacity: v.a !== undefined ? unit(v.a) : undefined,
    dash: v.w !== undefined ? unit(v.w) : undefined,
  }
}

const keysOf = (key: string) =>
  key
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

let reducedQuery: MediaQueryList | null = null
function reducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false
  reducedQuery ??= window.matchMedia('(prefers-reduced-motion: reduce)')
  return reducedQuery.matches
}

interface MotionController {
  hover(on: boolean): void
  destroy(): void
}

/** Plays the hover motion on the rendered svg: sets attributes directly without triggering a React re-render */
function playMotion(svg: SVGSVGElement, motion: GlazeIconMotion): MotionController {
  const els = Object.entries(motion.moves).map(([key, p]) => ({
    p,
    nodes: keysOf(key).flatMap((k) => [...svg.querySelectorAll<SVGGElement>(`[data-l="${k}"]`)]),
    cur: restOf(p) as Pose,
  }))
  const long = durationOf(motion)
  let on = false
  let frame = 0
  let stopped = false
  const paint = (el: (typeof els)[number]) => {
    const a = attrsOf(el.p, el.cur)
    for (const node of el.nodes) {
      node.setAttribute('transform', a.transform)
      if (a.opacity !== undefined) node.setAttribute('opacity', String(a.opacity))
      if (a.dash !== undefined) {
        // Hide strokes that haven't been drawn yet entirely, otherwise the round cap leaves a dot
        for (const path of node.querySelectorAll('path[pathLength]')) {
          path.setAttribute('stroke-dasharray', `${a.dash} 2`)
          path.setAttribute('stroke-opacity', a.dash < 0.01 ? '0' : '1')
        }
      }
    }
  }
  const run = () => {
    cancelAnimationFrame(frame)
    const from = els.map((el) => ({ ...el.cur }))
    if (reducedMotion()) {
      els.forEach((el, i) => {
        el.cur = { ...el.cur, ...valuesAt(el.p, 1, from[i], on) }
        paint(el)
      })
      return
    }
    const total = on ? long : BACK
    const t0 = performance.now()
    const tick = (t: number) => {
      if (stopped) return
      const q = Math.min(1, Math.max(0, (t - t0) / total))
      els.forEach((el, i) => {
        el.cur = { ...el.cur, ...valuesAt(el.p, q, from[i], on) }
        paint(el)
      })
      if (q < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }
  return {
    hover(next) {
      if (next === on || !els.length) return
      on = next
      run()
    },
    destroy() {
      stopped = true
      cancelAnimationFrame(frame)
    },
  }
}

/** Plays on mouse hover and keyboard focus; on touch, one tap plays it once and returns */
function bindTrigger(target: Element, ctl: MotionController) {
  let count = 0
  let focused = false
  const enter = (e: Event) => {
    if ((e as PointerEvent).pointerType !== 'mouse') return
    count++
    ctl.hover(true)
  }
  const leave = (e: Event) => {
    if ((e as PointerEvent).pointerType !== 'mouse') return
    count = Math.max(0, count - 1)
    if (!count) ctl.hover(false)
  }
  const focusIn = (e: Event) => {
    const el = e.target as Element | null
    if (focused || !el?.matches?.(':focus-visible')) return
    focused = true
    count++
    ctl.hover(true)
  }
  const focusOut = () => {
    if (!focused) return
    focused = false
    count = Math.max(0, count - 1)
    if (!count) ctl.hover(false)
  }
  const click = (e: Event) => {
    const type = (e as PointerEvent).pointerType
    if (!type || type === 'mouse') return
    ctl.hover(true)
    window.setTimeout(() => ctl.hover(false), DURATION + 240)
  }
  const handlers: [string, (e: Event) => void][] = [
    ['pointerenter', enter],
    ['pointerleave', leave],
    ['focusin', focusIn],
    ['focusout', focusOut],
    ['click', click],
  ]
  for (const [type, fn] of handlers) target.addEventListener(type, fn)
  return () => {
    for (const [type, fn] of handlers) target.removeEventListener(type, fn)
  }
}

/**
 * Renderer for Glaze glazed icons. Usually use the components exported from `@/components/icons/<name>` directly;
 * use `<GlazeIcon icon={data} />` only when you have raw icon data (e.g. icon library JSON).
 * On hover it plays a motion that expresses the icon's meaning; when the system "reduce motion" setting is on, it jumps straight to the hold pose.
 */
export function GlazeIcon({
  icon,
  hue,
  size = 24,
  variant = 'glaze',
  title,
  trigger = 'hover',
  hover,
  className,
  style,
  ...props
}: GlazeIconProps & { icon: GlazeIconData }) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const sheenId = `gi${uid}s`
  const knockId = `gi${uid}k`
  const knockWideId = `gi${uid}w`
  const color = hue ?? icon.hue
  const numeric = typeof size === 'number' ? size : Number.parseFloat(size)
  const textured = variant === 'glaze' && !(numeric <= 16)
  const motion = icon.motion
  const controlled = hover !== undefined
  const svgRef = React.useRef<SVGSVGElement>(null)
  const ctlRef = React.useRef<MotionController | null>(null)
  const hoverRef = React.useRef(hover)
  hoverRef.current = hover

  React.useEffect(() => {
    const svg = svgRef.current
    if (!svg || !motion) return
    const ctl = playMotion(svg, motion)
    ctlRef.current = ctl
    if (hoverRef.current) ctl.hover(true)
    const target = trigger === 'parent' ? svg.parentElement : trigger === 'hover' ? svg : null
    const unbind = !controlled && target ? bindTrigger(target, ctl) : undefined
    return () => {
      unbind?.()
      ctl.destroy()
      ctlRef.current = null
    }
  }, [motion, trigger, controlled, textured])

  React.useEffect(() => {
    if (hover !== undefined) ctlRef.current?.hover(hover)
  }, [hover])

  const vars: Record<string, string> = {}
  for (const step of STEPS) vars[`--gi-${step}`] = `var(--glaze-${color}-${step})`

  // Layers used by the motion: layer index → motion
  const moved = new Map<string, GlazeIconMove>()
  if (motion) for (const [key, p] of Object.entries(motion.moves)) for (const k of keysOf(key)) moved.set(k, p)
  // Resting pose: only parts with rest need initial attributes (e.g. parts that appear only on hover)
  const restAttrs = (p: GlazeIconMove) => {
    if (!p.rest) return {}
    const a = attrsOf(p, restOf(p))
    return { transform: a.transform, opacity: a.opacity }
  }

  // Draw order: the original layers plus parts that appear only in the motion
  const list: { key: string; layer: GlazeIconLayer }[] = icon.layers.map((layer, i) => ({
    key: String(i),
    layer,
  }))
  motion?.extra?.forEach(({ at, layer }, i) => {
    const pos = list.findIndex((l) => !l.key.startsWith('e') && Number(l.key) >= at)
    list.splice(pos < 0 ? list.length : pos, 0, { key: `e${i}`, layer })
  })

  const renderLayer = ({ key, layer: [tone, d, o] }: { key: string; layer: GlazeIconLayer }) => {
    if (tone === 'glint' && !textured) return null
    const mask = o?.k && icon.knock ? `url(#${o.k === 2 ? knockWideId : knockId})` : undefined
    const fillRule = o?.e ? 'evenodd' : undefined
    const p = moved.get(key)
    let shape: React.ReactNode
    if (o?.w) {
      const drawn = p && (p.w !== undefined || p.rest?.w !== undefined)
      const restDash = drawn ? attrsOf(p, restOf(p)).dash : undefined
      shape = (
        <path
          d={d}
          fill="none"
          stroke={`var(--gi-${tone})`}
          strokeWidth={o.w}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={drawn ? 1 : undefined}
          strokeDasharray={restDash !== undefined ? `${restDash} 2` : undefined}
          strokeOpacity={restDash !== undefined && restDash < 0.01 ? 0 : undefined}
        />
      )
    } else {
      shape = (
        <>
          <path d={d} fill={`var(--gi-${tone})`} fillRule={fillRule} />
          {textured && o?.s && <path d={d} fill={`url(#${sheenId})`} fillRule={fillRule} />}
        </>
      )
    }
    // Transforms wrap the inner group, the badge-gap mask wraps the outer one: the gap stays put while the part moves
    if (p) {
      shape = (
        <g data-l={key} {...restAttrs(p)}>
          {shape}
        </g>
      )
    }
    return (
      <g key={key} mask={mask}>
        {shape}
      </g>
    )
  }

  const body = list.map(renderLayer)
  const all = moved.get('all')

  return (
    <svg
      ref={svgRef}
      data-slot="glaze-icon"
      data-variant={variant}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={cn('glaze-icon', className)}
      style={{ ...vars, ...style } as React.CSSProperties}
      {...props}
    >
      {title && <title>{title}</title>}
      {(textured || icon.knock) && (
        <defs>
          {textured && <SheenGradient id={sheenId} />}
          {icon.knock && (
            <mask id={knockId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
              <rect width="24" height="24" fill="#fff" />
              <path d={icon.knock} fill="#000" />
            </mask>
          )}
          {icon.knock && (
            <mask id={knockWideId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
              <rect width="24" height="24" fill="#fff" />
              <path d={icon.knockWide ?? icon.knock} fill="#000" />
            </mask>
          )}
        </defs>
      )}
      {all ? (
        <g data-l="all" {...restAttrs(all)}>
          {body}
        </g>
      ) : (
        body
      )}
    </svg>
  )
}

/** Wraps icon data into a component: `export const BellIcon = createGlazeIcon({...})` */
export function createGlazeIcon(icon: GlazeIconData): GlazeIconComponent {
  const Component = ((props: GlazeIconProps) => <GlazeIcon icon={icon} {...props} />) as GlazeIconComponent
  Component.icon = icon
  Component.displayName = `GlazeIcon(${icon.name})`
  return Component
}
