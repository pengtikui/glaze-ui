import * as React from 'react'
import { PhoneDisconnectIcon } from '@phosphor-icons/react'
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
  FloatingPanelMaximize,
  FloatingPanelTitle,
  FloatingPanelTrigger,
} from '@/components/ui/floating-panel'
import { Textarea } from '@/components/ui/textarea'
import type { ComponentDemoGroup } from '@/docs/examples/types'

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
            <PhoneDisconnectIcon size={16} weight="fill" />
            挂断
          </FloatingPanelClose>
        </FloatingPanelBody>
      </FloatingPanelContent>
    </FloatingPanel>
  )
}

const demo: ComponentDemoGroup = {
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
      code: `import { PhoneDisconnectIcon } from '@phosphor-icons/react'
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
            <PhoneDisconnectIcon size={16} weight="fill" />
            挂断
          </FloatingPanelClose>
        </FloatingPanelBody>
      </FloatingPanelContent>
    </FloatingPanel>
  )
}`,
    },
  ],
}

export default demo
