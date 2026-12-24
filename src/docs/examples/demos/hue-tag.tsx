import { HueTag } from '@/components/ui/hue-tag'
import { ALL_HUES } from './shared-primitives'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex flex-wrap items-center gap-2">
        {ALL_HUES.map((h) => (
          <HueTag key={h} hue={h}>
            {h}
          </HueTag>
        ))}
      </div>
    ),
    code: `import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <HueTag hue="accent">新功能</HueTag>
      <HueTag hue="mint">生产环境</HueTag>
      <HueTag hue="coral">高优先级</HueTag>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'tones',
      title: '填充样式',
      minHeight: 160,
      render: () => (
        <div className="flex flex-col items-center gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <HueTag hue="sky" tone="soft">进行中</HueTag>
            <HueTag hue="mint" tone="soft">已完成</HueTag>
            <HueTag hue="coral" tone="soft">已逾期</HueTag>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <HueTag hue="accent" tone="solid">新功能</HueTag>
            <HueTag hue="lilac" tone="solid">推荐</HueTag>
            <HueTag hue="coral" tone="solid">紧急</HueTag>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <HueTag tone="neutral">草稿</HueTag>
            <HueTag tone="neutral">只读</HueTag>
            <HueTag tone="neutral">v2.4.0</HueTag>
          </div>
        </div>
      ),
      code: `import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <HueTag hue="sky" tone="soft">进行中</HueTag>
      <HueTag hue="lilac" tone="solid">推荐</HueTag>
      <HueTag tone="neutral">草稿</HueTag>
    </div>
  )
}`,
    },
    {
      id: 'sizes',
      title: '尺寸',
      minHeight: 140,
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <HueTag size="xs">XS</HueTag>
          <HueTag size="sm">SM</HueTag>
          <HueTag size="md">MD</HueTag>
        </div>
      ),
      code: `import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <HueTag size="xs">XS</HueTag>
      <HueTag size="sm">SM</HueTag>
      <HueTag size="md">MD</HueTag>
    </div>
  )
}`,
    },
  ],
}

export default demo
