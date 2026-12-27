import * as React from 'react'
import {
  CopyIcon,
  DownloadSimpleIcon,
  FolderPlusIcon,
  GearIcon,
  GridFourIcon,
  ShareNetworkIcon,
  SparkleIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandDialog,
  CommandDialogContent,
  CommandDialogTitle,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandLoading,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'
import { useToast } from '@/components/ui/toast'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function CommandInlineDemo() {
  const toast = useToast()
  return (
    <Command className="max-w-md border border-glaze-n150">
      <CommandInput placeholder="搜索命令或页面" />
      <CommandList className="max-h-64">
        <CommandEmpty>没有匹配的命令</CommandEmpty>
        <CommandGroup heading="快捷操作">
          <CommandItem
            onSelect={() => toast({ title: '已新建项目', status: 'normal' })}
            keywords={['new', 'project', '创建']}
          >
            <FolderPlusIcon size={16} weight="duotone" className="text-glaze-n700" />
            <span>新建项目</span>
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => toast({ title: '已打开 AI 助手', status: 'info' })}
            keywords={['ai', 'agent', '智能体']}
          >
            <SparkleIcon size={16} weight="duotone" className="text-glaze-n700" />
            <span>打开 AI 助手</span>
            <CommandShortcut>⌘J</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => toast({ title: '报表已导出', status: 'normal' })}
            keywords={['export', 'download', '导出']}
          >
            <DownloadSimpleIcon size={16} weight="duotone" className="text-glaze-n700" />
            <span>导出报表</span>
            <CommandShortcut>⌘E</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="系统设置">
          <CommandItem
            onSelect={() => toast({ title: '已打开偏好设置', status: 'info' })}
            keywords={['settings', 'theme', '设置']}
          >
            <GearIcon size={16} weight="duotone" className="text-glaze-n700" />
            <span>偏好设置</span>
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
          <CommandItem disabled>
            <TrashIcon size={16} weight="duotone" className="text-glaze-coral-700" />
            <span>清空生产缓存</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <CommandFooter>
        <span>↑↓ 选择 · Enter 执行</span>
      </CommandFooter>
    </Command>
  )
}

function CommandDialogDemo() {
  const toast = useToast()
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col items-center gap-3">
      <Button variant="primary" onClick={() => setOpen(true)}>
        命令面板
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandDialogContent>
          <CommandDialogTitle>命令面板</CommandDialogTitle>
          <Command loop>
            <CommandInput autoFocus placeholder="搜索页面或操作" />
            <CommandList>
              <CommandEmpty>没有匹配的结果</CommandEmpty>
              <CommandGroup heading="常用跳转">
                <CommandItem
                  onSelect={() => {
                    setOpen(false)
                    toast({ title: '已打开项目列表', status: 'info' })
                  }}
                >
                  <GridFourIcon size={16} weight="duotone" className="text-glaze-n700" />
                  <span>打开项目列表</span>
                  <CommandShortcut>G C</CommandShortcut>
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    setOpen(false)
                    toast({ title: '已复制邀请链接', status: 'normal' })
                  }}
                >
                  <CopyIcon size={16} weight="duotone" className="text-glaze-n700" />
                  <span>复制邀请链接</span>
                  <CommandShortcut>⌘⇧C</CommandShortcut>
                </CommandItem>
              </CommandGroup>
              <CommandSeparator />
              <CommandGroup heading="协作">
                <CommandItem
                  onSelect={() => {
                    setOpen(false)
                    toast({ title: '已生成分享链接', status: 'normal' })
                  }}
                >
                  <ShareNetworkIcon size={16} weight="duotone" className="text-glaze-n700" />
                  <span>分享工作区</span>
                  <CommandShortcut>⌘⇧S</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
            <CommandFooter>
              <span>↑↓ 切换 · Enter 确认 · Esc 关闭</span>
            </CommandFooter>
          </Command>
        </CommandDialogContent>
      </CommandDialog>
    </div>
  )
}

function CommandAsyncSoftDemo() {
  const [query, setQuery] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [results, setResults] = React.useState<string[]>([
    'cn-sh-gateway-01',
    'cn-bj-worker-04',
    'ap-sg-edge-02',
  ])

  React.useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => {
      const all = [
        'cn-sh-gateway-01',
        'cn-bj-worker-04',
        'ap-sg-edge-02',
        'us-w-cache-07',
        'eu-de-relay-03',
      ]
      const q = query.trim().toLowerCase()
      setResults(q ? all.filter((item) => item.includes(q)) : all.slice(0, 3))
      setLoading(false)
    }, 320)
    return () => window.clearTimeout(timer)
  }, [query])

  return (
    <Command surface="soft" shouldFilter={false} className="max-w-md">
      <CommandInput
        value={query}
        onValueChange={setQuery}
        placeholder="远程搜索节点（如 sg / edge）…"
      />
      {loading && <CommandLoading>正在查询集群节点…</CommandLoading>}
      <CommandList aria-busy={loading} className="max-h-52">
        {!loading && results.length === 0 && <CommandEmpty>未找到匹配节点</CommandEmpty>}
        {!loading && results.length > 0 && (
          <CommandGroup heading="在线节点">
            {results.map((node) => (
              <CommandItem key={node} value={node}>
                <GridFourIcon size={15} weight="duotone" className="text-glaze-accent-700" />
                <span className="font-glaze-mono">{node}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </Command>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    surface: 'canvas',
    render: () => <CommandInlineDemo />,
    code: `import { FolderPlusIcon, GearIcon, SparkleIcon } from '@phosphor-icons/react'
import {
  Command,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'

export function Example() {
  return (
    <Command className="max-w-md">
      <CommandInput placeholder="搜索命令或页面" />
      <CommandList>
        <CommandEmpty>没有匹配的命令</CommandEmpty>
        <CommandGroup heading="快捷操作">
          <CommandItem onSelect={() => console.log('new')}>
            <FolderPlusIcon size={16} />
            <span>新建项目</span>
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => console.log('ai')}>
            <SparkleIcon size={16} />
            <span>打开 AI 助手</span>
            <CommandShortcut>⌘J</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="系统设置">
          <CommandItem onSelect={() => console.log('settings')}>
            <GearIcon size={16} />
            <span>偏好设置</span>
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <CommandFooter>
        <span>↑↓ 选择 · Enter 执行</span>
      </CommandFooter>
    </Command>
  )
}`,
  },
  examples: [
    {
      id: 'dialog',
      title: '弹窗形式',
      description: '此处用按钮打开弹窗。本站的 ⌘K / Ctrl+K 打开全站搜索。',
      render: () => <CommandDialogDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandDialog,
  CommandDialogContent,
  CommandDialogTitle,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from '@/components/ui/command'

export function Example() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>命令面板</Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandDialogContent>
          <CommandDialogTitle>命令面板</CommandDialogTitle>
          <Command loop>
            <CommandInput autoFocus placeholder="搜索页面或操作" />
            <CommandList>
              <CommandEmpty>没有匹配的结果</CommandEmpty>
              <CommandGroup heading="常用跳转">
                <CommandItem onSelect={() => setOpen(false)}>
                  <span>打开项目列表</span>
                  <CommandShortcut>G C</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialogContent>
      </CommandDialog>
    </>
  )
}`,
    },
    {
      id: 'async-loading-soft',
      title: '异步加载与浅灰底面',
      description: 'surface="soft" 适合嵌在白卡内；shouldFilter={false} 交由接口检索，搭配 CommandLoading 展示加载态。',
      render: () => <CommandAsyncSoftDemo />,
      code: `import * as React from 'react'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandLoading,
} from '@/components/ui/command'

export function Example() {
  const [query, setQuery] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [results, setResults] = React.useState(['cn-sh-gateway-01', 'cn-bj-worker-04'])

  React.useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => {
      const all = ['cn-sh-gateway-01', 'cn-bj-worker-04', 'ap-sg-edge-02']
      setResults(query ? all.filter((n) => n.includes(query)) : all)
      setLoading(false)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [query])

  return (
    <Command surface="soft" shouldFilter={false} className="max-w-md">
      <CommandInput value={query} onValueChange={setQuery} placeholder="远程搜索节点…" />
      {loading && <CommandLoading>正在查询集群节点…</CommandLoading>}
      <CommandList aria-busy={loading}>
        {!loading && results.length === 0 && <CommandEmpty>未找到匹配节点</CommandEmpty>}
        {!loading && results.length > 0 && (
          <CommandGroup heading="在线节点">
            {results.map((node) => (
              <CommandItem key={node} value={node}>{node}</CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </Command>
  )
}`,
    },
  ],
}

export default demo
