import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useToast } from '@/components/ui/toast'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const RELEASE_NOTES = [
  { title: '订单导出', body: '导出可按时间范围筛选，单次最多 10 万行。' },
  { title: '告警规则', body: '新增按服务分组的静默时段。' },
  { title: '成员权限', body: '只读成员不再能看到账单页。' },
  { title: '单点登录', body: '修复了登录回跳后偶尔停在空白页的问题。' },
  { title: '仪表盘', body: '图表加载时间缩短约 40%。' },
  { title: '开放接口', body: 'v1 接口将于明年 3 月下线，请尽快迁移到 v2。' },
]

function DialogControlledFormDemo() {
  const toast = useToast()
  const [open, setOpen] = React.useState(false)
  const [name, setName] = React.useState('Grafana')
  const [url, setUrl] = React.useState('https://metrics.internal')

  const handleSave = (e: React.SubmitEvent) => {
    e.preventDefault()
    setOpen(false)
    toast({ title: `已保存服务「${name}」`, description: url, status: 'normal' })
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button variant="primary">编辑</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>编辑监控入口</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <form id="edit-service-form" onSubmit={handleSave} className="flex flex-col gap-3">
            <Field name="name">
              <FieldLabel>服务名称</FieldLabel>
              <Input value={name} onChange={(e) => setName(e.target.value)} required />
            </Field>
            <Field name="url">
              <FieldLabel>访问地址</FieldLabel>
              <Input value={url} onChange={(e) => setUrl(e.target.value)} required />
            </Field>
          </form>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            取消
          </Button>
          <Button type="submit" form="edit-service-form">
            保存
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function DialogNestedDemo() {
  const toast = useToast()
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary">发布设置</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>集群发布设置</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between rounded-inner bg-glaze-n25 p-3.5">
              <div className="flex flex-col">
                <span className="text-sm font-semibold">清理全部边缘缓存</span>
                <span className="text-xs text-glaze-n600">将触发全球节点回源刷新</span>
              </div>
              <Dialog>
                <DialogTrigger render={<Button size="sm" variant="danger">清理</Button>} />
                <DialogContent className="max-w-[400px]">
                  <DialogHeader>
                    <DialogTitle>确认清理缓存？</DialogTitle>
                    <DialogDescription>清理后约 30 秒内回源带宽会短暂上升。</DialogDescription>
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button size="sm" variant="secondary">返回</Button>} />
                    <DialogClose
                      render={
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => toast({ title: '缓存清理已开始', status: 'warning' })}
                        >
                          确认清理
                        </Button>
                      }
                    />
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary">完成</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <Dialog>
        <DialogTrigger render={<Button variant="primary">新增服务</Button>} />
        <DialogContent>
          <DialogHeader>
            <DialogTitle>新增服务入口</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <Input placeholder="服务名称，例如 Grafana" />
          </DialogBody>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary">取消</Button>} />
            <DialogClose render={<Button variant="primary">保存</Button>} />
          </DialogFooter>
        </DialogContent>
      </Dialog>
    ),
    code: `import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="primary">新增服务</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>新增服务入口</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Input placeholder="服务名称，例如 Grafana" />
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary">取消</Button>} />
          <DialogClose render={<Button variant="primary">保存</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,
  },
  examples: [
    {
      id: 'controlled-form',
      title: '受控表单',
      minHeight: 150,
      render: () => <DialogControlledFormDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export function Example() {
  const [open, setOpen] = React.useState(false)
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={<Button>编辑</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>编辑监控入口</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Input defaultValue="Grafana" />
        </DialogBody>
        <DialogFooter>
          <Button onClick={() => setOpen(false)}>保存</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,
    },
    {
      id: 'nested-dialogs',
      title: '嵌套对话框',
      minHeight: 150,
      render: () => <DialogNestedDemo />,
      code: `import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

export function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="secondary">发布设置</Button>} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>集群发布设置</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <Dialog>
            <DialogTrigger render={<Button size="sm" variant="danger">清理</Button>} />
            <DialogContent className="max-w-[400px]">
              <DialogHeader>
                <DialogTitle>确认清理缓存？</DialogTitle>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button size="sm" variant="danger">确认清理</Button>} />
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary">完成</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,
    },
    {
      id: 'wide-scrollable',
      title: '宽度与滚动',
      minHeight: 150,
      render: () => (
        <Dialog>
          <DialogTrigger render={<Button variant="soft">发布说明</Button>} />
          <DialogContent className="max-w-[620px]">
            <DialogHeader>
              <DialogTitle>v2.0 发布说明</DialogTitle>
              <DialogDescription>共 6 项更新</DialogDescription>
            </DialogHeader>
            <DialogBody>
              <div className="flex flex-col gap-3 text-sm leading-relaxed text-glaze-n700">
                {RELEASE_NOTES.map((note) => (
                  <div key={note.title} className="rounded-inner bg-glaze-n25 p-3.5">
                    <strong className="text-glaze-n900">{note.title}</strong>
                    <p className="m-0 mt-1">{note.body}</p>
                  </div>
                ))}
              </div>
            </DialogBody>
            <DialogFooter>
              <DialogClose render={<Button>知道了</Button>} />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ),
      code: `import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

const notes = [
  { title: '订单导出', body: '导出可按时间范围筛选，单次最多 10 万行。' },
  { title: '告警规则', body: '新增按服务分组的静默时段。' },
  { title: '成员权限', body: '只读成员不再能看到账单页。' },
]

export function Example() {
  return (
    <Dialog>
      <DialogTrigger render={<Button variant="soft">发布说明</Button>} />
      <DialogContent className="max-w-[620px]">
        <DialogHeader>
          <DialogTitle>v2.0 发布说明</DialogTitle>
          <DialogDescription>共 3 项更新</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col gap-3">
            {notes.map((note) => (
              <div key={note.title} className="rounded-inner bg-glaze-n25 p-3.5">
                <strong>{note.title}</strong>
                <p className="m-0 mt-1">{note.body}</p>
              </div>
            ))}
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button>知道了</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,
    },
    {
      id: 'no-close-button',
      title: '隐藏关闭按钮与禁止点遮罩关闭',
      description: 'showCloseButton={false} 隐藏关闭按钮，disablePointerDismissal 禁止点遮罩关闭，仍可按 Esc 关闭。',
      render: () => (
        <Dialog disablePointerDismissal>
          <DialogTrigger render={<Button variant="secondary">必读协议</Button>} />
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle>数据合规更新</DialogTitle>
              <DialogDescription>请阅读并确认新版数据处理条款后再继续使用。</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary">暂不同意</Button>} />
              <DialogClose render={<Button variant="primary">同意并继续</Button>} />
            </DialogFooter>
          </DialogContent>
        </Dialog>
      ),
      code: `import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

export function Example() {
  return (
    <Dialog disablePointerDismissal>
      <DialogTrigger render={<Button variant="secondary">必读协议</Button>} />
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>数据合规更新</DialogTitle>
          <DialogDescription>请阅读并确认新版数据处理条款后再继续使用。</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="secondary">暂不同意</Button>} />
          <DialogClose render={<Button variant="primary">同意并继续</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,
    },
  ],
}

export default demo
