import * as React from 'react'
import { PlusIcon, WebhooksLogoIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { ApiKeyCard } from '@/components/cards/api-key-card'
import { JsonInspectorCard } from '@/components/cards/json-inspector-card'
import { WebhookRetryCard, type WebhookAttempt } from '@/components/cards/webhook-retry-card'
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
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Status } from '@/lib/tokens'

export type SettingsApiWebhooksBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface SettingsApiWebhooksBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Optional subtitle (data or status) */
  subtitle?: string
  /** API keys in the list; pass it together with onApiKeysChange to control the list */
  apiKeys?: ApiKeyRecord[]
  /** API keys the block starts with when it manages the list itself */
  defaultApiKeys?: ApiKeyRecord[]
  /** Called with the next list when a key is created or rotated */
  onApiKeysChange?: (apiKeys: ApiKeyRecord[], eventDetails: SettingsApiWebhooksBlockChangeEventDetails) => void
  /** Permission scopes offered in the create dialog */
  scopes?: ApiKeyScopeOption[]
  /** Webhook backoff retry status */
  webhook?: WebhookRetryConfig
  /** Recent delivery records and payloads */
  deliveries?: WebhookDeliveryRecord[]
  /** Called when a new API key is created */
  onCreateKey?: (key: ApiKeyRecord) => void
  /** Called when an API key is rotated */
  onRotateKey?: (keyId: string, nextSecret: string) => void
  /** Called when a webhook delivery is retried manually */
  onRetryWebhook?: (endpoint: string) => void
}

export interface ApiKeyRecord {
  /** Unique key ID */
  id: string
  /** Key name */
  name: string
  /** Masked key prefix */
  keyPrefix: string
  /** Full key */
  secretKey: string
  /** Scope tags */
  scopes: string[]
  /** Last used time */
  lastUsed: string
  /** Key status */
  status?: Status
  /** Status text */
  statusLabel?: string
}

export interface ApiKeyScopeOption {
  /** Scope value stored on the key */
  id: string
  /** Scope name shown in the dialog */
  label: string
  /** What the scope allows */
  desc: string
}

export interface WebhookRetryConfig {
  /** Card title */
  title?: string
  /** Callback endpoint URL */
  endpoint: string
  /** Reason for the last failure */
  errorMessage: string
  /** Backoff attempts */
  attempts: WebhookAttempt[]
}

export interface WebhookDeliveryRecord {
  /** Unique delivery ID */
  id: string
  /** Event type name */
  event: string
  /** HTTP status code text */
  statusCode: string
  /** Delivery status */
  status: Status
  /** Triggered at */
  timestamp: string
  /** Response time (ms) */
  durationMs: number
  /** Delivered JSON payload */
  payload: Record<string, unknown>
}

const AVAILABLE_SCOPES: ApiKeyScopeOption[] = [
  { id: 'orders:read', label: 'orders:read', desc: '读取订单与结算单' },
  { id: 'orders:write', label: 'orders:write', desc: '创建与更新订单' },
  { id: 'billing:read', label: 'billing:read', desc: '查看账单与用量' },
  { id: 'webhooks:manage', label: 'webhooks:manage', desc: '管理回调订阅' },
  { id: 'members:read', label: 'members:read', desc: '读取团队成员' },
  { id: 'analytics:read', label: 'analytics:read', desc: '导出指标报表' },
]

/** Checked when the create dialog opens, as far as the offered scopes include them */
const PRESELECTED_SCOPES = ['orders:read', 'billing:read']

const DEFAULT_API_KEYS: ApiKeyRecord[] = [
  {
    id: 'key-prod-core',
    name: '生产网关主密钥',
    keyPrefix: 'yf_live_9f2a',
    secretKey: 'yf_live_9f2a7c81e4b60d3a519f88c27b0e4d12',
    scopes: ['orders:read', 'orders:write', 'billing:read'],
    lastUsed: '2 分钟前',
    status: 'normal',
    statusLabel: '启用中',
  },
  {
    id: 'key-webhook-sync',
    name: '财务对账同步服务',
    keyPrefix: 'yf_live_4c8e',
    secretKey: 'yf_live_4c8e11a9d7023f6b8a4e91c05f3d7a29',
    scopes: ['billing:read', 'analytics:read'],
    lastUsed: '18 分钟前',
    status: 'normal',
    statusLabel: '启用中',
  },
  {
    id: 'key-staging-ci',
    name: '预发布集成测试',
    keyPrefix: 'yf_test_7b1d',
    secretKey: 'yf_test_7b1d66e3a2094c8f1d5e20b89a4c6e31',
    scopes: ['orders:read', 'webhooks:manage'],
    lastUsed: '3 小时前',
    status: 'info',
    statusLabel: '测试环境',
  },
]

const DEFAULT_WEBHOOK: WebhookRetryConfig = {
  title: '结算事件回调',
  endpoint: 'POST https://hooks.yunfan.io/v1/billing/events',
  errorMessage: 'HTTP 502 Bad Gateway · 下次退避重试 15m',
  attempts: [
    { delay: '即时', state: 'failed', code: '502' },
    { delay: '1m', state: 'failed', code: '502' },
    { delay: '5m', state: 'failed', code: '504' },
    { delay: '15m', state: 'retrying' },
    { delay: '1h', state: 'pending' },
  ],
}

const DEFAULT_DELIVERIES: WebhookDeliveryRecord[] = [
  {
    id: 'del-9821',
    event: 'invoice.paid',
    statusCode: '200 OK',
    status: 'normal',
    timestamp: '14:32:08',
    durationMs: 142,
    payload: {
      id: 'evt_01JFK9821M',
      type: 'invoice.paid',
      created_at: '2026-12-20T14:32:08Z',
      data: {
        invoice_id: 'INV-2026-1208',
        tenant_id: 'org_yunfan_cn',
        amount: 240000,
        currency: 'CNY',
        paid_at: '2026-12-20T14:32:06Z',
      },
      delivery: { attempt: 1, signature_alg: 'hmac-sha256' },
    },
  },
  {
    id: 'del-9820',
    event: 'payout.settled',
    statusCode: '502 ERR',
    status: 'error',
    timestamp: '14:18:44',
    durationMs: 5012,
    payload: {
      id: 'evt_01JFK9820R',
      type: 'payout.settled',
      created_at: '2026-12-20T14:18:44Z',
      data: {
        payout_id: 'po_8841209',
        amount: 1285000,
        currency: 'USD',
        destination: 'SWIFT •••• 6842',
      },
      error: {
        http_status: 502,
        message: 'upstream gateway timeout',
        next_retry_in: '15m',
      },
    },
  },
  {
    id: 'del-9819',
    event: 'api_key.rotated',
    statusCode: '200 OK',
    status: 'normal',
    timestamp: '11:05:19',
    durationMs: 96,
    payload: {
      id: 'evt_01JFK9819K',
      type: 'api_key.rotated',
      created_at: '2026-12-20T11:05:19Z',
      data: {
        key_id: 'key-prod-core',
        prefix: 'yf_live_9f2a',
        operator: 'lin@yunfan.io',
        grace_period_hours: 24,
      },
    },
  },
]

function generateSecret(prefix: string): string {
  const chars = '0123456789abcdef'
  let tail = ''
  for (let i = 0; i < 24; i += 1) {
    tail += chars[Math.floor(Math.random() * chars.length)]
  }
  return `${prefix}${tail}`
}

export function SettingsApiWebhooksBlock({
  title = 'API 密钥与 Webhook',
  subtitle,
  apiKeys: apiKeysProp,
  defaultApiKeys = DEFAULT_API_KEYS,
  onApiKeysChange,
  scopes = AVAILABLE_SCOPES,
  webhook = DEFAULT_WEBHOOK,
  deliveries = DEFAULT_DELIVERIES,
  onCreateKey,
  onRotateKey,
  onRetryWebhook,
  className,
  ...props
}: SettingsApiWebhooksBlockProps) {
  const toast = useToast()
  const [keys, setKeys] = useControllableState<ApiKeyRecord[], SettingsApiWebhooksBlockChangeEventDetails>(
    apiKeysProp,
    defaultApiKeys,
    onApiKeysChange,
  )
  const [selectedDeliveryId, setSelectedDeliveryId] = React.useState(deliveries[0]?.id ?? '')
  const [createOpen, setCreateOpen] = React.useState(false)
  const [newName, setNewName] = React.useState('')
  const [newEnv, setNewEnv] = React.useState<'live' | 'test'>('live')
  const preselectScopes = () => PRESELECTED_SCOPES.filter((id) => scopes.some((scope) => scope.id === id))
  const [selectedScopes, setSelectedScopes] = React.useState<string[]>(preselectScopes)

  const activeDelivery = React.useMemo(
    () => deliveries.find((d) => d.id === selectedDeliveryId) ?? deliveries[0],
    [deliveries, selectedDeliveryId],
  )

  const handleToggleScope = (scopeId: string, checked: boolean) => {
    setSelectedScopes((prev) =>
      checked ? [...prev, scopeId] : prev.filter((s) => s !== scopeId),
    )
  }

  const handleCreateKey = (e: React.SubmitEvent) => {
    e.preventDefault()
    const trimmed = newName.trim()
    if (!trimmed || selectedScopes.length === 0) return

    const rand4 = Math.random().toString(16).slice(2, 6)
    const keyPrefix = `yf_${newEnv}_${rand4}`
    const created: ApiKeyRecord = {
      id: `key-${Date.now()}`,
      name: trimmed,
      keyPrefix,
      secretKey: generateSecret(keyPrefix),
      scopes: selectedScopes,
      lastUsed: '刚刚创建',
      status: newEnv === 'live' ? 'normal' : 'info',
      statusLabel: newEnv === 'live' ? '启用中' : '测试环境',
    }
    if (!setKeys([created, ...keys], createChangeEventDetails('none', e))) return
    onCreateKey?.(created)
    setCreateOpen(false)
    setNewName('')
    setSelectedScopes(preselectScopes())
    toast({
      title: '新密钥已创建',
      description: `${created.name} · ${created.scopes.length} 项权限`,
      status: 'normal',
    })
  }

  const handleRotate = (item: ApiKeyRecord) => {
    const nextSecret = generateSecret(item.keyPrefix)
    const rotated = setKeys(
      keys.map((k) =>
        k.id === item.id ? { ...k, secretKey: nextSecret, lastUsed: '刚刚轮换' } : k,
      ),
      createChangeEventDetails('item-press'),
    )
    if (!rotated) return
    onRotateKey?.(item.id, nextSecret)
    toast({
      title: `已轮换「${item.name}」`,
      description: '旧密钥将在 24 小时宽限期后失效',
      status: 'warning',
    })
  }

  return (
    <section
      data-slot="settings-api-webhooks-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
              {title}
            </h2>
            <StatusPill status="normal" size="sm">
              {keys.length} 把有效密钥
            </StatusPill>
          </div>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n600">{subtitle}</p>
          )}
        </div>

        <Button size="sm" variant="primary" onClick={() => setCreateOpen(true)}>
          <PlusIcon size={15} weight="bold" />
          <span>新建密钥</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {keys.map((item, idx) => (
          <ApiKeyCard
            key={item.id}
            size="f"
            tone={idx === 0 ? 'ink' : 'white'}
            name={item.name}
            keyPrefix={item.keyPrefix}
            secretKey={item.secretKey}
            scopes={item.scopes}
            lastUsed={item.lastUsed}
            status={item.status}
            statusLabel={item.statusLabel}
            onRotate={() => handleRotate(item)}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <WebhookRetryCard
            size="f"
            tone="white"
            title={webhook.title}
            endpoint={webhook.endpoint}
            errorMessage={webhook.errorMessage}
            attempts={webhook.attempts}
            onRetry={() => {
              onRetryWebhook?.(webhook.endpoint)
              toast({
                title: '已重新发送 Webhook 回调',
                description: webhook.endpoint,
                status: 'info',
              })
            }}
          />

          <Tile size="f" tone="sky" className="min-h-0 justify-start gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <WebhooksLogoIcon size={17} weight="bold" className="text-(--tile-accent)" />
                <span className="font-glaze-display text-base font-semibold">最近投递记录</span>
              </div>
              <span className="text-xs text-(--tile-soft)">{deliveries.length} 条</span>
            </div>

            <div className="flex flex-col gap-2">
              {deliveries.map((rec) => {
                const isSelected = activeDelivery?.id === rec.id
                return (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => setSelectedDeliveryId(rec.id)}
                    className={cn(
                      'flex w-full cursor-pointer items-center justify-between gap-3 rounded-inner border-0 px-3.5 py-2.5 text-start transition-colors duration-150 outline-none',
                      'focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                      isSelected
                        ? 'bg-glaze-n0 text-glaze-n900 shadow-glaze-subtle'
                        : 'glaze-glass-60 text-(--tile-ink) hover:bg-glaze-n0/80',
                    )}
                  >
                    <div className="min-w-0">
                      <div className="truncate font-glaze-mono text-sm font-semibold">
                        {rec.event}
                      </div>
                      <div className="mt-0.5 font-glaze-mono text-2xs opacity-75 tabular-nums">
                        {rec.timestamp} · {rec.durationMs}ms
                      </div>
                    </div>
                    <StatusPill status={rec.status} size="sm">
                      {rec.statusCode}
                    </StatusPill>
                  </button>
                )
              })}
            </div>
          </Tile>
        </div>

        <div className="lg:col-span-7">
          {activeDelivery && (
            <JsonInspectorCard
              size="f"
              tone="white"
              title={`投递负载 · ${activeDelivery.event}`}
              subtitle={`${activeDelivery.id} · ${activeDelivery.timestamp} · ${activeDelivery.durationMs}ms`}
              badge={activeDelivery.statusCode}
              data={activeDelivery.payload}
              rootName="delivery"
              className="h-full"
            />
          )}
        </div>
      </div>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>新建 API 密钥</DialogTitle>
            <DialogDescription>选择环境与最小必要权限范围</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateKey}>
            <DialogBody className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-glaze-n700" htmlFor="new-api-key-name">
                  密钥名称
                </label>
                <Input
                  id="new-api-key-name"
                  surface="soft"
                  placeholder="例如：数据仓库夜间同步"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-glaze-n700">所属环境</span>
                <SegmentedControl
                  size="sm"
                  value={newEnv}
                  onValueChange={setNewEnv}
                  options={[
                    { value: 'live', label: '生产环境' },
                    { value: 'test', label: '测试环境' },
                  ]}
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-glaze-n700">
                  权限范围（已选 {selectedScopes.length} 项）
                </span>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {scopes.map((scope) => {
                    const checked = selectedScopes.includes(scope.id)
                    return (
                      <label
                        key={scope.id}
                        className="flex cursor-pointer items-start gap-2.5 rounded-inner bg-glaze-n25 px-3 py-2.5 select-none"
                      >
                        <Checkbox
                          checked={checked}
                          onCheckedChange={(v) => handleToggleScope(scope.id, Boolean(v))}
                          className="mt-0.5"
                        />
                        <span className="min-w-0">
                          <span className="block truncate font-glaze-mono text-xs font-medium text-glaze-n900">
                            {scope.label}
                          </span>
                          <span className="block truncate text-xs text-glaze-n600">
                            {scope.desc}
                          </span>
                        </span>
                      </label>
                    )
                  })}
                </div>
              </div>
            </DialogBody>

            <DialogFooter>
              <DialogClose render={<Button type="button" variant="secondary" />}>取消</DialogClose>
              <Button
                type="submit"
                variant="primary"
                disabled={!newName.trim() || selectedScopes.length === 0}
              >
                创建密钥
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
