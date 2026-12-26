import * as React from 'react'
import {
  ArrowSquareOutIcon,
  BrowsersIcon,
  CopyIcon,
  FileTextIcon,
  MagnifyingGlassIcon,
  TicketIcon,
  UserIcon,
  XIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { CommandPaletteBarCard } from '@/components/cards/command-palette-bar-card'
import SearchSparkleIcon from 'kubai-icons-react/icons/search'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { HueTag } from '@/components/ui/hue-tag'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { ItemIcon } from '@/components/ui/item-icon'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Hue, Status } from '@/lib/tokens'

export interface DashboardCommandSearchBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Block subtitle (shows the match count when omitted) */
  subtitle?: string
  /** Searchable resource items */
  items?: SearchResultItem[]
  /** Quick actions in the command bar at the top */
  quickActions?: { label: string; shortcut: string }[]
  /** Initial resource type filter */
  defaultCategory?: SearchResourceCategory
  /** Called with the result when it is opened by a click or Enter */
  onSelectResult?: (item: SearchResultItem) => void
  /** Called with the label of the quick action pressed in the command bar */
  onQuickAction?: (label: string) => void
}

export type SearchResourceType = 'page' | 'ticket' | 'member' | 'doc'
export type SearchResourceCategory = 'all' | SearchResourceType

export interface SearchResultItem {
  /** Unique result ID */
  id: string
  /** Resource type */
  type: SearchResourceType
  /** Title */
  title: string
  /** Subtitle or path */
  subtitle: string
  /** Summary details */
  summary: string
  /** Owner or author */
  owner: string
  /** Owner initials (used for the avatar on member items) */
  ownerInitials: string
  /** Accent color */
  hue: Hue
  /** Status label (optional) */
  status?: { label: string; kind: Status }
  /** Last updated time */
  updatedAt: string
  /** Link path or ID */
  path: string
  /** Shortcut key hint */
  shortcut: string
  /** Key attribute key-value pairs */
  meta: { label: string; value: string }[]
  /** Tags */
  tags: string[]
}

const DEFAULT_QUICK_ACTIONS = [
  { label: '新建工单', shortcut: 'C T' },
  { label: '邀请成员', shortcut: 'I M' },
  { label: '发布记录', shortcut: 'G R' },
  { label: '账单明细', shortcut: 'G B' },
]

const DEFAULT_ITEMS: SearchResultItem[] = [
  {
    id: 'page-overview',
    type: 'page',
    title: '核心业务指标总览',
    subtitle: '/dashboard/overview',
    summary: '汇总收入趋势、活跃留存、转化漏斗与区域健康状态，每 5 分钟自动刷新。',
    owner: '林知夏',
    ownerInitials: '林',
    hue: 'sky',
    status: { label: '实时同步', kind: 'normal' },
    updatedAt: '5 分钟前',
    path: '/dashboard/overview',
    shortcut: 'G O',
    meta: [
      { label: '所属模块', value: '经营分析' },
      { label: '访问权限', value: '全员可见' },
      { label: '周访问量', value: '1,420 次' },
    ],
    tags: ['经营', '看板', '日报'],
  },
  {
    id: 'page-billing',
    type: 'page',
    title: '套餐与用量账单',
    subtitle: '/settings/billing',
    summary: '查看本月调用配额、超额预警阈值与历史发票 PDF 下载记录。',
    owner: '陈思远',
    ownerInitials: '陈',
    hue: 'periwinkle',
    status: { label: '本月已用 72%', kind: 'info' },
    updatedAt: '今天 10:15',
    path: '/settings/billing',
    shortcut: 'G B',
    meta: [
      { label: '所属模块', value: '计费中心' },
      { label: '访问权限', value: '财务 / 管理员' },
      { label: '下期账单日', value: '12-01' },
    ],
    tags: ['账单', '发票', '配额'],
  },
  {
    id: 'ticket-4092',
    type: 'ticket',
    title: '华东区 Webhook 回调偶发超时',
    subtitle: 'INC-4092 · P1 优先级',
    summary: '上海边缘节点在高峰时段触发 3 次 504 响应，已临时扩容并开启自动重试队列。',
    owner: '周明哲',
    ownerInitials: '周',
    hue: 'coral',
    status: { label: '处理中', kind: 'warning' },
    updatedAt: '18 分钟前',
    path: 'INC-4092',
    shortcut: 'T 1',
    meta: [
      { label: '影响范围', value: '华东边缘集群' },
      { label: '响应 SLA', value: '剩余 42 分钟' },
      { label: '关联发布', value: 'v2.14.3' },
    ],
    tags: ['Webhook', '华东', 'P1'],
  },
  {
    id: 'ticket-4088',
    type: 'ticket',
    title: '企业客户导出月度对账单缺少税号列',
    subtitle: 'INC-4088 · 客户反馈',
    summary: '客户侧财务系统需要纳税人识别号字段，已在导出模板 v3 中补齐并等待复测。',
    owner: '许清禾',
    ownerInitials: '许',
    hue: 'peach',
    status: { label: '待验证', kind: 'info' },
    updatedAt: '2 小时前',
    path: 'INC-4088',
    shortcut: 'T 2',
    meta: [
      { label: '反馈客户', value: '澄明数据' },
      { label: '预计修复', value: '今日 18:00' },
      { label: '经办团队', value: '计费研发' },
    ],
    tags: ['账单导出', '客户需求'],
  },
  {
    id: 'member-lin',
    type: 'member',
    title: '林知夏',
    subtitle: '设计系统负责人 · 产品设计组',
    summary: '负责核心组件规范、深色模式配色体系以及跨端视觉评审。',
    owner: '林知夏',
    ownerInitials: '林',
    hue: 'lilac',
    status: { label: '在线', kind: 'normal' },
    updatedAt: '活跃于 3 分钟前',
    path: 'zhixia@yunfan.io',
    shortcut: 'M 1',
    meta: [
      { label: '所在城市', value: '杭州' },
      { label: '角色权限', value: '工作区管理员' },
      { label: '负责项目', value: '4 个' },
    ],
    tags: ['设计系统', '评审人'],
  },
  {
    id: 'member-zhou',
    type: 'member',
    title: '周明哲',
    subtitle: '后端值班工程师 · 基础设施组',
    summary: '本周主值班，负责网关流量调度、数据库慢查询排查与应急回滚。',
    owner: '周明哲',
    ownerInitials: '周',
    hue: 'aqua',
    status: { label: '值班中', kind: 'info' },
    updatedAt: '活跃于 11 分钟前',
    path: 'mingzhe@yunfan.io',
    shortcut: 'M 2',
    meta: [
      { label: '所在城市', value: '上海' },
      { label: '角色权限', value: '发布审批人' },
      { label: '值班时段', value: '本周一至周日' },
    ],
    tags: ['值班', '基础设施'],
  },
  {
    id: 'doc-sso',
    type: 'doc',
    title: 'SAML 2.0 单点登录接入指南',
    subtitle: '安全文档 · 4.2 KB',
    summary: '包含飞书、Okta 与 Azure AD 的断言字段映射、证书轮换步骤和常见 403 排查表。',
    owner: '陆远',
    ownerInitials: '陆',
    hue: 'mint',
    status: { label: '已校对', kind: 'normal' },
    updatedAt: '昨天',
    path: '/docs/security/saml-sso',
    shortcut: 'D 1',
    meta: [
      { label: '文档版本', value: 'v3.2' },
      { label: '阅读时长', value: '6 分钟' },
      { label: '适用计划', value: '企业版' },
    ],
    tags: ['SSO', '安全', '接入'],
  },
  {
    id: 'doc-api',
    type: 'doc',
    title: '开放接口限流与幂等键约定',
    subtitle: '开发文档 · 6.8 KB',
    summary: '说明 X-Idempotency-Key 有效期、429 退避策略与批量写入接口的分片上限。',
    owner: '周明哲',
    ownerInitials: '周',
    hue: 'sky',
    status: { label: '本周更新', kind: 'info' },
    updatedAt: '3 天前',
    path: '/docs/api/rate-limits',
    shortcut: 'D 2',
    meta: [
      { label: '文档版本', value: 'v2.8' },
      { label: '阅读时长', value: '8 分钟' },
      { label: '维护团队', value: '开放平台' },
    ],
    tags: ['OpenAPI', '限流', '幂等'],
  },
]

const RESOURCE_META: Record<
  SearchResourceType,
  { label: string; icon: React.ComponentType<{ size?: number; weight?: 'duotone' | 'bold' }> }
> = {
  page: { label: '页面', icon: BrowsersIcon },
  ticket: { label: '工单', icon: TicketIcon },
  member: { label: '成员', icon: UserIcon },
  doc: { label: '文档', icon: FileTextIcon },
}

const RESOURCE_ORDER: SearchResourceType[] = ['page', 'ticket', 'member', 'doc']

export function DashboardCommandSearchBlock({
  title = '全局搜索',
  subtitle,
  items = DEFAULT_ITEMS,
  quickActions = DEFAULT_QUICK_ACTIONS,
  defaultCategory = 'all',
  onSelectResult,
  onQuickAction,
  className,
  ...props
}: DashboardCommandSearchBlockProps) {
  const toast = useToast()
  const [category, setCategory] = React.useState<SearchResourceCategory>(defaultCategory)
  const [query, setQuery] = React.useState('')
  const [activeId, setActiveId] = React.useState<string>(items[0]?.id ?? '')

  const categoryCounts = React.useMemo(() => {
    const counts: Record<SearchResourceCategory, number> = {
      all: items.length,
      page: 0,
      ticket: 0,
      member: 0,
      doc: 0,
    }
    for (const item of items) counts[item.type] += 1
    return counts
  }, [items])

  const filteredItems = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return items.filter((item) => {
      if (category !== 'all' && item.type !== category) return false
      if (!q) return true
      return (
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.owner.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [items, category, query])

  React.useEffect(() => {
    if (filteredItems.length === 0) return
    if (!filteredItems.some((item) => item.id === activeId)) {
      setActiveId(filteredItems[0].id)
    }
  }, [filteredItems, activeId])

  const activeItem =
    filteredItems.find((item) => item.id === activeId) ?? filteredItems[0] ?? null

  const groupedResults = React.useMemo(() => {
    return RESOURCE_ORDER.map((type) => ({
      type,
      label: RESOURCE_META[type].label,
      entries: filteredItems.filter((item) => item.type === type),
    })).filter((group) => group.entries.length > 0)
  }, [filteredItems])

  const handleOpenResult = (item: SearchResultItem) => {
    setActiveId(item.id)
    onSelectResult?.(item)
    toast({
      title: `已打开「${item.title}」`,
      description: item.path,
      status: 'info',
    })
  }

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filteredItems.length === 0) return
    const currentIndex = filteredItems.findIndex((item) => item.id === activeId)
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      const next = filteredItems[(currentIndex + 1) % filteredItems.length]
      if (next) setActiveId(next.id)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      const prev =
        filteredItems[(currentIndex - 1 + filteredItems.length) % filteredItems.length]
      if (prev) setActiveId(prev.id)
    } else if (e.key === 'Enter' && activeItem) {
      e.preventDefault()
      handleOpenResult(activeItem)
    }
  }

  const resolvedSubtitle =
    subtitle ?? `共 ${filteredItems.length} 条结果 · ${groupedResults.length} 个分组`

  return (
    <section
      data-slot="dashboard-command-search-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold tracking-tight text-glaze-n900">
            {title}
          </h2>
          <p className="mt-0.5 mb-0 text-sm text-glaze-n600">{resolvedSubtitle}</p>
        </div>

        <div className="max-w-full overflow-x-auto pb-0.5">
          <SegmentedControl
            aria-label="按资源类型筛选"
            size="sm"
            value={category}
            onValueChange={setCategory}
            options={[
              { value: 'all', label: '全部', badge: categoryCounts.all },
              { value: 'page', label: '页面', badge: categoryCounts.page },
              { value: 'ticket', label: '工单', badge: categoryCounts.ticket },
              { value: 'member', label: '成员', badge: categoryCounts.member },
              { value: 'doc', label: '文档', badge: categoryCounts.doc },
            ]}
          />
        </div>
      </div>

      <CommandPaletteBarCard
        placeholder="按 ⌘K 唤起全局命令面板，或执行快捷跳转…"
        quickActions={quickActions}
        onAction={(label) => {
          toast({ title: `已执行「${label}」`, status: 'info' })
          onQuickAction?.(label)
        }}
        tone="ink"
        size="f"
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Tile tone="white" className="min-h-0 justify-start gap-4 p-5 lg:col-span-7">
          <div className="flex items-center gap-2">
            <InputGroup size="md" className="flex-1">
              <InputGroupAddon>
                <MagnifyingGlassIcon size={16} weight="bold" />
              </InputGroupAddon>
              <InputGroupInput
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                placeholder="输入关键词筛选页面、工单、成员或文档…"
                aria-label="筛选搜索结果"
              />
              {query && (
                <InputGroupAddon align="inline-end">
                  <button
                    type="button"
                    aria-label="清空搜索"
                    onClick={() => setQuery('')}
                    className="glaze-hit-area [--glaze-hit-size:32px] inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-glaze-n500 hover:bg-glaze-n50 hover:text-glaze-n900"
                  >
                    <XIcon size={13} weight="bold" />
                  </button>
                </InputGroupAddon>
              )}
              <InputGroupAddon align="inline-end" className="hidden sm:flex">
                <KbdGroup>
                  <Kbd>↑</Kbd>
                  <Kbd>↓</Kbd>
                  <Kbd>↵</Kbd>
                </KbdGroup>
              </InputGroupAddon>
            </InputGroup>
          </div>

          {groupedResults.length === 0 ? (
            <EmptyState size="md">
              <EmptyStateIcon hue="sky"><SearchSparkleIcon /></EmptyStateIcon>
              <EmptyStateTitle>没有找到匹配结果</EmptyStateTitle>
              <EmptyStateDescription>换个关键词或切换到「全部」分类试试。</EmptyStateDescription>
              <EmptyStateActions>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    setQuery('')
                    setCategory('all')
                  }}
                >
                  重置筛选
                </Button>
              </EmptyStateActions>
            </EmptyState>
          ) : (
            <div className="flex flex-col gap-4">
              {groupedResults.map((group) => (
                <div key={group.type} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between px-2 text-xs font-medium text-glaze-n600">
                    <span>{group.label}</span>
                    <span className="font-glaze-mono tabular-nums">{group.entries.length}</span>
                  </div>

                  <div className="flex flex-col gap-1">
                    {group.entries.map((item) => {
                      const selected = activeItem?.id === item.id
                      const IconComp = RESOURCE_META[item.type].icon
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveId(item.id)}
                          onClick={() => handleOpenResult(item)}
                          className={cn(
                            'flex w-full cursor-pointer items-center justify-between gap-3 rounded-inner px-3 py-2.5 text-start transition-colors outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                            selected ? 'bg-glaze-accent-50' : 'hover:bg-glaze-n25',
                          )}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            {item.type === 'member' ? (
                              <Avatar hue={item.hue} size="sm">
                                <AvatarFallback>{item.ownerInitials}</AvatarFallback>
                              </Avatar>
                            ) : (
                              <ItemIcon hue={item.hue} size="sm">
                                <IconComp weight="duotone" />
                              </ItemIcon>
                            )}
                            <div className="min-w-0">
                              <div className="truncate text-sm font-semibold text-glaze-n900">
                                {item.title}
                              </div>
                              <div className="truncate text-xs text-glaze-n600">
                                {item.subtitle} · {item.updatedAt}
                              </div>
                            </div>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            {item.status && (
                              <StatusPill status={item.status.kind} size="sm" className="hidden sm:inline-flex">
                                {item.status.label}
                              </StatusPill>
                            )}
                            <Kbd variant={selected ? 'raised' : 'soft'}>{item.shortcut}</Kbd>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Tile>

        <Tile tone="white" className="min-h-0 justify-between gap-5 p-5 lg:col-span-5">
          {activeItem ? (
            <>
              <div className="flex flex-col gap-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {activeItem.type === 'member' ? (
                      <Avatar hue={activeItem.hue} size="md">
                        <AvatarFallback>{activeItem.ownerInitials}</AvatarFallback>
                      </Avatar>
                    ) : (
                      <ItemIcon hue={activeItem.hue} size="md">
                        {React.createElement(RESOURCE_META[activeItem.type].icon, {
                          weight: 'duotone',
                        })}
                      </ItemIcon>
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <HueTag hue={activeItem.hue} size="xs">
                          {RESOURCE_META[activeItem.type].label}
                        </HueTag>
                        {activeItem.status && (
                          <StatusPill status={activeItem.status.kind} size="sm">
                            {activeItem.status.label}
                          </StatusPill>
                        )}
                      </div>
                      <h3 className="mt-1.5 mb-0 font-glaze-display text-xl leading-snug font-semibold text-glaze-n900">
                        {activeItem.title}
                      </h3>
                    </div>
                  </div>

                  <Kbd size="md">{activeItem.shortcut}</Kbd>
                </div>

                <div className="rounded-inner bg-glaze-n25 p-4 text-sm leading-relaxed text-glaze-n800">
                  {activeItem.summary}
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3 lg:grid-cols-1">
                  {activeItem.meta.map((entry) => (
                    <div
                      key={entry.label}
                      className="flex items-center justify-between gap-2 rounded-item bg-glaze-n25/70 px-3.5 py-2 text-sm"
                    >
                      <span className="text-glaze-n600">{entry.label}</span>
                      <span className="font-semibold text-glaze-n900">{entry.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {activeItem.tags.map((tag) => (
                    <HueTag key={tag} tone="neutral" size="sm">
                      #{tag}
                    </HueTag>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-glaze-n100 pt-4">
                <div className="min-w-0 font-glaze-mono text-xs text-glaze-n600 truncate">
                  {activeItem.path}
                </div>
                <div className="flex items-center gap-2">
                  <CopyButton
                    value={activeItem.path}
                    size="sm"
                    variant="secondary"
                    onCopied={() =>
                      toast({ title: '已复制路径', description: activeItem.path, status: 'normal' })
                    }
                  >
                    <CopyIcon size={14} weight="bold" />
                    复制路径
                  </CopyButton>
                  <Button size="sm" onClick={() => handleOpenResult(activeItem)}>
                    <span>打开</span>
                    <ArrowSquareOutIcon size={14} weight="bold" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <EmptyState size="sm" className="my-auto">
              <EmptyStateIcon hue="periwinkle"><SearchSparkleIcon /></EmptyStateIcon>
              <EmptyStateTitle>暂无可预览条目</EmptyStateTitle>
              <EmptyStateDescription>在左侧选择任意搜索结果即可查看详情。</EmptyStateDescription>
            </EmptyState>
          )}
        </Tile>
      </div>
    </section>
  )
}
