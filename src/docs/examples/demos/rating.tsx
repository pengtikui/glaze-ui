import * as React from 'react'
import { Rating } from '@/components/ui/rating'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function RatingDemo() {
  const [score, setScore] = React.useState(4.5)
  return (
    <div className="flex items-center gap-3">
      <Rating value={score} onValueChange={setScore} allowHalf size="lg" />
      <span className="font-glaze-mono text-sm font-semibold text-glaze-n700 tabular-nums">
        {score.toFixed(1)}
      </span>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <RatingDemo />,
    code: `import * as React from 'react'
import { Rating } from '@/components/ui/rating'

export function Example() {
  const [score, setScore] = React.useState(4.5)
  return <Rating value={score} onValueChange={setScore} allowHalf size="lg" />
}`,
  },
  examples: [
    {
      id: 'readonly-and-hues',
      title: '只读与不同色系',
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <Rating value={5} readOnly size="sm" hue="peach" />
          <Rating value={3.5} allowHalf readOnly size="md" hue="rose" />
          <Rating value={4} readOnly size="lg" hue="accent" />
        </div>
      ),
      code: `import { Rating } from '@/components/ui/rating'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Rating value={5} readOnly size="sm" hue="peach" />
      <Rating value={3.5} allowHalf readOnly size="md" hue="rose" />
      <Rating value={4} readOnly size="lg" hue="accent" />
    </div>
  )
}`,
    },
    {
      id: 'max-disabled-tile',
      title: '自定义总星数、禁用与深色卡片',
      description: 'max 调整总星数，defaultValue 非受控使用，disabled 禁用交互；放在深色卡片内自动适配高亮色。',
      surface: 'canvas',
      render: () => (
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <Rating defaultValue={7} max={10} hue="accent" />
            <Rating defaultValue={3} disabled />
          </div>
          <Tile tone="ink" className="min-h-0 flex-row items-center gap-3 px-5 py-3">
            <span className="text-sm font-medium">用户满意度</span>
            <Rating defaultValue={4.5} allowHalf readOnly />
          </Tile>
        </div>
      ),
      code: `import { Rating } from '@/components/ui/rating'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Rating defaultValue={7} max={10} hue="accent" />
      <Rating defaultValue={3} disabled />
      <Tile tone="ink" className="flex-row items-center gap-3 px-5 py-3">
        <span>用户满意度</span>
        <Rating defaultValue={4.5} allowHalf readOnly />
      </Tile>
    </div>
  )
}`,
    },
  ],
}

export default demo
