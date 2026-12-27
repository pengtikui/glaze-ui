import * as React from 'react'
import { ChartLineUpIcon, CodeIcon, FileTextIcon, PulseIcon, TerminalIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { CountBadge } from '@/components/ui/count-badge'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function TabsControlledDemo() {
  const [tab, setTab] = React.useState('overview')
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex gap-1.5">
        <Button size="sm" variant="secondary" onClick={() => setTab('overview')}>
          回到概览
        </Button>
        <Button size="sm" variant="soft" onClick={() => setTab('logs')}>
          查看日志
        </Button>
      </div>
      <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
        <TabsList>
          <TabsTrigger value="overview">概览</TabsTrigger>
          <TabsTrigger value="metrics">指标</TabsTrigger>
          <TabsTrigger value="logs">日志</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
          所有核心服务运行健康，可用率 99.98%。
        </TabsContent>
        <TabsContent value="metrics" className="rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
          过去 1 小时平均 CPU 利用率 38%，P99 响应 24ms。
        </TabsContent>
        <TabsContent value="logs" className="rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
          [00:12:41] edge-gateway 热重载路由表完成（耗时 14ms）。
        </TabsContent>
      </Tabs>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <Tabs defaultValue="overview" className="w-full max-w-md">
        <TabsList>
          <TabsTrigger value="overview">概览</TabsTrigger>
          <TabsTrigger value="metrics">指标</TabsTrigger>
          <TabsTrigger value="logs">日志</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
          14 个服务运行正常，可用率 99.98%。
        </TabsContent>
        <TabsContent value="metrics" className="rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
          当前 P95 延迟 18ms，吞吐量 42.6k req/s。
        </TabsContent>
        <TabsContent value="logs" className="rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
          最近 1 小时无异常错误日志。
        </TabsContent>
      </Tabs>
    ),
    code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  return (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">概览</TabsTrigger>
        <TabsTrigger value="metrics">指标</TabsTrigger>
        <TabsTrigger value="logs">日志</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">概览内容</TabsContent>
      <TabsContent value="metrics">指标内容</TabsContent>
      <TabsContent value="logs">日志内容</TabsContent>
    </Tabs>
  )
}`,
  },
  examples: [
    {
      id: 'icons-and-badges',
      title: '图标与徽标',
      render: () => (
        <Tabs defaultValue="activity" className="w-full max-w-lg">
          <TabsList>
            <TabsTrigger value="activity">
              <PulseIcon size={15} weight="bold" />
              <span>实时监控</span>
            </TabsTrigger>
            <TabsTrigger value="alerts">
              <ChartLineUpIcon size={15} weight="bold" />
              <span>告警</span>
              <CountBadge count={3} hue="coral" />
            </TabsTrigger>
            <TabsTrigger value="terminal">
              <TerminalIcon size={15} weight="bold" />
              <span>终端</span>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="activity" className="rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
            <bdi>14 个边缘节点在线，平均心跳延迟 11ms。</bdi>
          </TabsContent>
          <TabsContent value="alerts" className="rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
            <bdi>3 条未确认告警待处理（NAS 卷水位与证书续期提醒）。</bdi>
          </TabsContent>
          <TabsContent value="terminal" className="rounded-inner bg-glaze-n25 p-4 font-glaze-mono text-xs text-glaze-n900">
            <bdi dir="ltr">$ kubectl get nodes --context prod-shanghai</bdi>
          </TabsContent>
        </Tabs>
      ),
      code: `import { ChartLineUpIcon, PulseIcon } from '@phosphor-icons/react'
import { CountBadge } from '@/components/ui/count-badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  return (
    <Tabs defaultValue="activity">
      <TabsList>
        <TabsTrigger value="activity">
          <PulseIcon size={15} weight="bold" />
          <span>实时监控</span>
        </TabsTrigger>
        <TabsTrigger value="alerts">
          <ChartLineUpIcon size={15} weight="bold" />
          <span>告警</span>
          <CountBadge count={3} hue="coral" />
        </TabsTrigger>
      </TabsList>
      <TabsContent value="activity">实时监控面板</TabsContent>
      <TabsContent value="alerts">告警面板</TabsContent>
    </Tabs>
  )
}`,
    },
    {
      id: 'controlled',
      title: '受控切换',
      render: () => <TabsControlledDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  const [tab, setTab] = React.useState('overview')
  return (
    <div className="flex flex-col gap-3">
      <Button size="sm" onClick={() => setTab('logs')}>查看日志</Button>
      <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
        <TabsList>
          <TabsTrigger value="overview">概览</TabsTrigger>
          <TabsTrigger value="logs">日志</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">概览面板</TabsContent>
        <TabsContent value="logs">日志面板</TabsContent>
      </Tabs>
    </div>
  )
}`,
    },
    {
      id: 'disabled-tab',
      title: '禁用选项',
      minHeight: 160,
      render: () => (
        <Tabs defaultValue="code" className="w-full max-w-md">
          <TabsList>
            <TabsTrigger value="code">
              <CodeIcon size={15} weight="bold" />
              <span>源码</span>
            </TabsTrigger>
            <TabsTrigger value="docs">
              <FileTextIcon size={15} weight="bold" />
              <span>文档</span>
            </TabsTrigger>
            <TabsTrigger value="billing" disabled className="opacity-45 cursor-not-allowed">
              账单（无权限）
            </TabsTrigger>
          </TabsList>
          <TabsContent value="code" className="rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
            main 分支，最近一次提交在 2 小时前。
          </TabsContent>
          <TabsContent value="docs" className="rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
            12 篇文档，昨天更新过 3 篇。
          </TabsContent>
        </Tabs>
      ),
      code: `import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  return (
    <Tabs defaultValue="code">
      <TabsList>
        <TabsTrigger value="code">源码</TabsTrigger>
        <TabsTrigger value="docs">文档</TabsTrigger>
        <TabsTrigger value="billing" disabled>账单（无权限）</TabsTrigger>
      </TabsList>
      <TabsContent value="code">源码内容</TabsContent>
      <TabsContent value="docs">文档内容</TabsContent>
    </Tabs>
  )
}`,
    },
    {
      id: 'vertical-and-keep-mounted',
      title: '纵向标签与状态保持',
      description: 'orientation="vertical" 纵向排列标签；TabsContent 设 keepMounted 切换时保留内部输入状态。',
      render: () => (
        <Tabs defaultValue="general" orientation="vertical" className="w-full max-w-lg flex-row gap-4">
          <TabsList className="flex-col items-stretch rounded-inner">
            <TabsTrigger value="general">常规</TabsTrigger>
            <TabsTrigger value="network">网络</TabsTrigger>
            <TabsTrigger value="security">安全</TabsTrigger>
          </TabsList>
          <div className="flex-1">
            <TabsContent value="general" keepMounted className="mt-0 rounded-inner bg-glaze-n25 p-4 text-sm">
              <Input surface="white" placeholder="输入备注，切换标签后再切回仍保留" />
            </TabsContent>
            <TabsContent value="network" keepMounted className="mt-0 rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
              HTTP/3 与 Anycast BGP 已开启。
            </TabsContent>
            <TabsContent value="security" keepMounted className="mt-0 rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
              mTLS 双向证书校验生效中。
            </TabsContent>
          </div>
        </Tabs>
      ),
      code: `import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  return (
    <Tabs defaultValue="general" orientation="vertical" className="flex-row gap-4">
      <TabsList className="flex-col items-stretch rounded-inner">
        <TabsTrigger value="general">常规</TabsTrigger>
        <TabsTrigger value="network">网络</TabsTrigger>
      </TabsList>
      <div className="flex-1">
        <TabsContent value="general" keepMounted className="mt-0">
          <Input placeholder="切换标签后再切回仍保留内容" />
        </TabsContent>
        <TabsContent value="network" keepMounted className="mt-0">
          HTTP/3 已开启。
        </TabsContent>
      </div>
    </Tabs>
  )
}`,
    },
  ],
}

export default demo
