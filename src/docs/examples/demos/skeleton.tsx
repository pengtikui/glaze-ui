import { Skeleton, SkeletonText } from '@/components/ui/skeleton'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex w-full max-w-sm items-center gap-3.5">
        <Skeleton shape="circle" className="h-10 w-10 shrink-0" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-3.5 w-full" />
        </div>
      </div>
    ),
    code: `import { Skeleton } from '@/components/ui/skeleton'

export function Example() {
  return (
    <div className="flex items-center gap-3.5">
      <Skeleton shape="circle" className="h-10 w-10 shrink-0" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3.5 w-full" />
      </div>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'shapes-and-text',
      title: '形状与多行文本',
      description: 'shape 支持 pill、box、circle、tile；SkeletonText 自动缩短最后一行。',
      render: () => (
        <div className="flex w-full max-w-md flex-col gap-5">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-col items-center gap-1.5">
              <Skeleton shape="pill" className="h-6 w-20" />
              <span className="text-2xs text-glaze-n600">pill</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Skeleton shape="box" className="h-12 w-24" />
              <span className="text-2xs text-glaze-n600">box</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Skeleton shape="circle" className="h-12 w-12" />
              <span className="text-2xs text-glaze-n600">circle</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <Skeleton shape="tile" className="h-14 w-28" />
              <span className="text-2xs text-glaze-n600">tile</span>
            </div>
          </div>
          <SkeletonText lines={3} />
        </div>
      ),
      code: `import { Skeleton, SkeletonText } from '@/components/ui/skeleton'

export function Example() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <Skeleton shape="pill" className="h-6 w-20" />
        <Skeleton shape="box" className="h-12 w-24" />
        <Skeleton shape="circle" className="h-12 w-12" />
        <Skeleton shape="tile" className="h-14 w-28" />
      </div>
      <SkeletonText lines={3} />
    </div>
  )
}`,
    },
    {
      id: 'shimmer-and-tiles',
      title: '扫光与卡片适配',
      description: 'variant="shimmer" 开启扫光；放在柔彩或深色 Tile 内自动跟随卡片配色。',
      surface: 'canvas',
      render: () => (
        <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
          <Tile size="s" tone="accent" className="justify-between gap-3">
            <Skeleton variant="shimmer" className="h-4 w-20" />
            <SkeletonText variant="shimmer" lines={2} />
          </Tile>
          <Tile size="s" tone="ink" className="justify-between gap-3">
            <Skeleton variant="shimmer" className="h-4 w-20" />
            <SkeletonText variant="shimmer" lines={2} />
          </Tile>
        </div>
      ),
      code: `import { Skeleton, SkeletonText } from '@/components/ui/skeleton'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile size="s" tone="accent" className="gap-3">
      <Skeleton variant="shimmer" className="h-4 w-20" />
      <SkeletonText variant="shimmer" lines={2} />
    </Tile>
  )
}`,
    },
  ],
}

export default demo
