import { HueTag } from '@/components/ui/hue-tag'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <ScrollArea className="h-44 w-full max-w-md rounded-inner bg-glaze-n25 p-4">
        <div className="flex flex-col gap-2.5">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="flex items-center justify-between rounded-control bg-glaze-n0 px-3.5 py-2.5 text-sm">
              <span className="font-semibold">集群事件记录 #{i + 1}</span>
              <span className="text-glaze-n600">12:0{i}</span>
            </div>
          ))}
        </div>
      </ScrollArea>
    ),
    code: `import { ScrollArea } from '@/components/ui/scroll-area'

export function Example() {
  return (
    <ScrollArea className="h-44 rounded-inner bg-glaze-n25 p-4">
      <div className="flex flex-col gap-2.5">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="rounded-control bg-glaze-n0 px-3.5 py-2.5 text-sm">
            集群事件记录 #{i + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}`,
  },
  examples: [
    {
      id: 'horizontal-gallery',
      title: '横向滚动',
      description: '内层设 w-max，children 里加横向 ScrollBar。',
      render: () => (
        <ScrollArea className="w-full max-w-lg rounded-inner bg-glaze-n25 p-4">
          <div className="flex w-max gap-3 pb-1">
            {(['accent', 'sky', 'mint', 'peach', 'lilac', 'rose', 'aqua'] as const).map((hue, idx) => (
              <div
                key={hue}
                className="flex h-24 w-32 shrink-0 flex-col justify-between rounded-inner bg-glaze-n0 p-3"
              >
                <HueTag hue={hue} size="xs">{hue}</HueTag>
                <span className="font-glaze-display text-lg font-semibold">0{idx + 1}</span>
              </div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      ),
      code: `import { HueTag } from '@/components/ui/hue-tag'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'

export function Example() {
  return (
    <ScrollArea className="w-full max-w-lg rounded-inner bg-glaze-n25 p-4">
      <div className="flex w-max gap-3">
        {(['sky', 'mint', 'peach', 'lilac', 'rose'] as const).map((hue) => (
          <div key={hue} className="h-24 w-32 shrink-0 rounded-inner bg-glaze-n0 p-3">
            <HueTag hue={hue} size="xs">{hue}</HueTag>
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}`,
    },
    {
      id: 'both-axes',
      title: '双向滚动',
      render: () => (
        <ScrollArea className="h-44 w-full max-w-lg rounded-inner bg-glaze-n25 p-3">
          <div className="w-[640px] rounded-inner bg-glaze-n0 p-3 text-xs">
            <div className="grid grid-cols-5 border-b border-glaze-n150 pb-2 font-medium text-glaze-n600">
              <span>节点</span>
              <span>区域</span>
              <span>CPU</span>
              <span>内存</span>
              <span>P95 延迟</span>
            </div>
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="grid grid-cols-5 border-b border-glaze-n50 py-2 last:border-0">
                <span className="font-medium">edge-0{i + 1}</span>
                <span>cn-shanghai</span>
                <span>{24 + i * 5}%</span>
                <span>{41 + i * 3}%</span>
                <span>{12 + i}ms</span>
              </div>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      ),
      code: `import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'

export function Example() {
  return (
    <ScrollArea className="h-44 w-full max-w-lg rounded-inner bg-glaze-n25 p-3">
      <div className="w-[640px] rounded-inner bg-glaze-n0 p-4">
        {/* 宽表格内容 */}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}`,
    },
  ],
}

export default demo
