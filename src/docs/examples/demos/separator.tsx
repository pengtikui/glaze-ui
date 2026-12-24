import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { Separator } from '@/components/ui/separator'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex w-full max-w-sm flex-col gap-4">
        <div className="text-sm font-medium">账户设置</div>
        <Separator />
        <div className="flex h-6 items-center gap-3 text-sm text-glaze-n700">
          <span>资料</span>
          <Separator orientation="vertical" />
          <span>安全</span>
          <Separator orientation="vertical" />
          <span>通知</span>
        </div>
      </div>
    ),
    code: `import { Separator } from '@/components/ui/separator'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <div>账户设置</div>
      <Separator />
      <div className="flex h-6 items-center gap-3">
        <span>资料</span>
        <Separator orientation="vertical" />
        <span>安全</span>
      </div>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'card-sections',
      title: '卡片内分隔',
      surface: 'canvas',
      render: () => (
        <Tile tone="white" className="w-full max-w-sm">
          <div className="flex items-center justify-between">
            <span className="font-glaze-display text-base font-semibold text-glaze-n900">华东主集群</span>
            <HueTag hue="mint" size="xs">运行中</HueTag>
          </div>
          <p className="m-0 mt-1 text-sm text-glaze-n700">cn-sh-01 · Kubernetes 1.31</p>
          <Separator className="my-4" />
          <div className="flex h-5 items-center justify-between text-xs font-medium text-glaze-n600">
            <span>14 节点</span>
            <Separator orientation="vertical" />
            <span>326 容器</span>
            <Separator orientation="vertical" />
            <span>可用率 99.98%</span>
          </div>
        </Tile>
      ),
      code: `import { Separator } from '@/components/ui/separator'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="white">
      <div className="font-semibold">华东主集群</div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-3 text-xs">
        <span>14 节点</span>
        <Separator orientation="vertical" />
        <span>326 容器</span>
      </div>
    </Tile>
  )
}`,
    },
    {
      id: 'action-bar',
      title: '操作栏分隔',
      minHeight: 140,
      render: () => (
        <div className="flex h-10 items-center gap-3 rounded-full bg-glaze-n25 px-4">
          <span className="text-sm font-semibold text-glaze-n900">在线 14</span>
          <Separator orientation="vertical" className="h-4" />
          <span className="text-sm font-medium text-glaze-n700">P95 18ms</span>
          <Separator orientation="vertical" className="h-4" />
          <Button size="sm" variant="soft">刷新</Button>
        </div>
      ),
      code: `import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export function Example() {
  return (
    <div className="flex h-10 items-center gap-3 rounded-full bg-glaze-n25 px-4">
      <span>在线 14</span>
      <Separator orientation="vertical" className="h-4" />
      <span>P95 18ms</span>
      <Separator orientation="vertical" className="h-4" />
      <Button size="sm" variant="soft">刷新</Button>
    </div>
  )
}`,
    },
  ],
}

export default demo
