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
import { AlertDialog } from '@/components/ui/alert-dialog'
import { Avatar, AvatarGroup } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog, DialogClose } from '@/components/ui/dialog'
import { Drawer } from '@/components/ui/drawer'
import { Field, FieldLabel } from '@/components/ui/field'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { Meter } from '@/components/ui/meter'
import { Popover } from '@/components/ui/popover'
import { PreviewCard } from '@/components/ui/preview-card'
import { Progress, SegmentedProgress } from '@/components/ui/progress'
import { Slider } from '@/components/ui/slider'
import { SparkChart } from '@/components/ui/spark-chart'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import {
  createToaster,
  TOAST_POSITIONS,
  ToastProvider,
  useAnchoredToast,
  useToast,
  type ToastPosition,
} from '@/components/ui/toast'
import { Tooltip } from '@/components/ui/tooltip'
import type { ComponentDemoGroup } from '@/docs/examples/types'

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
    <Dialog
      open={open}
      onOpenChange={setOpen}
      trigger={<Button variant="primary">编辑</Button>}
      title="编辑监控入口"
      footer={
        <>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            取消
          </Button>
          <Button type="submit" form="edit-service-form">
            保存
          </Button>
        </>
      }
    >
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
    </Dialog>
  )
}

function DialogNestedDemo() {
  const toast = useToast()
  return (
    <Dialog
      trigger={<Button variant="secondary">发布设置</Button>}
      title="集群发布设置"
      footer={<DialogClose render={<Button variant="secondary">完成</Button>} />}
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between rounded-[16px] bg-glaze-n25 p-3.5">
          <div className="flex flex-col">
            <span className="text-[13px] font-bold">清理全部边缘缓存</span>
            <span className="text-[12px] text-glaze-n600">将触发全球节点回源刷新</span>
          </div>
          <Dialog
            maxWidth="400px"
            trigger={<Button size="sm" variant="danger">清理</Button>}
            title="确认清理缓存？"
            description="清理后约 30 秒内回源带宽会短暂上升。"
            footer={
              <>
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
              </>
            }
          />
        </div>
      </div>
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
        title={`卸载卷 ${target ?? ''}？`}
        description="卸载后正在写入的容器将暂时无法访问该卷，但数据不会被删除。"
        confirmLabel="确认卸载"
        cancelLabel="保留挂载"
        danger
        onConfirm={() => {
          toast({ title: `已卸载 ${target}`, status: 'warning' })
          setTarget(null)
        }}
      />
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
          <StatusPill status={node.status} size="sm" label={node.status === 'normal' ? '健康' : '高负载'} />
        </button>
      ))}
      <Drawer
        open={Boolean(active)}
        onOpenChange={(open) => {
          if (!open) setActive(null)
        }}
        side="right"
        title={active ? `${active.name} (${active.id})` : ''}
      >
        {active && (
          <div className="flex flex-col gap-4">
            <Meter value={active.cpu} label="CPU 负载" valueLabel={`${active.cpu}%`} />
            <Meter value={active.mem} label="内存占用" valueLabel={`${active.mem}%`} />
          </div>
        )}
      </Drawer>
    </div>
  )
}

function AlertDialogControlledDemo() {
  const toast = useToast()
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AlertDialog
        open={open}
        onOpenChange={setOpen}
        trigger={<Button variant="soft" hue="periwinkle">发布</Button>}
        title="发布 v2.4.0 到生产环境？"
        description="将分批滚动更新 14 个边缘节点，预计耗时 2 分钟。"
        confirmLabel="开始发布"
        cancelLabel="暂不发布"
        danger={false}
        onConfirm={() => toast({ title: 'v2.4.0 开始发布', status: 'normal' })}
      />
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
        side="right"
        trigger={<Button variant="primary">右侧抽屉</Button>}
        title="节点配置检查"
      >
        <StatusPill status="normal" label="检查全部通过" />
      </Drawer>
      <Drawer
        open={bottomOpen}
        onOpenChange={setBottomOpen}
        side="bottom"
        trigger={<Button variant="secondary">底部抽屉</Button>}
        title="快捷操作"
      >
        <div className="flex flex-wrap gap-2.5">
          <Button variant="secondary">重启节点</Button>
          <Button variant="secondary">导出日志</Button>
        </div>
      </Drawer>
    </div>
  )
}

function DrawerFormFooterDemo() {
  const toast = useToast()
  const [open, setOpen] = React.useState(false)
  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
      side="right"
      trigger={<Button variant="soft" hue="sky">新建规则</Button>}
      title="新建告警规则"
      footer={
        <>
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
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Field name="rule">
          <FieldLabel>规则名称</FieldLabel>
          <Input defaultValue="CPU 持续超载告警" />
        </Field>
        <Slider defaultValue={85} label="触发阈值" unit="%" hue="coral" />
        <label className="flex cursor-pointer items-center justify-between rounded-[14px] bg-glaze-n25 px-4 py-3 text-[13px] font-semibold">
          <span>同时通知飞书群</span>
          <Switch defaultChecked hue="mint" />
        </label>
      </div>
    </Drawer>
  )
}

function PopoverQuickTuneDemo() {
  const [rate, setRate] = React.useState(60)
  const [auto, setAuto] = React.useState(true)
  return (
    <Popover
      trigger={
        <Button variant="soft" hue="periwinkle">
          <SlidersHorizontal size={16} weight="bold" />
          <span>采样率 {rate}%</span>
        </Button>
      }
      title="链路采样"
      description="修改立即生效"
    >
      <div className="flex w-64 flex-col gap-4 pt-2">
        <Slider value={rate} onValueChange={(v) => setRate(Number(v))} label="采样比例" unit="%" hue="periwinkle" />
        <label className="flex cursor-pointer items-center justify-between text-[13px] font-medium">
          <span>异常请求全量采样</span>
          <Switch size="sm" checked={auto} onCheckedChange={setAuto} hue="mint" />
        </label>
      </div>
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
      <div className="min-h-[20px] font-glaze-mono text-[12px] text-glaze-n500">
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
      <Progress value={val} label="上传进度" showValue hue="sky" height="lg" />
      <Progress value={null} label="正在连接远程节点…" hue="periwinkle" height="sm" />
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
      <Meter
        value={load}
        label="内存占用"
        valueLabel={`${load}%`}
      />
      <Slider
        value={load}
        onValueChange={(v) => setLoad(Number(v))}
        min={0}
        max={100}
        label="模拟负载"
        unit="%"
        hue="sky"
      />
    </div>
  )
}

export const OVERLAYS_DEMOS: Record<string, ComponentDemoGroup> = {
  dialog: {
    hero: {
      render: () => (
        <Dialog
          trigger={<Button variant="primary">新增服务</Button>}
          title="新增服务入口"
          footer={
            <>
              <DialogClose render={<Button variant="secondary">取消</Button>} />
              <DialogClose render={<Button variant="primary">保存</Button>} />
            </>
          }
        >
          <Input placeholder="服务名称，例如 Grafana" />
        </Dialog>
      ),
      code: `import { Button } from '@/components/ui/button'
import { Dialog, DialogClose } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <Dialog
      trigger={<Button variant="primary">新增服务</Button>}
      title="新增服务入口"
      footer={
        <>
          <DialogClose render={<Button variant="secondary">取消</Button>} />
          <DialogClose render={<Button variant="primary">保存</Button>} />
        </>
      }
    >
      <Input placeholder="服务名称，例如 Grafana" />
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
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export function Example() {
  const [open, setOpen] = React.useState(false)
  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      trigger={<Button>编辑</Button>}
      title="编辑监控入口"
      footer={<Button onClick={() => setOpen(false)}>保存</Button>}
    >
      <Input defaultValue="Grafana" />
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
import { Dialog, DialogClose } from '@/components/ui/dialog'

export function Example() {
  return (
    <Dialog
      trigger={<Button variant="secondary">发布设置</Button>}
      title="集群发布设置"
      footer={<DialogClose render={<Button variant="secondary">完成</Button>} />}
    >
      <Dialog
        maxWidth="400px"
        trigger={<Button size="sm" variant="danger">清理</Button>}
        title="确认清理缓存？"
        footer={<DialogClose render={<Button size="sm" variant="danger">确认清理</Button>} />}
      />
    </Dialog>
  )
}`,
      },
      {
        id: 'wide-scrollable',
        title: '宽度与滚动',
        minHeight: 150,
        render: () => (
          <Dialog
            maxWidth="620px"
            trigger={<Button variant="soft" hue="sky">发布说明</Button>}
            title="v2.0 发布说明"
            description="共 6 项更新"
            footer={<DialogClose render={<Button>知道了</Button>} />}
          >
            <div className="flex flex-col gap-3 text-[13.5px] leading-relaxed text-glaze-n700">
              {RELEASE_NOTES.map((note) => (
                <div key={note.title} className="rounded-[16px] bg-glaze-n25 p-3.5">
                  <strong className="text-glaze-n900">{note.title}</strong>
                  <p className="m-0 mt-1">{note.body}</p>
                </div>
              ))}
            </div>
          </Dialog>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Dialog, DialogClose } from '@/components/ui/dialog'

const notes = [
  { title: '订单导出', body: '导出可按时间范围筛选，单次最多 10 万行。' },
  { title: '告警规则', body: '新增按服务分组的静默时段。' },
  { title: '成员权限', body: '只读成员不再能看到账单页。' },
]

export function Example() {
  return (
    <Dialog
      maxWidth="620px"
      trigger={<Button variant="soft" hue="sky">发布说明</Button>}
      title="v2.0 发布说明"
      description="共 6 项更新"
      footer={<DialogClose render={<Button>知道了</Button>} />}
    >
      <div className="flex flex-col gap-3">
        {notes.map((note) => (
          <div key={note.title} className="rounded-[16px] bg-glaze-n25 p-3.5">
            <strong>{note.title}</strong>
            <p className="m-0 mt-1">{note.body}</p>
          </div>
        ))}
      </div>
    </Dialog>
  )
}`,
      },
    ],
  },

  'alert-dialog': {
    hero: {
      render: () => (
        <AlertDialog
          trigger={<Button variant="danger">销毁节点</Button>}
          title="确认销毁该节点？"
          description="此操作不可撤销，该节点上的临时缓存卷将被永久清除。"
          confirmLabel="确认销毁"
          danger
        />
      ),
      code: `import { AlertDialog } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <AlertDialog
      trigger={<Button variant="danger">销毁节点</Button>}
      title="确认销毁该节点？"
      description="此操作不可撤销，该节点上的临时缓存卷将被永久清除。"
      confirmLabel="确认销毁"
      danger
    />
  )
}`,
    },
    examples: [
      {
        id: 'non-destructive',
        title: '普通确认',
        description: 'danger={false} 改用普通确认按钮。',
        minHeight: 150,
        render: () => <AlertDialogControlledDemo />,
        code: `import { AlertDialog } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <AlertDialog
      trigger={<Button variant="soft" hue="periwinkle">发布</Button>}
      title="发布 v2.4.0 到生产环境？"
      description="将分批滚动更新 14 个边缘节点，预计耗时 2 分钟。"
      confirmLabel="开始发布"
      cancelLabel="暂不发布"
      danger={false}
      onConfirm={() => console.log('deploy started')}
    />
  )
}`,
      },
      {
        id: 'programmatic-shared',
        title: '共用确认框',
        description: '不传 trigger，用 open 控制，多个列表项共用一个确认框。',
        render: () => <AlertDialogProgrammaticDemo />,
        code: `import * as React from 'react'
import { AlertDialog } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

export function Example() {
  const [target, setTarget] = React.useState<string | null>(null)
  return (
    <>
      <Button size="sm" variant="danger" onClick={() => setTarget('nas-volume-01')}>卸载</Button>
      <AlertDialog
        open={Boolean(target)}
        onOpenChange={(open) => !open && setTarget(null)}
        title={\`卸载卷 \${target ?? ''}？\`}
        description="卸载后正在写入的容器将暂时无法访问该卷。"
        confirmLabel="确认卸载"
        onConfirm={() => setTarget(null)}
      />
    </>
  )
}`,
      },
    ],
  },

  drawer: {
    hero: {
      render: () => <DrawerHeroDemo />,
      code: `import { Button } from '@/components/ui/button'
import { Drawer } from '@/components/ui/drawer'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex gap-2.5">
      <Drawer side="right" trigger={<Button>右侧抽屉</Button>} title="节点配置检查">
        <StatusPill status="normal" label="检查全部通过" />
      </Drawer>
      <Drawer side="bottom" trigger={<Button variant="secondary">底部抽屉</Button>} title="快捷操作">
        <div className="flex flex-wrap gap-2.5">
          <Button variant="secondary">重启节点</Button>
          <Button variant="secondary">导出日志</Button>
        </div>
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
import { Drawer } from '@/components/ui/drawer'
import { Input } from '@/components/ui/input'

export function Example() {
  const [open, setOpen] = React.useState(false)
  return (
    <Drawer
      open={open}
      onOpenChange={setOpen}
      side="right"
      trigger={<Button variant="soft" hue="sky">新建规则</Button>}
      title="新建告警规则"
      footer={
        <>
          <Button variant="secondary" onClick={() => setOpen(false)}>取消</Button>
          <Button onClick={() => setOpen(false)}>保存</Button>
        </>
      }
    >
      <Input defaultValue="CPU 持续超载告警" />
    </Drawer>
  )
}`,
      },
      {
        id: 'list-detail-drawer',
        title: '列表详情',
        render: () => <DrawerListDetailDemo />,
        code: `import * as React from 'react'
import { Drawer } from '@/components/ui/drawer'
import { Meter } from '@/components/ui/meter'

export function Example() {
  const [active, setActive] = React.useState<{ id: string; cpu: number } | null>(null)
  return (
    <>
      <button type="button" onClick={() => setActive({ id: 'cn-sh-01', cpu: 42 })}>查看节点</button>
      <Drawer open={Boolean(active)} onOpenChange={(o) => !o && setActive(null)} title={active?.id ?? ''}>
        {active && <Meter value={active.cpu} label="CPU 负载" valueLabel={\`\${active.cpu}%\`} />}
      </Drawer>
    </>
  )
}`,
      },
    ],
  },

  popover: {
    hero: {
      render: () => (
        <Popover
          trigger={<Button variant="secondary">筛选条件</Button>}
          title="按区域筛选"
        >
          <div className="flex flex-col gap-2 pt-2">
            <Checkbox defaultChecked label="华东集群" />
            <Checkbox defaultChecked label="亚太边缘" />
          </div>
        </Popover>
      ),
      code: `import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Popover } from '@/components/ui/popover'

export function Example() {
  return (
    <Popover trigger={<Button variant="secondary">筛选条件</Button>} title="按区域筛选">
      <div className="flex flex-col gap-2 pt-2">
        <Checkbox defaultChecked label="华东集群" />
        <Checkbox defaultChecked label="亚太边缘" />
      </div>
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
import { Popover } from '@/components/ui/popover'
import { Slider } from '@/components/ui/slider'

export function Example() {
  const [rate, setRate] = React.useState(60)
  return (
    <Popover trigger={<Button variant="soft" hue="periwinkle">采样率 {rate}%</Button>} title="链路采样" description="修改立即生效">
      <div className="w-60 pt-2">
        <Slider value={rate} onValueChange={(v) => setRate(Number(v))} label="采样比例" unit="%" />
      </div>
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
              <Popover
                key={side}
                side={side}
                trigger={<Button size="sm" variant="secondary">{SIDE_LABEL[side]}</Button>}
                title={SIDE_LABEL[side]}
              />
            ))}
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Popover } from '@/components/ui/popover'

export function Example() {
  return (
    <div className="flex gap-2">
      <Popover side="top" trigger={<Button size="sm">上方</Button>} title="上方" />
      <Popover side="right" trigger={<Button size="sm">右侧</Button>} title="右侧" />
      <Popover side="bottom" trigger={<Button size="sm">下方</Button>} title="下方" />
      <Popover side="left" trigger={<Button size="sm">左侧</Button>} title="左侧" />
    </div>
  )
}`,
      },
    ],
  },

  'preview-card': {
    hero: {
      render: () => (
        <PreviewCard
          trigger={
            <a href="#preview" onClick={(e) => e.preventDefault()} className="font-semibold text-glaze-periwinkle-700 underline">
              order-service
            </a>
          }
        >
          <div className="flex flex-col gap-1.5">
            <span className="font-glaze-display text-[15px] font-extrabold text-glaze-sky-900">订单服务</span>
            <p className="m-0 text-[13px] text-glaze-n700">处理下单、支付回调与退款，由交易组维护。</p>
          </div>
        </PreviewCard>
      ),
      code: `import { PreviewCard } from '@/components/ui/preview-card'

export function Example() {
  return (
    <PreviewCard trigger={<a href="#">order-service</a>}>
      <div className="flex flex-col gap-1.5">
        <span className="font-bold">订单服务</span>
        <p className="text-[13px] text-glaze-n700">处理下单、支付回调与退款，由交易组维护。</p>
      </div>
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
            <PreviewCard
              side="bottom"
              trigger={
                <a href="#example-member-and-metric" onClick={(e) => e.preventDefault()} className="font-semibold text-glaze-sky-900 underline decoration-glaze-periwinkle-500/50 underline-offset-4">
                  @林知行
                </a>
              }
            >
              <div className="flex w-60 flex-col gap-2.5">
                <div className="flex items-center gap-2.5">
                  <Avatar fallback="林" hue="periwinkle" size="md" />
                  <div className="flex flex-col">
                    <span className="text-[14px] font-bold text-glaze-n900">林知行</span>
                    <span className="text-[12px] text-glaze-n600">前端工程师</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <StatusPill status="normal" size="sm" label="在线" />
                  <HueTag hue="sky" size="xs">交易组</HueTag>
                </div>
              </div>
            </PreviewCard>

            <PreviewCard
              side="top"
              trigger={
                <a href="#example-member-and-metric" onClick={(e) => e.preventDefault()} className="font-semibold text-glaze-mint-700 underline decoration-glaze-mint-700/40 underline-offset-4">
                  cn-sh-edge-01 (48.2k/s)
                </a>
              }
            >
              <div className="flex w-56 flex-col gap-2">
                <div className="flex items-baseline justify-between">
                  <span className="text-[12px] font-bold text-glaze-n900">近 6 小时吞吐</span>
                  <span className="font-glaze-display text-[16px] font-extrabold text-glaze-sky-900">48.2k/s</span>
                </div>
                <SparkChart data={[31, 36, 33, 42, 45, 48]} variant="area" hue="mint" height={42} showTooltip={false} />
              </div>
            </PreviewCard>
          </div>
        ),
        code: `import { Avatar } from '@/components/ui/avatar'
import { PreviewCard } from '@/components/ui/preview-card'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <PreviewCard side="bottom" trigger={<a href="#">@林知行</a>}>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2.5">
          <Avatar fallback="林" hue="periwinkle" />
          <div>
            <div className="font-bold">林知行</div>
            <div className="text-[12px] text-glaze-n600">前端工程师</div>
          </div>
        </div>
        <StatusPill status="normal" size="sm" label="在线" />
      </div>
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
              <PreviewCard
                key={side}
                side={side}
                trigger={
                  <a
                    href="#example-placements"
                    onClick={(e) => e.preventDefault()}
                    className="rounded-full bg-glaze-n25 px-3.5 py-1.5 font-semibold text-glaze-sky-900 no-underline hover:bg-glaze-periwinkle-100"
                  >
                    {SIDE_LABEL[side]}
                  </a>
                }
              >
                <div className="text-[12px] text-glaze-n700">
                  <strong className="text-glaze-n900">side=&quot;{side}&quot;</strong>
                </div>
              </PreviewCard>
            ))}
          </div>
        ),
        code: `import { PreviewCard } from '@/components/ui/preview-card'

export function Example() {
  return (
    <div className="flex gap-3">
      <PreviewCard side="top" trigger={<a href="#">上方</a>}>side="top"</PreviewCard>
      <PreviewCard side="right" trigger={<a href="#">右侧</a>}>side="right"</PreviewCard>
      <PreviewCard side="bottom" trigger={<a href="#">下方</a>}>side="bottom"</PreviewCard>
      <PreviewCard side="left" trigger={<a href="#">左侧</a>}>side="left"</PreviewCard>
    </div>
  )
}`,
      },
    ],
  },

  tooltip: {
    hero: {
      render: () => (
        <div className="flex items-center gap-3">
          <Tooltip content="复制 ⌘C">
            <Button variant="secondary" size="icon" aria-label="复制"><Copy size={16} /></Button>
          </Tooltip>
          <Tooltip content="设置" side="bottom">
            <Button variant="secondary" size="icon" aria-label="设置"><Gear size={16} /></Button>
          </Tooltip>
        </div>
      ),
      code: `import { Copy, Gear } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tooltip } from '@/components/ui/tooltip'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Tooltip content="复制 ⌘C">
        <Button variant="secondary" size="icon" aria-label="复制"><Copy size={16} /></Button>
      </Tooltip>
      <Tooltip content="设置" side="bottom">
        <Button variant="secondary" size="icon" aria-label="设置"><Gear size={16} /></Button>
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
            <Tooltip content="上方提示" side="top">
              <Button size="sm" variant="secondary">上方</Button>
            </Tooltip>
            <Tooltip content="右侧提示" side="right">
              <Button size="sm" variant="secondary">右侧</Button>
            </Tooltip>
            <Tooltip content="下方提示" side="bottom">
              <Button size="sm" variant="secondary">下方</Button>
            </Tooltip>
            <Tooltip content="左侧提示" side="left">
              <Button size="sm" variant="secondary">左侧</Button>
            </Tooltip>
            <Tooltip content="数据每 5 分钟更新" delay={0}>
              <Button size="sm" variant="soft" hue="sky">
                <Info size={14} weight="bold" />
                <span>无延迟</span>
              </Button>
            </Tooltip>
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Tooltip } from '@/components/ui/tooltip'

export function Example() {
  return (
    <div className="flex gap-2">
      <Tooltip content="上方提示" side="top"><Button size="sm">上方</Button></Tooltip>
      <Tooltip content="右侧提示" side="right"><Button size="sm">右侧</Button></Tooltip>
      <Tooltip content="下方提示" side="bottom"><Button size="sm">下方</Button></Tooltip>
      <Tooltip content="左侧提示" side="left"><Button size="sm">左侧</Button></Tooltip>
      <Tooltip content="数据每 5 分钟更新" delay={0}><Button size="sm">无延迟</Button></Tooltip>
    </div>
  )
}`,
      },
      {
        id: 'rich-shortcut',
        title: '快捷键提示',
        minHeight: 150,
        render: () => (
          <Tooltip
            delay={0}
            content={
              <span className="inline-flex items-center gap-2">
                <span>命令面板</span>
                <kbd className="rounded bg-white/20 px-1.5 py-0.5 font-glaze-mono text-[10px]">⌘K</kbd>
              </span>
            }
          >
            <Button variant="primary">搜索</Button>
          </Tooltip>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Tooltip } from '@/components/ui/tooltip'

export function Example() {
  return (
    <Tooltip
      content={
        <span className="inline-flex items-center gap-2">
          <span>命令面板</span>
          <kbd className="rounded bg-white/20 px-1.5 py-0.5 text-[10px]">⌘K</kbd>
        </span>
      }
    >
      <Button>搜索</Button>
    </Tooltip>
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
          <Progress value={72} label="镜像同步进度" showValue hue="periwinkle" />
          <SegmentedProgress
            segments={[
              { value: 42, color: 'var(--glaze-periwinkle-500)', label: '计算' },
              { value: 26, color: 'var(--glaze-aqua-500)', label: '存储' },
              { value: 18, color: 'var(--glaze-peach-500)', label: '缓存' },
            ]}
          />
        </div>
      ),
      code: `import { Progress, SegmentedProgress } from '@/components/ui/progress'

export function Example() {
  return (
    <div className="flex flex-col gap-5">
      <Progress value={72} label="镜像同步进度" showValue hue="periwinkle" />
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
            <Progress variant="ring" value={88} size={72} strokeWidth={7} hue="mint" showValue />
            <Progress variant="ring" value={64} size={72} strokeWidth={7} hue="sky" showValue />
            <Progress variant="ring" value={42} size={72} strokeWidth={7} hue="periwinkle" showValue />
            <Progress variant="ring" value={95} size={72} strokeWidth={7} hue="coral" showValue />
          </div>
        ),
        code: `import { Progress } from '@/components/ui/progress'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <Progress variant="ring" value={88} size={72} strokeWidth={7} hue="mint" showValue />
      <Progress variant="ring" value={64} size={72} strokeWidth={7} hue="sky" showValue />
      <Progress variant="ring" value={95} size={72} strokeWidth={7} hue="coral" showValue />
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
import { Progress } from '@/components/ui/progress'

export function Example() {
  const [val, setVal] = React.useState(64)
  return (
    <div className="flex flex-col gap-4">
      <Progress value={val} label="上传进度" showValue hue="sky" height="lg" />
      <Progress value={null} label="正在连接远程节点…" hue="periwinkle" height="sm" />
      <Button size="sm" onClick={() => setVal((v) => Math.min(100, v + 15))}>+15%</Button>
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
          <Meter value={42} label="正常负载" valueLabel="42%" />
          <Meter value={78} label="警戒水位" valueLabel="78%" />
          <Meter value={94} label="临界告警" valueLabel="94%" />
        </div>
      ),
      code: `import { Meter } from '@/components/ui/meter'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Meter value={42} label="正常负载" valueLabel="42%" />
      <Meter value={78} label="警戒水位" valueLabel="78%" />
      <Meter value={94} label="临界告警" valueLabel="94%" />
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
import { Meter } from '@/components/ui/meter'
import { Slider } from '@/components/ui/slider'

export function Example() {
  const [load, setLoad] = React.useState(62)
  return (
    <div className="flex flex-col gap-4">
      <Meter value={load} label="内存占用" valueLabel={\`\${load}%\`} />
      <Slider value={load} onValueChange={(v) => setLoad(Number(v))} label="模拟负载" unit="%" />
    </div>
  )
}`,
      },
      {
        id: 'custom-range-and-hue',
        title: '范围与颜色',
        render: () => (
          <div className="flex w-full max-w-md flex-col gap-4">
            <Meter value={680} min={0} max={1024} hue="periwinkle" label="对象存储配额" valueLabel="680 / 1,024 GB" />
            <Meter value={36} min={0} max={64} hue="aqua" label="活跃线程" valueLabel="36 / 64" />
          </div>
        ),
        code: `import { Meter } from '@/components/ui/meter'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Meter value={680} min={0} max={1024} hue="periwinkle" label="对象存储配额" valueLabel="680 / 1,024 GB" />
      <Meter value={36} min={0} max={64} hue="aqua" label="活跃线程" valueLabel="36 / 64" />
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
            <Avatar fallback="林" hue="rose" size="sm" />
            <Avatar fallback="周" hue="aqua" size="md" />
            <Avatar fallback="陈" hue="periwinkle" size="lg" />
          </div>
          <AvatarGroup
            items={[
              { label: '林', hue: 'rose' },
              { label: '周', hue: 'aqua' },
              { label: '陈', hue: 'sky' },
              { label: '顾', hue: 'peach' },
              { label: '许', hue: 'mint' },
            ]}
            max={4}
          />
        </div>
      ),
      code: `import { Avatar, AvatarGroup } from '@/components/ui/avatar'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <Avatar fallback="周" hue="aqua" size="md" />
      <AvatarGroup
        items={[
          { label: '林', hue: 'rose' },
          { label: '周', hue: 'aqua' },
          { label: '陈', hue: 'sky' },
          { label: '顾', hue: 'peach' },
          { label: '许', hue: 'mint' },
        ]}
        max={4}
      />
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
            <Avatar fallback="A" hue="sky" size="xs" />
            <Avatar fallback="B" hue="mint" size="sm" />
            <div className="relative inline-flex">
              <Avatar fallback="陈" hue="periwinkle" size="md" ringWidth={2} />
              <span className="absolute -right-0.5 -bottom-0.5 rounded-full bg-glaze-n0 p-0.5">
                <StatusDot status="normal" mode="ripple" size="sm" />
              </span>
            </div>
            <div className="relative inline-flex">
              <Avatar fallback="陆" hue="peach" size="lg" ringWidth={2} />
              <span className="absolute right-0 bottom-0 rounded-full bg-glaze-n0 p-0.5">
                <StatusDot status="warning" size="md" />
              </span>
            </div>
          </div>
        ),
        code: `import { Avatar } from '@/components/ui/avatar'
import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return (
    <div className="relative inline-flex">
      <Avatar fallback="陈" hue="periwinkle" size="md" ringWidth={2} />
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
        description: 'max 限制显示个数；ringColor 设为所在背景的颜色。',
        surface: 'canvas',
        minHeight: 150,
        render: () => (
          <div className="flex flex-wrap items-center gap-6">
            <AvatarGroup
              size="md"
              ringColor="var(--glaze-n100)"
              max={3}
              items={[
                { label: '林', hue: 'rose' },
                { label: '周', hue: 'aqua' },
                { label: '陈', hue: 'sky' },
                { label: '顾', hue: 'peach' },
                { label: '许', hue: 'mint' },
                { label: '沈', hue: 'lilac' },
              ]}
            />
            <div className="flex items-center gap-2 text-[13px] font-medium text-glaze-n700">
              <Bell size={15} />
              <span>6 人正在查看</span>
            </div>
          </div>
        ),
        code: `import { AvatarGroup } from '@/components/ui/avatar'

export function Example() {
  return (
    <AvatarGroup
      size="md"
      ringColor="var(--glaze-n100)"
      max={3}
      items={[
        { label: '林', hue: 'rose' },
        { label: '周', hue: 'aqua' },
        { label: '陈', hue: 'sky' },
        { label: '顾', hue: 'peach' },
      ]}
    />
  )
}`,
      },
    ],
  },
}
