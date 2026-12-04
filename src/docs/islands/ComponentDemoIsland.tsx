import * as React from 'react'
import { ComponentPreview } from '@/docs/components/ComponentPreview'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { DEMO_SOURCES, type DemoMap, type DemoSource } from '@/docs/examples/demo-sources'
import type { ComponentDemoGroup } from '@/docs/examples/types'

/*
 * Server: every demo is available synchronously, so the preview is prerendered into the page.
 * Browser: the demo file is a separate chunk, awaited inside <Suspense> — React keeps the
 * prerendered HTML on screen until the chunk arrives, then hydrates it in place.
 */
let serverDemos: Record<string, ComponentDemoGroup> | undefined
if (import.meta.env.SSR) {
  serverDemos = (await import('@/docs/examples/component-demos')).COMPONENT_DEMOS
}

const pending = new Map<DemoSource, Promise<DemoMap>>()

function loadDemos(source: DemoSource): Promise<DemoMap> {
  let promise = pending.get(source)
  if (!promise) {
    promise = DEMO_SOURCES[source]()
    pending.set(source, promise)
  }
  return promise
}

function useDemoGroup(slug: string, source: DemoSource): ComponentDemoGroup | undefined {
  // `import.meta.env.SSR` is a build-time constant, so the hook order is stable per bundle.
  if (import.meta.env.SSR) return serverDemos?.[slug]
  return React.use(loadDemos(source))[slug]
}

export interface ComponentDemoIslandProps {
  slug: string
  /** `DEMO_SOURCE_BY_SLUG[slug]` — the demo file to load in the browser. */
  source: DemoSource
  /** Omit for the hero demo. */
  exampleId?: string
  /** Astro slot `code`: the static, build-time highlighted code panel. */
  code?: React.ReactNode
}

function Demo({ slug, source, exampleId, code }: ComponentDemoIslandProps) {
  const group = useDemoGroup(slug, source)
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
  return (
    <GlazeProviders pathname={`/docs/components/${props.slug}`}>
      <React.Suspense
        fallback={<div aria-busy="true" className="min-h-[236px] rounded-[24px] bg-glaze-n0" />}
      >
        <Demo {...props} />
      </React.Suspense>
    </GlazeProviders>
  )
}
