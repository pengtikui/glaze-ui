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

export interface GlazeIconData {
  name: string
  /** 默认颜色（图标所属分类的颜色） */
  hue: Hue
  layers: GlazeIconLayer[]
  /** 徽标四周要挖掉的区域 */
  knock?: string
  /** 细节、纸面和釉光要挖掉的区域，比 knock 宽一圈 */
  knockWide?: string
}

export type GlazeIconVariant = 'glaze' | 'flat' | 'mono'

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

/**
 * Glaze 釉面图标的渲染器。一般直接用 `@/components/icons/<名字>` 导出的组件，
 * 只有拿到图标数据（例如图标库的 JSON）时才用 `<GlazeIcon icon={data} />`。
 */
export function GlazeIcon({
  icon,
  hue,
  size = 24,
  variant = 'glaze',
  title,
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

  const vars: Record<string, string> = {}
  for (const step of STEPS) vars[`--gi-${step}`] = `var(--glaze-${color}-${step})`

  return (
    <svg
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
      {icon.layers.map(([tone, d, o], i) => {
        if (tone === 'glint' && !textured) return null
        const mask = o?.k && icon.knock ? `url(#${o.k === 2 ? knockWideId : knockId})` : undefined
        const fillRule = o?.e ? 'evenodd' : undefined
        if (o?.w) {
          return (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={`var(--gi-${tone})`}
              strokeWidth={o.w}
              strokeLinecap="round"
              strokeLinejoin="round"
              mask={mask}
            />
          )
        }
        return (
          <React.Fragment key={i}>
            <path d={d} fill={`var(--gi-${tone})`} fillRule={fillRule} mask={mask} />
            {textured && o?.s && (
              <path d={d} fill={`url(#${sheenId})`} fillRule={fillRule} mask={mask} />
            )}
          </React.Fragment>
        )
      })}
    </svg>
  )
}

/** 把图标数据包成组件：`export const BellIcon = createGlazeIcon({...})` */
export function createGlazeIcon(icon: GlazeIconData): GlazeIconComponent {
  const Component = ((props: GlazeIconProps) => (
    <GlazeIcon icon={icon} {...props} />
  )) as GlazeIconComponent
  Component.icon = icon
  Component.displayName = `GlazeIcon(${icon.name})`
  return Component
}
