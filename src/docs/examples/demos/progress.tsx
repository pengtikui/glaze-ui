import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Progress,
  ProgressLabel,
  ProgressRing,
  ProgressValue,
  SegmentedProgress,
} from '@/components/ui/progress'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ProgressInteractiveDemo() {
  const [val, setVal] = React.useState(64)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Progress value={val} size="lg">
        <ProgressLabel>上传进度</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={null} size="sm">
        <ProgressLabel>正在连接远程节点…</ProgressLabel>
      </Progress>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setVal((v) => Math.max(0, v - 15))}>
          <bdi dir="ltr">-15%</bdi>
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setVal((v) => Math.min(100, v + 15))}>
          <bdi dir="ltr">+15%</bdi>
        </Button>
        <Button size="sm" variant="soft" onClick={() => setVal(100)}>
          完成
        </Button>
      </div>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex w-full max-w-md flex-col gap-5">
        <Progress value={72}>
          <ProgressLabel>镜像同步进度</ProgressLabel>
          <ProgressValue />
        </Progress>
        <SegmentedProgress
          segments={[
            { value: 42, color: 'var(--glaze-accent-700)', label: '计算' },
            { value: 26, color: 'var(--glaze-accent-500)', label: '存储' },
            { value: 18, color: 'var(--glaze-accent-300)', label: '缓存' },
          ]}
        />
      </div>
    ),
    code: `import { Progress, ProgressLabel, ProgressValue, SegmentedProgress } from '@/components/ui/progress'

export function Example() {
  return (
    <div className="flex flex-col gap-5">
      <Progress value={72}>
        <ProgressLabel>镜像同步进度</ProgressLabel>
        <ProgressValue />
      </Progress>
      <SegmentedProgress
        segments={[
          { value: 42, color: 'var(--glaze-accent-700)', label: '计算' },
          { value: 26, color: 'var(--glaze-accent-500)', label: '存储' },
          { value: 18, color: 'var(--glaze-accent-300)', label: '缓存' },
        ]}
      />
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'ring-variant',
      title: '环形进度',
      minHeight: 170,
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <ProgressRing aria-label="已完成" value={88} size={72} strokeWidth={7} showValue />
          <ProgressRing aria-label="上传进度" value={64} size={72} strokeWidth={7} hue="mint" showValue />
          <ProgressRing aria-label="下载进度" value={42} size={72} strokeWidth={7} hue="ink" showValue />
          <ProgressRing aria-label="存储用量" value={95} size={72} strokeWidth={7} hue="coral" showValue />
        </div>
      ),
      code: `import { ProgressRing } from '@/components/ui/progress'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <ProgressRing aria-label="已完成" value={88} size={72} strokeWidth={7} showValue />
      <ProgressRing aria-label="上传进度" value={64} size={72} strokeWidth={7} hue="mint" showValue />
      <ProgressRing aria-label="存储用量" value={95} size={72} strokeWidth={7} hue="coral" showValue />
    </div>
  )
}`,
    },
    {
      id: 'dynamic-and-indeterminate',
      title: '未知进度',
      description: 'value={null} 表示进度未知。',
      render: () => <ProgressInteractiveDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress'

export function Example() {
  const [val, setVal] = React.useState(64)
  return (
    <div className="flex flex-col gap-4">
      <Progress value={val} size="lg">
        <ProgressLabel>上传进度</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={null} size="sm">
        <ProgressLabel>正在连接远程节点…</ProgressLabel>
      </Progress>
      <Button size="sm" onClick={() => setVal((v) => Math.min(100, v + 15))}><bdi dir="ltr">+15%</bdi></Button>
    </div>
  )
}`,
    },
    {
      id: 'ring-custom-and-tile',
      title: '自定义中心内容与卡片适配',
      description: 'ProgressRing 支持自定义 children、max 和 hue="ink"；放在深色或柔彩 Tile 中不传 hue 时自动继承配色。',
      surface: 'canvas',
      render: () => (
        <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
          <Tile tone="white" className="min-h-0 flex-row items-center gap-4 p-5">
            <ProgressRing aria-label="归档配额" value={360} max={500} size={88} strokeWidth={8} hue="ink">
              <div className="flex flex-col items-center leading-tight">
                <span className="font-glaze-display text-lg font-semibold">360</span>
                <span className="text-2xs text-glaze-n500">/ 500 GB</span>
              </div>
            </ProgressRing>
            <div className="flex flex-1 flex-col gap-2">
              <Progress value={72} size="sm" hue="ink">
                <ProgressLabel>归档配额</ProgressLabel>
                <ProgressValue>{(_formatted, v) => `${v ?? 0}%`}</ProgressValue>
              </Progress>
            </div>
          </Tile>
          <Tile tone="ink" className="min-h-0 justify-center gap-3 p-5">
            <Progress value={84} size="md">
              <ProgressLabel>夜间备份</ProgressLabel>
              <ProgressValue />
            </Progress>
            <Progress value={null} size="sm">
              <ProgressLabel>同步校验中</ProgressLabel>
              <ProgressValue />
            </Progress>
          </Tile>
        </div>
      ),
      code: `import { Progress, ProgressLabel, ProgressRing, ProgressValue } from '@/components/ui/progress'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Tile tone="white" className="flex-row items-center gap-4 p-5">
        <ProgressRing aria-label="归档配额" value={360} max={500} size={88} strokeWidth={8} hue="ink">
          <div className="flex flex-col items-center leading-tight">
            <span className="font-glaze-display text-lg font-semibold">360</span>
            <span className="text-2xs text-glaze-n500">/ 500 GB</span>
          </div>
        </ProgressRing>
      </Tile>
      <Tile tone="ink" className="gap-3 p-5">
        <Progress value={84}>
          <ProgressLabel>夜间备份</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={null} size="sm">
          <ProgressLabel>同步校验中</ProgressLabel>
          <ProgressValue />
        </Progress>
      </Tile>
    </div>
  )
}`,
    },
  ],
}

export default demo
