import * as React from 'react'
import { Button } from '@/components/ui/button'
import { RollingNumber } from '@/components/ui/rolling-number'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function RollingNumberInteractiveDemo() {
  const [amount, setAmount] = React.useState(12840)
  return (
    <div className="flex flex-col items-center gap-4">
      <RollingNumber
        value={amount}
        prefix="¥"
        className="font-glaze-display text-4xl font-bold tracking-tight text-glaze-n900"
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setAmount((v) => Math.max(0, v - 1250))}>
          <bdi dir="ltr">-1,250</bdi>
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setAmount((v) => v + 2400)}>
          <bdi dir="ltr">+2,400</bdi>
        </Button>
        <Button size="sm" variant="soft" onClick={() => setAmount(89600)}>
          设为 89,600
        </Button>
      </div>
    </div>
  )
}

function RollingNumberMountLocaleDemo() {
  const [runKey, setRunKey] = React.useState(0)
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-baseline justify-center gap-8">
        <div className="flex flex-col items-center gap-1">
          <RollingNumber
            key={`cn-${runKey}`}
            value={48290}
            animateOnMount
            prefix="¥"
            className="font-glaze-display text-3xl font-bold text-glaze-n900"
          />
          <span className="text-xs text-glaze-n600">zh-CN · 挂载滚动</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <RollingNumber
            key={`us-${runKey}`}
            value={1248500}
            animateOnMount
            locale="en-US"
            format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
            className="font-glaze-display text-3xl font-bold text-glaze-n900"
          />
          <span className="text-xs text-glaze-n600">en-US · USD</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <RollingNumber
            key={`de-${runKey}`}
            value={3640.5}
            animateOnMount
            locale="de-DE"
            format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
            suffix=" €"
            className="font-glaze-display text-3xl font-bold text-glaze-n900"
          />
          <span className="text-xs text-glaze-n600">de-DE</span>
        </div>
      </div>
      <Button size="sm" variant="secondary" onClick={() => setRunKey((k) => k + 1)}>
        重播入场动画
      </Button>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <RollingNumberInteractiveDemo />,
    code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { RollingNumber } from '@/components/ui/rolling-number'

export function Example() {
  const [amount, setAmount] = React.useState(12840)
  return (
    <div className="flex flex-col items-center gap-4">
      <RollingNumber value={amount} prefix="¥" className="font-glaze-display text-4xl font-bold" />
      <Button size="sm" variant="secondary" onClick={() => setAmount((v) => v + 2400)}>
        <bdi dir="ltr">+2,400</bdi>
      </Button>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'decimal-and-trend',
      title: '小数格式与涨跌色',
      description: '传 format 控制小数位，colorByTrend 按增减自动切换涨跌色。',
      render: () => {
        const [rate, setRate] = React.useState(99.82)
        return (
          <div className="flex flex-wrap items-center gap-4">
            <RollingNumber
              value={rate}
              suffix="%"
              colorByTrend
              format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
              className="font-glaze-display text-3xl font-bold"
            />
            <Button size="sm" variant="secondary" onClick={() => setRate((v) => Number((v + 0.12).toFixed(2)))}>
              <bdi dir="ltr">+0.12%</bdi>
            </Button>
            <Button size="sm" variant="secondary" onClick={() => setRate((v) => Number((v - 0.18).toFixed(2)))}>
              <bdi dir="ltr">-0.18%</bdi>
            </Button>
          </div>
        )
      },
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { RollingNumber } from '@/components/ui/rolling-number'

export function Example() {
  const [rate, setRate] = React.useState(99.82)
  return (
    <div className="flex items-center gap-4">
      <RollingNumber
        value={rate}
        suffix="%"
        colorByTrend
        format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
        className="font-glaze-display text-3xl font-bold"
      />
      <Button size="sm" variant="secondary" onClick={() => setRate((v) => Number((v + 0.12).toFixed(2)))}>
        <bdi dir="ltr">+0.12%</bdi>
      </Button>
      <Button size="sm" variant="secondary" onClick={() => setRate((v) => Number((v - 0.18).toFixed(2)))}>
        <bdi dir="ltr">-0.18%</bdi>
      </Button>
    </div>
  )
}`,
    },
    {
      id: 'mount-and-locale',
      title: '挂载动画与地区格式',
      description: 'animateOnMount 首次挂载时从 0 滚动到目标值，locale 指定千分位与货币格式。',
      render: () => <RollingNumberMountLocaleDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { RollingNumber } from '@/components/ui/rolling-number'

export function Example() {
  const [runKey, setRunKey] = React.useState(0)
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-baseline gap-8">
        <RollingNumber key={\`cn-\${runKey}\`} value={48290} animateOnMount prefix="¥" />
        <RollingNumber
          key={\`us-\${runKey}\`}
          value={1248500}
          animateOnMount
          locale="en-US"
          format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
        />
        <RollingNumber
          key={\`de-\${runKey}\`}
          value={3640.5}
          animateOnMount
          locale="de-DE"
          format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
          suffix=" €"
        />
      </div>
      <Button size="sm" variant="secondary" onClick={() => setRunKey((k) => k + 1)}>
        重播入场动画
      </Button>
    </div>
  )
}`,
    },
  ],
}

export default demo
