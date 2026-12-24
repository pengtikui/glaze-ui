import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueSecret,
  KeyValueSecretError,
  KeyValueValue,
} from '@/components/ui/key-value-list'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <KeyValueList className="max-w-md">
        <KeyValueItem>
          <KeyValueLabel>集群区域</KeyValueLabel>
          <KeyValueValue>cn-shanghai-a</KeyValueValue>
        </KeyValueItem>
        <KeyValueItem>
          <KeyValueLabel>Webhook 地址</KeyValueLabel>
          <KeyValueValue mono copyValue="https://api.example.com/hooks/orders">
            https://api.example.com/hooks/orders
          </KeyValueValue>
        </KeyValueItem>
        <KeyValueItem>
          <KeyValueLabel>签名密钥</KeyValueLabel>
          <KeyValueSecret value="whsec_9f2a8c4e1b7d036a5c" />
        </KeyValueItem>
      </KeyValueList>
    ),
    code: `import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueSecret,
  KeyValueValue,
} from '@/components/ui/key-value-list'

export function Example() {
  return (
    <KeyValueList>
      <KeyValueItem>
        <KeyValueLabel>Webhook 地址</KeyValueLabel>
        <KeyValueValue mono copyValue="https://api.example.com/hooks/orders">
          https://api.example.com/hooks/orders
        </KeyValueValue>
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>签名密钥</KeyValueLabel>
        <KeyValueSecret value="whsec_9f2a8c4e1b7d036a5c" />
      </KeyValueItem>
    </KeyValueList>
  )
}`,
  },
  examples: [
    {
      id: 'grid-layout',
      title: '双列网格布局',
      description: 'layout="grid" 在桌面端排成两列，适合紧凑的参数概览。',
      render: () => (
        <KeyValueList layout="grid" className="max-w-xl">
          <KeyValueItem>
            <KeyValueLabel>实例规格</KeyValueLabel>
            <KeyValueValue>8C · 32 GB</KeyValueValue>
          </KeyValueItem>
          <KeyValueItem>
            <KeyValueLabel>内网地址</KeyValueLabel>
            <KeyValueValue mono copyValue="10.24.0.18">10.24.0.18</KeyValueValue>
          </KeyValueItem>
          <KeyValueItem>
            <KeyValueLabel>运行状态</KeyValueLabel>
            <KeyValueValue><StatusPill size="sm" status="normal">运行中</StatusPill></KeyValueValue>
          </KeyValueItem>
          <KeyValueItem>
            <KeyValueLabel>到期时间</KeyValueLabel>
            <KeyValueValue>2027-06-30</KeyValueValue>
          </KeyValueItem>
        </KeyValueList>
      ),
      code: `import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueValue,
} from '@/components/ui/key-value-list'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <KeyValueList layout="grid">
      <KeyValueItem>
        <KeyValueLabel>实例规格</KeyValueLabel>
        <KeyValueValue>8C · 32 GB</KeyValueValue>
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>内网地址</KeyValueLabel>
        <KeyValueValue mono copyValue="10.24.0.18">10.24.0.18</KeyValueValue>
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>运行状态</KeyValueLabel>
        <KeyValueValue><StatusPill size="sm" status="normal">运行中</StatusPill></KeyValueValue>
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>到期时间</KeyValueLabel>
        <KeyValueValue>2027-06-30</KeyValueValue>
      </KeyValueItem>
    </KeyValueList>
  )
}`,
    },
    {
      id: 'secret-options',
      title: '密钥前缀与只读脱敏',
      description: 'visiblePrefix 调整明文保留位数；copyable={false} 隐藏复制按钮。',
      render: () => (
        <KeyValueList className="max-w-md">
          <KeyValueItem>
            <KeyValueLabel>Access Token</KeyValueLabel>
            <KeyValueSecret value="sk_live_4e8f9a1c2d7b6031aa9f" visiblePrefix={12} />
          </KeyValueItem>
          <KeyValueItem>
            <KeyValueLabel>恢复码（禁复制）</KeyValueLabel>
            <KeyValueSecret value="RCV-9284-7710-3351" visiblePrefix={4} copyable={false} />
          </KeyValueItem>
        </KeyValueList>
      ),
      code: `import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueSecret,
} from '@/components/ui/key-value-list'

export function Example() {
  return (
    <KeyValueList>
      <KeyValueItem>
        <KeyValueLabel>Access Token</KeyValueLabel>
        <KeyValueSecret value="sk_live_4e8f9a1c2d7b6031aa9f" visiblePrefix={12} />
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>恢复码</KeyValueLabel>
        <KeyValueSecret value="RCV-9284-7710-3351" visiblePrefix={4} copyable={false} />
      </KeyValueItem>
    </KeyValueList>
  )
}`,
    },
    {
      id: 'async-secret',
      title: '点开时再取明文',
      description: '只传 maskedValue 与 loadValue：首次显示或复制时才请求明文，失败后可重试；失败提示写在 KeyValueSecretError 里。',
      render: () => (
        <KeyValueList className="max-w-md">
          <KeyValueItem>
            <KeyValueLabel>API 密钥</KeyValueLabel>
            <KeyValueSecret
              maskedValue="sk_live_4e8f••••••••"
              loadValue={async () => {
                await new Promise((resolve) => setTimeout(resolve, 800))
                return 'sk_live_4e8f9a1c2d7b6031aa9f'
              }}
            />
          </KeyValueItem>
          <KeyValueItem>
            <KeyValueLabel>数据库密码</KeyValueLabel>
            <KeyValueSecret
              maskedValue="••••••••••••"
              loadValue={async () => {
                await new Promise((resolve) => setTimeout(resolve, 800))
                throw new Error('403')
              }}
            >
              <KeyValueSecretError>没有查看权限</KeyValueSecretError>
            </KeyValueSecret>
          </KeyValueItem>
        </KeyValueList>
      ),
      code: `import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueSecret,
  KeyValueSecretError,
} from '@/components/ui/key-value-list'

export function Example({ keyId, prefix }: { keyId: string; prefix: string }) {
  return (
    <KeyValueList>
      <KeyValueItem>
        <KeyValueLabel>API 密钥</KeyValueLabel>
        <KeyValueSecret
          maskedValue={\`\${prefix}••••••••\`}
          loadValue={async () => {
            const res = await fetch(\`/api/keys/\${keyId}/secret\`)
            if (!res.ok) throw new Error(String(res.status))
            return (await res.json()).secret
          }}
        >
          <KeyValueSecretError>没有查看权限</KeyValueSecretError>
        </KeyValueSecret>
      </KeyValueItem>
    </KeyValueList>
  )
}`,
    },
    {
      id: 'in-tile',
      title: '卡片内自动适配',
      surface: 'canvas',
      render: () => (
        <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
          <Tile tone="accent" className="min-h-0 p-5">
            <KeyValueList>
              <KeyValueItem>
                <KeyValueLabel>可用区</KeyValueLabel>
                <KeyValueValue>华东 2（上海）</KeyValueValue>
              </KeyValueItem>
              <KeyValueItem>
                <KeyValueLabel>副本数</KeyValueLabel>
                <KeyValueValue>3 / 3</KeyValueValue>
              </KeyValueItem>
            </KeyValueList>
          </Tile>
          <Tile tone="ink" className="min-h-0 p-5">
            <KeyValueList>
              <KeyValueItem>
                <KeyValueLabel>构建版本</KeyValueLabel>
                <KeyValueValue mono>v2.14.3</KeyValueValue>
              </KeyValueItem>
              <KeyValueItem>
                <KeyValueLabel>镜像摘要</KeyValueLabel>
                <KeyValueValue mono>sha256:9f2a…c1</KeyValueValue>
              </KeyValueItem>
            </KeyValueList>
          </Tile>
        </div>
      ),
      code: `import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueValue,
} from '@/components/ui/key-value-list'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="ink" className="p-5">
      <KeyValueList>
        <KeyValueItem>
          <KeyValueLabel>构建版本</KeyValueLabel>
          <KeyValueValue mono>v2.14.3</KeyValueValue>
        </KeyValueItem>
        <KeyValueItem>
          <KeyValueLabel>镜像摘要</KeyValueLabel>
          <KeyValueValue mono>sha256:9f2a…c1</KeyValueValue>
        </KeyValueItem>
      </KeyValueList>
    </Tile>
  )
}`,
    },
  ],
}

export default demo
