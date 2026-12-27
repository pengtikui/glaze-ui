import * as React from 'react'
import { CheckIcon, CopyIcon, LinkSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { CopyButton, useCopyToClipboard } from '@/components/ui/copy-button'
import { useToast } from '@/components/ui/toast'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function CopyButtonFeedbackDemo() {
  const [lastCopied, setLastCopied] = React.useState<string | null>(null)
  const { copied, copy } = useCopyToClipboard({ timeout: 2400 })
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <CopyButton
          value="https://docs.example.com/invite/9f2a"
          timeout={2400}
          onCopied={(v) => setLastCopied(v)}
        >
          {(status) =>
            status === 'idle' ? (
              <>
                <LinkSimpleIcon size={14} weight="bold" />
                复制邀请链接
              </>
            ) : status === 'copied' ? (
              <>
                <CheckIcon size={14} weight="bold" />
                链接已就绪
              </>
            ) : undefined
          }
        </CopyButton>
        <Button
          size="sm"
          variant="soft"
          onClick={() => void copy('cn-sh-cluster-01')}
        >
          {copied ? '已复制集群 ID' : '用 Hook 复制集群 ID'}
        </Button>
      </div>
      {lastCopied && (
        <span className="font-glaze-mono text-xs text-glaze-n600">
          最近复制：{lastCopied}
        </span>
      )}
    </div>
  )
}

function CopyButtonAsyncDemo() {
  const toast = useToast()
  const [attempt, setAttempt] = React.useState(0)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton
        value={async () => {
          await new Promise((resolve) => setTimeout(resolve, 600))
          return 'https://share.example.com/r/7Hq2'
        }}
      >
        <CopyIcon size={14} weight="bold" />
        复制分享链接
      </CopyButton>
      <CopyButton
        value={async () => {
          setAttempt((n) => n + 1)
          await new Promise((resolve) => setTimeout(resolve, 600))
          if (attempt % 2 === 0) throw new Error('令牌签发失败')
          return 'tmp_3c9e1f0a'
        }}
        onCopyError={(error) =>
          toast({
            title: '没能复制令牌',
            description: error instanceof Error ? error.message : undefined,
            status: 'error',
          })
        }
      >
        <CopyIcon size={14} weight="bold" />
        复制临时令牌
      </CopyButton>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex flex-wrap items-center gap-3">
        <CopyButton value="pnpm dlx shadcn@latest add @glaze/copy-button" />
        <CopyButton value="glaze_live_9f2a8c" variant="primary">
          <CopyIcon size={14} weight="bold" />
          复制密钥
        </CopyButton>
        <CopyButton value="https://glaze.dev" size="icon" variant="soft" />
      </div>
    ),
    code: `import { CopyIcon } from '@phosphor-icons/react'
import { CopyButton } from '@/components/ui/copy-button'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <CopyButton value="pnpm dlx shadcn@latest add @glaze/copy-button" />
      <CopyButton value="glaze_live_9f2a8c" variant="primary">
        <CopyIcon size={14} weight="bold" />
        复制密钥
      </CopyButton>
      <CopyButton value="https://glaze.dev" size="icon" variant="soft" />
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'copy-field',
      title: '搭配 InputGroup 做复制框',
      render: () => (
        <InputGroup className="max-w-md pe-1.5">
          <InputGroupInput aria-label="回调地址" readOnly value="https://api.example.com/webhooks/v1/orders" />
          <InputGroupAddon align="inline-end">
            <CopyButton value="https://api.example.com/webhooks/v1/orders" size="sm" />
          </InputGroupAddon>
        </InputGroup>
      ),
      code: `import { CopyButton } from '@/components/ui/copy-button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'

export function Example() {
  return (
    <InputGroup className="max-w-md pe-1.5">
      <InputGroupInput aria-label="回调地址" readOnly value="https://api.example.com/webhooks/v1/orders" />
      <InputGroupAddon align="inline-end">
        <CopyButton value="https://api.example.com/webhooks/v1/orders" size="sm" />
      </InputGroupAddon>
    </InputGroup>
  )
}`,
    },
    {
      id: 'feedback-and-hook',
      title: '自定义反馈与 useCopyToClipboard',
      description: 'children 传函数，按状态返回内容，返回 undefined 用默认；自定义元素可直接调用 useCopyToClipboard。',
      render: () => <CopyButtonFeedbackDemo />,
      code: `import * as React from 'react'
import { CheckIcon, LinkSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { CopyButton, useCopyToClipboard } from '@/components/ui/copy-button'

export function Example() {
  const [lastCopied, setLastCopied] = React.useState<string | null>(null)
  const { copied, copy } = useCopyToClipboard({ timeout: 2400 })

  return (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton value="https://docs.example.com/invite/9f2a" timeout={2400} onCopied={setLastCopied}>
        {(status) =>
          status === 'idle' ? (
            <>
              <LinkSimpleIcon size={14} weight="bold" />
              复制邀请链接
            </>
          ) : status === 'copied' ? (
            <>
              <CheckIcon size={14} weight="bold" />
              链接已就绪
            </>
          ) : undefined
        }
      </CopyButton>
      <Button size="sm" variant="soft" onClick={() => void copy('cn-sh-cluster-01')}>
        {copied ? '已复制集群 ID' : '用 Hook 复制集群 ID'}
      </Button>
      {lastCopied && <span className="text-xs text-glaze-n600">{lastCopied}</span>}
    </div>
  )
}`,
    },
    {
      id: 'async-and-error',
      title: '异步取值与复制失败',
      description: 'value 传函数时点击才取值，等得久了显示加载；取值或写入剪贴板失败时显示复制失败，并调用 onCopyError。',
      render: () => <CopyButtonAsyncDemo />,
      code: `import { CopyIcon } from '@phosphor-icons/react'
import { CopyButton } from '@/components/ui/copy-button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <CopyButton
      value={async () => {
        const res = await fetch('/api/tokens', { method: 'POST' })
        if (!res.ok) throw new Error('令牌签发失败')
        return (await res.json()).token
      }}
      onCopyError={(error) =>
        toast({
          title: '没能复制令牌',
          description: error instanceof Error ? error.message : undefined,
          status: 'error',
        })
      }
    >
      <CopyIcon size={14} weight="bold" />
      复制临时令牌
    </CopyButton>
  )
}`,
    },
  ],
}

export default demo
