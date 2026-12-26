import * as React from 'react'
import { useDirection } from '@base-ui/react/direction-provider'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { PreviewCard as BasePreviewCard } from '@base-ui/react/preview-card'
import { ArrowUpRightIcon, BookOpenIcon, CaretDownIcon, GlobeIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS, PopupTriggerScope } from '@/lib/motion'

export interface AiSourcesProps extends React.ComponentProps<typeof BaseCollapsible.Root> {}

export interface AiSourceEntry {
  id: string
  title: string
  url: string
  domain?: string
  snippet?: string
  score?: number
  hue?: Hue
}

const PANEL_MOTION =
  'h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity,margin] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] data-ending-style:mt-0 data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:mt-0 data-starting-style:h-0 data-starting-style:opacity-0'

const CITATION_HUE: Record<Hue, string> = {
  sky: 'bg-glaze-sky-100 text-glaze-sky-700',
  mint: 'bg-glaze-mint-100 text-glaze-mint-700',
  peach: 'bg-glaze-peach-100 text-glaze-peach-700',
  lilac: 'bg-glaze-lilac-100 text-glaze-lilac-700',
  rose: 'bg-glaze-rose-100 text-glaze-rose-700',
  lemon: 'bg-glaze-lemon-100 text-glaze-lemon-700',
  aqua: 'bg-glaze-aqua-100 text-glaze-aqua-700',
  periwinkle: 'bg-glaze-periwinkle-100 text-glaze-periwinkle-700',
  accent: 'bg-glaze-accent-100 text-glaze-accent-700',
  coral: 'bg-glaze-coral-100 text-glaze-coral-700',
}

function hostnameOf(href: string | undefined) {
  if (!href) return ''
  try {
    return new URL(href).hostname.replace(/^www\./, '')
  } catch {
    return href
  }
}

export function AiSources({ className, ...props }: AiSourcesProps) {
  return (
    <BaseCollapsible.Root
      data-slot="ai-sources"
      className={cn('w-full rounded-inner bg-glaze-n25 px-3.5 py-2.5', className)}
      {...props}
    />
  )
}

export interface AiSourcesTriggerProps
  extends React.ComponentProps<typeof BaseCollapsible.Trigger> {
  /** Number of sources; shown as a Chinese "N sources" label when children is omitted */
  count?: number
}

export function AiSourcesTrigger({ count, className, children, ...props }: AiSourcesTriggerProps) {
  return (
    <BaseCollapsible.Trigger
      data-slot="ai-sources-trigger"
      className={cn(
        'group flex w-full cursor-pointer items-center justify-between gap-2 text-start outline-none',
        className,
      )}
      {...props}
    >
      <div className="flex items-center gap-2">
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-glaze-sky-100 text-glaze-sky-700">
          <BookOpenIcon size={14} weight="duotone" />
        </span>
        <span className="text-xs font-medium text-glaze-n900">
          {children ?? `${count ?? 0} 个来源`}
        </span>
      </div>
      <CaretDownIcon
        size={14}
        weight="bold"
        className="text-glaze-n500 transition-[rotate] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-panel-open:rotate-180"
      />
    </BaseCollapsible.Trigger>
  )
}

export function AiSourcesContent({
  className,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Panel>) {
  return (
    <BaseCollapsible.Panel
      data-slot="ai-sources-content"
      className={cn(PANEL_MOTION, 'mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2', className)}
      {...props}
    />
  )
}

export interface AiSourceItemProps extends Omit<React.ComponentProps<'a'>, 'title' | 'children'> {
  /** Title of the source */
  title: React.ReactNode
  /** Defaults to the domain of href */
  domain?: string
  /** Short excerpt from the source */
  snippet?: React.ReactNode
  /** Relevance, 0–1 */
  score?: number
  /** Color of the source icon and score */
  hue?: Hue
}

export function AiSourceItem({
  title,
  href,
  domain,
  snippet,
  score,
  hue = 'accent',
  className,
  ...props
}: AiSourceItemProps) {
  const palette = HUE_PALETTES[hue]

  return (
    <a
      data-slot="ai-source-item"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group flex flex-col justify-between gap-1.5 rounded-control bg-glaze-n0 p-3 no-underline transition-colors hover:bg-glaze-n25',
        className,
      )}
      {...props}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <span
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-thumb"
            style={{ backgroundColor: palette[100], color: palette[700] }}
          >
            <GlobeIcon size={14} weight="bold" />
          </span>
          <span className="truncate font-glaze-mono text-xs font-medium text-glaze-n600">
            {domain ?? hostnameOf(href)}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {score !== undefined && (
            <span
              className="rounded-full px-1.5 py-0.5 font-glaze-mono text-xs font-medium"
              style={{ backgroundColor: palette[50], color: palette[700] }}
            >
              {Math.round(score * 100)}%
            </span>
          )}
          <ArrowUpRightIcon
            size={14}
            weight="bold"
            className="text-glaze-n500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-glaze-accent-700"
          />
        </div>
      </div>
      <div className="line-clamp-1 text-sm font-semibold text-glaze-n900">{title}</div>
      {snippet && (
        <p className="m-0 line-clamp-2 text-xs leading-relaxed text-glaze-n600">{snippet}</p>
      )}
    </a>
  )
}

export interface AiInlineCitationProps
  extends Omit<React.ComponentProps<'a'>, 'title' | 'children'> {
  /** Badge text, e.g. `1` */
  index: number | string
  /** Title of the source */
  title: React.ReactNode
  /** Defaults to the domain of href */
  domain?: string
  /** Short excerpt from the source */
  snippet?: React.ReactNode
  /** Color of the badge and the domain tag */
  hue?: Hue
}

/** Inline citation badge in body text; shows the source on hover. `className` goes on the badge. */
export function AiInlineCitation({
  index,
  title,
  href,
  domain,
  snippet,
  hue = 'accent',
  className,
  ...props
}: AiInlineCitationProps) {
  const palette = HUE_PALETTES[hue]

  return (
    <BasePreviewCard.Root>
      <PopupTriggerScope>
        <BasePreviewCard.Trigger
          data-slot="ai-inline-citation"
          delay={240}
          closeDelay={120}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'mx-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 align-baseline font-glaze-mono text-xs font-medium no-underline transition-opacity hover:opacity-80',
            CITATION_HUE[hue],
            className,
          )}
          {...props}
        >
          {index}
        </BasePreviewCard.Trigger>
      </PopupTriggerScope>
      <BasePreviewCard.Portal dir={useDirection()}>
        <BasePreviewCard.Positioner side="top" sideOffset={8} className="z-50">
          <BasePreviewCard.Popup
            data-slot="ai-inline-citation-content"
            className={cn(POPUP_SURFACE, POPUP_TRANSITION_CLASS, 'w-72 p-5')}
          >
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="rounded-full px-2 py-0.5 font-glaze-mono text-xs font-medium"
                  style={{ backgroundColor: palette[50], color: palette[700] }}
                >
                  {domain ?? hostnameOf(href)}
                </span>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 text-xs font-medium text-glaze-accent-700 no-underline hover:underline"
                >
                  <span>查看</span>
                  <ArrowUpRightIcon size={14} weight="bold" />
                </a>
              </div>
              <div className="text-sm font-semibold text-glaze-n900">{title}</div>
              {snippet && (
                <p className="m-0 text-xs leading-relaxed text-glaze-n600">{snippet}</p>
              )}
            </div>
          </BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  )
}
