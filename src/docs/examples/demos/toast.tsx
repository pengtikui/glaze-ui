import * as React from 'react'
import { BellIcon, CopyIcon, LightningIcon, TrashIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  createToaster,
  TOAST_POSITIONS,
  ToastProvider,
  useAnchoredToast,
  useToast,
  type ToastPosition,
} from '@/components/ui/toast'
import type { ComponentDemoGroup } from '@/docs/examples/types'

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
        <CopyIcon size={15} />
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
        <CopyIcon size={15} />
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
      <div className="min-h-[20px] font-glaze-mono text-xs text-glaze-n600">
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
                <code className="rounded bg-glaze-n50 px-1 font-glaze-mono text-2xs text-glaze-n900">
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
          <BellIcon size={15} />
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
        <TrashIcon size={15} />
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
      <LightningIcon size={16} weight="bold" />
      <span>开始备份</span>
    </Button>
  )
}

const demo: ComponentDemoGroup = {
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
}

export default demo
