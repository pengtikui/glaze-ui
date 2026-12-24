import * as React from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/toast'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function AlertDialogProgrammaticDemo() {
  const toast = useToast()
  const [target, setTarget] = React.useState<string | null>(null)
  const items = ['nas-volume-01', 'edge-cache-sg']
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      {items.map((id) => (
        <div key={id} className="flex items-center justify-between rounded-inner bg-glaze-n25 px-4 py-2.5">
          <span className="font-glaze-mono text-sm font-medium">{id}</span>
          <Button size="sm" variant="danger" onClick={() => setTarget(id)}>
            卸载
          </Button>
        </div>
      ))}
      <AlertDialog
        open={Boolean(target)}
        onOpenChange={(open) => {
          if (!open) setTarget(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{`卸载卷 ${target ?? ''}？`}</AlertDialogTitle>
            <AlertDialogDescription>
              卸载后正在写入的容器将暂时无法访问该卷，但数据不会被删除。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>保留挂载</AlertDialogCancel>
            <AlertDialogAction
              variant="danger"
              onClick={() => toast({ title: `已卸载 ${target}`, status: 'warning' })}
            >
              确认卸载
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function AlertDialogControlledDemo() {
  const toast = useToast()
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger render={<Button variant="soft">发布</Button>} />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>发布 v2.4.0 到生产环境？</AlertDialogTitle>
            <AlertDialogDescription>将分批滚动更新 14 个边缘节点，预计耗时 2 分钟。</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>暂不发布</AlertDialogCancel>
            <AlertDialogAction onClick={() => toast({ title: 'v2.4.0 开始发布', status: 'normal' })}>
              开始发布
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function AlertDialogGatedDemo() {
  const [confirmText, setConfirmText] = React.useState('')
  const [open, setOpen] = React.useState(false)
  const toast = useToast()

  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (!next) setConfirmText('')
      }}
    >
      <AlertDialogTrigger render={<Button variant="soft" hue="peach">重置测试环境</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>输入环境名以确认重置</AlertDialogTitle>
          <AlertDialogDescription>
            请输入 <code className="font-glaze-mono font-semibold">staging</code> 以解锁确认按钮。
          </AlertDialogDescription>
        </AlertDialogHeader>
        <Input
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          placeholder="staging"
          className="font-glaze-mono"
        />
        <AlertDialogFooter>
          <AlertDialogCancel>取消</AlertDialogCancel>
          <AlertDialogAction
            variant="danger"
            disabled={confirmText !== 'staging'}
            onClick={() => toast({ title: '测试环境已重置', status: 'warning' })}
          >
            确认重置
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="danger">销毁节点</Button>} />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>确认销毁该节点？</AlertDialogTitle>
            <AlertDialogDescription>此操作不可撤销，该节点上的临时缓存卷将被永久清除。</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction variant="danger">确认销毁</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    ),
    code: `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="danger">销毁节点</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>确认销毁该节点？</AlertDialogTitle>
          <AlertDialogDescription>此操作不可撤销，该节点上的临时缓存卷将被永久清除。</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>取消</AlertDialogCancel>
          <AlertDialogAction variant="danger">确认销毁</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}`,
  },
  examples: [
    {
      id: 'non-destructive',
      title: '普通确认',
      description: 'AlertDialogAction 不传 variant 时是普通确认按钮。',
      minHeight: 150,
      render: () => <AlertDialogControlledDemo />,
      code: `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="soft">发布</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>发布 v2.4.0 到生产环境？</AlertDialogTitle>
          <AlertDialogDescription>将分批滚动更新 14 个边缘节点，预计耗时 2 分钟。</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>暂不发布</AlertDialogCancel>
          <AlertDialogAction onClick={() => console.log('deploy started')}>开始发布</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}`,
    },
    {
      id: 'programmatic-shared',
      title: '共用确认框',
      description: '不放 AlertDialogTrigger，用 open 控制，多个列表项共用一个确认框。',
      render: () => <AlertDialogProgrammaticDemo />,
      code: `import * as React from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

export function Example() {
  const [target, setTarget] = React.useState<string | null>(null)
  return (
    <>
      <Button size="sm" variant="danger" onClick={() => setTarget('nas-volume-01')}>卸载</Button>
      <AlertDialog open={Boolean(target)} onOpenChange={(open) => !open && setTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{\`卸载卷 \${target ?? ''}？\`}</AlertDialogTitle>
            <AlertDialogDescription>卸载后正在写入的容器将暂时无法访问该卷。</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction variant="danger" onClick={() => setTarget(null)}>
              确认卸载
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}`,
    },
    {
      id: 'gated-confirm',
      title: '二次输入解锁确认',
      description: 'AlertDialogAction 继承 ButtonProps，支持 disabled、variant、hue 等属性。',
      render: () => <AlertDialogGatedDemo />,
      code: `import * as React from 'react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function Example() {
  const [confirmText, setConfirmText] = React.useState('')
  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="soft" hue="peach">重置测试环境</Button>} />
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>输入环境名以确认重置</AlertDialogTitle>
          <AlertDialogDescription>请输入 staging 以解锁确认按钮。</AlertDialogDescription>
        </AlertDialogHeader>
        <Input value={confirmText} onChange={(e) => setConfirmText(e.target.value)} placeholder="staging" />
        <AlertDialogFooter>
          <AlertDialogCancel>取消</AlertDialogCancel>
          <AlertDialogAction variant="danger" disabled={confirmText !== 'staging'}>
            确认重置
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}`,
    },
  ],
}

export default demo
