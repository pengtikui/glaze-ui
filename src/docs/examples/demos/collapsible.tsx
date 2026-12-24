import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { CountBadge } from '@/components/ui/count-badge'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function CollapsibleControlledDemo() {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setOpen((o) => !o)}>
          {open ? '外部收起' : '外部展开'}
        </Button>
        <HueTag size="xs">{open ? '已展开' : '已收起'}</HueTag>
      </div>
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger>高级网络参数</CollapsibleTrigger>
        <CollapsibleContent>
          <p className="m-0 text-sm text-glaze-n700">MTU 1500 · Keep-Alive 60s · TLS 1.3</p>
        </CollapsibleContent>
      </Collapsible>
      <Collapsible disabled>
        <CollapsibleTrigger>安全审计策略（无权限展开）</CollapsibleTrigger>
        <CollapsibleContent>仅管理员可见</CollapsibleContent>
      </Collapsible>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="w-full max-w-md">
        <Collapsible defaultOpen>
          <CollapsibleTrigger>
            <span className="flex items-center gap-2">
              路由规则
              <HueTag size="xs">3 条生效</HueTag>
            </span>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <p className="m-0">
              /static/* 缓存 30 天，/api/* 不缓存，其余路径回源。
            </p>
          </CollapsibleContent>
        </Collapsible>
      </div>
    ),
    code: `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger>
        <span className="flex items-center gap-2">
          路由规则
          <HueTag size="xs">3 条生效</HueTag>
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <p>/static/* 缓存 30 天，/api/* 不缓存，其余路径回源。</p>
      </CollapsibleContent>
    </Collapsible>
  )
}`,
  },
  examples: [
    {
      id: 'stacked-panels',
      title: '多个面板',
      render: () => (
        <div className="flex w-full max-w-md flex-col gap-2.5">
          <Collapsible>
            <CollapsibleTrigger>
              <span className="flex items-center gap-2">
                环境变量清单
                <CountBadge count={4} hue="accent" />
              </span>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="flex flex-col gap-1 font-glaze-mono text-xs">
                <span>API_BASE_URL=https://api.example.com</span>
                <span>NODE_ENV=production</span>
                <span>EDGE_CACHE_TTL=3600</span>
              </div>
            </CollapsibleContent>
          </Collapsible>
          <Collapsible>
            <CollapsibleTrigger>
              <span className="flex items-center gap-2">
                构建产物校验和
                <StatusPill status="normal" size="sm">已验证</StatusPill>
              </span>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <p className="m-0 font-glaze-mono text-xs">sha256: 9f86d081884c7d659a2feaa0c55ad015</p>
            </CollapsibleContent>
          </Collapsible>
        </div>
      ),
      code: `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { CountBadge } from '@/components/ui/count-badge'

export function Example() {
  return (
    <div className="flex flex-col gap-2.5">
      <Collapsible>
        <CollapsibleTrigger>
          <span className="flex items-center gap-2">
            环境变量清单
            <CountBadge count={4} hue="accent" />
          </span>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <code>NODE_ENV=production</code>
        </CollapsibleContent>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger>构建产物校验和</CollapsibleTrigger>
        <CollapsibleContent>
          <code>sha256: 9f86d081...</code>
        </CollapsibleContent>
      </Collapsible>
    </div>
  )
}`,
    },
    {
      id: 'code-details',
      title: '收起代码',
      render: () => (
        <div className="w-full max-w-md">
          <Collapsible>
            <CollapsibleTrigger>
              <span className="flex items-center gap-2">
                tsconfig.json
                <HueTag tone="neutral" size="xs">JSON</HueTag>
              </span>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <pre className="m-0 overflow-x-auto rounded-inner glaze-on-dark bg-glaze-ink p-3 font-glaze-mono text-2xs text-glaze-n100">
{`{
  "compilerOptions": {
    "target": "ES2022",
    "strict": true
  }
}`}
              </pre>
            </CollapsibleContent>
          </Collapsible>
        </div>
      ),
      code: `import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger>
        <span className="flex items-center gap-2">
          tsconfig.json
          <HueTag tone="neutral" size="xs">JSON</HueTag>
        </span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <pre className="rounded-inner glaze-on-dark bg-glaze-ink p-3 text-2xs text-glaze-n0">{'{ "compilerOptions": { "strict": true } }'}</pre>
      </CollapsibleContent>
    </Collapsible>
  )
}`,
    },
    {
      id: 'controlled-and-disabled',
      title: '受控展开与禁用',
      description: 'open 与 onOpenChange 受控切换展开状态；disabled 禁止用户展开。',
      render: () => <CollapsibleControlledDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

export function Example() {
  const [open, setOpen] = React.useState(false)
  return (
    <div className="flex flex-col gap-3">
      <Button size="sm" variant="secondary" onClick={() => setOpen((o) => !o)}>
        {open ? '外部收起' : '外部展开'}
      </Button>
      <Collapsible open={open} onOpenChange={setOpen}>
        <CollapsibleTrigger>高级网络参数</CollapsibleTrigger>
        <CollapsibleContent>MTU 1500 · Keep-Alive 60s · TLS 1.3</CollapsibleContent>
      </Collapsible>
      <Collapsible disabled>
        <CollapsibleTrigger>安全审计策略（无权限展开）</CollapsibleTrigger>
        <CollapsibleContent>仅管理员可见</CollapsibleContent>
      </Collapsible>
    </div>
  )
}`,
    },
  ],
}

export default demo
