import * as React from 'react'
import { LockSimple, PhoneDisconnect, Power } from '@phosphor-icons/react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Confetti, ConfettiButton, useConfetti, type ConfettiActions } from '@/components/ui/confetti'
import {
  FloatingPanel,
  FloatingPanelActions,
  FloatingPanelBody,
  FloatingPanelClose,
  FloatingPanelCollapse,
  FloatingPanelContent,
  FloatingPanelHandle,
  FloatingPanelHeader,
  FloatingPanelMaximize,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from '@/components/ui/floating-panel'
import { SortableList, SortableListHandle, SortableListItem } from '@/components/ui/sortable-list'
import { SwipeToConfirm, SwipeToConfirmLabel, SwipeToConfirmThumb } from '@/components/ui/swipe-to-confirm'
import { Textarea } from '@/components/ui/textarea'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const pay = () => new Promise((resolve) => setTimeout(resolve, 1200))

const STOPS = [
  { id: 'museum', name: '省博物馆', time: '2 小时' },
  { id: 'lunch', name: '老城区午饭', time: '1 小时' },
  { id: 'lake', name: '东湖骑行', time: '1.5 小时' },
  { id: 'tower', name: '黄鹤楼', time: '1 小时' },
]

const PHOTOS = [
  { id: 'sunrise', src: '/photos/sunrise.svg', alt: '群山日出' },
  { id: 'lake', src: '/photos/lake.svg', alt: '湖上帆船' },
  { id: 'forest', src: '/photos/forest.svg', alt: '松林' },
  { id: 'camp', src: '/photos/camp.svg', alt: '星空下的帐篷' },
  { id: 'coast', src: '/photos/coast.svg', alt: '海边灯塔' },
  { id: 'dunes', src: '/photos/dunes.svg', alt: '沙丘' },
]

const STEPS = [
  { id: 'submit', name: '提交申请', locked: true },
  { id: 'manager', name: '直属主管审批', locked: false },
  { id: 'finance', name: '财务复核', locked: false },
  { id: 'legal', name: '法务复核', locked: false },
]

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
        <Power size={20} weight="bold" />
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

function SortableListHeroDemo() {
  const [stops, setStops] = React.useState(STOPS)

  return (
    <SortableList
      items={stops}
      onItemsChange={setStops}
      itemToStringLabel={(stop) => stop.name}
      className="w-full max-w-sm"
    >
      {stops.map((stop) => (
        <SortableListItem key={stop.id} value={stop.id}>
          <SortableListHandle />
          <span className="flex-1 font-medium">{stop.name}</span>
          <span className="text-xs text-glaze-n600">{stop.time}</span>
        </SortableListItem>
      ))}
    </SortableList>
  )
}

function SortableListWholeRowDemo() {
  const [columns, setColumns] = React.useState(['姓名', '部门', '入职日期', '邮箱'])

  return (
    <SortableList items={columns} onItemsChange={setColumns} className="w-full max-w-xs gap-1.5">
      {columns.map((column) => (
        <SortableListItem key={column} value={column}>
          {column}
        </SortableListItem>
      ))}
    </SortableList>
  )
}

function SortableListHorizontalDemo() {
  const [photos, setPhotos] = React.useState(PHOTOS)

  return (
    <SortableList
      orientation="horizontal"
      items={photos}
      onItemsChange={setPhotos}
      itemToStringLabel={(photo) => photo.alt}
      className="grid w-full max-w-md grid-cols-3"
    >
      {photos.map((photo) => (
        <SortableListItem key={photo.id} value={photo.id} className="overflow-hidden p-0">
          <img src={photo.src} alt={photo.alt} draggable={false} className="aspect-4/3 w-full object-cover" />
        </SortableListItem>
      ))}
    </SortableList>
  )
}

function SortableListLockedDemo() {
  const [steps, setSteps] = React.useState(STEPS)

  return (
    <SortableList
      items={steps}
      onItemsChange={(next) => next[0].locked && setSteps(next)}
      itemToStringLabel={(step) => step.name}
      className="w-full max-w-sm"
    >
      {steps.map((step) => (
        <SortableListItem key={step.id} value={step.id} disabled={step.locked}>
          {step.locked ? (
            <LockSimple size={16} className="mx-1 text-glaze-n500" />
          ) : (
            <SortableListHandle />
          )}
          {step.name}
        </SortableListItem>
      ))}
    </SortableList>
  )
}

function FloatingPanelHeroDemo() {
  const boundsRef = React.useRef<HTMLDivElement>(null)

  return (
    <div
      ref={boundsRef}
      className="relative flex h-100 w-full items-center justify-center overflow-hidden rounded-inner bg-glaze-n25"
    >
      <FloatingPanel defaultOpen defaultSize={{ width: 280, height: 220 }}>
        <FloatingPanelTrigger render={<Button variant="secondary" />}>打开便签</FloatingPanelTrigger>
        <FloatingPanelContent
          container={boundsRef}
          placement="top-right"
          minSize={{ width: 220, height: 160 }}
        >
          <FloatingPanelHeader>
            <FloatingPanelHandle />
            <FloatingPanelTitle>会议便签</FloatingPanelTitle>
            <FloatingPanelActions>
              <FloatingPanelCollapse />
              <FloatingPanelMaximize />
              <FloatingPanelClose />
            </FloatingPanelActions>
          </FloatingPanelHeader>
          <FloatingPanelBody>
            <Textarea
              aria-label="便签内容"
              defaultValue={'周五前确认场地\n问行政要投影仪'}
              className="h-full max-h-none min-h-24 resize-none"
            />
          </FloatingPanelBody>
        </FloatingPanelContent>
      </FloatingPanel>
    </div>
  )
}

function FloatingPanelWindowDemo() {
  return (
    <FloatingPanel defaultSize={{ width: 300, height: 260 }}>
      <FloatingPanelTrigger render={<Button />}>接听来电</FloatingPanelTrigger>
      <FloatingPanelContent placement="bottom-right" resizable={false}>
        <FloatingPanelHeader>
          <FloatingPanelHandle />
          <FloatingPanelTitle>通话中</FloatingPanelTitle>
          <FloatingPanelActions>
            <FloatingPanelCollapse />
            <FloatingPanelClose />
          </FloatingPanelActions>
        </FloatingPanelHeader>
        <FloatingPanelBody className="flex flex-col items-center justify-center gap-3">
          <Avatar size="lg">
            <AvatarFallback>周</AvatarFallback>
          </Avatar>
          <span className="text-base font-semibold text-glaze-n900">周雨</span>
          <span className="text-sm text-glaze-n600 tabular-nums">02:14</span>
          <FloatingPanelClose render={<Button variant="danger" />}>
            <PhoneDisconnect size={16} weight="fill" />
            挂断
          </FloatingPanelClose>
        </FloatingPanelBody>
      </FloatingPanelContent>
    </FloatingPanel>
  )
}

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

export const INTERACTIONS_DEMOS: Record<string, ComponentDemoGroup> = {
  'swipe-to-confirm': {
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
        code: `import { Power } from '@phosphor-icons/react'
import { SwipeToConfirm, SwipeToConfirmLabel, SwipeToConfirmThumb } from '@/components/ui/swipe-to-confirm'

export function Example() {
  return (
    <SwipeToConfirm variant="danger" size="lg" resetAfter={2000} className="max-w-sm">
      <SwipeToConfirmLabel>滑动关闭服务器</SwipeToConfirmLabel>
      <SwipeToConfirmThumb>
        <Power size={20} weight="bold" />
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
  },
  'sortable-list': {
    hero: {
      minHeight: 320,
      render: () => <SortableListHeroDemo />,
      code: `import * as React from 'react'
import { SortableList, SortableListHandle, SortableListItem } from '@/components/ui/sortable-list'

const STOPS = [
  { id: 'museum', name: '省博物馆', time: '2 小时' },
  { id: 'lunch', name: '老城区午饭', time: '1 小时' },
  { id: 'lake', name: '东湖骑行', time: '1.5 小时' },
  { id: 'tower', name: '黄鹤楼', time: '1 小时' },
]

export function Example() {
  const [stops, setStops] = React.useState(STOPS)

  return (
    <SortableList
      items={stops}
      onItemsChange={setStops}
      itemToStringLabel={(stop) => stop.name}
      className="w-full max-w-sm"
    >
      {stops.map((stop) => (
        <SortableListItem key={stop.id} value={stop.id}>
          <SortableListHandle />
          <span className="flex-1 font-medium">{stop.name}</span>
          <span className="text-xs text-glaze-n600">{stop.time}</span>
        </SortableListItem>
      ))}
    </SortableList>
  )
}`,
    },
    examples: [
      {
        id: 'whole-row',
        title: '拖动整行',
        description: '不放 SortableListHandle 时，整行都能拖。',
        minHeight: 260,
        render: () => <SortableListWholeRowDemo />,
        code: `import * as React from 'react'
import { SortableList, SortableListItem } from '@/components/ui/sortable-list'

export function Example() {
  const [columns, setColumns] = React.useState(['姓名', '部门', '入职日期', '邮箱'])

  return (
    <SortableList items={columns} onItemsChange={setColumns} className="w-full max-w-xs gap-1.5">
      {columns.map((column) => (
        <SortableListItem key={column} value={column}>
          {column}
        </SortableListItem>
      ))}
    </SortableList>
  )
}`,
      },
      {
        id: 'horizontal',
        title: '横排和网格',
        description: 'orientation 横排，自动换行；固定列数用 grid 类名。',
        minHeight: 340,
        render: () => <SortableListHorizontalDemo />,
        code: `import * as React from 'react'
import { SortableList, SortableListItem } from '@/components/ui/sortable-list'

const PHOTOS = [
  { id: 'sunrise', src: '/photos/sunrise.svg', alt: '群山日出' },
  { id: 'lake', src: '/photos/lake.svg', alt: '湖上帆船' },
  { id: 'forest', src: '/photos/forest.svg', alt: '松林' },
  { id: 'camp', src: '/photos/camp.svg', alt: '星空下的帐篷' },
  { id: 'coast', src: '/photos/coast.svg', alt: '海边灯塔' },
  { id: 'dunes', src: '/photos/dunes.svg', alt: '沙丘' },
]

export function Example() {
  const [photos, setPhotos] = React.useState(PHOTOS)

  return (
    <SortableList
      orientation="horizontal"
      items={photos}
      onItemsChange={setPhotos}
      itemToStringLabel={(photo) => photo.alt}
      className="grid w-full max-w-md grid-cols-3"
    >
      {photos.map((photo) => (
        <SortableListItem key={photo.id} value={photo.id} className="overflow-hidden p-0">
          <img src={photo.src} alt={photo.alt} draggable={false} className="aspect-4/3 w-full object-cover" />
        </SortableListItem>
      ))}
    </SortableList>
  )
}`,
      },
      {
        id: 'locked',
        title: '固定某一项',
        minHeight: 280,
        render: () => <SortableListLockedDemo />,
        code: `import * as React from 'react'
import { LockSimple } from '@phosphor-icons/react'
import { SortableList, SortableListHandle, SortableListItem } from '@/components/ui/sortable-list'

const STEPS = [
  { id: 'submit', name: '提交申请', locked: true },
  { id: 'manager', name: '直属主管审批', locked: false },
  { id: 'finance', name: '财务复核', locked: false },
  { id: 'legal', name: '法务复核', locked: false },
]

export function Example() {
  const [steps, setSteps] = React.useState(STEPS)

  return (
    <SortableList
      items={steps}
      onItemsChange={(next) => next[0].locked && setSteps(next)}
      itemToStringLabel={(step) => step.name}
      className="w-full max-w-sm"
    >
      {steps.map((step) => (
        <SortableListItem key={step.id} value={step.id} disabled={step.locked}>
          {step.locked ? (
            <LockSimple size={16} className="mx-1 text-glaze-n500" />
          ) : (
            <SortableListHandle />
          )}
          {step.name}
        </SortableListItem>
      ))}
    </SortableList>
  )
}`,
      },
    ],
  },
  'floating-panel': {
    hero: {
      minHeight: 440,
      render: () => <FloatingPanelHeroDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  FloatingPanel,
  FloatingPanelActions,
  FloatingPanelBody,
  FloatingPanelClose,
  FloatingPanelCollapse,
  FloatingPanelContent,
  FloatingPanelHandle,
  FloatingPanelHeader,
  FloatingPanelMaximize,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from '@/components/ui/floating-panel'
import { Textarea } from '@/components/ui/textarea'

export function Example() {
  const boundsRef = React.useRef<HTMLDivElement>(null)

  return (
    <div
      ref={boundsRef}
      className="relative flex h-100 w-full items-center justify-center overflow-hidden rounded-inner bg-glaze-n25"
    >
      <FloatingPanel defaultOpen defaultSize={{ width: 280, height: 220 }}>
        <FloatingPanelTrigger render={<Button variant="secondary" />}>打开便签</FloatingPanelTrigger>
        <FloatingPanelContent
          container={boundsRef}
          placement="top-right"
          minSize={{ width: 220, height: 160 }}
        >
          <FloatingPanelHeader>
            <FloatingPanelHandle />
            <FloatingPanelTitle>会议便签</FloatingPanelTitle>
            <FloatingPanelActions>
              <FloatingPanelCollapse />
              <FloatingPanelMaximize />
              <FloatingPanelClose />
            </FloatingPanelActions>
          </FloatingPanelHeader>
          <FloatingPanelBody>
            <Textarea
              aria-label="便签内容"
              defaultValue={'周五前确认场地\\n问行政要投影仪'}
              className="h-full max-h-none min-h-24 resize-none"
            />
          </FloatingPanelBody>
        </FloatingPanelContent>
      </FloatingPanel>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'window',
        title: '浮在整个页面上',
        description: '不传 container 时可以拖到窗口任意位置，手机上改为贴在底部。',
        minHeight: 160,
        render: () => <FloatingPanelWindowDemo />,
        code: `import { PhoneDisconnect } from '@phosphor-icons/react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  FloatingPanel,
  FloatingPanelActions,
  FloatingPanelBody,
  FloatingPanelClose,
  FloatingPanelCollapse,
  FloatingPanelContent,
  FloatingPanelHandle,
  FloatingPanelHeader,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from '@/components/ui/floating-panel'

export function Example() {
  return (
    <FloatingPanel defaultSize={{ width: 300, height: 260 }}>
      <FloatingPanelTrigger render={<Button />}>接听来电</FloatingPanelTrigger>
      <FloatingPanelContent placement="bottom-right" resizable={false}>
        <FloatingPanelHeader>
          <FloatingPanelHandle />
          <FloatingPanelTitle>通话中</FloatingPanelTitle>
          <FloatingPanelActions>
            <FloatingPanelCollapse />
            <FloatingPanelClose />
          </FloatingPanelActions>
        </FloatingPanelHeader>
        <FloatingPanelBody className="flex flex-col items-center justify-center gap-3">
          <Avatar size="lg">
            <AvatarFallback>周</AvatarFallback>
          </Avatar>
          <span className="text-base font-semibold text-glaze-n900">周雨</span>
          <span className="text-sm text-glaze-n600 tabular-nums">02:14</span>
          <FloatingPanelClose render={<Button variant="danger" />}>
            <PhoneDisconnect size={16} weight="fill" />
            挂断
          </FloatingPanelClose>
        </FloatingPanelBody>
      </FloatingPanelContent>
    </FloatingPanel>
  )
}`,
      },
    ],
  },
  confetti: {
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
  },
}
