import * as React from 'react'
import { ComponentPreview } from '@/docs/components/ComponentPreview'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { DEMO_SOURCES, type DemoMap, type DemoSource } from '@/docs/examples/demo-sources'
import type { ComponentDemoGroup } from '@/docs/examples/types'
import { DEFAULT_LOCALE, localizePath, type Locale } from '@/docs/i18n'

/*
 * Server: every demo is available synchronously, so the preview is prerendered into the page.
 * Browser: the demo file is a separate chunk, awaited inside <Suspense> — React keeps the
 * prerendered HTML on screen until the chunk arrives, then hydrates it in place.
 */
let serverDemos: Record<Locale, Record<string, ComponentDemoGroup>> | undefined
if (import.meta.env.SSR) {
  const [zh, en] = await Promise.all([
    import('@/docs/examples/component-demos'),
    import('@/docs/examples/component-demos.en'),
  ])
  serverDemos = { 'zh-CN': zh.COMPONENT_DEMOS, en: en.COMPONENT_DEMOS }
}

const pending = new Map<string, Promise<DemoMap>>()

/** English pages load the `.en` twin of the demo file (English sample data). */
function loadDemos(source: DemoSource, locale: Locale): Promise<DemoMap> {
  const key = `${locale}:${source}`
  let promise = pending.get(key)
  if (!promise) {
    promise =
      locale === 'en'
        ? import('@/docs/examples/demo-sources.en').then((m) => m.DEMO_SOURCES[source]())
        : DEMO_SOURCES[source]()
    pending.set(key, promise)
  }
  return promise
}

function useDemoGroup(slug: string, source: DemoSource, locale: Locale): ComponentDemoGroup | undefined {
  // `import.meta.env.SSR` is a build-time constant, so the hook order is stable per bundle.
  if (import.meta.env.SSR) return serverDemos?.[locale][slug]
  return React.use(loadDemos(source, locale))[slug]
}

export interface ComponentDemoIslandProps {
  slug: string
  locale?: Locale
  /** `DEMO_SOURCE_BY_SLUG[slug]` — the demo file to load in the browser. */
  source: DemoSource
  /** Omit for the hero demo. */
  exampleId?: string
  /** Astro slot `code`: the static, build-time highlighted code panel. */
  code?: React.ReactNode
}

function Demo({ slug, source, exampleId, code, locale = DEFAULT_LOCALE }: ComponentDemoIslandProps) {
  const group = useDemoGroup(slug, source, locale)
  const demo = exampleId ? group?.examples.find((ex) => ex.id === exampleId) : group?.hero
  if (!demo) return null

  return (
    <ComponentPreview
      codePanel={code}
      minHeight={demo.minHeight ?? 180}
      align={demo.align ?? 'center'}
      surface={demo.surface ?? 'white'}
    >
      {demo.render()}
    </ComponentPreview>
  )
}

export function ComponentDemoIsland(props: ComponentDemoIslandProps) {
  const locale = props.locale ?? DEFAULT_LOCALE
  return (
    <GlazeProviders pathname={localizePath(`/docs/components/${props.slug}`, locale)} locale={locale}>
      <React.Suspense
        fallback={<div aria-busy="true" className="min-h-[236px] rounded-tile bg-glaze-n0 shadow-glaze-tile" />}
      >
        <Demo {...props} />
      </React.Suspense>
    </GlazeProviders>
  )
}
