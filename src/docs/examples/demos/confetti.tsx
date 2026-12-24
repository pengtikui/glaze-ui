import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Confetti,
  ConfettiButton,
  useConfetti,
  type ConfettiActions,
} from '@/components/ui/confetti'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ConfettiHeroDemo() {
  const actionsRef = React.useRef<ConfettiActions>(null)

  return (
    <div className="relative flex w-full max-w-sm flex-col items-center gap-4 overflow-hidden rounded-inner bg-glaze-mint-50 px-6 py-10">
      <Confetti actionsRef={actionsRef} autoFire />
      <span className="text-xl font-semibold text-glaze-n900">连续打卡 30 天</span>
      <Button size="sm" onClick={() => actionsRef.current?.fire()}>
        再放一次
      </Button>
    </div>
  )
}

function ConfettiPresetsDemo() {
  const fire = useConfetti()

  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="secondary" onClick={(event) => fire({ preset: 'burst', from: event.currentTarget })}>
        一次喷出
      </Button>
      <Button variant="secondary" onClick={() => fire({ preset: 'cannons' })}>
        两侧齐放
      </Button>
      <Button variant="secondary" onClick={() => fire({ preset: 'fireworks' })}>
        烟花
      </Button>
      <Button variant="secondary" onClick={() => fire({ preset: 'rain' })}>
        从上飘落
      </Button>
    </div>
  )
}

function ConfettiButtonDemo() {
  return <ConfettiButton options={{ particleCount: 60, spread: 70 }}>完成入职</ConfettiButton>
}

const demo: ComponentDemoGroup = {
  hero: {
    minHeight: 260,
    render: () => <ConfettiHeroDemo />,
    code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Confetti, type ConfettiActions } from '@/components/ui/confetti'

export function Example() {
  const actionsRef = React.useRef<ConfettiActions>(null)

  return (
    <div className="relative flex w-full max-w-sm flex-col items-center gap-4 overflow-hidden rounded-inner bg-glaze-mint-50 px-6 py-10">
      <Confetti actionsRef={actionsRef} autoFire />
      <span className="text-xl font-semibold text-glaze-n900">连续打卡 30 天</span>
      <Button size="sm" onClick={() => actionsRef.current?.fire()}>
        再放一次
      </Button>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'presets',
      title: '四种样式',
      description: 'useConfetti 撒满整个页面。',
      minHeight: 160,
      render: () => <ConfettiPresetsDemo />,
      code: `import { Button } from '@/components/ui/button'
import { useConfetti } from '@/components/ui/confetti'

export function Example() {
  const fire = useConfetti()

  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="secondary" onClick={(event) => fire({ preset: 'burst', from: event.currentTarget })}>
        一次喷出
      </Button>
      <Button variant="secondary" onClick={() => fire({ preset: 'cannons' })}>
        两侧齐放
      </Button>
      <Button variant="secondary" onClick={() => fire({ preset: 'fireworks' })}>
        烟花
      </Button>
      <Button variant="secondary" onClick={() => fire({ preset: 'rain' })}>
        从上飘落
      </Button>
    </div>
  )
}`,
    },
    {
      id: 'button',
      title: '点按钮时放',
      minHeight: 160,
      render: () => <ConfettiButtonDemo />,
      code: `import { ConfettiButton } from '@/components/ui/confetti'

export function Example() {
  return <ConfettiButton options={{ particleCount: 60, spread: 70 }}>完成入职</ConfettiButton>
}`,
    },
  ],
}

export default demo
