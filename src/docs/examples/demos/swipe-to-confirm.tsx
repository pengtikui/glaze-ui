import * as React from 'react'
import { PowerIcon } from '@phosphor-icons/react'
import {
  SwipeToConfirm,
  SwipeToConfirmLabel,
  SwipeToConfirmThumb,
} from '@/components/ui/swipe-to-confirm'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const pay = () => new Promise((resolve) => setTimeout(resolve, 1200))

function SwipeToConfirmHeroDemo() {
  return (
    <SwipeToConfirm onConfirm={pay} resetAfter={2400} className="max-w-xs">
      <SwipeToConfirmLabel>滑动付款 ¥128.00</SwipeToConfirmLabel>
      <SwipeToConfirmThumb />
    </SwipeToConfirm>
  )
}

function SwipeToConfirmErrorDemo() {
  const attempts = React.useRef(0)

  async function transfer() {
    await new Promise((resolve) => setTimeout(resolve, 900))
    attempts.current += 1
    if (attempts.current === 1) throw new Error('timeout')
  }

  return (
    <SwipeToConfirm variant="secondary" onConfirm={transfer} className="max-w-xs">
      <SwipeToConfirmLabel>
        {(status) =>
          ({
            idle: '滑动转出 ¥5,000',
            pending: '正在转账',
            confirmed: '已转出',
            error: '网络超时，再滑一次',
          })[status]
        }
      </SwipeToConfirmLabel>
      <SwipeToConfirmThumb />
    </SwipeToConfirm>
  )
}

function SwipeToConfirmDangerDemo() {
  return (
    <SwipeToConfirm variant="danger" size="lg" resetAfter={2000} className="max-w-sm">
      <SwipeToConfirmLabel>滑动关闭服务器</SwipeToConfirmLabel>
      <SwipeToConfirmThumb>
        <PowerIcon size={20} weight="bold" />
      </SwipeToConfirmThumb>
    </SwipeToConfirm>
  )
}

function SwipeToConfirmDisabledDemo() {
  return (
    <SwipeToConfirm disabled className="max-w-xs">
      <SwipeToConfirmLabel>余额不足</SwipeToConfirmLabel>
      <SwipeToConfirmThumb />
    </SwipeToConfirm>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    minHeight: 180,
    render: () => <SwipeToConfirmHeroDemo />,
    code: `import { SwipeToConfirm, SwipeToConfirmLabel, SwipeToConfirmThumb } from '@/components/ui/swipe-to-confirm'

const pay = () => new Promise((resolve) => setTimeout(resolve, 1200))

export function Example() {
  return (
    <SwipeToConfirm onConfirm={pay} resetAfter={2400} className="max-w-xs">
      <SwipeToConfirmLabel>滑动付款 ¥128.00</SwipeToConfirmLabel>
      <SwipeToConfirmThumb />
    </SwipeToConfirm>
  )
}`,
  },
  examples: [
    {
      id: 'error',
      title: '失败后重试',
      description: 'onConfirm 返回的 Promise 失败时滑块退回起点。SwipeToConfirmLabel 接收函数，按状态返回文字。',
      minHeight: 180,
      render: () => <SwipeToConfirmErrorDemo />,
      code: `import * as React from 'react'
import { SwipeToConfirm, SwipeToConfirmLabel, SwipeToConfirmThumb } from '@/components/ui/swipe-to-confirm'

export function Example() {
  const attempts = React.useRef(0)

  async function transfer() {
    await new Promise((resolve) => setTimeout(resolve, 900))
    attempts.current += 1
    if (attempts.current === 1) throw new Error('timeout')
  }

  return (
    <SwipeToConfirm variant="secondary" onConfirm={transfer} className="max-w-xs">
      <SwipeToConfirmLabel>
        {(status) =>
          ({
            idle: '滑动转出 ¥5,000',
            pending: '正在转账',
            confirmed: '已转出',
            error: '网络超时，再滑一次',
          })[status]
        }
      </SwipeToConfirmLabel>
      <SwipeToConfirmThumb />
    </SwipeToConfirm>
  )
}`,
    },
    {
      id: 'danger',
      title: '危险操作',
      description: 'SwipeToConfirmThumb 里放静止时的图标。',
      minHeight: 180,
      render: () => <SwipeToConfirmDangerDemo />,
      code: `import { PowerIcon } from '@phosphor-icons/react'
import { SwipeToConfirm, SwipeToConfirmLabel, SwipeToConfirmThumb } from '@/components/ui/swipe-to-confirm'

export function Example() {
  return (
    <SwipeToConfirm variant="danger" size="lg" resetAfter={2000} className="max-w-sm">
      <SwipeToConfirmLabel>滑动关闭服务器</SwipeToConfirmLabel>
      <SwipeToConfirmThumb>
        <PowerIcon size={20} weight="bold" />
      </SwipeToConfirmThumb>
    </SwipeToConfirm>
  )
}`,
    },
    {
      id: 'disabled',
      title: '禁用',
      minHeight: 140,
      render: () => <SwipeToConfirmDisabledDemo />,
      code: `import { SwipeToConfirm, SwipeToConfirmLabel, SwipeToConfirmThumb } from '@/components/ui/swipe-to-confirm'

export function Example() {
  return (
    <SwipeToConfirm disabled className="max-w-xs">
      <SwipeToConfirmLabel>余额不足</SwipeToConfirmLabel>
      <SwipeToConfirmThumb />
    </SwipeToConfirm>
  )
}`,
    },
  ],
}

export default demo
