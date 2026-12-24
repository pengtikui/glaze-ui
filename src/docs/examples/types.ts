import type * as React from 'react'
import type { useToast } from '@/components/ui/toast'

export type PreviewSurface = 'white' | 'canvas' | 'dark'

export interface ComponentDemoItem {
  /** Anchor slug unique within this component page, e.g. 'variants', 'controlled' */
  id: string
  /** Short Chinese title displayed as section heading and TOC sub-item */
  title: string
  /** Concise 1-sentence description explaining the pattern / props shown */
  description?: string
  /** Live React element renderer */
  render: () => React.ReactNode
  /** Self-contained copy-pasteable TSX example code */
  code: string
  /** Preview box minimum height in px */
  minHeight?: number
  /** Preview box layout alignment */
  align?: 'center' | 'start'
  /** Preview box background surface */
  surface?: PreviewSurface
  /**
   * Skip prerendering and render in the browser only. Set it for demos that read browser
   * state during render (e.g. `localStorage`), which cannot produce matching server HTML.
   */
  clientOnly?: boolean
}

export interface ComponentDemoHero {
  render: () => React.ReactNode
  code: string
  minHeight?: number
  align?: 'center' | 'start'
  surface?: PreviewSurface
  /** See `ComponentDemoItem.clientOnly`. */
  clientOnly?: boolean
}

export interface ComponentDemoGroup {
  /** Primary showcase rendered at the top of the component page (#preview) */
  hero: ComponentDemoHero
  /** Additional Base UI-style scenario demos rendered under #examples */
  examples: ComponentDemoItem[]
}

/** What a card preview may use from the page that shows it. */
export interface CardPreviewContext {
  toast: ReturnType<typeof useToast>
  demoSwitch: boolean
  setDemoSwitch: (v: boolean) => void
}

/** `card-previews/<slug>.tsx`: a card rendered with its sample data. */
export type CardPreview = (ctx: CardPreviewContext) => React.ReactNode
