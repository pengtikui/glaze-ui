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
      trigger={<Button variant="primary">受控表单对话框</Button>}
      title="编辑监控入口"
      description="提交表单后由受控状态关闭对话框并触发 Toast 提示"
      footer={
        <>
          <Button variant="secondary" onClick={() => setOpen(false)}>
            取消
          </Button>
          <Button type="submit" form="edit-service-form">
            保存修改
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
      trigger={<Button variant="secondary">打开主对话框（支持嵌套）</Button>}
      title="集群发布设置"
      description="参考 Base UI 嵌套对话框模式：主弹窗内部可继续唤起子级确认弹窗"
      footer={<DialogClose render={<Button variant="secondary">完成</Button>} />}
    >
      <div className="flex flex-col gap-4">
        <p className="m-0 text-[13px] leading-relaxed text-glaze-n700">
          调整完灰度权重后，可直接在此唤起子级弹窗进行敏感操作确认，Esc 键会按层级依次关闭。
        </p>
        <div className="flex items-center justify-between rounded-[16px] bg-glaze-n25 p-3.5">
          <div className="flex flex-col">
            <span className="text-[13px] font-bold">清理全部边缘缓存</span>
            <span className="text-[12px] text-glaze-n600">将触发全球节点回源刷新</span>
          </div>
          <Dialog
            maxWidth="400px"
            trigger={<Button size="sm" variant="danger">立即清理</Button>}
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
                      onClick={() => toast({ title: '已下发全球缓存清理指令', status: 'warning' })}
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
          toast({ title: `已安全卸载 ${target}`, status: 'warning' })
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
        description="共享单个受控 Drawer 实例动态切换节点详情"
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
        trigger={<Button variant="soft" hue="periwinkle">发布到生产环境</Button>}
        title="确认发布 v2.4.0 至生产集群？"
        description="将按金丝雀策略分批滚动更新 14 个边缘节点，预计耗时 2 分钟。"
        confirmLabel="开始发布"
        cancelLabel="暂不发布"
        danger={false}
        onConfirm={() => toast({ title: '已启动 v2.4.0 滚动发布', status: 'normal' })}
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
        trigger={<Button variant="primary">打开右侧抽屉</Button>}
        title="节点配置检查"
        description="支持手势向右拖拽或点击遮罩关闭"
      >
        <div className="flex flex-col gap-3 text-[14px] text-glaze-n700">
          <p className="m-0">采用 300ms 进场 / 220ms 退场纯 CSS GPU 合成动画。</p>
          <StatusPill status="normal" label="所有检查项已通过" />
        </div>
      </Drawer>
      <Drawer
        open={bottomOpen}
        onOpenChange={setBottomOpen}
        side="bottom"
        trigger={<Button variant="secondary">打开底部抽屉</Button>}
        title="快捷操作面板"
        description="移动端友好的底部滑出抽屉"
      >
        <p className="m-0 text-[14px] text-glaze-n700">向下拖动把手可流畅关闭。</p>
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
      trigger={<Button variant="soft" hue="sky">新建告警规则</Button>}
      title="新建告警规则"
      description="配置阈值与通知通道，底部固定操作栏始终可见"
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
            保存规则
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
          <span>同时推送飞书机器人</span>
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
      title="实时链路采样配置"
      description="修改立即生效，无需重启网关"
    >
      <div className="flex w-64 flex-col gap-4 pt-2">
        <Slider value={rate} onValueChange={(v) => setRate(Number(v))} label="采样比例" unit="%" hue="periwinkle" />
        <label className="flex cursor-pointer items-center justify-between text-[13px] font-medium">
          <span>异常请求强制全量采样</span>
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
          toast({ title: `构建部署成功 #${count}`, description: '边缘节点已全部热更新完成', status: 'normal' })
          setCount((c) => c + 1)
        }}
      >
        成功通知
      </Button>
      <Button
        variant="secondary"
        onClick={() => toast({ title: '已开启只读维护模式', description: '当前仅支持查询与日志导出', status: 'info' })}
      >
        信息通知
      </Button>
      <Button
        variant="soft"
        hue="peach"
        onClick={() => toast({ title: '存储水位偏高', description: 'NAS 卷 2 已使用 86%', status: 'warning' })}
      >
        警告通知
      </Button>
      <Button
        variant="danger"
        onClick={() => toast({ title: '节点连接超时', description: 'ap-sg-02 心跳中断 15s', status: 'error' })}
      >
        异常通知
      </Button>
      <Button
        variant="ghost"
        onClick={() => toast({ title: '自动扩容已暂停', description: '已由管理员手动冻结策略', status: 'disabled' })}
      >
        禁用态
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
            toast({
              title: `通知已停靠在「${TOAST_POSITION_LABEL[item]}」`,
              description: `position="${item}"，支持沿对应屏幕边缘方向滑动关闭`,
              status: 'info',
            })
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
        <span>上方锚定提示</span>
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
            description: '2 秒前同步至云端',
            status: 'info',
          })
        }
      >
        下方锚定提示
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
        右侧锚定提示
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
        <span>1.5 秒后消失</span>
      </Button>
      <Button
        variant="soft"
        hue="peach"
        onClick={() =>
          toast({
            title: 'TLS 证书将于 7 天后过期',
            description: '停留 10 秒，悬停或聚焦时暂停计时',
            status: 'warning',
            timeout: 10000,
          })
        }
      >
        停留 10 秒
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast({
            title: '磁盘阵列已降级',
            description: 'RAID-5 缺失 1 块成员盘，需手动确认后关闭',
            status: 'error',
            timeout: 0,
          })
        }
      >
        常驻通知（timeout: 0）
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
      {running ? '上传中…' : '开始上传并实时更新通知'}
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
        模拟成功请求
      </Button>
      <Button variant="soft" hue="coral" onClick={() => run(false)}>
        模拟失败请求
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
          description: `已重试 ${retriesRef.current} 次 · 相同 ID 只保留一条通知并重置计时`,
          status: 'warning',
          onRemove: () => {
            retriesRef.current = 0
          },
        })
      }}
    >
      重复点击触发同一条通知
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
      description: '常驻通知，需通过代码或关闭按钮移除',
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
          新增常驻通知
        </Button>
        <Button
          variant="secondary"
          disabled={openIds.length === 0}
          onClick={() => toast.close(openIds[openIds.length - 1])}
        >
          关闭最新一条
        </Button>
        <Button variant="danger" disabled={openIds.length === 0} onClick={() => toast.close()}>
          关闭全部（{openIds.length}）
        </Button>
      </div>
      <div className="min-h-[20px] font-glaze-mono text-[12px] text-glaze-n500">
        {logs.length ? logs.join('  ·  ') : '回调日志：等待操作'}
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
        礼貌播报（low）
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
        紧急播报（high）
      </Button>
    </div>
  )
}

const demoToaster = createToaster()

function syncRegistryOutsideReact() {
  return demoToaster
    .promise(new Promise((resolve) => window.setTimeout(resolve, 1400)), {
      loading: '正在拉取 Registry 索引…',
      success: 'Registry 已更新至 v2.4.0',
      error: 'Registry 拉取失败',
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
              title: '来自组件外部的通知',
              description: 'createToaster() 实例可在任意模块中直接调用',
              status: 'info',
            })
          }
        >
          <Bell size={15} />
          <span>直接调用 toaster()</span>
        </Button>
        <Button variant="secondary" onClick={() => void syncRegistryOutsideReact()}>
          在普通函数中触发 promise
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
            actionLabel: '撤销操作',
            onAction: () => {
              setDeleted(false)
              toast({ title: '已撤销归档', status: 'normal' })
            },
          })
        }}
      >
        <Trash size={15} />
        <span>{deleted ? '已归档（点击通知中撤销）' : '归档快照并支持撤销'}</span>
      </Button>
      {deleted && (
        <Button size="sm" variant="secondary" onClick={() => setDeleted(false)}>
          手动恢复
        </Button>
      )}
    </div>
  )
}

function ToastStackingDemo() {
  const toast = useToast()
  const fireBatch = () => {
    toast({ title: '1/3 校验 Registry Schema', status: 'info' })
    window.setTimeout(() => toast({ title: '2/3 生成 58 个组件 JSON', status: 'normal' }), 260)
    window.setTimeout(() => toast({ title: '3/3 已更新 public/llms-full.txt', status: 'normal' }), 520)
  }
  return (
    <Button variant="secondary" onClick={fireBatch}>
      <Lightning size={16} weight="bold" />
      <span>连续发送 3 条堆叠通知</span>
    </Button>
  )
}

function ProgressInteractiveDemo() {
  const [val, setVal] = React.useState(64)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Progress value={val} label="制品上传进度" showValue hue="sky" height="lg" />
      <Progress value={null} label="正在连接远程节点（不确定状态）" hue="periwinkle" height="sm" />
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setVal((v) => Math.max(0, v - 15))}>
          -15%
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setVal((v) => Math.min(100, v + 15))}>
          +15%
        </Button>
        <Button size="sm" variant="soft" hue="mint" onClick={() => setVal(100)}>
          完成 100%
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
        label="实时内存水位（auto 阈值自动变色）"
        valueLabel={`${load}%`}
      />
      <Slider
        value={load}
        onValueChange={(v) => setLoad(Number(v))}
        min={0}
        max={100}
        label="拖动模拟负载变化"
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
          trigger={<Button variant="primary">打开对话框</Button>}
          title="新增内网服务入口"
          description="采用 28px 圆角与纯 CSS 200ms 进场动画（无 backdrop-blur）"
          footer={
            <>
              <DialogClose render={<Button variant="secondary">取消</Button>} />
              <DialogClose render={<Button variant="primary">确认保存</Button>} />
            </>
          }
        >
          <Input placeholder="输入服务名称，例如 Grafana" />
        </Dialog>
      ),
      code: `import { Button } from '@/components/ui/button'
import { Dialog, DialogClose } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <Dialog
      trigger={<Button variant="primary">打开对话框</Button>}
      title="新增内网服务入口"
      description="配置后将同步到应用发射台"
      footer={
        <>
          <DialogClose render={<Button variant="secondary">取消</Button>} />
          <DialogClose render={<Button variant="primary">确认保存</Button>} />
        </>
      }
    >
      <Input placeholder="输入服务名称，例如 Grafana" />
    </Dialog>
  )
}`,
    },
    examples: [
      {
        id: 'controlled-form',
        title: '受控表单',
        description: '通过 open 与 onOpenChange 受控，表单提交后关闭对话框并弹出通知。',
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
      trigger={<Button>受控表单对话框</Button>}
      title="编辑监控入口"
      footer={<Button onClick={() => setOpen(false)}>保存修改</Button>}
    >
      <Input defaultValue="Grafana" />
    </Dialog>
  )
}`,
      },
      {
        id: 'nested-dialogs',
        title: '嵌套对话框',
        description: '在主对话框内再打开二级确认弹窗，Esc 按层级逐层关闭。',
        minHeight: 150,
        render: () => <DialogNestedDemo />,
        code: `import { Button } from '@/components/ui/button'
import { Dialog, DialogClose } from '@/components/ui/dialog'

export function Example() {
  return (
    <Dialog
      trigger={<Button variant="secondary">打开主对话框</Button>}
      title="集群发布设置"
      footer={<DialogClose render={<Button variant="secondary">完成</Button>} />}
    >
      <Dialog
        maxWidth="400px"
        trigger={<Button size="sm" variant="danger">清理缓存</Button>}
        title="确认清理缓存？"
        footer={<DialogClose render={<Button size="sm" variant="danger">确认</Button>} />}
      />
    </Dialog>
  )
}`,
      },
      {
        id: 'wide-scrollable',
        title: '宽度与滚动',
        description: '通过 maxWidth 加宽弹窗，内容超出视口高度时可整体滚动。',
        minHeight: 150,
        render: () => (
          <Dialog
            maxWidth="620px"
            trigger={<Button variant="soft" hue="sky">查看发布说明（宽版 620px）</Button>}
            title="Glaze UI v2.0 发布说明"
            description="完整架构升级与迁移清单"
            footer={<DialogClose render={<Button>我知道了</Button>} />}
          >
            <div className="flex flex-col gap-3 text-[13.5px] leading-relaxed text-glaze-n700">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="rounded-[16px] bg-glaze-n25 p-3.5">
                  <strong className="text-glaze-n900">更新条目 #{i + 1}</strong>
                  <p className="m-0 mt-1">
                    全面升级至 Base UI 1.9 原生过渡状态属性，移除浮层遮罩模糊以确保 60fps 帧率。
                  </p>
                </div>
              ))}
            </div>
          </Dialog>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Dialog, DialogClose } from '@/components/ui/dialog'

export function Example() {
  return (
    <Dialog
      maxWidth="620px"
      trigger={<Button variant="soft" hue="sky">查看发布说明</Button>}
      title="Glaze UI v2.0 发布说明"
      footer={<DialogClose render={<Button>我知道了</Button>} />}
    >
      <p>支持超长内容自动滚动...</p>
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
          trigger={<Button variant="danger">销毁集群节点</Button>}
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
      trigger={<Button variant="danger">销毁集群节点</Button>}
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
        title: '非破坏性确认',
        description: '设置 danger={false} 使用主色确认按钮，并在 onConfirm 中执行操作。',
        minHeight: 150,
        render: () => <AlertDialogControlledDemo />,
        code: `import { AlertDialog } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <AlertDialog
      trigger={<Button variant="soft" hue="periwinkle">发布到生产环境</Button>}
      title="确认发布 v2.4.0 至生产集群？"
      description="将按金丝雀策略分批滚动更新 14 个边缘节点。"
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
        title: '共享确认框',
        description: '省略 trigger，用状态记录待确认条目，多个列表项共用一个受控 AlertDialog。',
        render: () => <AlertDialogProgrammaticDemo />,
        code: `import * as React from 'react'
import { AlertDialog } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

export function Example() {
  const [target, setTarget] = React.useState<string | null>(null)
  return (
    <>
      <Button size="sm" variant="danger" onClick={() => setTarget('nas-volume-01')}>卸载卷</Button>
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

export function Example() {
  return (
    <div className="flex gap-2.5">
      <Drawer side="right" trigger={<Button>打开右侧抽屉</Button>} title="节点配置检查">
        <p>支持向右滑动手势关闭。</p>
      </Drawer>
      <Drawer side="bottom" trigger={<Button variant="secondary">打开底部抽屉</Button>} title="快捷操作">
        <p>支持向下滑动手势关闭。</p>
      </Drawer>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'form-with-footer',
        title: '底部操作栏',
        description: '传入 footer 在抽屉底部固定操作按钮，内容区独立滚动。',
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
      trigger={<Button variant="soft" hue="sky">新建告警规则</Button>}
      title="新建告警规则"
      footer={
        <>
          <Button variant="secondary" onClick={() => setOpen(false)}>取消</Button>
          <Button onClick={() => setOpen(false)}>保存规则</Button>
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
        description: '点击列表项，由同一个受控 Drawer 展示对应节点的负载详情。',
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
          description="实时过滤当前画布指标"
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
        description: '在浮层内嵌入 Slider 与 Switch，就地调节参数。',
        minHeight: 160,
        render: () => <PopoverQuickTuneDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Popover } from '@/components/ui/popover'
import { Slider } from '@/components/ui/slider'

export function Example() {
  const [rate, setRate] = React.useState(60)
  return (
    <Popover trigger={<Button variant="soft" hue="periwinkle">采样率 {rate}%</Button>} title="采样配置">
      <div className="w-60 pt-2">
        <Slider value={rate} onValueChange={(v) => setRate(Number(v))} label="采样比例" unit="%" />
      </div>
    </Popover>
  )
}`,
      },
      {
        id: 'placements',
        title: '弹出方位',
        description: '通过 side 设置 top、right、bottom、left 四个弹出方位。',
        minHeight: 160,
        render: () => (
          <div className="flex flex-wrap items-center gap-2.5">
            {(['top', 'right', 'bottom', 'left'] as const).map((side) => (
              <Popover
                key={side}
                side={side}
                trigger={<Button size="sm" variant="secondary">side=&quot;{side}&quot;</Button>}
                title={`方向：${side}`}
              >
                <p className="m-0 pt-1 text-[12px] text-glaze-n700">自动避开视口边界并保持柔和间距。</p>
              </Popover>
            ))}
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Popover } from '@/components/ui/popover'

export function Example() {
  return (
    <div className="flex gap-2">
      <Popover side="top" trigger={<Button size="sm">上方</Button>} title="上方气泡" />
      <Popover side="right" trigger={<Button size="sm">右侧</Button>} title="右侧气泡" />
      <Popover side="bottom" trigger={<Button size="sm">下方</Button>} title="下方气泡" />
      <Popover side="left" trigger={<Button size="sm">左侧</Button>} title="左侧气泡" />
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
              悬停预览 @glaze/tile
            </a>
          }
        >
          <div className="flex flex-col gap-1.5">
            <span className="font-glaze-display text-[15px] font-extrabold text-glaze-sky-900">Glaze Tile</span>
            <p className="m-0 text-[13px] text-glaze-n700">无描边无阴影核心容器，内置 14 种主题并通过 Context 同步图表配色。</p>
          </div>
        </PreviewCard>
      ),
      code: `import { PreviewCard } from '@/components/ui/preview-card'

export function Example() {
  return (
    <PreviewCard trigger={<a href="#">悬停预览 @glaze/tile</a>}>
      <div className="flex flex-col gap-1.5">
        <span className="font-bold">Glaze Tile</span>
        <p className="text-[13px] text-glaze-n700">无描边无阴影核心容器，内置 14 种主题。</p>
      </div>
    </PreviewCard>
  )
}`,
    },
    examples: [
      {
        id: 'member-and-metric',
        title: '名片与指标',
        description: '悬停链接预览成员名片或吞吐趋势图。',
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
                    <span className="text-[12px] text-glaze-n600">设计系统架构师</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <StatusPill status="normal" size="sm" label="在线" />
                  <HueTag hue="sky" size="xs">维护 58 组件</HueTag>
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
            <div className="text-[12px] text-glaze-n600">设计系统架构师</div>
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
        description: '通过 side 设置预览卡向 top、right、bottom 或 left 方向弹出。',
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
                    悬停 ({side})
                  </a>
                }
              >
                <div className="text-[12px] text-glaze-n700">
                  <strong className="text-glaze-n900">side=&quot;{side}&quot;</strong> · 悬停离开后优雅淡出
                </div>
              </PreviewCard>
            ))}
          </div>
        ),
        code: `import { PreviewCard } from '@/components/ui/preview-card'

export function Example() {
  return (
    <div className="flex gap-3">
      <PreviewCard side="top" trigger={<a href="#">上方预览</a>}>顶部卡片</PreviewCard>
      <PreviewCard side="right" trigger={<a href="#">右侧预览</a>}>右侧卡片</PreviewCard>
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
          <Tooltip content="复制到剪贴板 (⌘C)">
            <Button variant="secondary" size="icon" aria-label="复制"><Copy size={16} /></Button>
          </Tooltip>
          <Tooltip content="打开系统设置" side="bottom">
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
      <Tooltip content="复制到剪贴板 (⌘C)">
        <Button variant="secondary" size="icon" aria-label="复制"><Copy size={16} /></Button>
      </Tooltip>
      <Tooltip content="打开系统设置" side="bottom">
        <Button variant="secondary" size="icon" aria-label="设置"><Gear size={16} /></Button>
      </Tooltip>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'sides-and-delay',
        title: '方位与延迟',
        description: '通过 side 设置弹出方位，delay={0} 让提示即时出现。',
        minHeight: 160,
        render: () => (
          <div className="flex flex-wrap items-center gap-2.5">
            <Tooltip content="顶部提示" side="top">
              <Button size="sm" variant="secondary">Top</Button>
            </Tooltip>
            <Tooltip content="右侧提示" side="right">
              <Button size="sm" variant="secondary">Right</Button>
            </Tooltip>
            <Tooltip content="底部提示" side="bottom">
              <Button size="sm" variant="secondary">Bottom</Button>
            </Tooltip>
            <Tooltip content="左侧提示" side="left">
              <Button size="sm" variant="secondary">Left</Button>
            </Tooltip>
            <Tooltip content="0ms 即时弹出" delay={0}>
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
      <Tooltip content="顶部提示" side="top"><Button size="sm">Top</Button></Tooltip>
      <Tooltip content="右侧提示" side="right"><Button size="sm">Right</Button></Tooltip>
      <Tooltip content="0ms 即时弹出" delay={0}><Button size="sm">无延迟</Button></Tooltip>
    </div>
  )
}`,
      },
      {
        id: 'rich-shortcut',
        title: '快捷键提示',
        description: 'content 接受任意 ReactNode，可在提示中组合文字与快捷键徽标。',
        minHeight: 150,
        render: () => (
          <Tooltip
            delay={0}
            content={
              <span className="inline-flex items-center gap-2">
                <span>全局命令面板</span>
                <kbd className="rounded bg-white/20 px-1.5 py-0.5 font-glaze-mono text-[10px]">⌘K</kbd>
              </span>
            }
          >
            <Button variant="primary">悬停查看快捷键</Button>
          </Tooltip>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Tooltip } from '@/components/ui/tooltip'

export function Example() {
  return (
    <Tooltip
      content={
        <span className="inline-flex items-center gap-2">
          <span>全局命令面板</span>
          <kbd className="rounded bg-white/20 px-1.5 py-0.5 text-[10px]">⌘K</kbd>
        </span>
      }
    >
      <Button>悬停查看快捷键</Button>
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
        成功通知
      </Button>
      <Button variant="secondary" onClick={() => toast({ title: '已开启维护模式', status: 'info' })}>
        信息通知
      </Button>
      <Button variant="soft" hue="peach" onClick={() => toast({ title: '存储水位偏高', status: 'warning' })}>
        警告通知
      </Button>
      <Button variant="danger" onClick={() => toast({ title: '节点连接超时', status: 'error' })}>
        异常通知
      </Button>
      <Button variant="ghost" onClick={() => toast({ title: '自动扩容已暂停', status: 'disabled' })}>
        禁用态
      </Button>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'position',
        title: '停靠位置',
        description: '通过 ToastProvider 的 position 在 6 个屏幕位置间切换通知停靠点。',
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
      onClick={() => {
        onChange('top-center')
        toast({ title: '通知已停靠在顶部居中', description: \`position="\${position}"\`, status: 'info' })
      }}
    >
      切换至顶部居中
    </Button>
  )
}`,
      },
      {
        id: 'anchored',
        title: '锚定通知',
        description: '使用 useAnchoredToast 传入 anchor 与 side，在触发元素旁弹出轻提示。',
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
        description: 'toast.promise 跟随 Promise 依次展示加载中、成功或失败通知。',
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
        title: '原地更新',
        description: '先发出 loading 通知，再用 toast.update 刷新进度并切换为成功态。',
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
        title: '撤销操作',
        description: '通过 actionLabel 与 onAction 在通知中提供撤销按钮。',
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
          actionLabel: '撤销操作',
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
        description: '通过 timeout 设置单条通知的停留时长，设为 0 则常驻不自动关闭。',
        minHeight: 150,
        render: () => <ToastDurationDemo />,
        code: `import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <div className="flex gap-2.5">
      <Button variant="secondary" onClick={() => toast({ title: '链接已复制', status: 'normal', timeout: 1500 })}>
        1.5 秒后消失
      </Button>
      <Button variant="danger" onClick={() => toast({ title: '磁盘阵列已降级', status: 'error', timeout: 0 })}>
        常驻通知
      </Button>
    </div>
  )
}`,
      },
      {
        id: 'dedupe-upsert',
        title: '去重与刷新',
        description: '传入相同 id 时不新增通知，而是原地更新内容、重置计时并缩放提醒。',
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
          description: '相同 ID 只保留一条通知并重置计时',
          status: 'warning',
        })
      }
    >
      触发去重通知
    </Button>
  )
}`,
      },
      {
        id: 'stacked-batch',
        title: '通知堆叠',
        description: '连续发出的多条通知自动层叠，悬停后展开全部。',
        minHeight: 150,
        render: () => <ToastStackingDemo />,
        code: `import { Button } from '@/components/ui/button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  const fireBatch = () => {
    toast({ title: '1/3 校验 Registry Schema', status: 'info' })
    setTimeout(() => toast({ title: '2/3 生成组件 JSON', status: 'normal' }), 260)
    setTimeout(() => toast({ title: '3/3 已更新 llms-full.txt', status: 'normal' }), 520)
  }
  return <Button variant="secondary" onClick={fireBatch}>连续发送 3 条堆叠通知</Button>
}`,
      },
      {
        id: 'programmatic-close',
        title: '关闭与回调',
        description: 'toast.close 按 ID 或无参关闭全部通知，onClose 与 onRemove 监听退场和移除。',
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
      <Button onClick={open}>新增常驻通知</Button>
      <Button variant="danger" onClick={() => toast.close()}>关闭全部</Button>
    </div>
  )
}`,
      },
      {
        id: 'priority-custom-content',
        title: '优先级与富内容',
        description: 'priority 设为 high 时读屏立即播报，description 可传入 ReactNode。',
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
      紧急播报（high）
    </Button>
  )
}`,
      },
      {
        id: 'global-manager',
        title: '组件外触发',
        description: '用 createToaster 创建实例并传给 ToastProvider 的 toastManager，即可在组件外调用。',
        minHeight: 150,
        render: () => <ToastGlobalManagerDemo />,
        code: `import { Button } from '@/components/ui/button'
import { createToaster, ToastProvider } from '@/components/ui/toast'

// 可在任意非 React 模块中导出并调用
export const toaster = createToaster()

export function Example() {
  return (
    <ToastProvider toastManager={toaster} position="top-right">
      <Button
        onClick={() =>
          toaster({
            title: '来自组件外部的通知',
            description: '无需依赖 React Context 即可触发',
            status: 'info',
          })
        }
      >
        直接调用 toaster()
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
        description: '通过 variant="ring" 渲染环形进度，size 与 strokeWidth 控制直径和线宽。',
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
        title: '动态与不确定',
        description: '点击按钮动态更新 value，传入 value={null} 则显示不确定进度。',
        render: () => <ProgressInteractiveDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'

export function Example() {
  const [val, setVal] = React.useState(64)
  return (
    <div className="flex flex-col gap-4">
      <Progress value={val} label="制品上传进度" showValue hue="sky" height="lg" />
      <Progress value={null} label="正在连接远程节点..." hue="periwinkle" height="sm" />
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
        description: '默认 hue="auto" 按数值在健康、警戒、临界三档间自动切换配色。',
        render: () => <MeterInteractiveDemo />,
        code: `import * as React from 'react'
import { Meter } from '@/components/ui/meter'
import { Slider } from '@/components/ui/slider'

export function Example() {
  const [load, setLoad] = React.useState(62)
  return (
    <div className="flex flex-col gap-4">
      <Meter value={load} label="实时内存水位" valueLabel={\`\${load}%\`} />
      <Slider value={load} onValueChange={(v) => setLoad(Number(v))} label="模拟负载" unit="%" />
    </div>
  )
}`,
      },
      {
        id: 'custom-range-and-hue',
        title: '区间与色相',
        description: '通过 min、max 自定义量程，hue 指定固定色相。',
        render: () => (
          <div className="flex w-full max-w-md flex-col gap-4">
            <Meter value={680} min={0} max={1024} hue="periwinkle" label="对象存储配额" valueLabel="680 / 1,024 GB" />
            <Meter value={36} min={0} max={64} hue="aqua" label="活跃 Worker 线程" valueLabel="36 / 64" />
          </div>
        ),
        code: `import { Meter } from '@/components/ui/meter'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Meter value={680} min={0} max={1024} hue="periwinkle" label="对象存储配额" valueLabel="680 / 1,024 GB" />
      <Meter value={36} min={0} max={64} hue="aqua" label="活跃 Worker" valueLabel="36 / 64" />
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
        description: 'size 提供 xs、sm、md、lg 四档，可叠加 StatusDot 作为在线状态角标。',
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
        title: '溢出折叠',
        description: 'AvatarGroup 通过 max 限制显示数量，超出部分折叠为 +N，ringColor 适配底色。',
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
              <span>6 位协作者正在查看</span>
            </div>
          </div>
        ),
        code: `import { AvatarGroup } from '@/components/ui/avatar'

export function Example() {
  return (
    <AvatarGroup
      size="md"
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
