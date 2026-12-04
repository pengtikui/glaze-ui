import * as React from 'react'
import { GlazeProviders } from '@/docs/components/GlazeProviders'
import { BLOCK_LOADERS } from '@/docs/examples/block-loaders'

const lazyBlocks = new Map<string, React.LazyExoticComponent<React.ComponentType>>()

function lazyBlock(slug: string) {
  const load = BLOCK_LOADERS[slug]
  if (!load) return null
  let Block = lazyBlocks.get(slug)
  if (!Block) {
    Block = React.lazy(() => load().then((component) => ({ default: component })))
    lazyBlocks.set(slug, Block)
  }
  return Block
}

/** Pure standalone Block canvas — renders a reusable composite Block outside the docs frame. */
export function StandaloneBlockIsland({ slug }: { slug: string }) {
  const Block = lazyBlock(slug)

  return (
    <GlazeProviders pathname={`/view/blocks/${slug}`}>
      {Block ? (
        <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
          <main className="mx-auto max-w-[1280px] px-4 py-10 sm:px-6">
            <React.Suspense fallback={null}>
              <Block />
            </React.Suspense>
          </main>
        </div>
      ) : (
        <div className="flex min-h-screen items-center justify-center bg-glaze-canvas p-6 text-glaze-n900">
          <div className="rounded-tile bg-glaze-n0 p-8 text-center">
            <h1 className="m-0 font-glaze-display text-[22px] font-extrabold">未找到 Block：{slug}</h1>
          </div>
        </div>
      )}
    </GlazeProviders>
  )
}
