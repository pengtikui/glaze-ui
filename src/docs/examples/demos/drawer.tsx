import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import { useToast } from '@/components/ui/toast'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function DrawerListDetailDemo() {
  const nodes = [
    { id: 'cn-sh-01', name: '华东主节点', cpu: 42, mem: 61, status: 'normal' as const },
    { id: 'ap-sg-02', name: '新加坡边缘', cpu: 84, mem: 78, status: 'warning' as const },
  ]
  const [active, setActive] = React.useState<(typeof nodes)[number] | null>(null)
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      {nodes.map((node) => (
        <button
          key={node.id}
          type="button"
          onClick={() => setActive(node)}
          className="flex cursor-pointer items-center justify-between rounded-inner bg-glaze-n25 px-4 py-3 text-start transition-colors hover:bg-glaze-n150"
        >
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-glaze-n900">{node.name}</span>
            <span className="font-glaze-mono text-2xs text-glaze-n600">{node.id}</span>
          </div>
          <StatusPill status={node.status} size="sm">{node.status === 'normal' ? '健康' : '高负载'}</StatusPill>
        </button>
      ))}
      <Drawer
        open={Boolean(active)}
        onOpenChange={(open) => {
          if (!open) setActive(null)
        }}
      >
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{active ? `${active.name} (${active.id})` : ''}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            {active && (
              <div className="flex flex-col gap-4">
                <Meter value={active.cpu}>
                  <MeterLabel>CPU 负载</MeterLabel>
                  <MeterValue>{`${active.cpu}%`}</MeterValue>
                </Meter>
                <Meter value={active.mem}>
                  <MeterLabel>内存占用</MeterLabel>
                  <MeterValue>{`${active.mem}%`}</MeterValue>
                </Meter>
              </div>
            )}
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  )
}

function DrawerHeroDemo() {
  const [rightOpen, setRightOpen] = React.useState(false)
  const [bottomOpen, setBottomOpen] = React.useState(false)
  return (
    <div className="flex flex-wrap gap-2.5">
      <Drawer
        open={rightOpen}
        onOpenChange={setRightOpen}
      >
        <DrawerTrigger render={<Button variant="primary">右侧抽屉</Button>} />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>节点配置检查</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <StatusPill status="normal">检查全部通过</StatusPill>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
      <Drawer
        open={bottomOpen}
        onOpenChange={setBottomOpen}
        swipeDirection="down"
      >
        <DrawerTrigger render={<Button variant="secondary">底部抽屉</Button>} />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>快捷操作</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <div className="flex flex-wrap gap-2.5">
              <Button variant="secondary">重启节点</Button>
              <Button variant="secondary">导出日志</Button>
            </div>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  )
}

function DrawerLeftDemo() {
  return (
    <Drawer swipeDirection="left">
      <DrawerTrigger render={<Button variant="secondary">筛选</Button>} />
      <DrawerContent className="w-[min(560px,calc(100vw-24px))]">
        <DrawerHeader>
          <DrawerTitle>筛选订单</DrawerTitle>
          <DrawerDescription>已选 3 项</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="flex flex-col gap-3">
          <Input placeholder="订单号" />
          <Input placeholder="收货城市" />
        </DrawerBody>
        <DrawerFooter className="justify-between">
          <Button variant="ghost">重置</Button>
          <DrawerClose render={<Button>应用</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

function DrawerFormFooterDemo() {
  const toast = useToast()
  const [open, setOpen] = React.useState(false)
  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
    >
      <DrawerTrigger render={<Button variant="soft">新建规则</Button>} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>新建告警规则</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <div className="flex flex-col gap-4">
            <Field name="rule">
              <FieldLabel>规则名称</FieldLabel>
              <Input defaultValue="CPU 持续超载告警" />
            </Field>
            <Slider defaultValue={85}>
              <div className="flex items-center justify-between">
                <SliderLabel>触发阈值</SliderLabel>
                <SliderValue>{([value]) => `${value}%`}</SliderValue>
              </div>
              <SliderControl />
            </Slider>
            <label className="flex cursor-pointer items-center justify-between rounded-inner bg-glaze-n25 px-4 py-3 text-sm font-medium">
              <span>同时通知飞书群</span>
              <Switch defaultChecked />
            </label>
          </div>
        </DrawerBody>
        <DrawerFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            取消
          </Button>
          <Button
            onClick={() => {
              setOpen(false)
              toast({ title: '告警规则已启用', status: 'normal' })
            }}
          >
            保存
          </Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <DrawerHeroDemo />,
    code: `import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex gap-2.5">
      <Drawer>
        <DrawerTrigger render={<Button>右侧抽屉</Button>} />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>节点配置检查</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <StatusPill status="normal">检查全部通过</StatusPill>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
      <Drawer swipeDirection="down">
        <DrawerTrigger render={<Button variant="secondary">底部抽屉</Button>} />
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>快捷操作</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <div className="flex flex-wrap gap-2.5">
              <Button variant="secondary">重启节点</Button>
              <Button variant="secondary">导出日志</Button>
            </div>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'form-with-footer',
      title: '底部操作栏',
      minHeight: 150,
      render: () => <DrawerFormFooterDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { Input } from '@/components/ui/input'

export function Example() {
  const [open, setOpen] = React.useState(false)
  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
    >
      <DrawerTrigger render={<Button variant="soft">新建规则</Button>} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>新建告警规则</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <Input defaultValue="CPU 持续超载告警" />
        </DrawerBody>
        <DrawerFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>取消</Button>
          <Button onClick={() => setOpen(false)}>保存</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}`,
    },
    {
      id: 'left-custom-width',
      title: '左侧滑出',
      description: '宽度直接写在 DrawerContent 的 className 上。',
      minHeight: 150,
      render: () => <DrawerLeftDemo />,
      code: `import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <Drawer swipeDirection="left">
      <DrawerTrigger render={<Button variant="secondary">筛选</Button>} />
      <DrawerContent className="w-[min(560px,calc(100vw-24px))]">
        <DrawerHeader>
          <DrawerTitle>筛选订单</DrawerTitle>
          <DrawerDescription>已选 3 项</DrawerDescription>
        </DrawerHeader>
        <DrawerBody className="flex flex-col gap-3">
          <Input placeholder="订单号" />
          <Input placeholder="收货城市" />
        </DrawerBody>
        <DrawerFooter className="justify-between">
          <Button variant="ghost">重置</Button>
          <DrawerClose render={<Button>应用</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}`,
    },
    {
      id: 'list-detail-drawer',
      title: '列表详情',
      render: () => <DrawerListDetailDemo />,
      code: `import * as React from 'react'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from '@/components/ui/drawer'
import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'

export function Example() {
  const [active, setActive] = React.useState<{ id: string; cpu: number } | null>(null)
  return (
    <>
      <button type="button" onClick={() => setActive({ id: 'cn-sh-01', cpu: 42 })}>查看节点</button>
      <Drawer
        open={Boolean(active)}
        onOpenChange={(o) => !o && setActive(null)}
      >
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>{active?.id ?? ''}</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            {active && <Meter value={active.cpu}><MeterLabel>CPU 负载</MeterLabel><MeterValue>{\`\${active.cpu}%\`}</MeterValue></Meter>}
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </>
  )
}`,
    },
    {
      id: 'top-and-no-close',
      title: '顶部弹出与隐藏关闭按钮',
      description: 'swipeDirection="up" 从顶部滑出；showCloseButton={false} 隐藏右上角关闭按钮。',
      render: () => (
        <Drawer swipeDirection="up">
          <DrawerTrigger render={<Button variant="secondary">顶部公告抽屉</Button>} />
          <DrawerContent showCloseButton={false}>
            <DrawerHeader>
              <DrawerTitle>维护窗口通知</DrawerTitle>
              <DrawerDescription>本周日 02:00 – 04:00 将进行网关证书轮换。</DrawerDescription>
            </DrawerHeader>
            <DrawerBody>
              <p className="m-0 text-sm text-glaze-n700">
                期间主备链路自动无感切换，长连接客户端将在 3 秒内自动重连。
              </p>
            </DrawerBody>
            <DrawerFooter>
              <DrawerClose render={<Button size="sm">知道了</Button>} />
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      ),
      code: `import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'

export function Example() {
  return (
    <Drawer swipeDirection="up">
      <DrawerTrigger render={<Button variant="secondary">顶部公告抽屉</Button>} />
      <DrawerContent showCloseButton={false}>
        <DrawerHeader>
          <DrawerTitle>维护窗口通知</DrawerTitle>
          <DrawerDescription>本周日 02:00 – 04:00 将进行网关证书轮换。</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>
          <p className="m-0 text-sm text-glaze-n700">期间主备链路自动无感切换。</p>
        </DrawerBody>
        <DrawerFooter>
          <DrawerClose render={<Button size="sm">知道了</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}`,
    },
  ],
}

export default demo
