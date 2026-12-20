import * as React from 'react'
import { cn } from 'cn'
import type { Hue } from '@/lib/tokens'

export type GlazeIconTone = 'back' | 'body' | 'deep' | 'paper' | 'glint'

/**
 * 一层：[色调, 路径, 选项]。选项 w 线宽（描边层）、e 奇偶填充、s 叠釉面过渡、
 * k 在徽标空隙处挖空（1 用 knock，2 用更宽的 knockWide）
 */
export type GlazeIconLayer =
  | [GlazeIconTone, string]
  | [GlazeIconTone, string, { w?: number; e?: 1; s?: 1; k?: 1 | 2 }]

type MoveKey = 'x' | 'y' | 'r' | 's' | 'sx' | 'sy' | 'a' | 'w'

/**
 * 一个部件的悬停动作。x、y 平移，r 旋转（度），s、sx、sy 缩放，a 不透明度，w 描边画出的比例；
 * 每个键是停留值或一组关键帧。o 是旋转和缩放的中心，rest 是静止姿态。
 */
export type GlazeIconMove = Partial<Record<MoveKey, number | readonly number[]>> & {
  o?: readonly [number, number]
  rest?: Partial<Record<MoveKey, number>>
}

export interface GlazeIconMotion {
  /** 层号（几层一起动写 '0,2'，整个图标写 'all'，只在动效里出现的部件写 'e0'）→ 动作 */
  moves: Record<string, GlazeIconMove>
  /** 悬停动作的总时长，默认 480ms，每多一个关键帧加 110ms */
  ms?: number
  /** 只在动效里出现的部件；at 是插到第几层之前 */
  extra?: { at: number; layer: GlazeIconLayer }[]
}

export interface GlazeIconData {
  name: string
  /** 默认颜色（图标所属分类的颜色） */
  hue: Hue
  layers: GlazeIconLayer[]
  /** 徽标四周要挖掉的区域 */
  knock?: string
  /** 细节、纸面和釉光要挖掉的区域，比 knock 宽一圈 */
  knockWide?: string
  /** 悬停动效 */
  motion?: GlazeIconMotion
}

export type GlazeIconVariant = 'glaze' | 'flat' | 'mono'

/** 动效触发方式：hover 悬停图标本身；parent 悬停外面一层元素（例如底托、按钮）；none 不播放 */
export type GlazeIconTrigger = 'hover' | 'parent' | 'none'

export interface GlazeIconProps extends Omit<React.ComponentProps<'svg'>, 'color'> {
  /** 9 种颜色之一，默认用图标所属分类的颜色 */
  hue?: Hue
  /** 边长，默认 24；16 及以下自动改成平涂 */
  size?: number | string
  /**
   * `glaze` 釉面（默认）；`flat` 只保留色调不加釉面；
   * `mono` 单色，主体取当前文字颜色，用在实色底托上
   */
  variant?: GlazeIconVariant
  /** 无障碍标题；不传时图标 aria-hidden */
  title?: string
  /** 悬停动效的触发方式，默认 `hover` */
  trigger?: GlazeIconTrigger
  /** 受控的动效状态：传了以后只跟随这个值，不再监听悬停 */
  hover?: boolean
}

export type GlazeIconComponent = ((props: GlazeIconProps) => React.JSX.Element) & {
  icon: GlazeIconData
  displayName?: string
}

const STEPS = [50, 100, 300, 500, 700, 900] as const

/** 釉面过渡：顶部提亮、底部压暗，坐标按画布算，全图标共用一个光源 */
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

// ---------- 动效（与 glaze-icons/motion.mjs 的算法一致） ----------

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
// 悬停时略过头再回弹，移开时直接退回
const EASE = bezier(0.34, 1.56, 0.64, 1)
const EASE_BACK = bezier(0.33, 1, 0.68, 1)
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const restOf = (p: GlazeIconMove): Record<MoveKey, number> => ({ ...REST, ...p.rest })

// 关键帧按时间均分；同一方向的连续几段连成一段，只在掉头或停住的地方减速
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

/** 在渲染好的 svg 上播放悬停动作：直接改属性，不触发 React 重渲染 */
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
        // 还没画出的描边整条藏起来，否则圆头会留下一个点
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

/** 鼠标悬停、键盘聚焦时播放；触屏点一下播放一遍再退回 */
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
 * Glaze 釉面图标的渲染器。一般直接用 `@/components/icons/<名字>` 导出的组件，
 * 只有拿到图标数据（例如图标库的 JSON）时才用 `<GlazeIcon icon={data} />`。
 * 悬停时播放表现图标含义的动作；系统开启“减少动态效果”时直接切到停留姿态。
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

  // 动效用到的层：层号 → 动作
  const moved = new Map<string, GlazeIconMove>()
  if (motion) for (const [key, p] of Object.entries(motion.moves)) for (const k of keysOf(key)) moved.set(k, p)
  // 静止姿态：只有写了 rest 的部件需要初始属性（例如只在悬停时出现的部件）
  const restAttrs = (p: GlazeIconMove) => {
    if (!p.rest) return {}
    const a = attrsOf(p, restOf(p))
    return { transform: a.transform, opacity: a.opacity }
  }

  // 绘制顺序：原有的层，加上只在动效里出现的部件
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
    // 变换包在内层、徽标空隙的蒙版包在外层：部件移动时空隙留在原处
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

/** 把图标数据包成组件：`export const BellIcon = createGlazeIcon({...})` */
export function createGlazeIcon(icon: GlazeIconData): GlazeIconComponent {
  const Component = ((props: GlazeIconProps) => <GlazeIcon icon={icon} {...props} />) as GlazeIconComponent
  Component.icon = icon
  Component.displayName = `GlazeIcon(${icon.name})`
  return Component
}
