import { Grid } from '@/components/ui/grid'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    surface: 'canvas',
    render: () => (
      <Grid>
        <Tile size="s" tone="accent">
          <span className="text-sm font-semibold">在线设备</span>
          <span className="font-glaze-display text-3xl font-bold">24</span>
        </Tile>
        <Tile size="s" tone="white">
          <span className="text-sm font-semibold">可用率</span>
          <span className="font-glaze-display text-3xl font-bold">99.9%</span>
        </Tile>
        <Tile size="w" tone="white">
          <span className="text-sm font-semibold">本周订单</span>
          <span className="text-sm text-glaze-n700">1,284 笔，比上周多 12%</span>
        </Tile>
      </Grid>
    ),
    code: `import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Grid>
      <Tile size="s" tone="accent">在线设备</Tile>
      <Tile size="s" tone="white">可用率</Tile>
      <Tile size="w" tone="white">本周订单</Tile>
    </Grid>
  )
}`,
  },
  examples: [
    {
      id: 'tile-sizes',
      title: '尺寸',
      description: 'size 取 s / w / t / l / f，对应 1×1、2×1、1×2、2×2 和整行。',
      align: 'start',
      surface: 'canvas',
      render: () => (
        <Grid>
          <Tile size="l" tone="ink">
            <span className="text-xs font-medium opacity-75">size=&quot;l&quot; · 2×2</span>
            <span className="mt-auto font-glaze-display text-4xl font-bold">42.8k</span>
            <span className="text-sm opacity-80">当前在线连接</span>
          </Tile>
          <Tile size="t" tone="white">
            <span className="text-xs font-medium text-glaze-n600">size=&quot;t&quot; · 1×2</span>
            <span className="mt-auto text-sm text-glaze-n700">待办 6 项</span>
          </Tile>
          <Tile size="s" tone="accent">
            <span className="text-xs font-medium">size=&quot;s&quot; · 1×1</span>
            <span className="mt-auto font-glaze-display text-3xl font-bold">14/14</span>
          </Tile>
          <Tile size="s" tone="white">
            <span className="text-xs font-medium">size=&quot;s&quot; · 1×1</span>
            <span className="mt-auto font-glaze-display text-3xl font-bold">18ms</span>
          </Tile>
          <Tile size="f" tone="white" className="p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold">size=&quot;f&quot; · 整行</span>
              <HueTag size="sm">128 条记录</HueTag>
            </div>
          </Tile>
        </Grid>
      ),
      code: `import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Grid>
      <Tile size="l" tone="ink">2×2</Tile>
      <Tile size="t" tone="white">1×2</Tile>
      <Tile size="s" tone="accent">1×1</Tile>
      <Tile size="s" tone="white">1×1</Tile>
      <Tile size="f" tone="white">整行</Tile>
    </Grid>
  )
}`,
    },
    {
      id: 'force-cols',
      title: '固定列数',
      align: 'start',
      surface: 'canvas',
      render: () => (
        <Grid className="glaze-grid-cols-2">
          <Tile tone="white" className="p-5 min-h-24">
            <span className="text-xs text-glaze-n600">已用</span>
            <span className="font-glaze-display text-xl font-semibold">68%</span>
          </Tile>
          <Tile tone="accent" className="p-5 min-h-24">
            <span className="text-xs opacity-75">剩余</span>
            <span className="font-glaze-display text-xl font-semibold">32%</span>
          </Tile>
        </Grid>
      ),
      code: `import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Grid className="glaze-grid-cols-2">
      <Tile tone="white" className="p-5">已用 68%</Tile>
      <Tile tone="accent" className="p-5">剩余 32%</Tile>
    </Grid>
  )
}`,
    },
  ],
}

export default demo
