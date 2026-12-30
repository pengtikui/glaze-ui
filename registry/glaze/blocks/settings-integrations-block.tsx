import * as React from 'react'
import { MagnifyingGlassIcon, SlidersHorizontalIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import ChartBarIcon from 'kubai-icons-react/icons/chart-bar'
import CloudServerIcon from 'kubai-icons-react/icons/server'
import CreditCardIcon from 'kubai-icons-react/icons/credit-card'
import PlugIcon from 'kubai-icons-react/icons/plug'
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
import { FeatureIcon } from '@/components/ui/feature-icon'
import { HueTag } from '@/components/ui/hue-tag'
import { Input, InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'
import { SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import type { Hue } from '@/lib/tokens'

export type IntegrationCategory = 'all' | 'collaboration' | 'engineering' | 'data' | 'payment'

export interface SettingsIntegrationsBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Optional subtitle (data or status) */
  subtitle?: string
  /** Third-party integrations; pass it together with onIntegrationsChange to control the list */
  integrations?: IntegrationItem[]
  /** Third-party integrations the block starts with when it manages the list itself */
  defaultIntegrations?: IntegrationItem[]
  /** Called with the next list when an integration is toggled or its settings are saved */
  onIntegrationsChange?: (
    integrations: IntegrationItem[],
    eventDetails: SettingsIntegrationsBlockChangeEventDetails,
  ) => void
  /** Initially selected category tab */
  defaultCategory?: IntegrationCategory
  /** Called when an integration is toggled */
  onToggleIntegration?: (id: string, enabled: boolean) => void
  /** Called when integration settings are saved */
  onConfigure?: (id: string, config: IntegrationConfigValues) => void
}

/** `item-press` from the switches, `none` when the settings form is submitted */
export type SettingsIntegrationsBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface IntegrationConfigValues {
  /** Callback or workspace URL */
  endpoint: string
  /** Auth token or secret */
  token: string
  /** Sync environment */
  environment: 'production' | 'staging'
  /** Whether real-time event sync is on */
  realtimeSync: boolean
}

export interface IntegrationItem {
  /** Unique integration ID */
  id: string
  /** Integration name */
  name: string
  /** Category */
  category: Exclude<IntegrationCategory, 'all'>
  /** One-line use case */
  summary: string
  /** Theme hue */
  hue: Hue
  /** Whether it is enabled */
  enabled: boolean
  /** Last sync time */
  lastSynced: string
  /** Optional social/dev platform brand badge ID */
  platform?: SocialPlatformId
  /** Custom Glaze icon (used when platform is not set) */
  icon?: React.ReactNode
  /** Initial settings */
  config: IntegrationConfigValues
}

const CATEGORY_TABS: { value: IntegrationCategory; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'collaboration', label: '协作' },
  { value: 'engineering', label: '研发' },
  { value: 'data', label: '数据' },
  { value: 'payment', label: '支付' },
]

const CATEGORY_LABEL: Record<Exclude<IntegrationCategory, 'all'>, { label: string; hue: Hue }> = {
  collaboration: { label: '协作', hue: 'sky' },
  engineering: { label: '研发', hue: 'periwinkle' },
  data: { label: '数据', hue: 'aqua' },
  payment: { label: '支付', hue: 'mint' },
}

const ENV_OPTIONS = [
  { value: 'production', label: '生产环境' },
  { value: 'staging', label: '预发布环境' },
]

const DEFAULT_INTEGRATIONS: IntegrationItem[] = [
  {
    id: 'feishu',
    name: '飞书',
    category: 'collaboration',
    summary: '审批卡片推送与组织架构同步',
    hue: 'sky',
    enabled: true,
    lastSynced: '3 分钟前',
    platform: 'feishu',
    config: {
      endpoint: 'https://open.feishu.cn/open-apis/bot/v2/hook/98a1',
      token: 'cli_a6f821e9b401',
      environment: 'production',
      realtimeSync: true,
    },
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'engineering',
    summary: 'PR 状态联动与发布流水线触发',
    hue: 'periwinkle',
    enabled: true,
    lastSynced: '刚刚',
    platform: 'github',
    config: {
      endpoint: 'https://api.github.com/orgs/yunfan-tech',
      token: 'ghp_94Kx28Lm01Qr',
      environment: 'production',
      realtimeSync: true,
    },
  },
  {
    id: 'slack',
    name: 'Slack',
    category: 'collaboration',
    summary: '值班告警通知与工单状态广播',
    hue: 'lilac',
    enabled: false,
    lastSynced: '未同步',
    platform: 'slack',
    config: {
      endpoint: 'https://hooks.slack.com/services/T04/B08/x92',
      token: '',
      environment: 'staging',
      realtimeSync: false,
    },
  },
  {
    id: 'linear',
    name: 'Linear',
    category: 'engineering',
    summary: '缺陷单双向同步与迭代里程碑关联',
    hue: 'periwinkle',
    enabled: true,
    lastSynced: '14 分钟前',
    platform: 'linear',
    config: {
      endpoint: 'https://api.linear.app/graphql',
      token: 'lin_api_77f20c9a',
      environment: 'production',
      realtimeSync: true,
    },
  },
  {
    id: 'stripe',
    name: 'Stripe',
    category: 'payment',
    summary: '订阅扣款、发票对账与退款回调',
    hue: 'mint',
    enabled: true,
    lastSynced: '6 分钟前',
    icon: <CreditCardIcon />,
    config: {
      endpoint: 'https://api.stripe.com/v1',
      token: 'rk_live_51Q9m20a',
      environment: 'production',
      realtimeSync: true,
    },
  },
  {
    id: 'datadog',
    name: 'Datadog',
    category: 'data',
    summary: '链路指标采集与 SLO 异常推送',
    hue: 'lilac',
    enabled: true,
    lastSynced: '1 分钟前',
    icon: <ChartBarIcon />,
    config: {
      endpoint: 'https://api.datadoghq.com/api/v2',
      token: 'dd_app_82c91e30',
      environment: 'production',
      realtimeSync: true,
    },
  },
  {
    id: 'notion',
    name: 'Notion',
    category: 'collaboration',
    summary: '知识库文档索引与会议纪要归档',
    hue: 'peach',
    enabled: false,
    lastSynced: '未同步',
    platform: 'notion',
    config: {
      endpoint: 'https://api.notion.com/v1',
      token: '',
      environment: 'production',
      realtimeSync: false,
    },
  },
  {
    id: 'cloudflare',
    name: 'Cloudflare',
    category: 'data',
    summary: '边缘日志流转与 WAF 拦截事件同步',
    hue: 'peach',
    enabled: false,
    lastSynced: '未同步',
    icon: <CloudServerIcon />,
    config: {
      endpoint: 'https://api.cloudflare.com/client/v4',
      token: '',
      environment: 'production',
      realtimeSync: false,
    },
  },
]

export function SettingsIntegrationsBlock({
  title = '第三方集成',
  subtitle,
  integrations: integrationsProp,
  defaultIntegrations = DEFAULT_INTEGRATIONS,
  defaultCategory = 'all',
  onIntegrationsChange,
  onToggleIntegration,
  onConfigure,
  className,
  ...props
}: SettingsIntegrationsBlockProps) {
  const toast = useToast()
  const [items, setItems] = useControllableState<
    IntegrationItem[],
    SettingsIntegrationsBlockChangeEventDetails
  >(integrationsProp, defaultIntegrations, onIntegrationsChange)
  const [category, setCategory] = React.useState<IntegrationCategory>(defaultCategory)
  const [query, setQuery] = React.useState('')
  const [editingId, setEditingId] = React.useState<string | null>(null)
  const [draftConfig, setDraftConfig] = React.useState<IntegrationConfigValues>({
    endpoint: '',
    token: '',
    environment: 'production',
    realtimeSync: true,
  })

  const enabledCount = items.filter((item) => item.enabled).length
  const editingItem = React.useMemo(
    () => items.find((item) => item.id === editingId) ?? null,
    [items, editingId],
  )

  const filteredItems = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      if (category !== 'all' && item.category !== category) return false
      if (!q) return true
      return (
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        CATEGORY_LABEL[item.category].label.includes(q)
      )
    })
  }, [items, category, query])

  const handleToggle = (item: IntegrationItem, nextEnabled: boolean, event: Event) => {
    const next = items.map((it) =>
      it.id === item.id
        ? { ...it, enabled: nextEnabled, lastSynced: nextEnabled ? '刚刚' : '已停用' }
        : it,
    )
    if (!setItems(next, createChangeEventDetails('item-press', event))) return
    onToggleIntegration?.(item.id, nextEnabled)
    toast({
      title: nextEnabled ? `已启用 ${item.name}` : `已停用 ${item.name}`,
      status: nextEnabled ? 'normal' : 'info',
    })
  }

  const handleOpenConfig = (item: IntegrationItem) => {
    setEditingId(item.id)
    setDraftConfig({ ...item.config })
  }

  const handleSaveConfig = (e: React.SubmitEvent) => {
    e.preventDefault()
    if (!editingItem) return
    const next = items.map((it) =>
      it.id === editingItem.id
        ? {
            ...it,
            enabled: true,
            lastSynced: '刚刚',
            config: { ...draftConfig },
          }
        : it,
    )
    if (!setItems(next, createChangeEventDetails('none', e))) return
    onConfigure?.(editingItem.id, { ...draftConfig })
    toast({
      title: `${editingItem.name} 配置已保存`,
      description: draftConfig.environment === 'production' ? '已生效于生产环境' : '已生效于预发布环境',
      status: 'normal',
    })
    setEditingId(null)
  }

  return (
    <section
      data-slot="settings-integrations-block"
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
              已启用 {enabledCount}/{items.length}
            </StatusPill>
          </div>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n600">{subtitle}</p>
          )}
        </div>

        <div className="w-full sm:w-64">
          <InputGroup size="sm" surface="white">
            <InputGroupAddon align="inline-start">
              <MagnifyingGlassIcon size={15} weight="bold" />
            </InputGroupAddon>
            <InputGroupInput
              aria-label="搜索集成"
              placeholder="搜索应用名称或用途"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </InputGroup>
        </div>
      </div>

      <Tabs
        value={category}
        onValueChange={(value) => setCategory(value as IntegrationCategory)}
        className="gap-4"
      >
        <TabsList className="max-w-full overflow-x-auto">
          {CATEGORY_TABS.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {filteredItems.length === 0 ? (
          <Tile size="f" tone="white" className="items-center justify-center gap-3 py-12 text-center">
            <div className="text-sm text-glaze-n600">未找到匹配的集成应用</div>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setQuery('')
                setCategory('all')
              }}
            >
              重置筛选
            </Button>
          </Tile>
        ) : (
          <div className="@container">
            <div className="grid grid-cols-1 gap-4 @lg:grid-cols-2 @3xl:grid-cols-3 @5xl:grid-cols-4">
              {filteredItems.map((item) => {
                const catMeta = CATEGORY_LABEL[item.category]
                return (
                  <Tile
                    key={item.id}
                    size="s"
                    tone="white"
                    className="justify-between gap-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      {item.platform ? (
                        <SocialPlatformBadge platform={item.platform} size="lg" />
                      ) : (
                        <FeatureIcon hue={item.hue} surface="tinted">{item.icon ?? <PlugIcon />}</FeatureIcon>
                      )}
                      <Switch
                        size="sm"
                        hue="mint"
                        checked={item.enabled}
                        aria-label={`启用 ${item.name}`}
                        onCheckedChange={(checked, eventDetails) =>
                          handleToggle(item, checked, eventDetails.event)
                        }
                      />
                    </div>

                    <div className="flex min-w-0 flex-col gap-1.5">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-glaze-display text-base font-semibold text-glaze-n900">
                          {item.name}
                        </span>
                        <HueTag hue={catMeta.hue} size="xs">
                          {catMeta.label}
                        </HueTag>
                      </div>
                      <p className="m-0 line-clamp-2 text-sm leading-5 text-glaze-n600">
                        {item.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-glaze-n150 pt-3">
                      <div className="flex min-w-0 items-center gap-2">
                        <StatusPill status={item.enabled ? 'normal' : 'disabled'} size="sm">
                          {item.enabled ? '已连接' : '未连接'}
                        </StatusPill>
                        <span className="truncate text-xs text-glaze-n500">
                          {item.lastSynced}
                        </span>
                      </div>
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => handleOpenConfig(item)}
                      >
                        <SlidersHorizontalIcon size={13} weight="bold" />
                        <span>配置</span>
                      </Button>
                    </div>
                  </Tile>
                )
              })}
            </div>
          </div>
        )}
      </Tabs>

      <Dialog open={editingItem !== null} onOpenChange={(open) => !open && setEditingId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editingItem ? `配置 ${editingItem.name}` : '集成配置'}</DialogTitle>
            {editingItem && (
              <DialogDescription>
                {editingItem.summary} · 当前{editingItem.enabled ? '已连接' : '未连接'}
              </DialogDescription>
            )}
          </DialogHeader>

          <form onSubmit={handleSaveConfig}>
            <DialogBody className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-glaze-n700" htmlFor="integration-endpoint">
                  接口地址
                </label>
                <Input
                  id="integration-endpoint"
                  surface="soft"
                  placeholder="https://api.example.com/v1"
                  value={draftConfig.endpoint}
                  onChange={(e) =>
                    setDraftConfig((prev) => ({ ...prev, endpoint: e.target.value }))
                  }
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-glaze-n700" htmlFor="integration-token">
                  访问凭证
                </label>
                <PasswordField id="integration-token">
                  <PasswordFieldGroup>
                    <PasswordFieldInput
                      autoComplete="off"
                      placeholder="输入 API Token 或 Webhook Secret"
                      value={draftConfig.token}
                      onValueChange={(token) => setDraftConfig((prev) => ({ ...prev, token }))}
                    />
                    <PasswordFieldToggle aria-label="显示凭证" />
                  </PasswordFieldGroup>
                </PasswordField>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-semibold text-glaze-n700">目标环境</span>
                <Select
                  items={ENV_OPTIONS}
                  value={draftConfig.environment}
                  onValueChange={(v) =>
                    setDraftConfig((prev) => ({
                      ...prev,
                      environment: (v as 'production' | 'staging') ?? 'production',
                    }))
                  }
                >
                  <SelectTrigger aria-label="环境" surface="soft">
                    <SelectValue placeholder="选择环境" />
                  </SelectTrigger>
                  <SelectContent>
                    {ENV_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-inner bg-glaze-n25 px-3.5 py-3 select-none">
                <Checkbox
                  checked={draftConfig.realtimeSync}
                  onCheckedChange={(checked) =>
                    setDraftConfig((prev) => ({ ...prev, realtimeSync: Boolean(checked) }))
                  }
                />
                <span className="text-sm font-medium text-glaze-n900">
                  开启实时事件同步与失败自动告警
                </span>
              </label>
            </DialogBody>

            <DialogFooter>
              <DialogClose render={<Button type="button" variant="secondary" />}>取消</DialogClose>
              <Button type="submit" variant="primary">
                保存配置
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  )
}
