import * as React from 'react'
import {
  Bell,
  Copy,
  Gear,
  Info,
  Lightning,
  SlidersHorizontal,
  Trash,
} from '@phosphor-icons/react'
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import {
  Alert,
  AlertAction,
  AlertClose,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/ui/alert'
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
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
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
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from '@/components/ui/preview-card'
import {
  Progress,
  ProgressLabel,
  ProgressRing,
  ProgressValue,
  SegmentedProgress,
} from '@/components/ui/progress'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import { SparkChart } from '@/components/ui/spark-chart'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import {
  createToaster,
  TOAST_POSITIONS,
  ToastProvider,
  useAnchoredToast,
  useToast,
  type ToastPosition,
} from '@/components/ui/toast'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import type { ComponentDemoGroup } from '@/docs/examples/types'
import type { Hue } from '@/lib/tokens'

const TEAM_AVATARS: { label: string; hue: Hue }[] = [
  { label: '林', hue: 'rose' },
  { label: '周', hue: 'aqua' },
  { label: '陈', hue: 'sky' },
  { label: '顾', hue: 'peach' },
  { label: '许', hue: 'mint' },
  { label: '沈', hue: 'lilac' },
]

const SIDE_LABEL = { top: '上方', right: '右侧', bottom: '下方', left: '左侧' } as const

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

  const handleSave = (e: React.FormEvent) => {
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
            <div className="flex items-center justify-between rounded-[16px] bg-glaze-n25 p-3.5">
              <div className="flex flex-col">
                <span className="text-[13px] font-bold">清理全部边缘缓存</span>
                <span className="text-[12px] text-glaze-n600">将触发全球节点回源刷新</span>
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

function AlertDialogProgrammaticDemo() {
  const toast = useToast()
  const [target, setTarget] = React.useState<string | null>(null)
  const items = ['nas-volume-01', 'edge-cache-sg']
  return (
    <div className="flex w-full max-w-sm flex-col gap-2">
      {items.map((id) => (
        <div key={id} className="flex items-center justify-between rounded-[14px] bg-glaze-n25 px-4 py-2.5">
          <span className="font-glaze-mono text-[13px] font-semibold">{id}</span>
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
          className="flex cursor-pointer items-center justify-between rounded-[16px] bg-glaze-n25 px-4 py-3 text-left transition-colors hover:bg-glaze-n150"
        >
          <div className="flex flex-col">
            <span className="text-[13px] font-bold text-glaze-n900">{node.name}</span>
            <span className="font-glaze-mono text-[11px] text-glaze-n600">{node.id}</span>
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

function AlertDialogControlledDemo() {
  const toast = useToast()
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger render={<Button variant="soft" hue="periwinkle">发布</Button>} />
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
      <DrawerTrigger render={<Button variant="soft" hue="sky">新建规则</Button>} />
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
            <Slider defaultValue={85} hue="coral">
              <div className="flex items-center justify-between">
                <SliderLabel>触发阈值</SliderLabel>
                <SliderValue>{([value]) => `${value}%`}</SliderValue>
              </div>
              <SliderControl />
            </Slider>
            <label className="flex cursor-pointer items-center justify-between rounded-[14px] bg-glaze-n25 px-4 py-3 text-[13px] font-semibold">
              <span>同时通知飞书群</span>
              <Switch defaultChecked hue="mint" />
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

function PopoverQuickTuneDemo() {
  const [rate, setRate] = React.useState(60)
  const [auto, setAuto] = React.useState(true)
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button variant="soft" hue="periwinkle">
            <SlidersHorizontal size={16} weight="bold" />
            <span>采样率 {rate}%</span>
          </Button>
        }
      />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>链路采样</PopoverTitle>
          <PopoverDescription>修改立即生效</PopoverDescription>
        </PopoverHeader>
        <div className="flex w-64 flex-col gap-4 pt-2">
          <Slider value={rate} onValueChange={(v) => setRate(Number(v))} hue="periwinkle">
            <div className="flex items-center justify-between">
              <SliderLabel>采样比例</SliderLabel>
              <SliderValue>{([value]) => `${value}%`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
          <label className="flex cursor-pointer items-center justify-between text-[13px] font-medium">
            <span>异常请求全量采样</span>
            <Switch size="sm" checked={auto} onCheckedChange={setAuto} hue="mint" />
          </label>
        </div>
      </PopoverContent>
    </Popover>
  )
}

function ToastHeroDemo() {
  const toast = useToast()
  const [count, setCount] = React.useState(1)
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button
        variant="primary"
        onClick={() => {
          toast({ title: `部署成功 #${count}`, description: '全部节点已生效', status: 'normal' })
          setCount((c) => c + 1)
        }}
      >
        成功
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast({ title: '已开启维护模式', description: '期间只能查询和导出日志', status: 'info' })}
      >
        信息
      </Button>
      <Button
        variant="soft"
        hue="peach"
        onClick={() => toast({ title: '存储水位偏高', description: 'NAS 卷 2 已使用 86%', status: 'warning' })}
      >
        警告
      </Button>
      <Button
        variant="danger"
        onClick={() => toast({ title: '节点连接超时', description: 'ap-sg-02 心跳中断 15 秒', status: 'error' })}
      >
        异常
      </Button>
      <Button
        variant="ghost"
        onClick={() => toast({ title: '自动扩容已暂停', description: '管理员已冻结扩容策略', status: 'disabled' })}
      >
        禁用
      </Button>
    </div>
  )
}

const TOAST_POSITION_LABEL: Record<ToastPosition, string> = {
  'top-left': '左上',
  'top-center': '顶部居中',
  'top-right': '右上',
  'bottom-left': '左下',
  'bottom-center': '底部居中',
  'bottom-right': '右下',
}

function ToastPositionDemo() {
  const [position, setPosition] = React.useState<ToastPosition>('top-center')
  return (
    <ToastProvider position={position}>
      <ToastPositionPicker position={position} onPositionChange={setPosition} />
    </ToastProvider>
  )
}

function ToastPositionPicker({
  position,
  onPositionChange,
}: {
  position: ToastPosition
  onPositionChange: (position: ToastPosition) => void
}) {
  const toast = useToast()
  return (
    <div className="grid w-full max-w-md grid-cols-3 gap-2">
      {TOAST_POSITIONS.map((item) => (
        <Button
          key={item}
          size="sm"
          variant={item === position ? 'primary' : 'secondary'}
          onClick={() => {
            onPositionChange(item)
            toast({ title: `通知位置已改为「${TOAST_POSITION_LABEL[item]}」`, status: 'info' })
          }}
        >
          {TOAST_POSITION_LABEL[item]}
        </Button>
      ))}
    </div>
  )
}

function ToastAnchoredDemo() {
  const anchored = useAnchoredToast()
  const copyRef = React.useRef<HTMLButtonElement>(null)
  const saveRef = React.useRef<HTMLButtonElement>(null)
  const rightRef = React.useRef<HTMLButtonElement>(null)
  const [copyCount, setCopyCount] = React.useState(0)

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        ref={copyRef}
        variant="primary"
        onClick={() => {
          const next = copyCount + 1
          setCopyCount(next)
          anchored({
            id: 'anchored-copy',
            anchor: copyRef.current,
            side: 'top',
            title: next > 1 ? `已复制链接（×${next}）` : '已复制链接',
            status: 'normal',
            onRemove: () => setCopyCount(0),
          })
        }}
      >
        <Copy size={15} />
        <span>复制链接</span>
      </Button>
      <Button
        ref={saveRef}
        variant="secondary"
        onClick={() =>
          anchored({
            id: 'anchored-save',
            anchor: saveRef.current,
            side: 'bottom',
            title: '草稿已保存',
            description: '已同步到云端',
            status: 'info',
          })
        }
      >
        保存草稿
      </Button>
      <Button
        ref={rightRef}
        variant="soft"
        hue="peach"
        onClick={() =>
          anchored({
            id: 'anchored-warn',
            anchor: rightRef.current,
            side: 'right',
            title: '请先选择目标节点',
            status: 'warning',
          })
        }
      >
        部署
      </Button>
    </div>
  )
}

function ToastDurationDemo() {
  const toast = useToast()
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button
        variant="secondary"
        onClick={() => toast({ title: '链接已复制', status: 'normal', timeout: 1500 })}
      >
        <Copy size={15} />
        <span>1.5 秒</span>
      </Button>
      <Button
        variant="soft"
        hue="peach"
        onClick={() =>
          toast({
            title: 'TLS 证书将于 7 天后过期',
            description: '请在到期前续签',
            status: 'warning',
            timeout: 10000,
          })
        }
      >
        10 秒
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast({
            title: '磁盘阵列已降级',
            description: 'RAID-5 缺失 1 块成员盘',
            status: 'error',
            timeout: 0,
          })
        }
      >
        常驻
      </Button>
    </div>
  )
}

function ToastUpdateDemo() {
  const toast = useToast()
  const [running, setRunning] = React.useState(false)
  const timerRef = React.useRef<number | undefined>(undefined)

  React.useEffect(() => () => window.clearInterval(timerRef.current), [])

  const start = () => {
    setRunning(true)
    const id = toast({ title: '正在上传 backup.tar.gz', description: '已完成 0%', status: 'loading' })
    let progress = 0
    timerRef.current = window.setInterval(() => {
      progress += 20
      if (progress < 100) {
        toast.update(id, { description: `已完成 ${progress}%` })
        return
      }
      window.clearInterval(timerRef.current)
      toast.update(id, {
        title: '上传完成',
        description: 'backup.tar.gz · 2.4 GB 已写入对象存储',
        status: 'normal',
      })
      setRunning(false)
    }, 700)
  }

  return (
    <Button variant="primary" disabled={running} onClick={start}>
      {running ? '上传中…' : '开始上传'}
    </Button>
  )
}

function fakeSyncRequest(ok: boolean) {
  return new Promise<{ nodes: number }>((resolve, reject) => {
    window.setTimeout(() => {
      if (ok) resolve({ nodes: 14 })
      else reject(new Error('ap-sg-02 健康检查失败'))
    }, 1800)
  })
}

function ToastPromiseDemo() {
  const toast = useToast()
  const run = (ok: boolean) => {
    toast
      .promise(fakeSyncRequest(ok), {
        loading: { title: '正在同步配置…', description: '推送至全部边缘节点' },
        success: (result) => ({ title: '配置同步完成', description: `${result.nodes} 个节点已生效` }),
        error: (error) => ({
          title: '配置同步失败',
          description: error instanceof Error ? error.message : '未知错误',
          actionLabel: '重试',
          onAction: () => run(true),
        }),
      })
      .catch(() => {})
  }
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button variant="primary" onClick={() => run(true)}>
        模拟成功
      </Button>
      <Button variant="soft" hue="coral" onClick={() => run(false)}>
        模拟失败
      </Button>
    </div>
  )
}

function ToastDedupeDemo() {
  const toast = useToast()
  const retriesRef = React.useRef(0)
  return (
    <Button
      variant="soft"
      hue="peach"
      onClick={() => {
        retriesRef.current += 1
        toast({
          id: 'network-unstable',
          title: '网络连接不稳定',
          description: `已重试 ${retriesRef.current} 次`,
          status: 'warning',
          onRemove: () => {
            retriesRef.current = 0
          },
        })
      }}
    >
      重试
    </Button>
  )
}

function ToastCloseDemo() {
  const toast = useToast()
  const seqRef = React.useRef(0)
  const [openIds, setOpenIds] = React.useState<string[]>([])
  const [logs, setLogs] = React.useState<string[]>([])
  const log = (message: string) => setLogs((prev) => [message, ...prev].slice(0, 4))

  const open = () => {
    seqRef.current += 1
    const seq = seqRef.current
    const id = toast({
      title: `后台任务 #${seq} 运行中`,
      status: 'info',
      timeout: 0,
      onClose: () => {
        setOpenIds((prev) => prev.filter((item) => item !== id))
        log(`#${seq} onClose`)
      },
      onRemove: () => log(`#${seq} onRemove`),
    })
    setOpenIds((prev) => [...prev, id])
  }

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button variant="primary" onClick={open}>
          新增通知
        </Button>
        <Button
          variant="secondary"
          disabled={openIds.length === 0}
          onClick={() => toast.close(openIds[openIds.length - 1])}
        >
          关闭最新
        </Button>
        <Button variant="danger" disabled={openIds.length === 0} onClick={() => toast.close()}>
          关闭全部（{openIds.length}）
        </Button>
      </div>
      <div className="min-h-[20px] font-glaze-mono text-[12px] text-glaze-n600">
        {logs.length ? logs.join('  ·  ') : '暂无回调'}
      </div>
    </div>
  )
}

function ToastPriorityDemo() {
  const toast = useToast()
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button
        variant="secondary"
        onClick={() => toast({ title: '草稿已自动保存', status: 'normal' })}
      >
        普通
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast({
            title: '支付网关不可用',
            description: (
              <span>
                <code className="rounded bg-glaze-n50 px-1 font-glaze-mono text-[11px] text-glaze-n900">
                  POST /v2/charge
                </code>{' '}
                返回 503，已自动切换至备用通道
              </span>
            ),
            status: 'error',
            priority: 'high',
          })
        }
      >
        紧急
      </Button>
    </div>
  )
}

const demoToaster = createToaster()

function checkUpdateOutsideReact() {
  return demoToaster
    .promise(new Promise((resolve) => window.setTimeout(resolve, 1400)), {
      loading: '正在检查更新…',
      success: '已更新到 v2.4.0',
      error: '检查更新失败',
    })
    .catch(() => {})
}

function ToastGlobalManagerDemo() {
  return (
    <ToastProvider toastManager={demoToaster} position="top-right">
      <div className="flex flex-wrap items-center gap-2.5">
        <Button
          variant="primary"
          onClick={() =>
            demoToaster({
              title: '登录已过期',
              description: '请重新登录后再试',
              status: 'info',
            })
          }
        >
          <Bell size={15} />
          <span>发起请求</span>
        </Button>
        <Button variant="secondary" onClick={() => void checkUpdateOutsideReact()}>
          检查更新
        </Button>
      </div>
    </ToastProvider>
  )
}

function ToastUndoActionDemo() {
  const toast = useToast()
  const [deleted, setDeleted] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button
        variant="danger"
        disabled={deleted}
        onClick={() => {
          setDeleted(true)
          toast({
            title: '已归档快照 snap-2026-11',
            description: '可在 30 天内从回收站恢复',
            status: 'warning',
            actionLabel: '撤销',
            onAction: () => {
              setDeleted(false)
              toast({ title: '已撤销归档', status: 'normal' })
            },
          })
        }}
      >
        <Trash size={15} />
        <span>{deleted ? '已归档' : '归档快照'}</span>
      </Button>
      {deleted && (
        <Button size="sm" variant="secondary" onClick={() => setDeleted(false)}>
          恢复
        </Button>
      )}
    </div>
  )
}

function ToastStackingDemo() {
  const toast = useToast()
  const fireBatch = () => {
    toast({ title: '1/3 正在备份数据库', status: 'info' })
    window.setTimeout(() => toast({ title: '2/3 备份已上传', status: 'normal' }), 260)
    window.setTimeout(() => toast({ title: '3/3 已清理 7 天前的备份', status: 'normal' }), 520)
  }
  return (
    <Button variant="secondary" onClick={fireBatch}>
      <Lightning size={16} weight="bold" />
      <span>开始备份</span>
    </Button>
  )
}

function ProgressInteractiveDemo() {
  const [val, setVal] = React.useState(64)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Progress value={val} hue="sky" size="lg">
        <ProgressLabel>上传进度</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={null} hue="periwinkle" size="sm">
        <ProgressLabel>正在连接远程节点…</ProgressLabel>
      </Progress>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setVal((v) => Math.max(0, v - 15))}>
          -15%
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setVal((v) => Math.min(100, v + 15))}>
          +15%
        </Button>
        <Button size="sm" variant="soft" hue="mint" onClick={() => setVal(100)}>
          完成
        </Button>
      </div>
    </div>
  )
}

function MeterInteractiveDemo() {
  const [load, setLoad] = React.useState(62)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Meter value={load}>
        <MeterLabel>内存占用</MeterLabel>
        <MeterValue>{`${load}%`}</MeterValue>
      </Meter>
      <Slider
        value={load}
        onValueChange={(v) => setLoad(Number(v))}
        min={0}
        max={100}
        hue="sky"
      >
        <div className="flex items-center justify-between">
          <SliderLabel>模拟负载</SliderLabel>
          <SliderValue>{([value]) => `${value}%`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
    </div>
  )
}

function AlertDismissibleDemo() {
  const [visible, setVisible] = React.useState(true)
  if (!visible) {
    return (
      <Button size="sm" variant="secondary" onClick={() => setVisible(true)}>
        重新显示提示
      </Button>
    )
  }
  return (
    <Alert status="warning" className="max-w-lg">
      <AlertIcon />
      <AlertContent>
        <AlertTitle>SSL 证书将在 7 天后到期</AlertTitle>
        <AlertDescription>请尽快完成自动续签检查，避免边缘节点中断。</AlertDescription>
      </AlertContent>
      <AlertAction>
        <Button size="sm" variant="soft" hue="peach">立即续签</Button>
      </AlertAction>
      <AlertClose onClick={() => setVisible(false)} />
    </Alert>
  )
}

function ActionBarDemo() {
  const [selected, setSelected] = React.useState(3)
  const [mode, setMode] = React.useState<'container' | 'page' | 'inline'>('container')
  const isFloating = mode !== 'inline'

  return (
    <div className="relative flex min-h-48 w-full max-w-xl flex-col justify-between gap-4 rounded-inner bg-glaze-n25 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              ['container', '容器底部悬浮'],
              ['page', '全页面底部悬浮'],
              ['inline', '行内嵌入'],
            ] as const
          ).map(([value, label]) => (
            <Button
              key={value}
              size="sm"
              variant={mode === value ? 'primary' : 'secondary'}
              onClick={() => {
                setMode(value)
                if (selected === 0) setSelected(3)
              }}
            >
              {label}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <Button size="sm" variant="secondary" onClick={() => setSelected((n) => n + 1)}>
            选中 +1
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setSelected(0)}>
            清空
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-2 pb-10">
        {['网关配置 · 华东集群', '慢查询索引迁移脚本', '边缘缓存 SWR 规则'].map((item, idx) => (
          <div
            key={item}
            className="flex items-center justify-between rounded-control bg-glaze-n0 px-3.5 py-2 text-[13px] text-glaze-n800"
          >
            <span className="font-medium">{item}</span>
            <span className="font-glaze-mono text-[12px] text-glaze-n500">
              {idx < selected ? '已选中' : '未选中'}
            </span>
          </div>
        ))}
      </div>

      <ActionBar
        position={isFloating ? 'floating' : 'inline'}
        scope={mode === 'page' ? 'page' : 'container'}
        open={selected > 0}
      >
        <ActionBarCount count={selected} />
        <ActionBarActions>
          <Button size="sm" variant={isFloating ? 'dark-surface' : 'primary'}>
            归档
          </Button>
          <Button size="sm" variant={isFloating ? 'dark-on-coral' : 'danger'}>
            删除
          </Button>
          <ActionBarDismiss onClick={() => setSelected(0)} />
        </ActionBarActions>
      </ActionBar>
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

const AVATAR_SAMPLE_DATA_URI =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7693FF"/><stop offset="100%" stop-color="#3FC6D0"/></linearGradient></defs><rect width="80" height="80" fill="url(#g)"/><circle cx="40" cy="31" r="14" fill="#fff" fill-opacity="0.92"/><path d="M16 74c3-14 13-22 24-22s21 8 24 22" fill="#fff" fill-opacity="0.92"/></svg>',
  )

export const OVERLAYS_DEMOS: Record<string, ComponentDemoGroup> = {
  dialog: {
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
            <DialogTrigger render={<Button variant="soft" hue="sky">发布说明</Button>} />
            <DialogContent className="max-w-[620px]">
              <DialogHeader>
                <DialogTitle>v2.0 发布说明</DialogTitle>
                <DialogDescription>共 6 项更新</DialogDescription>
              </DialogHeader>
              <DialogBody>
                <div className="flex flex-col gap-3 text-[14px] leading-relaxed text-glaze-n700">
                  {RELEASE_NOTES.map((note) => (
                    <div key={note.title} className="rounded-[16px] bg-glaze-n25 p-3.5">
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
      <DialogTrigger render={<Button variant="soft" hue="sky">发布说明</Button>} />
      <DialogContent className="max-w-[620px]">
        <DialogHeader>
          <DialogTitle>v2.0 发布说明</DialogTitle>
          <DialogDescription>共 3 项更新</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col gap-3">
            {notes.map((note) => (
              <div key={note.title} className="rounded-[16px] bg-glaze-n25 p-3.5">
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
        description: 'showCloseButton={false} 隐藏右上角关闭按钮，disablePointerDismissal 强制通过底部按钮操作。',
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
  },

  'alert-dialog': {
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
      <AlertDialogTrigger render={<Button variant="soft" hue="periwinkle">发布</Button>} />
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
  },

  drawer: {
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
      <DrawerTrigger render={<Button variant="soft" hue="sky">新建规则</Button>} />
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
                <p className="m-0 text-[14px] text-glaze-n700">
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
          <p className="m-0 text-[14px] text-glaze-n700">期间主备链路自动无感切换。</p>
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
  },

  popover: {
    hero: {
      render: () => (
        <Popover>
          <PopoverTrigger render={<Button variant="secondary">筛选条件</Button>} />
          <PopoverContent>
            <PopoverHeader>
              <PopoverTitle>按区域筛选</PopoverTitle>
            </PopoverHeader>
            <div className="flex flex-col gap-2 pt-2">
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-[14px] font-medium text-glaze-n900 select-none">
                <Checkbox defaultChecked />
                华东集群
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2.5 text-[14px] font-medium text-glaze-n900 select-none">
                <Checkbox defaultChecked />
                亚太边缘
              </label>
            </div>
          </PopoverContent>
        </Popover>
      ),
      code: `import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'

export function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary">筛选条件</Button>} />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>按区域筛选</PopoverTitle>
        </PopoverHeader>
        <div className="flex flex-col gap-2 pt-2">
          <label className="flex items-center gap-2.5 text-[14px] font-medium">
            <Checkbox defaultChecked />
            华东集群
          </label>
          <label className="flex items-center gap-2.5 text-[14px] font-medium">
            <Checkbox defaultChecked />
            亚太边缘
          </label>
        </div>
      </PopoverContent>
    </Popover>
  )
}`,
    },
    examples: [
      {
        id: 'quick-controls',
        title: '参数微调',
        minHeight: 160,
        render: () => <PopoverQuickTuneDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  const [rate, setRate] = React.useState(60)
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="soft" hue="periwinkle">采样率 {rate}%</Button>} />
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>链路采样</PopoverTitle>
          <PopoverDescription>修改立即生效</PopoverDescription>
        </PopoverHeader>
        <div className="w-60 pt-2">
          <Slider value={rate} onValueChange={(v) => setRate(Number(v))}>
            <div className="flex items-center justify-between">
              <SliderLabel>采样比例</SliderLabel>
              <SliderValue>{([value]) => \`\${value}%\`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
        </div>
      </PopoverContent>
    </Popover>
  )
}`,
      },
      {
        id: 'placements',
        title: '弹出方向',
        minHeight: 160,
        render: () => (
          <div className="flex flex-wrap items-center gap-2.5">
            {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
              <Popover key={side}>
                <PopoverTrigger render={<Button size="sm" variant="secondary">{SIDE_LABEL[side]}</Button>} />
                <PopoverContent side={side}>
                  <PopoverHeader>
                    <PopoverTitle>{SIDE_LABEL[side]}</PopoverTitle>
                  </PopoverHeader>
                </PopoverContent>
              </Popover>
            ))}
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'

export function Example() {
  return (
    <div className="flex gap-2">
      <Popover>
        <PopoverTrigger render={<Button size="sm">上方</Button>} />
        <PopoverContent side="top">
          <PopoverHeader>
            <PopoverTitle>上方</PopoverTitle>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button size="sm">右侧</Button>} />
        <PopoverContent side="right">
          <PopoverHeader>
            <PopoverTitle>右侧</PopoverTitle>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button size="sm">下方</Button>} />
        <PopoverContent side="bottom">
          <PopoverHeader>
            <PopoverTitle>下方</PopoverTitle>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
      <Popover>
        <PopoverTrigger render={<Button size="sm">左侧</Button>} />
        <PopoverContent side="left">
          <PopoverHeader>
            <PopoverTitle>左侧</PopoverTitle>
          </PopoverHeader>
        </PopoverContent>
      </Popover>
    </div>
  )
}`,
      },
      {
        id: 'with-close-and-align',
        title: '内置关闭按钮与对齐方式',
        description: 'PopoverClose 组合按钮关闭浮层；align 与 sideOffset 控制对齐与间距。',
        render: () => (
          <div className="flex flex-wrap items-center gap-3">
            <Popover>
              <PopoverTrigger render={<Button variant="secondary">编辑标签</Button>} />
              <PopoverContent align="start" sideOffset={12} className="w-72">
                <PopoverHeader>
                  <PopoverTitle>新增集群标签</PopoverTitle>
                  <PopoverDescription>用于区分计费和告警路由</PopoverDescription>
                </PopoverHeader>
                <Input placeholder="team=payments" />
                <div className="flex justify-end gap-2">
                  <PopoverClose render={<Button size="sm" variant="secondary">取消</Button>} />
                  <PopoverClose render={<Button size="sm" variant="primary">保存</Button>} />
                </div>
              </PopoverContent>
            </Popover>
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'

export function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="secondary">编辑标签</Button>} />
      <PopoverContent align="start" sideOffset={12} className="w-72">
        <PopoverHeader>
          <PopoverTitle>新增集群标签</PopoverTitle>
          <PopoverDescription>用于区分计费和告警路由</PopoverDescription>
        </PopoverHeader>
        <Input placeholder="team=payments" />
        <div className="flex justify-end gap-2">
          <PopoverClose render={<Button size="sm" variant="secondary">取消</Button>} />
          <PopoverClose render={<Button size="sm" variant="primary">保存</Button>} />
        </div>
      </PopoverContent>
    </Popover>
  )
}`,
      },
    ],
  },

  'preview-card': {
    hero: {
      render: () => (
        <PreviewCard>
          <PreviewCardTrigger
            render={
              <a href="#preview" onClick={(e) => e.preventDefault()} className="font-semibold text-glaze-periwinkle-700 underline">
                order-service
              </a>
            }
          />
          <PreviewCardContent>
            <div className="flex flex-col gap-1.5">
              <span className="font-glaze-display text-[15px] font-semibold text-glaze-sky-900">订单服务</span>
              <p className="m-0 text-[13px] text-glaze-n700">处理下单、支付回调与退款，由交易组维护。</p>
            </div>
          </PreviewCardContent>
        </PreviewCard>
      ),
      code: `import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from '@/components/ui/preview-card'

export function Example() {
  return (
    <PreviewCard>
      <PreviewCardTrigger render={<a href="#">order-service</a>} />
      <PreviewCardContent>
        <div className="flex flex-col gap-1.5">
          <span className="font-bold">订单服务</span>
          <p className="text-[13px] text-glaze-n700">处理下单、支付回调与退款，由交易组维护。</p>
        </div>
      </PreviewCardContent>
    </PreviewCard>
  )
}`,
    },
    examples: [
      {
        id: 'member-and-metric',
        title: '名片与指标',
        minHeight: 160,
        render: () => (
          <div className="flex flex-wrap items-center gap-6 text-[14px]">
            <PreviewCard>
              <PreviewCardTrigger
                render={
                  <a href="#example-member-and-metric" onClick={(e) => e.preventDefault()} className="font-semibold text-glaze-sky-900 underline decoration-glaze-periwinkle-500/50 underline-offset-4">
                    @林知行
                  </a>
                }
              />
              <PreviewCardContent side="bottom">
                <div className="flex w-60 flex-col gap-2.5">
                  <div className="flex items-center gap-2.5">
                    <Avatar hue="periwinkle" size="md"><AvatarFallback>林</AvatarFallback></Avatar>
                    <div className="flex flex-col">
                      <span className="text-[14px] font-bold text-glaze-n900">林知行</span>
                      <span className="text-[12px] text-glaze-n600">前端工程师</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <StatusPill status="normal" size="sm">在线</StatusPill>
                    <HueTag hue="sky" size="xs">交易组</HueTag>
                  </div>
                </div>
              </PreviewCardContent>
            </PreviewCard>

            <PreviewCard>
              <PreviewCardTrigger
                render={
                  <a href="#example-member-and-metric" onClick={(e) => e.preventDefault()} className="font-semibold text-glaze-mint-700 underline decoration-glaze-mint-700/40 underline-offset-4">
                    cn-sh-edge-01 (48.2k/s)
                  </a>
                }
              />
              <PreviewCardContent side="top">
                <div className="flex w-56 flex-col gap-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[12px] font-semibold text-glaze-n900">近 6 小时吞吐</span>
                    <span className="font-glaze-display text-[16px] font-semibold text-glaze-sky-900">48.2k/s</span>
                  </div>
                  <SparkChart data={[31, 36, 33, 42, 45, 48]} variant="area" hue="mint" className="h-10.5" showTooltip={false} />
                </div>
              </PreviewCardContent>
            </PreviewCard>
          </div>
        ),
        code: `import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from '@/components/ui/preview-card'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <PreviewCard>
      <PreviewCardTrigger render={<a href="#">@林知行</a>} />
      <PreviewCardContent side="bottom">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2.5">
            <Avatar hue="periwinkle"><AvatarFallback>林</AvatarFallback></Avatar>
            <div>
              <div className="font-bold">林知行</div>
              <div className="text-[12px] text-glaze-n600">前端工程师</div>
            </div>
          </div>
          <StatusPill status="normal" size="sm">在线</StatusPill>
        </div>
      </PreviewCardContent>
    </PreviewCard>
  )
}`,
      },
      {
        id: 'placements',
        title: '弹出方向',
        minHeight: 150,
        render: () => (
          <div className="flex flex-wrap items-center gap-4 text-[13px]">
            {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
              <PreviewCard key={side}>
                <PreviewCardTrigger
                  render={
                    <a
                      href="#example-placements"
                      onClick={(e) => e.preventDefault()}
                      className="rounded-full bg-glaze-n25 px-3.5 py-1.5 font-semibold text-glaze-sky-900 no-underline hover:bg-glaze-periwinkle-100"
                    >
                      {SIDE_LABEL[side]}
                    </a>
                  }
                />
                <PreviewCardContent side={side}>
                  <div className="text-[12px] text-glaze-n700">
                    <strong className="text-glaze-n900">side=&quot;{side}&quot;</strong>
                  </div>
                </PreviewCardContent>
              </PreviewCard>
            ))}
          </div>
        ),
        code: `import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from '@/components/ui/preview-card'

export function Example() {
  return (
    <div className="flex gap-3">
      <PreviewCard>
        <PreviewCardTrigger render={<a href="#">上方</a>} />
        <PreviewCardContent side="top">side="top"</PreviewCardContent>
      </PreviewCard>
      <PreviewCard>
        <PreviewCardTrigger render={<a href="#">右侧</a>} />
        <PreviewCardContent side="right">side="right"</PreviewCardContent>
      </PreviewCard>
      <PreviewCard>
        <PreviewCardTrigger render={<a href="#">下方</a>} />
        <PreviewCardContent side="bottom">side="bottom"</PreviewCardContent>
      </PreviewCard>
      <PreviewCard>
        <PreviewCardTrigger render={<a href="#">左侧</a>} />
        <PreviewCardContent side="left">side="left"</PreviewCardContent>
      </PreviewCard>
    </div>
  )
}`,
      },
      {
        id: 'delay-and-align',
        title: '延迟时间与对齐',
        description: 'PreviewCardTrigger 的 delay 与 closeDelay 控制悬停开合延迟，align 调整面板对齐。',
        minHeight: 150,
        render: () => (
          <PreviewCard>
            <PreviewCardTrigger
              delay={0}
              closeDelay={300}
              render={
                <a
                  href="#example-delay-and-align"
                  className="font-semibold text-glaze-periwinkle-700 underline underline-offset-4"
                >
                  order-api-v2
                </a>
              }
            />
            <PreviewCardContent side="bottom" align="start" sideOffset={10}>
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-bold">order-api-v2</span>
                <span className="text-[12px] text-glaze-n600">0ms 立即展开 · 移出 300ms 后关闭</span>
              </div>
            </PreviewCardContent>
          </PreviewCard>
        ),
        code: `import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from '@/components/ui/preview-card'

export function Example() {
  return (
    <PreviewCard>
      <PreviewCardTrigger delay={0} closeDelay={300} render={<a href="#">order-api-v2</a>} />
      <PreviewCardContent side="bottom" align="start" sideOffset={10}>
        0ms 立即展开 · 移出 300ms 后关闭
      </PreviewCardContent>
    </PreviewCard>
  )
}`,
      },
    ],
  },

  tooltip: {
    hero: {
      render: () => (
        <div className="flex items-center gap-3">
          <Tooltip>
            <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="复制"><Copy size={16} /></Button>} />
            <TooltipContent>复制 ⌘C</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="设置"><Gear size={16} /></Button>} />
            <TooltipContent side="bottom">设置</TooltipContent>
          </Tooltip>
        </div>
      ),
      code: `import { Copy, Gear } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="复制"><Copy size={16} /></Button>} />
        <TooltipContent>复制 ⌘C</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="设置"><Gear size={16} /></Button>} />
        <TooltipContent side="bottom">设置</TooltipContent>
      </Tooltip>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'sides-and-delay',
        title: '方向与延迟',
        minHeight: 160,
        render: () => (
          <div className="flex flex-wrap items-center gap-2.5">
            <Tooltip>
              <TooltipTrigger render={<Button size="sm" variant="secondary">上方</Button>} />
              <TooltipContent side="top">上方提示</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger render={<Button size="sm" variant="secondary">右侧</Button>} />
              <TooltipContent side="right">右侧提示</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger render={<Button size="sm" variant="secondary">下方</Button>} />
              <TooltipContent side="bottom">下方提示</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger render={<Button size="sm" variant="secondary">左侧</Button>} />
              <TooltipContent side="left">左侧提示</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button size="sm" variant="soft" hue="sky">
                    <Info size={14} weight="bold" />
                    <span>无延迟</span>
                  </Button>
                }
                delay={0}
              />
              <TooltipContent>数据每 5 分钟更新</TooltipContent>
            </Tooltip>
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export function Example() {
  return (
    <div className="flex gap-2">
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">上方</Button>} />
        <TooltipContent side="top">上方提示</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">右侧</Button>} />
        <TooltipContent side="right">右侧提示</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">下方</Button>} />
        <TooltipContent side="bottom">下方提示</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">左侧</Button>} />
        <TooltipContent side="left">左侧提示</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">无延迟</Button>} delay={0} />
        <TooltipContent>数据每 5 分钟更新</TooltipContent>
      </Tooltip>
    </div>
  )
}`,
      },
      {
        id: 'rich-shortcut',
        title: '快捷键提示',
        minHeight: 150,
        render: () => (
          <Tooltip>
            <TooltipTrigger render={<Button variant="primary">搜索</Button>} delay={0} />
            <TooltipContent>
              <span className="inline-flex items-center gap-2">
                <span>命令面板</span>
                <kbd className="rounded bg-glaze-on-inverse/20 px-1.5 py-0.5 font-glaze-mono text-[10px]">⌘K</kbd>
              </span>
            </TooltipContent>
          </Tooltip>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export function Example() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button>搜索</Button>} />
      <TooltipContent>
        <span className="inline-flex items-center gap-2">
          <span>命令面板</span>
          <kbd className="rounded bg-glaze-on-inverse/20 px-1.5 py-0.5 text-[10px]">⌘K</kbd>
        </span>
      </TooltipContent>
    </Tooltip>
  )
}`,
      },
      {
        id: 'provider-group',
        title: 'TooltipProvider 分组协同',
        description: 'TooltipProvider 统一设置 delay；悬停首个按钮后，在相邻按钮间移动会无延迟切换。',
        minHeight: 150,
        render: () => (
          <TooltipProvider delay={300}>
            <div className="flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger render={<Button size="icon" variant="secondary" aria-label="复制"><Copy size={16} /></Button>} />
                <TooltipContent align="start" sideOffset={10}>复制链接</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger render={<Button size="icon" variant="secondary" aria-label="设置"><Gear size={16} /></Button>} />
                <TooltipContent sideOffset={10}>偏好设置</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger render={<Button size="icon" variant="secondary" aria-label="删除"><Trash size={16} /></Button>} />
                <TooltipContent align="end" sideOffset={10}>删除记录</TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        ),
        code: `import { Copy, Gear, Trash } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

export function Example() {
  return (
    <TooltipProvider delay={300}>
      <div className="flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger render={<Button size="icon" variant="secondary"><Copy size={16} /></Button>} />
          <TooltipContent align="start" sideOffset={10}>复制链接</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button size="icon" variant="secondary"><Gear size={16} /></Button>} />
          <TooltipContent sideOffset={10}>偏好设置</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button size="icon" variant="secondary"><Trash size={16} /></Button>} />
          <TooltipContent align="end" sideOffset={10}>删除记录</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}`,
      },
    ],
  },

  toast: {
    hero: {
      render: () => <ToastHeroDemo />,
      code: `import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <div className="flex flex-wrap gap-2.5">
      <Button onClick={() => toast({ title: '部署成功', description: '全部节点已生效', status: 'normal' })}>
        成功
      </Button>
      <Button variant="secondary" onClick={() => toast({ title: '已开启维护模式', status: 'info' })}>
        信息
      </Button>
      <Button variant="soft" hue="peach" onClick={() => toast({ title: '存储水位偏高', status: 'warning' })}>
        警告
      </Button>
      <Button variant="danger" onClick={() => toast({ title: '节点连接超时', status: 'error' })}>
        异常
      </Button>
      <Button variant="ghost" onClick={() => toast({ title: '自动扩容已暂停', status: 'disabled' })}>
        禁用
      </Button>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'position',
        title: '显示位置',
        minHeight: 160,
        render: () => <ToastPositionDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { ToastProvider, useToast, type ToastPosition } from '@/components/ui/toast'

export function Example() {
  const [position, setPosition] = React.useState<ToastPosition>('top-center')
  return (
    <ToastProvider position={position}>
      <PositionButtons position={position} onChange={setPosition} />
    </ToastProvider>
  )
}

function PositionButtons({
  position,
  onChange,
}: {
  position: ToastPosition
  onChange: (pos: ToastPosition) => void
}) {
  const toast = useToast()
  return (
    <Button
      variant={position === 'top-center' ? 'primary' : 'secondary'}
      onClick={() => {
        onChange('top-center')
        toast({ title: '通知位置已改为「顶部居中」', status: 'info' })
      }}
    >
      顶部居中
    </Button>
  )
}`,
      },
      {
        id: 'anchored',
        title: '按钮旁提示',
        minHeight: 160,
        render: () => <ToastAnchoredDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { useAnchoredToast } from '@/components/ui/toast'

export function Example() {
  const anchored = useAnchoredToast()
  const btnRef = React.useRef<HTMLButtonElement>(null)

  return (
    <Button
      ref={btnRef}
      onClick={() =>
        anchored({
          id: 'copy-link',
          anchor: btnRef.current,
          side: 'top',
          title: '已复制链接',
          status: 'normal',
        })
      }
    >
      复制链接
    </Button>
  )
}`,
      },
      {
        id: 'promise',
        title: 'Promise 状态',
        minHeight: 150,
        render: () => <ToastPromiseDemo />,
        code: `import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  const sync = () => {
    toast.promise(fetch('/api/sync'), {
      loading: { title: '正在同步配置…', description: '推送至全部边缘节点' },
      success: { title: '配置同步完成', description: '14 个节点已生效' },
      error: (err) => ({
        title: '配置同步失败',
        description: err instanceof Error ? err.message : '未知错误',
        actionLabel: '重试',
        onAction: () => sync(),
      }),
    })
  }
  return <Button onClick={sync}>同步配置</Button>
}`,
      },
      {
        id: 'update-progress',
        title: '更新通知',
        minHeight: 150,
        render: () => <ToastUpdateDemo />,
        code: `import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  const upload = () => {
    const id = toast({ title: '正在上传 backup.tar.gz', description: '已完成 0%', status: 'loading' })
    setTimeout(() => toast.update(id, { description: '已完成 50%' }), 700)
    setTimeout(() => {
      toast.update(id, { title: '上传完成', description: '2.4 GB 已写入对象存储', status: 'normal' })
    }, 1400)
  }
  return <Button onClick={upload}>开始上传</Button>
}`,
      },
      {
        id: 'undo-action',
        title: '撤销按钮',
        minHeight: 150,
        render: () => <ToastUndoActionDemo />,
        code: `import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <Button
      variant="danger"
      onClick={() =>
        toast({
          title: '已归档快照 snap-2026-11',
          description: '可在 30 天内从回收站恢复',
          status: 'warning',
          actionLabel: '撤销',
          onAction: () => toast({ title: '已撤销归档', status: 'normal' }),
        })
      }
    >
      归档快照
    </Button>
  )
}`,
      },
      {
        id: 'duration',
        title: '停留时长',
        description: 'timeout 单位为毫秒，设为 0 不自动关闭。',
        minHeight: 150,
        render: () => <ToastDurationDemo />,
        code: `import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <div className="flex gap-2.5">
      <Button variant="secondary" onClick={() => toast({ title: '链接已复制', status: 'normal', timeout: 1500 })}>
        1.5 秒
      </Button>
      <Button variant="danger" onClick={() => toast({ title: '磁盘阵列已降级', status: 'error', timeout: 0 })}>
        常驻
      </Button>
    </div>
  )
}`,
      },
      {
        id: 'dedupe-upsert',
        title: '合并重复通知',
        description: 'id 相同时只更新已有通知，不新增。',
        minHeight: 150,
        render: () => <ToastDedupeDemo />,
        code: `import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <Button
      variant="soft"
      hue="peach"
      onClick={() =>
        toast({
          id: 'network-unstable',
          title: '网络连接不稳定',
          description: '正在重新连接',
          status: 'warning',
        })
      }
    >
      重试
    </Button>
  )
}`,
      },
      {
        id: 'stacked-batch',
        title: '多条通知',
        minHeight: 150,
        render: () => <ToastStackingDemo />,
        code: `import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  const fireBatch = () => {
    toast({ title: '1/3 正在备份数据库', status: 'info' })
    setTimeout(() => toast({ title: '2/3 备份已上传', status: 'normal' }), 260)
    setTimeout(() => toast({ title: '3/3 已清理 7 天前的备份', status: 'normal' }), 520)
  }
  return <Button variant="secondary" onClick={fireBatch}>开始备份</Button>
}`,
      },
      {
        id: 'programmatic-close',
        title: '关闭与回调',
        description: 'toast.close(id) 关闭一条，不传 id 关闭全部。',
        minHeight: 170,
        render: () => <ToastCloseDemo />,
        code: `import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  const open = () => {
    const id = toast({
      title: '后台任务运行中',
      timeout: 0,
      onClose: () => console.log('开始关闭', id),
      onRemove: () => console.log('动画结束并移除', id),
    })
    return id
  }
  return (
    <div className="flex gap-2.5">
      <Button onClick={open}>新增通知</Button>
      <Button variant="danger" onClick={() => toast.close()}>关闭全部</Button>
    </div>
  )
}`,
      },
      {
        id: 'priority-custom-content',
        title: '优先级',
        description: 'priority="high" 时读屏软件立即播报；description 可以传 ReactNode。',
        minHeight: 150,
        render: () => <ToastPriorityDemo />,
        code: `import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <Button
      variant="danger"
      onClick={() =>
        toast({
          title: '支付网关不可用',
          description: (
            <span>
              <code>POST /v2/charge</code> 返回 503，已自动切换至备用通道
            </span>
          ),
          status: 'error',
          priority: 'high',
        })
      }
    >
      紧急
    </Button>
  )
}`,
      },
      {
        id: 'global-manager',
        title: '组件外触发',
        description: 'createToaster() 的实例传给 toastManager 后，可在组件外调用。',
        minHeight: 150,
        render: () => <ToastGlobalManagerDemo />,
        code: `import { Button } from '@/components/ui/button'
import { createToaster, ToastProvider } from '@/components/ui/toast'

// 放在任意模块里导出，请求拦截器等非组件代码也能调用
export const toaster = createToaster()

export function Example() {
  return (
    <ToastProvider toastManager={toaster} position="top-right">
      <Button
        onClick={() =>
          toaster({
            title: '登录已过期',
            description: '请重新登录后再试',
            status: 'info',
          })
        }
      >
        发起请求
      </Button>
    </ToastProvider>
  )
}`,
      },
    ],
  },

  progress: {
    hero: {
      render: () => (
        <div className="flex w-full max-w-md flex-col gap-5">
          <Progress value={72} hue="periwinkle">
            <ProgressLabel>镜像同步进度</ProgressLabel>
            <ProgressValue />
          </Progress>
          <SegmentedProgress
            segments={[
              { value: 42, color: 'var(--glaze-periwinkle-500)', label: '计算' },
              { value: 26, color: 'var(--glaze-aqua-500)', label: '存储' },
              { value: 18, color: 'var(--glaze-peach-500)', label: '缓存' },
            ]}
          />
        </div>
      ),
      code: `import { Progress, ProgressLabel, ProgressValue, SegmentedProgress } from '@/components/ui/progress'

export function Example() {
  return (
    <div className="flex flex-col gap-5">
      <Progress value={72} hue="periwinkle">
        <ProgressLabel>镜像同步进度</ProgressLabel>
        <ProgressValue />
      </Progress>
      <SegmentedProgress
        segments={[
          { value: 42, color: 'var(--glaze-periwinkle-500)', label: '计算' },
          { value: 26, color: 'var(--glaze-aqua-500)', label: '存储' },
          { value: 18, color: 'var(--glaze-peach-500)', label: '缓存' },
        ]}
      />
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'ring-variant',
        title: '环形进度',
        minHeight: 170,
        render: () => (
          <div className="flex flex-wrap items-center gap-6">
            <ProgressRing value={88} size={72} strokeWidth={7} hue="mint" showValue />
            <ProgressRing value={64} size={72} strokeWidth={7} hue="sky" showValue />
            <ProgressRing value={42} size={72} strokeWidth={7} hue="periwinkle" showValue />
            <ProgressRing value={95} size={72} strokeWidth={7} hue="coral" showValue />
          </div>
        ),
        code: `import { ProgressRing } from '@/components/ui/progress'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <ProgressRing value={88} size={72} strokeWidth={7} hue="mint" showValue />
      <ProgressRing value={64} size={72} strokeWidth={7} hue="sky" showValue />
      <ProgressRing value={95} size={72} strokeWidth={7} hue="coral" showValue />
    </div>
  )
}`,
      },
      {
        id: 'dynamic-and-indeterminate',
        title: '未知进度',
        description: 'value={null} 表示进度未知。',
        render: () => <ProgressInteractiveDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress'

export function Example() {
  const [val, setVal] = React.useState(64)
  return (
    <div className="flex flex-col gap-4">
      <Progress value={val} hue="sky" size="lg">
        <ProgressLabel>上传进度</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Progress value={null} hue="periwinkle" size="sm">
        <ProgressLabel>正在连接远程节点…</ProgressLabel>
      </Progress>
      <Button size="sm" onClick={() => setVal((v) => Math.min(100, v + 15))}>+15%</Button>
    </div>
  )
}`,
      },
      {
        id: 'ring-custom-and-tile',
        title: '自定义中心内容与卡片适配',
        description: 'ProgressRing 支持自定义 children、max 和 hue="ink"；放在深色或柔彩 Tile 中不传 hue 时自动继承配色。',
        surface: 'canvas',
        render: () => (
          <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            <Tile tone="white" className="min-h-0 flex-row items-center gap-4 p-5">
              <ProgressRing value={360} max={500} size={88} strokeWidth={8} hue="ink">
                <div className="flex flex-col items-center leading-tight">
                  <span className="font-glaze-display text-[18px] font-bold">360</span>
                  <span className="text-[11px] text-glaze-n600">/ 500 GB</span>
                </div>
              </ProgressRing>
              <div className="flex flex-1 flex-col gap-2">
                <Progress value={72} size="sm" hue="ink">
                  <ProgressLabel>归档配额</ProgressLabel>
                  <ProgressValue>{(_formatted, v) => `${v ?? 0}%`}</ProgressValue>
                </Progress>
              </div>
            </Tile>
            <Tile tone="sky-dark" className="min-h-0 justify-center gap-3 p-5">
              <Progress value={84} size="md">
                <ProgressLabel>夜间备份</ProgressLabel>
                <ProgressValue />
              </Progress>
              <Progress value={null} size="sm">
                <ProgressLabel>同步校验中</ProgressLabel>
                <ProgressValue />
              </Progress>
            </Tile>
          </div>
        ),
        code: `import { Progress, ProgressLabel, ProgressRing, ProgressValue } from '@/components/ui/progress'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Tile tone="white" className="flex-row items-center gap-4 p-5">
        <ProgressRing value={360} max={500} size={88} strokeWidth={8} hue="ink">
          <div className="flex flex-col items-center leading-tight">
            <span className="font-glaze-display text-[18px] font-bold">360</span>
            <span className="text-[11px] text-glaze-n600">/ 500 GB</span>
          </div>
        </ProgressRing>
      </Tile>
      <Tile tone="sky-dark" className="gap-3 p-5">
        <Progress value={84}>
          <ProgressLabel>夜间备份</ProgressLabel>
          <ProgressValue />
        </Progress>
        <Progress value={null} size="sm">
          <ProgressLabel>同步校验中</ProgressLabel>
          <ProgressValue />
        </Progress>
      </Tile>
    </div>
  )
}`,
      },
    ],
  },

  meter: {
    hero: {
      render: () => (
        <div className="flex w-full max-w-md flex-col gap-4">
          <Meter value={42}>
            <MeterLabel>正常负载</MeterLabel>
            <MeterValue>42%</MeterValue>
          </Meter>
          <Meter value={78}>
            <MeterLabel>警戒水位</MeterLabel>
            <MeterValue>78%</MeterValue>
          </Meter>
          <Meter value={94}>
            <MeterLabel>临界告警</MeterLabel>
            <MeterValue>94%</MeterValue>
          </Meter>
        </div>
      ),
      code: `import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Meter value={42}>
        <MeterLabel>正常负载</MeterLabel>
        <MeterValue>42%</MeterValue>
      </Meter>
      <Meter value={78}>
        <MeterLabel>警戒水位</MeterLabel>
        <MeterValue>78%</MeterValue>
      </Meter>
      <Meter value={94}>
        <MeterLabel>临界告警</MeterLabel>
        <MeterValue>94%</MeterValue>
      </Meter>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'interactive-threshold',
        title: '阈值变色',
        description: '默认 hue="auto"，颜色随数值变化。',
        render: () => <MeterInteractiveDemo />,
        code: `import * as React from 'react'
import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  const [load, setLoad] = React.useState(62)
  return (
    <div className="flex flex-col gap-4">
      <Meter value={load}>
        <MeterLabel>内存占用</MeterLabel>
        <MeterValue>{\`\${load}%\`}</MeterValue>
      </Meter>
      <Slider value={load} onValueChange={(v) => setLoad(Number(v))}>
        <div className="flex items-center justify-between">
          <SliderLabel>模拟负载</SliderLabel>
          <SliderValue>{([value]) => \`\${value}%\`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
    </div>
  )
}`,
      },
      {
        id: 'custom-range-and-hue',
        title: '范围与颜色',
        render: () => (
          <div className="flex w-full max-w-md flex-col gap-4">
            <Meter value={680} min={0} max={1024} hue="periwinkle">
              <MeterLabel>对象存储配额</MeterLabel>
              <MeterValue>680 / 1,024 GB</MeterValue>
            </Meter>
            <Meter value={36} min={0} max={64} hue="aqua">
              <MeterLabel>活跃线程</MeterLabel>
              <MeterValue>36 / 64</MeterValue>
            </Meter>
          </div>
        ),
        code: `import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Meter value={680} min={0} max={1024} hue="periwinkle">
        <MeterLabel>对象存储配额</MeterLabel>
        <MeterValue>680 / 1,024 GB</MeterValue>
      </Meter>
      <Meter value={36} min={0} max={64} hue="aqua">
        <MeterLabel>活跃线程</MeterLabel>
        <MeterValue>36 / 64</MeterValue>
      </Meter>
    </div>
  )
}`,
      },
      {
        id: 'auto-value-and-min',
        title: '自动百分比与非零下限',
        description: 'MeterValue 不传 children 时自动格式化百分比，也可传函数；min 支持设置非零下限。',
        render: () => (
          <div className="flex w-full max-w-md flex-col gap-4">
            <Meter value={58}>
              <MeterLabel>磁盘 IOPS 利用率</MeterLabel>
              <MeterValue />
            </Meter>
            <Meter value={74} min={30} max={95}>
              <MeterLabel>GPU 核心温度</MeterLabel>
              <MeterValue>{(_formatted, v) => `${v}°C（30–95°C）`}</MeterValue>
            </Meter>
          </div>
        ),
        code: `import { Meter, MeterLabel, MeterValue } from '@/components/ui/meter'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Meter value={58}>
        <MeterLabel>磁盘 IOPS 利用率</MeterLabel>
        <MeterValue />
      </Meter>
      <Meter value={74} min={30} max={95}>
        <MeterLabel>GPU 核心温度</MeterLabel>
        <MeterValue>{(_formatted, v) => \`\${v}°C（30–95°C）\`}</MeterValue>
      </Meter>
    </div>
  )
}`,
      },
    ],
  },

  avatar: {
    hero: {
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2.5">
            <Avatar hue="rose" size="sm">
              <AvatarFallback>林</AvatarFallback>
            </Avatar>
            <Avatar hue="aqua" size="md">
              <AvatarFallback>周</AvatarFallback>
            </Avatar>
            <Avatar hue="periwinkle" size="lg">
              <AvatarFallback>陈</AvatarFallback>
            </Avatar>
          </div>
          <AvatarGroup>
            {TEAM_AVATARS.slice(0, 4).map((m) => (
              <Avatar key={m.label} hue={m.hue} size="sm">
                <AvatarFallback>{m.label}</AvatarFallback>
              </Avatar>
            ))}
            <AvatarGroupCount size="sm">+{TEAM_AVATARS.length - 4}</AvatarGroupCount>
          </AvatarGroup>
        </div>
      ),
      code: `import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <Avatar hue="aqua">
        <AvatarImage src="/avatars/zhou.png" alt="周然" />
        <AvatarFallback>周</AvatarFallback>
      </Avatar>
      <AvatarGroup>
        <Avatar hue="rose" size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
        <Avatar hue="aqua" size="sm"><AvatarFallback>周</AvatarFallback></Avatar>
        <Avatar hue="sky" size="sm"><AvatarFallback>陈</AvatarFallback></Avatar>
        <Avatar hue="peach" size="sm"><AvatarFallback>顾</AvatarFallback></Avatar>
        <AvatarGroupCount size="sm">+1</AvatarGroupCount>
      </AvatarGroup>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'sizes-and-status',
        title: '尺寸与状态',
        description: 'size 可选 xs、sm、md、lg。',
        minHeight: 160,
        render: () => (
          <div className="flex flex-wrap items-center gap-5">
            <Avatar hue="sky" size="xs">
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <Avatar hue="mint" size="sm">
              <AvatarFallback>B</AvatarFallback>
            </Avatar>
            <div className="relative inline-flex">
              <Avatar hue="periwinkle" size="md" className="ring-2 ring-glaze-n0">
                <AvatarFallback>陈</AvatarFallback>
              </Avatar>
              <span className="absolute -right-0.5 -bottom-0.5 rounded-full bg-glaze-n0 p-0.5">
                <StatusDot status="normal" mode="ripple" size="sm" />
              </span>
            </div>
            <div className="relative inline-flex">
              <Avatar hue="peach" size="lg" className="ring-2 ring-glaze-n0">
                <AvatarFallback>陆</AvatarFallback>
              </Avatar>
              <span className="absolute right-0 bottom-0 rounded-full bg-glaze-n0 p-0.5">
                <StatusDot status="warning" size="md" />
              </span>
            </div>
          </div>
        ),
        code: `import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return (
    <div className="relative inline-flex">
      <Avatar hue="periwinkle" size="md" className="ring-2 ring-glaze-n0">
        <AvatarFallback>陈</AvatarFallback>
      </Avatar>
      <span className="absolute -right-0.5 -bottom-0.5 rounded-full bg-glaze-n0 p-0.5">
        <StatusDot status="normal" mode="ripple" size="sm" />
      </span>
    </div>
  )
}`,
      },
      {
        id: 'group-overflow',
        title: '超出折叠',
        description: '描边默认跟随所在卡片底色，其它背景上用 *:ring-… 改成背景色。',
        surface: 'canvas',
        minHeight: 150,
        render: () => (
          <div className="flex flex-wrap items-center gap-6">
            <AvatarGroup className="*:ring-glaze-canvas">
              {TEAM_AVATARS.slice(0, 3).map((m) => (
                <Avatar key={m.label} hue={m.hue}>
                  <AvatarFallback>{m.label}</AvatarFallback>
                </Avatar>
              ))}
              <AvatarGroupCount>+{TEAM_AVATARS.length - 3}</AvatarGroupCount>
            </AvatarGroup>
            <div className="flex items-center gap-2 text-[13px] font-medium text-glaze-n700">
              <Bell size={15} />
              <span>{TEAM_AVATARS.length} 人正在查看</span>
            </div>
          </div>
        ),
        code: `import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from '@/components/ui/avatar'
import type { Hue } from '@/lib/tokens'

const viewers: { name: string; hue: Hue }[] = [
  { name: '林', hue: 'rose' },
  { name: '周', hue: 'aqua' },
  { name: '陈', hue: 'sky' },
  { name: '顾', hue: 'peach' },
  { name: '许', hue: 'mint' },
  { name: '沈', hue: 'lilac' },
]

export function Example() {
  return (
    <AvatarGroup className="*:ring-glaze-canvas">
      {viewers.slice(0, 3).map((v) => (
        <Avatar key={v.name} hue={v.hue}>
          <AvatarFallback>{v.name}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount>+{viewers.length - 3}</AvatarGroupCount>
    </AvatarGroup>
  )
}`,
      },
      {
        id: 'image-and-tile',
        title: '图片加载、失败兜底与卡片适配',
        description: 'AvatarImage 加载失败时自动显示 AvatarFallback；放在柔彩卡片内 AvatarGroup 自动继承卡片底色描边。',
        surface: 'canvas',
        render: () => (
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <Avatar hue="sky" size="lg">
                <AvatarImage src={AVATAR_SAMPLE_DATA_URI} alt="林致远" />
                <AvatarFallback>林</AvatarFallback>
              </Avatar>
              <Avatar hue="coral" size="lg">
                <AvatarImage src="/invalid-avatar-path.png" alt="加载失败兜底" />
                <AvatarFallback>陈</AvatarFallback>
              </Avatar>
            </div>
            <Tile tone="sky" className="min-h-0 flex-row items-center gap-3 px-4 py-3">
              <AvatarGroup>
                <Avatar hue="rose" size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
                <Avatar hue="mint" size="sm"><AvatarFallback>周</AvatarFallback></Avatar>
                <Avatar hue="peach" size="sm"><AvatarFallback>顾</AvatarFallback></Avatar>
                <AvatarGroupCount size="sm">+5</AvatarGroupCount>
              </AvatarGroup>
              <span className="text-[12px] font-semibold">协作中</span>
            </Tile>
          </div>
        ),
        code: `import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from '@/components/ui/avatar'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <Avatar hue="sky" size="lg">
        <AvatarImage src="/avatars/lin.png" alt="林致远" />
        <AvatarFallback>林</AvatarFallback>
      </Avatar>
      <Tile tone="sky" className="flex-row items-center gap-3 px-4 py-3">
        <AvatarGroup>
          <Avatar hue="rose" size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
          <Avatar hue="mint" size="sm"><AvatarFallback>周</AvatarFallback></Avatar>
          <AvatarGroupCount size="sm">+5</AvatarGroupCount>
        </AvatarGroup>
      </Tile>
    </div>
  )
}`,
      },
    ],
  },

  alert: {
    hero: {
      render: () => (
        <div className="flex w-full max-w-lg flex-col gap-3">
          <Alert status="info">
            <AlertIcon />
            <AlertContent>
              <AlertTitle>新版本已就绪</AlertTitle>
              <AlertDescription>刷新页面即可启用 v2.4 的增量同步引擎。</AlertDescription>
            </AlertContent>
          </Alert>
          <Alert status="normal">
            <AlertIcon />
            <AlertContent>
              <AlertTitle>备份已完成</AlertTitle>
              <AlertDescription>14 个数据卷快照已同步至异地容灾节点。</AlertDescription>
            </AlertContent>
          </Alert>
          <Alert status="error">
            <AlertIcon />
            <AlertContent>
              <AlertTitle>Webhook 推送失败</AlertTitle>
              <AlertDescription>目标接口连续 3 次返回 502，已暂停重试。</AlertDescription>
            </AlertContent>
          </Alert>
        </div>
      ),
      code: `import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/ui/alert'

export function Example() {
  return (
    <Alert status="info">
      <AlertIcon />
      <AlertContent>
        <AlertTitle>新版本已就绪</AlertTitle>
        <AlertDescription>刷新页面即可启用 v2.4 的增量同步引擎。</AlertDescription>
      </AlertContent>
    </Alert>
  )
}`,
    },
    examples: [
      {
        id: 'action-and-close',
        title: '带操作与关闭',
        render: () => <AlertDismissibleDemo />,
        code: `import { Alert, AlertAction, AlertClose, AlertContent, AlertDescription, AlertIcon, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <Alert status="warning">
      <AlertIcon />
      <AlertContent>
        <AlertTitle>SSL 证书将在 7 天后到期</AlertTitle>
        <AlertDescription>请尽快完成自动续签检查。</AlertDescription>
      </AlertContent>
      <AlertAction>
        <Button size="sm" variant="soft" hue="peach">立即续签</Button>
      </AlertAction>
      <AlertClose onClick={() => {}} />
    </Alert>
  )
}`,
      },
      {
        id: 'variants-and-custom',
        title: '实色浅底、停用状态与自定义色系',
        description: 'variant="tinted" 增强底色；支持 status="disabled"、hue 覆盖与自定义 AlertIcon。',
        render: () => (
          <div className="flex w-full max-w-lg flex-col gap-3">
            <Alert status="normal" variant="tinted">
              <AlertIcon />
              <AlertContent>
                <AlertTitle>灰度流量已切满 100%</AlertTitle>
                <AlertDescription>过去 30 分钟错误率为 0%，可清理旧版本镜像。</AlertDescription>
              </AlertContent>
            </Alert>
            <Alert status="disabled">
              <AlertIcon />
              <AlertContent>
                <AlertTitle>定时归档任务已暂停</AlertTitle>
              </AlertContent>
            </Alert>
            <Alert hue="lilac" variant="tinted">
              <AlertIcon>
                <Lightning size={16} weight="duotone" />
              </AlertIcon>
              <AlertContent>
                <AlertTitle>已启用边缘加速引擎</AlertTitle>
                <AlertDescription>静态资源命中率提升至 98.4%。</AlertDescription>
              </AlertContent>
            </Alert>
          </div>
        ),
        code: `import { Lightning } from '@phosphor-icons/react'
import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
  AlertTitle,
} from '@/components/ui/alert'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Alert status="normal" variant="tinted">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>灰度流量已切满 100%</AlertTitle>
          <AlertDescription>过去 30 分钟错误率为 0%。</AlertDescription>
        </AlertContent>
      </Alert>
      <Alert status="disabled">
        <AlertIcon />
        <AlertContent>
          <AlertTitle>定时归档任务已暂停</AlertTitle>
        </AlertContent>
      </Alert>
      <Alert hue="lilac" variant="tinted">
        <AlertIcon><Lightning size={16} weight="duotone" /></AlertIcon>
        <AlertContent>
          <AlertTitle>已启用边缘加速引擎</AlertTitle>
        </AlertContent>
      </Alert>
    </div>
  )
}`,
      },
    ],
  },

  'action-bar': {
    hero: {
      render: () => <ActionBarDemo />,
      code: `import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="relative min-h-48">
      {/* scope="container" 悬浮于当前 relative 容器底部；scope="page" 悬浮于全页面底部 */}
      <ActionBar position="floating" scope="container" open>
        <ActionBarCount count={3} />
        <ActionBarActions>
          <Button size="sm" variant="dark-surface">归档</Button>
          <Button size="sm" variant="dark-on-coral">删除</Button>
          <ActionBarDismiss onClick={() => {}} />
        </ActionBarActions>
      </ActionBar>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'inline',
        title: '行内嵌入与自定义文案',
        description: 'position="inline" 嵌入文档流；ActionBarCount 与 ActionBarDismiss 支持自定义 children。',
        render: () => (
          <div className="w-full max-w-lg">
            <ActionBar position="inline" open>
              <ActionBarCount count={3}>已勾选 3 台边缘节点</ActionBarCount>
              <ActionBarActions>
                <Button size="sm" variant="primary">批量升级</Button>
                <Button size="sm" variant="danger">下线</Button>
                <ActionBarDismiss>取消选择</ActionBarDismiss>
              </ActionBarActions>
            </ActionBar>
          </div>
        ),
        code: `import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <ActionBar position="inline" open>
      <ActionBarCount count={3}>已勾选 3 台边缘节点</ActionBarCount>
      <ActionBarActions>
        <Button size="sm" variant="primary">批量升级</Button>
        <Button size="sm" variant="danger">下线</Button>
        <ActionBarDismiss>取消选择</ActionBarDismiss>
      </ActionBarActions>
    </ActionBar>
  )
}`,
      },
    ],
  },
}
