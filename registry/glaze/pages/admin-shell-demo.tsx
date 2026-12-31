import * as React from 'react'
import {
  ArrowsClockwiseIcon,
  ArrowsInLineHorizontalIcon,
  ArrowsOutLineHorizontalIcon,
  ArrowUpRightIcon,
  BellIcon,
  BellSlashIcon,
  BroadcastIcon,
  BuildingsIcon,
  CaretRightIcon,
  CaretUpDownIcon,
  ChartLineUpIcon,
  CheckIcon,
  CheckCircleIcon,
  CommandIcon,
  CopyIcon,
  CreditCardIcon,
  CrownIcon,
  DotsThreeIcon,
  ExportIcon,
  FileTextIcon,
  FolderSimpleIcon,
  GearSixIcon,
  HouseIcon,
  LayoutIcon,
  LinkIcon,
  LockSimpleIcon,
  MagnifyingGlassIcon,
  PlugsIcon,
  PlusIcon,
  PushPinIcon,
  ShieldCheckIcon,
  SidebarSimpleIcon,
  SignOutIcon,
  SlidersHorizontalIcon,
  SparkleIcon,
  TagIcon,
  TerminalIcon,
  TrashIcon,
  TrayIcon,
  UserCircleIcon,
  UserPlusIcon,
  UsersThreeIcon,
  XIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { AnalyticsGrowthBlock } from '@/components/blocks/analytics-growth-block'
import { AuditLogBlock } from '@/components/blocks/audit-log-block'
import { BillingUsageBlock } from '@/components/blocks/billing-usage-block'
import { DashboardCommandSearchBlock } from '@/components/blocks/dashboard-command-search-block'
import { NotificationsInboxBlock } from '@/components/blocks/notifications-inbox-block'
import { RolesPermissionsBlock } from '@/components/blocks/roles-permissions-block'
import { SettingsApiWebhooksBlock } from '@/components/blocks/settings-api-webhooks-block'
import { SettingsIntegrationsBlock } from '@/components/blocks/settings-integrations-block'
import { AlertBannerCard } from '@/components/cards/alert-banner-card'
import { AreaTrendCard } from '@/components/cards/area-trend-card'
import { ChecklistCard } from '@/components/cards/checklist-card'
import { CodeDeployCard } from '@/components/cards/code-deploy-card'
import { EventTimelineCard } from '@/components/cards/event-timeline-card'
import { FunnelCard } from '@/components/cards/funnel-card'
import { HeroMetricCard } from '@/components/cards/hero-metric-card'
import { InteractiveAnalyticsCard } from '@/components/cards/interactive-analytics-card'
import { KanbanMiniCard } from '@/components/cards/kanban-mini-card'
import { KpiStripCard } from '@/components/cards/kpi-strip-card'
import { LeaderboardCard } from '@/components/cards/leaderboard-card'
import { LineTrendCard } from '@/components/cards/line-trend-card'
import { MembersCard } from '@/components/cards/members-card'
import { MetricCard } from '@/components/cards/metric-card'
import { ProgressCard } from '@/components/cards/progress-card'
import { ResourceAllocationCard } from '@/components/cards/resource-allocation-card'
import { StatusCard } from '@/components/cards/status-card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import {
  Command as CommandMenu,
  CommandDialog,
  CommandDialogContent,
  CommandDialogTitle,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import { CountBadge } from '@/components/ui/count-badge'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Field, FieldLabel } from '@/components/ui/field'
import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'
import { HueTag } from '@/components/ui/hue-tag'
import { Kbd } from '@/components/ui/kbd'
import {
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input'
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from '@/components/ui/menu'
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Progress } from '@/components/ui/progress'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuCollapsible,
  SidebarMenuCollapsibleContent,
  SidebarMenuCollapsibleTrigger,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  type SidebarVariant,
  useSidebar,
} from '@/components/ui/sidebar'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import {
  createDataTableExpandColumn,
  createDataTableSelectColumn,
  createGlazeColumnHelper,
  DataTable,
  DataTableActions,
  DataTableColumnToggle,
  DataTableDensityToggle,
  DataTableFacetFilter,
  DataTableHeader,
  DataTablePagination,
  DataTableResetFilters,
  DataTableSearch,
  DataTableTitle,
  DataTableToolbar,
  useDataTable,
} from '@/components/ui/data-table'
import type { TableDensity } from '@/components/ui/table'
import { useToast } from '@/components/ui/toast'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { HUE_PALETTES, type Hue, type Status } from '@/lib/tokens'

// ============================================================================
// Data Models & Constants
// ============================================================================

type TimeRange = 'today' | '7d' | '30d'
type UserPresence = 'online' | 'busy' | 'away'

interface WorkspaceOption {
  id: string
  name: string
  plan: string
  hue: Hue
  code: string
  members: number
}

interface ProjectSpace {
  id: string
  name: string
  hue: Hue
  pinned: boolean
  branch: string
  updatedAt: string
  openIssues: number
}

interface InboxItem {
  id: string
  title: string
  sender: string
  senderInitial: string
  senderHue: Hue
  time: string
  tag: string
  tagHue: Hue
  unread: boolean
  preview: string
}

interface RouteMeta {
  id: string
  title: string
  section: string
  parent?: string
  description?: string
}

const WORKSPACES: WorkspaceOption[] = [
  { id: 'yunfan', name: '云帆科技', plan: '企业版', hue: 'accent', code: 'YF', members: 48 },
  { id: 'staging-lab', name: '研发沙箱', plan: '预发环境', hue: 'aqua', code: 'ST', members: 16 },
  { id: 'personal-hq', name: '个人实验室', plan: '免费版', hue: 'lilac', code: 'PL', members: 3 },
]

const INITIAL_PROJECTS: ProjectSpace[] = [
  { id: 'proj-console', name: '控制台改版', hue: 'accent', pinned: true, branch: 'main', updatedAt: '12 分钟前', openIssues: 5 },
  { id: 'proj-pay', name: '支付网关 v3', hue: 'mint', pinned: true, branch: 'release/3.4', updatedAt: '1 小时前', openIssues: 2 },
  { id: 'proj-growth', name: '增长实验平台', hue: 'lilac', pinned: false, branch: 'feat/ab-v2', updatedAt: '昨天', openIssues: 8 },
  { id: 'proj-mobile', name: '移动端 App', hue: 'aqua', pinned: false, branch: 'ios/2.8', updatedAt: '2 天前', openIssues: 4 },
]

const TAG_VIEWS: { id: string; label: string; hue: Hue; count: number }[] = [
  { id: 'tag-revenue', label: '核心营收', hue: 'mint', count: 14 },
  { id: 'tag-incident', label: '高优告警', hue: 'coral', count: 3 },
  { id: 'tag-release', label: 'Q4 发版', hue: 'lilac', count: 9 },
]

const INITIAL_INBOX: InboxItem[] = [
  {
    id: 'm1',
    title: 'Production 网关 P99 延迟恢复至 18ms',
    sender: '运维机器人',
    senderInitial: '运',
    senderHue: 'accent',
    time: '5 分钟前',
    tag: '监控',
    tagHue: 'aqua',
    unread: true,
    preview: '华东可用区 A 已自动扩容，142 个 Pod 全部健康。',
  },
  {
    id: 'm2',
    title: '周舟 请求评审「结算页改版方案 v2.1」',
    sender: '周舟',
    senderInitial: '周',
    senderHue: 'accent',
    time: '24 分钟前',
    tag: '设计评审',
    tagHue: 'lilac',
    unread: true,
    preview: '已补充优惠券叠加规则和移动端支付流程。',
  },
  {
    id: 'm3',
    title: '星尘科技 完成年度企业版续约 ¥42.0万',
    sender: '财务助手',
    senderInitial: '财',
    senderHue: 'accent',
    time: '1 小时前',
    tag: '营收',
    tagHue: 'mint',
    unread: true,
    preview: '300 个席位已开通，发票已开具。',
  },
  {
    id: 'm4',
    title: 'API 密钥「prod-edge-02」将于 14 天后到期',
    sender: '安全中心',
    senderInitial: '安',
    senderHue: 'accent',
    time: '3 小时前',
    tag: '安全',
    tagHue: 'coral',
    unread: true,
    preview: '请尽快轮换。',
  },
  {
    id: 'm5',
    title: '流水线 #1842 部署成功',
    sender: '林一',
    senderInitial: '林',
    senderHue: 'accent',
    time: '昨天',
    tag: '工程',
    tagHue: 'accent',
    unread: false,
    preview: '1,284 项测试全部通过，已发布到生产环境。',
  },
]

const ROUTES_META: Record<string, RouteMeta> = {
  overview: {
    id: 'overview',
    title: '总览',
    section: '工作台',
  },
  'live-monitor': {
    id: 'live-monitor',
    title: '实时监控',
    section: '工作台',
  },
  inbox: {
    id: 'inbox',
    title: '收件箱',
    section: '工作台',
  },
  'ai-assistant': {
    id: 'ai-assistant',
    title: 'AI 助手',
    section: '工作台',
  },
  'global-search': {
    id: 'global-search',
    title: '全局检索',
    section: '工作台',
  },
  'analytics/traffic': {
    id: 'analytics/traffic',
    title: '实时流量',
    section: '数据中心',
    parent: '数据中心',
  },
  'analytics/funnel': {
    id: 'analytics/funnel',
    title: '转化漏斗',
    section: '数据中心',
    parent: '数据中心',
  },
  'analytics/retention': {
    id: 'analytics/retention',
    title: '留存分析',
    section: '数据中心',
    parent: '数据中心',
  },
  'analytics/custom': {
    id: 'analytics/custom',
    title: '自定义报表',
    section: '数据中心',
    parent: '数据中心',
  },
  'platform/access/roles': {
    id: 'platform/access/roles',
    title: '成员与角色',
    section: '平台管理',
    parent: '访问控制',
  },
  'platform/access/api-keys': {
    id: 'platform/access/api-keys',
    title: 'API 密钥',
    section: '平台管理',
    parent: '访问控制',
  },
  'platform/access/sso': {
    id: 'platform/access/sso',
    title: 'SSO 单点登录',
    section: '平台管理',
    parent: '访问控制',
  },
  'platform/billing/usage': {
    id: 'platform/billing/usage',
    title: '用量明细',
    section: '平台管理',
    parent: '计费与账单',
  },
  'platform/billing/invoices': {
    id: 'platform/billing/invoices',
    title: '发票与抬头',
    section: '平台管理',
    parent: '计费与账单',
  },
  'platform/audit': {
    id: 'platform/audit',
    title: '审计日志',
    section: '平台管理',
    parent: '平台管理',
  },
  'platform/integrations': {
    id: 'platform/integrations',
    title: '应用集成',
    section: '平台管理',
    parent: '平台管理',
  },
}

interface DeliveryRecord {
  id: string
  name: string
  group: string
  groupHue: Hue
  owner: string
  ownerAvatar: string
  ownerHue: Hue
  progress: number
  stateKey: 'doing' | 'done' | 'risk'
  stateLabel: string
  status: Status
  updatedAt: string
  updatedRank: number
  pr: string
  targetDate: string
  summary: string
}

interface ApiKeyRecord {
  id: string
  name: string
  prefix: string
  env: 'Production' | 'Staging' | 'Sandbox'
  envHue: Hue
  scope: string
  calls30d: number
  statusKey: 'active' | 'expiring' | 'revoked'
  statusLabel: string
  status: Status
  expiresAt: string
  owner: string
  lastUsed: string
  ipAllowlist: string
}

const INITIAL_DELIVERIES: DeliveryRecord[] = [
  {
    id: 'DLV-101',
    name: '企业版 SSO 与 SCIM 目录同步',
    group: '安全',
    groupHue: 'periwinkle',
    owner: '林一',
    ownerAvatar: '林',
    ownerHue: 'accent',
    progress: 94,
    stateKey: 'doing',
    stateLabel: '灰度中',
    status: 'info',
    updatedAt: '10 分钟前',
    updatedRank: 1,
    pr: '#418 · feat/scim-v2',
    targetDate: '2026-12-01',
    summary: '已完成 Okta / Azure AD 双向群组同步压测，正在 20% 租户灰度观察。',
  },
  {
    id: 'DLV-102',
    name: '多区域边缘节点 HTTP/3 升级',
    group: '基建',
    groupHue: 'aqua',
    owner: '陆远',
    ownerAvatar: '陆',
    ownerHue: 'accent',
    progress: 100,
    stateKey: 'done',
    stateLabel: '已完成',
    status: 'normal',
    updatedAt: '今天 11:20',
    updatedRank: 2,
    pr: '#412 · infra/quic-rollout',
    targetDate: '2026-11-26',
    summary: '全球 42 个边缘 POP 均完成 QUIC 零停机切换，首包延迟下降 22%。',
  },
  {
    id: 'DLV-103',
    name: '大客户账单对账任务队列拥塞',
    group: '计费',
    groupHue: 'coral',
    owner: '陈晨',
    ownerAvatar: '陈',
    ownerHue: 'accent',
    progress: 48,
    stateKey: 'risk',
    stateLabel: '需关注',
    status: 'error',
    updatedAt: '今天 09:40',
    updatedRank: 3,
    pr: '#421 · fix/billing-worker',
    targetDate: '2026-11-29',
    summary: '月末批处理触发锁竞争，正在拆分分片消费队列并增加死信重试上限。',
  },
  {
    id: 'DLV-104',
    name: 'AI 异常归因模型 v2 准确率调优',
    group: '智能',
    groupHue: 'lilac',
    owner: '周舟',
    ownerAvatar: '周',
    ownerHue: 'accent',
    progress: 76,
    stateKey: 'doing',
    stateLabel: '进行中',
    status: 'info',
    updatedAt: '昨天',
    updatedRank: 4,
    pr: '#405 · ai/root-cause-v2',
    targetDate: '2026-12-04',
    summary: 'Top-1 根因命中率从 81% 提升至 92.4%，待补齐长尾指标回放验证。',
  },
  {
    id: 'DLV-105',
    name: '控制台订单列表改版',
    group: '前端',
    groupHue: 'sky',
    owner: '林一',
    ownerAvatar: '林',
    ownerHue: 'accent',
    progress: 100,
    stateKey: 'done',
    stateLabel: '已完成',
    status: 'normal',
    updatedAt: '今天 09:10',
    updatedRank: 5,
    pr: '#425 · feat/order-list',
    targetDate: '2026-11-28',
    summary: '新列表已全量上线，首屏加载耗时下降 38%。',
  },
  {
    id: 'DLV-106',
    name: '审计日志冷热分层与 S3 归档',
    group: '合规',
    groupHue: 'lemon',
    owner: '沈清',
    ownerAvatar: '沈',
    ownerHue: 'accent',
    progress: 82,
    stateKey: 'doing',
    stateLabel: '进行中',
    status: 'info',
    updatedAt: '2 天前',
    updatedRank: 6,
    pr: '#398 · ops/audit-archive',
    targetDate: '2026-12-06',
    summary: '超过 90 天的审计明细已自动归档，可按租户检索。',
  },
  {
    id: 'DLV-107',
    name: '移动端离线缓存与断点续传',
    group: '客户端',
    groupHue: 'rose',
    owner: '吴越',
    ownerAvatar: '吴',
    ownerHue: 'accent',
    progress: 60,
    stateKey: 'risk',
    stateLabel: '需关注',
    status: 'warning',
    updatedAt: '3 天前',
    updatedRank: 7,
    pr: '#391 · mobile/offline-sync',
    targetDate: '2026-12-08',
    summary: '弱网切换场景存在重复上传边界，正在补充幂等上传令牌校验。',
  },
  {
    id: 'DLV-108',
    name: '企业自定义域名自动证书续签',
    group: '基建',
    groupHue: 'aqua',
    owner: '陆远',
    ownerAvatar: '陆',
    ownerHue: 'accent',
    progress: 100,
    stateKey: 'done',
    stateLabel: '已完成',
    status: 'normal',
    updatedAt: '4 天前',
    updatedRank: 8,
    pr: '#384 · infra/acme-auto',
    targetDate: '2026-11-24',
    summary: '到期前 30 天自动续签，已覆盖全部企业域名。',
  },
]

const INITIAL_API_KEYS: ApiKeyRecord[] = [
  {
    id: 'key-01',
    name: 'prod-edge-gateway',
    prefix: 'yf_live_9a4f••••',
    env: 'Production',
    envHue: 'mint',
    scope: 'read:metrics, write:events',
    calls30d: 482400,
    statusKey: 'active',
    statusLabel: '活跃',
    status: 'normal',
    expiresAt: '2027-06-15',
    owner: '陆远',
    lastUsed: '2 分钟前',
    ipAllowlist: '10.24.0.0/16, 47.100.18.42',
  },
  {
    id: 'key-02',
    name: 'prod-edge-02',
    prefix: 'yf_live_3c8e••••',
    env: 'Production',
    envHue: 'peach',
    scope: 'read:all, write:deploy',
    calls30d: 218900,
    statusKey: 'expiring',
    statusLabel: '14 天后到期',
    status: 'warning',
    expiresAt: '2026-12-12',
    owner: '林一',
    lastUsed: '18 分钟前',
    ipAllowlist: '10.24.0.0/16',
  },
  {
    id: 'key-03',
    name: 'billing-sync-worker',
    prefix: 'yf_live_7d12••••',
    env: 'Production',
    envHue: 'mint',
    scope: 'read:billing, write:invoices',
    calls30d: 58700,
    statusKey: 'active',
    statusLabel: '活跃',
    status: 'normal',
    expiresAt: '2027-03-01',
    owner: '陈晨',
    lastUsed: '1 小时前',
    ipAllowlist: '172.18.4.0/24',
  },
  {
    id: 'key-04',
    name: 'staging-ci-runner',
    prefix: 'yf_test_5f21••••',
    env: 'Staging',
    envHue: 'sky',
    scope: 'read:all, write:preview',
    calls30d: 94120,
    statusKey: 'active',
    statusLabel: '活跃',
    status: 'info',
    expiresAt: '2027-01-20',
    owner: '周舟',
    lastUsed: '35 分钟前',
    ipAllowlist: '不限（CI 动态 IP）',
  },
  {
    id: 'key-05',
    name: 'legacy-webhook-2025',
    prefix: 'yf_live_0b9a••••',
    env: 'Sandbox',
    envHue: 'rose',
    scope: 'write:webhooks',
    calls30d: 0,
    statusKey: 'revoked',
    statusLabel: '已吊销',
    status: 'disabled',
    expiresAt: '已失效',
    owner: '沈清',
    lastUsed: '32 天前',
    ipAllowlist: '已清空',
  },
]

const deliveryColHelper = createGlazeColumnHelper<DeliveryRecord>()
const inboxColHelper = createGlazeColumnHelper<InboxItem>()
const apiKeyColHelper = createGlazeColumnHelper<ApiKeyRecord>()

const RANGE_METRICS: Record<
  TimeRange,
  {
    revenue: string
    delta: string
    points: number[]
    requests: string
    alerts: string
    trendSummary: string
    trendPoints: number[]
    axisLabels: string[]
  }
> = {
  today: {
    revenue: '¥24.8万',
    delta: '+14.2% 较昨日',
    points: [28, 34, 30, 42, 56, 51, 64, 72, 68, 84, 92, 98],
    requests: '1.42',
    alerts: '2',
    trendSummary: '峰值 48.2k req/s',
    trendPoints: [22, 26, 24, 31, 40, 48, 44, 58, 66, 61, 74, 82],
    axisLabels: ['00:00', '06:00', '12:00', '18:00', '现在'],
  },
  '7d': {
    revenue: '¥168.4万',
    delta: '+19.6% 较上周',
    points: [40, 46, 52, 49, 64, 70, 78, 74, 86, 91, 95, 108],
    requests: '9.84',
    alerts: '5',
    trendSummary: '周均 41.6k req/s',
    trendPoints: [34, 42, 39, 54, 62, 58, 71, 76, 69, 82, 88, 94],
    axisLabels: ['周一', '周三', '周五', '周日'],
  },
  '30d': {
    revenue: '¥684.2万',
    delta: '+24.8% 较上月',
    points: [32, 38, 44, 52, 58, 66, 72, 79, 88, 96, 104, 118],
    requests: '41.2',
    alerts: '11',
    trendSummary: '月度峰值 62.0k req/s',
    trendPoints: [28, 36, 44, 48, 56, 60, 68, 74, 80, 86, 92, 98],
    axisLabels: ['第1周', '第2周', '第3周', '第4周'],
  },
}

const PRESENCE_META: Record<UserPresence, { label: string; status: Status }> = {
  online: { label: '在线', status: 'normal' },
  busy: { label: '忙碌', status: 'error' },
  away: { label: '离开', status: 'warning' },
}

// ============================================================================
// Main Demo Page Component
// ============================================================================

export type AdminShellContentWidth = 'full' | 'centered'
export type AdminShellSidebarStyle = Extract<SidebarVariant, 'floating' | 'sidebar'>

export interface AdminShellDemoPageProps {
  /** Default main content width: 'full' full width, 'centered' centered with a 1360px max width (default 'full') */
  defaultContentWidth?: AdminShellContentWidth
  /** Default sidebar appearance: 'floating' floating, 'sidebar' flush with the edge (default 'floating') */
  defaultSidebarVariant?: AdminShellSidebarStyle
}

export function AdminShellDemoPage({
  defaultContentWidth = 'full',
  defaultSidebarVariant = 'floating',
}: AdminShellDemoPageProps = {}) {
  const [sidebarOpen, setSidebarOpen] = React.useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const [sidebarVariant, setSidebarVariant] =
    React.useState<AdminShellSidebarStyle>(defaultSidebarVariant)

  return (
    <SidebarProvider
      className="glaze-accent-sky"
      variant={sidebarVariant}
      open={sidebarOpen}
      onOpenChange={setSidebarOpen}
      openMobile={mobileMenuOpen}
      onOpenMobileChange={setMobileMenuOpen}
    >
      <AdminShellWorkspace
        defaultContentWidth={defaultContentWidth}
        sidebarVariant={sidebarVariant}
        onSidebarVariantChange={setSidebarVariant}
      />
    </SidebarProvider>
  )
}

const PROJECT_HUE_OPTIONS: { value: Hue; label: string }[] = [
  { value: 'sky', label: '天蓝' },
  { value: 'mint', label: '薄荷' },
  { value: 'periwinkle', label: '长春花' },
  { value: 'peach', label: '杏桃' },
  { value: 'lilac', label: '丁香' },
  { value: 'rose', label: '玫瑰' },
  { value: 'aqua', label: '湖水' },
  { value: 'coral', label: '珊瑚' },
]

interface AdminShellWorkspaceProps {
  defaultContentWidth: AdminShellContentWidth
  sidebarVariant: AdminShellSidebarStyle
  onSidebarVariantChange: (next: AdminShellSidebarStyle) => void
}

function AdminShellWorkspace({
  defaultContentWidth,
  sidebarVariant,
  onSidebarVariantChange,
}: AdminShellWorkspaceProps) {
  const toast = useToast()
  const { state: sidebarState, isMobile, setOpenMobile, toggleSidebar } = useSidebar()
  const isCollapsed = !isMobile && sidebarState === 'collapsed'

  // Shell & Sidebar states
  const [workspaceId, setWorkspaceId] = React.useState(WORKSPACES[0].id)
  const [activeRoute, setActiveRoute] = React.useState('overview')
  const [sidebarFilter, setSidebarFilter] = React.useState('')
  const [contentWidth, setContentWidth] =
    React.useState<AdminShellContentWidth>(defaultContentWidth)

  const isFullWidth = contentWidth === 'full'
  const isEdgeSidebar = sidebarVariant === 'sidebar'

  const handleSetFullWidth = React.useCallback(
    (full: boolean) => {
      setContentWidth(full ? 'full' : 'centered')
      toast({
        title: full ? '已切换为全宽布局' : '已切换为居中布局',
        status: 'info',
      })
    },
    [toast],
  )

  const handleSetEdgeSidebar = React.useCallback(
    (edge: boolean) => {
      onSidebarVariantChange(edge ? 'sidebar' : 'floating')
      toast({
        title: edge ? '侧边栏已贴边' : '侧边栏已悬浮',
        status: 'info',
      })
    },
    [onSidebarVariantChange, toast],
  )

  // Collapsible menu tree states (2nd & 3rd levels + collapsible sections)
  const [analyticsOpen, setAnalyticsOpen] = React.useState(true)
  const [platformOpen, setPlatformOpen] = React.useState(true)
  const [accessOpen, setAccessOpen] = React.useState(true)
  const [billingOpen, setBillingOpen] = React.useState(false)
  const [projectsSectionOpen, setProjectsSectionOpen] = React.useState(true)
  const [tagsSectionOpen, setTagsSectionOpen] = React.useState(true)

  // Interactive sidebar & table data
  const [projects, setProjects] = React.useState<ProjectSpace[]>(INITIAL_PROJECTS)
  const [inbox, setInbox] = React.useState<InboxItem[]>(INITIAL_INBOX)
  const [deliveries, setDeliveries] = React.useState<DeliveryRecord[]>(INITIAL_DELIVERIES)
  const [apiKeys, setApiKeys] = React.useState<ApiKeyRecord[]>(INITIAL_API_KEYS)
  const [dndMode, setDndMode] = React.useState(false)
  const [compactDensity, setCompactDensity] = React.useState(false)
  const [showQuotaCard, setShowQuotaCard] = React.useState(true)
  const [presence, setPresence] = React.useState<UserPresence>('online')

  // Topbar states & overlays
  const [timeRange, setTimeRange] = React.useState<TimeRange>('7d')
  const [cmdOpen, setCmdOpen] = React.useState(false)
  const [cmdQuery, setCmdQuery] = React.useState('')
  const [newProjectOpen, setNewProjectOpen] = React.useState(false)
  const [newProjectName, setNewProjectName] = React.useState('')
  const [newProjectHue, setNewProjectHue] = React.useState<Hue>('sky')

  const activeWorkspace = WORKSPACES.find((w) => w.id === workspaceId) ?? WORKSPACES[0]
  const unreadCount = inbox.filter((m) => m.unread).length
  const activeApiKeyCount = apiKeys.filter((k) => k.statusKey !== 'revoked').length
  const filterKeyword = sidebarFilter.trim().toLowerCase()

  // Keyboard shortcut ⌘K / Ctrl+K for Command Palette
  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const navigate = React.useCallback(
    (routeId: string) => {
      setActiveRoute(routeId)
      setOpenMobile(false)
      if (routeId.startsWith('analytics/')) setAnalyticsOpen(true)
      if (routeId.startsWith('platform/')) setPlatformOpen(true)
      if (routeId.startsWith('platform/access/')) setAccessOpen(true)
      if (routeId.startsWith('platform/billing/')) setBillingOpen(true)
    },
    [setOpenMobile],
  )

  const matchesFilter = React.useCallback(
    (...terms: string[]) => {
      if (!filterKeyword) return true
      return terms.some((t) => t.toLowerCase().includes(filterKeyword))
    },
    [filterKeyword],
  )

  const handleTogglePinProject = (id: string) => {
    setProjects((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p
        const nextPinned = !p.pinned
        toast({
          title: nextPinned ? `已置顶「${p.name}」` : `已取消置顶「${p.name}」`,
          status: 'info',
        })
        return { ...p, pinned: nextPinned }
      }),
    )
  }

  const handleArchiveProject = (id: string) => {
    const target = projects.find((p) => p.id === id)
    if (!target) return
    setProjects((prev) => prev.filter((p) => p.id !== id))
    if (activeRoute === `project:${id}`) setActiveRoute('overview')
    toast({ title: `已归档项目「${target.name}」`, status: 'warning' })
  }

  const handleAddProject = (e: React.SubmitEvent) => {
    e.preventDefault()
    const trimmed = newProjectName.trim()
    if (!trimmed) return
    const created: ProjectSpace = {
      id: `proj-${Date.now()}`,
      name: trimmed,
      hue: newProjectHue,
      pinned: false,
      branch: 'main',
      updatedAt: '刚刚',
      openIssues: 0,
    }
    setProjects((prev) => [created, ...prev])
    setNewProjectName('')
    setNewProjectOpen(false)
    navigate(`project:${created.id}`)
    toast({ title: `已创建项目「${created.name}」`, status: 'normal' })
  }

  const handleMarkRead = React.useCallback((id: string) => {
    setInbox((prev) => prev.map((m) => (m.id === id ? { ...m, unread: false } : m)))
  }, [])

  const handleMarkAllRead = React.useCallback(() => {
    setInbox((prev) => prev.map((m) => ({ ...m, unread: false })))
    toast({ title: '已全部标为已读', status: 'normal' })
  }, [toast])

  const handleMarkDeliveriesDone = React.useCallback(
    (ids: string[]) => {
      const idSet = new Set(ids)
      setDeliveries((prev) =>
        prev.map((d) =>
          idSet.has(d.id)
            ? { ...d, progress: 100, stateKey: 'done', stateLabel: '已完成', status: 'normal', updatedAt: '刚刚', updatedRank: 0 }
            : d,
        ),
      )
      toast({ title: `已将 ${ids.length} 项标为完成`, status: 'normal' })
    },
    [toast],
  )

  const handleRotateApiKey = React.useCallback(
    (id: string) => {
      const suffix = Math.random().toString(16).slice(2, 6)
      setApiKeys((prev) =>
        prev.map((k) =>
          k.id === id
            ? {
                ...k,
                prefix: `yf_live_${suffix}••••`,
                statusKey: 'active',
                statusLabel: '活跃',
                status: 'normal',
                expiresAt: '2027-11-28',
                lastUsed: '刚刚',
              }
            : k,
        ),
      )
      toast({ title: '密钥已轮换', description: `新前缀 yf_live_${suffix}••••`, status: 'normal' })
    },
    [toast],
  )

  const handleRevokeApiKeys = React.useCallback(
    (ids: string[]) => {
      const idSet = new Set(ids)
      setApiKeys((prev) =>
        prev.map((k) =>
          idSet.has(k.id)
            ? { ...k, statusKey: 'revoked', statusLabel: '已吊销', status: 'disabled', expiresAt: '已失效' }
            : k,
        ),
      )
      toast({ title: `已吊销 ${ids.length} 个 API 密钥`, status: 'warning' })
    },
    [toast],
  )

  // TanStack Table v9 Column Definitions (memoized for stable row models)
  const deliveryColumns = React.useMemo(
    () =>
      deliveryColHelper.columns([
        deliveryColHelper.accessor('name', {
          header: '交付事项',
          meta: { label: '交付事项' },
          cell: ({ row }) => (
            <div className="flex flex-col gap-0.5">
              <span className="font-medium text-glaze-n900">{row.original.name}</span>
              <span className="font-glaze-mono text-xs text-glaze-n500">
                {row.original.id} · {row.original.pr}
              </span>
            </div>
          ),
        }),
        deliveryColHelper.accessor('group', {
          header: '分组',
          meta: { label: '分组' },
          cell: ({ row }) => (
            <span className="whitespace-nowrap text-sm text-glaze-n700">
              {row.original.group}
            </span>
          ),
        }),
        deliveryColHelper.accessor('owner', {
          header: '负责人',
          meta: { label: '负责人' },
          cell: ({ row }) => (
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <Avatar hue={row.original.ownerHue} size="xs"><AvatarFallback>{row.original.ownerAvatar}</AvatarFallback></Avatar>
              <span className="font-medium text-glaze-n900">{row.original.owner}</span>
            </span>
          ),
        }),
        deliveryColHelper.accessor('progress', {
          header: '进度',
          meta: { label: '进度', headerClassName: 'w-44' },
          cell: ({ getValue }) => {
            const val = getValue()
            return (
              <div className="flex items-center gap-2.5">
                <Progress
                  aria-label="交付进度"
                  value={val}
                  hue={val === 100 ? 'mint' : val < 65 ? 'coral' : 'accent'}
                  size="sm"
                  className="flex-1"
                />
                <span className="w-9 text-end text-xs font-medium text-glaze-n700">
                  {val}%
                </span>
              </div>
            )
          },
        }),
        deliveryColHelper.accessor('stateKey', {
          header: '状态',
          meta: { label: '状态' },
          cell: ({ row }) => (
            <StatusPill status={row.original.status}>{row.original.stateLabel}</StatusPill>
          ),
        }),
        deliveryColHelper.accessor('updatedRank', {
          header: '更新时间',
          meta: { label: '更新时间', align: 'right' },
          cell: ({ row }) => (
            <span className="whitespace-nowrap text-xs text-glaze-n500">
              {row.original.updatedAt}
            </span>
          ),
        }),
        deliveryColHelper.display({
          id: 'actions',
          enableSorting: false,
          enableHiding: false,
          meta: { align: 'right', label: '操作', headerClassName: 'w-14', cellClassName: 'w-14' },
          header: () => <span className="sr-only">操作</span>,
          cell: ({ row }) => (
            <Menu>
              <MenuTrigger
                render={
                  <button
                    type="button"
                    aria-label={`${row.original.name} 更多操作`}
                    className="glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-glaze-n500 transition-colors hover:bg-glaze-n150 hover:text-glaze-n900"
                  >
                    <DotsThreeIcon size={16} weight="bold" />
                  </button>
                }
              />
              <MenuContent align="end">
                <MenuItem
                  disabled={row.original.stateKey === 'done'}
                  onClick={() => handleMarkDeliveriesDone([row.original.id])}
                >
                  <CheckCircleIcon size={14} />
                  标为完成
                </MenuItem>
                <MenuItem onClick={() => toast({ title: `已复制 ${row.original.id}`, status: 'info' })}>
                  <CopyIcon size={14} />
                  复制编号 {row.original.id}
                </MenuItem>
                <MenuSeparator />
                <MenuItem
                  variant="danger"
                  onClick={() => {
                    setDeliveries((prev) => prev.filter((d) => d.id !== row.original.id))
                    toast({ title: `已移除「${row.original.name}」`, status: 'warning' })
                  }}
                >
                  <TrashIcon size={14} />
                  移除
                </MenuItem>
              </MenuContent>
            </Menu>
          ),
        }),
      ]),
    [handleMarkDeliveriesDone, toast],
  )

  const inboxColumns = React.useMemo(
    () =>
      inboxColHelper.columns([
        inboxColHelper.accessor('title', {
          header: '主题',
          meta: { label: '主题' },
          cell: ({ row }) => (
            <div className="flex items-center gap-2.5">
              {row.original.unread ? (
                <StatusDot status="info" size="sm" />
              ) : (
                <span className="h-1.75 w-1.75 shrink-0 rounded-full bg-transparent" />
              )}
              <span
                className={cn(
                  'text-sm',
                  row.original.unread ? 'font-semibold text-glaze-n900' : 'font-medium text-glaze-n700',
                )}
              >
                {row.original.title}
              </span>
            </div>
          ),
        }),
        inboxColHelper.accessor('sender', {
          header: '来源',
          meta: { label: '来源' },
          cell: ({ row }) => (
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <Avatar hue={row.original.senderHue} size="xs"><AvatarFallback>{row.original.senderInitial}</AvatarFallback></Avatar>
              <span>{row.original.sender}</span>
            </span>
          ),
        }),
        inboxColHelper.accessor('tag', {
          header: '分类',
          meta: { label: '分类' },
          cell: ({ row }) => (
            <HueTag hue={row.original.tagHue} size="xs">
              {row.original.tag}
            </HueTag>
          ),
        }),
        inboxColHelper.accessor((row) => (row.unread ? 'unread' : 'read'), {
          id: 'readState',
          header: '状态',
          meta: { label: '状态' },
          cell: ({ row }) => (
            <span
              className={cn(
                'whitespace-nowrap text-xs font-medium',
                row.original.unread ? 'text-glaze-accent-700' : 'text-glaze-n600',
              )}
            >
              {row.original.unread ? '未读' : '已读'}
            </span>
          ),
        }),
        inboxColHelper.accessor('time', {
          header: '时间',
          meta: { label: '时间', align: 'right' },
          cell: (info) => (
            <span className="whitespace-nowrap text-xs text-glaze-n600">{info.getValue()}</span>
          ),
        }),
        inboxColHelper.display({
          id: 'inbox-action',
          enableSorting: false,
          enableHiding: false,
          meta: { align: 'right', label: '操作' },
          header: () => <span className="sr-only">操作</span>,
          cell: ({ row }) =>
            row.original.unread ? (
              <Button
                size="sm"
                variant="soft"
                onClick={(e) => {
                  e.stopPropagation()
                  handleMarkRead(row.original.id)
                }}
              >
                标为已读
              </Button>
            ) : (
              <span className="text-xs font-medium text-glaze-n600">已处理</span>
            ),
        }),
      ]),
    [handleMarkRead],
  )

  const apiKeyColumns = React.useMemo(
    () =>
      apiKeyColHelper.columns([
        apiKeyColHelper.accessor('name', {
          header: '密钥名称',
          meta: { label: '密钥名称' },
          cell: ({ row }) => (
            <div className="flex flex-col gap-0.5">
              <span className="font-medium text-glaze-n900">{row.original.name}</span>
              <code className="font-glaze-mono text-xs text-glaze-n600">{row.original.prefix}</code>
            </div>
          ),
        }),
        apiKeyColHelper.accessor('env', {
          header: '环境',
          meta: { label: '环境' },
          cell: ({ row }) => (
            <span className="whitespace-nowrap text-sm text-glaze-n700">
              {row.original.env}
            </span>
          ),
        }),
        apiKeyColHelper.accessor('scope', {
          header: '权限范围',
          meta: { label: '权限范围' },
          cell: (info) => (
            <code className="rounded-thumb bg-glaze-n25 px-2 py-0.5 font-glaze-mono text-xs text-glaze-n700">
              {info.getValue()}
            </code>
          ),
        }),
        apiKeyColHelper.accessor('calls30d', {
          header: '近 30 日调用',
          meta: { label: '近 30 日调用', numeric: true },
          cell: (info) => (
            <span className="font-medium text-glaze-n900">{info.getValue().toLocaleString()}</span>
          ),
        }),
        apiKeyColHelper.accessor('statusKey', {
          header: '状态',
          meta: { label: '状态' },
          cell: ({ row }) => (
            <StatusPill status={row.original.status}>{row.original.statusLabel}</StatusPill>
          ),
        }),
        apiKeyColHelper.accessor('expiresAt', {
          header: '到期日期',
          meta: { label: '到期日期', align: 'right' },
          cell: (info) => (
            <span className="whitespace-nowrap text-xs text-glaze-n600">{info.getValue()}</span>
          ),
        }),
        apiKeyColHelper.display({
          id: 'key-actions',
          enableSorting: false,
          enableHiding: false,
          meta: { align: 'right', label: '操作', headerClassName: 'w-14', cellClassName: 'w-14' },
          header: () => <span className="sr-only">操作</span>,
          cell: ({ row }) => (
            <Menu>
              <MenuTrigger
                render={
                  <button
                    type="button"
                    aria-label={`${row.original.name} 操作菜单`}
                    className="glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-glaze-n500 transition-colors hover:bg-glaze-n150 hover:text-glaze-n900"
                  >
                    <DotsThreeIcon size={16} weight="bold" />
                  </button>
                }
              />
              <MenuContent align="end">
                <MenuItem
                  disabled={row.original.statusKey === 'revoked'}
                  onClick={() => handleRotateApiKey(row.original.id)}
                >
                  <ArrowsClockwiseIcon size={14} />
                  轮换密钥
                </MenuItem>
                <MenuItem
                  onClick={() => toast({ title: `已复制 ${row.original.prefix}`, status: 'info' })}
                >
                  <CopyIcon size={14} />
                  复制前缀
                </MenuItem>
                <MenuSeparator />
                <MenuItem
                  variant="danger"
                  disabled={row.original.statusKey === 'revoked'}
                  onClick={() => handleRevokeApiKeys([row.original.id])}
                >
                  <TrashIcon size={14} />
                  吊销密钥
                </MenuItem>
              </MenuContent>
            </Menu>
          ),
        }),
      ]),
    [handleRevokeApiKeys, handleRotateApiKey, toast],
  )

  const inboxTable = useDataTable({
    data: inbox,
    columns: React.useMemo(
      () => [createDataTableExpandColumn<InboxItem>(), createDataTableSelectColumn<InboxItem>(), ...inboxColumns],
      [inboxColumns],
    ),
    getRowId: (r) => r.id,
    getRowCanExpand: () => true,
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  })
  const inboxTableSelected = inboxTable.getFilteredSelectedRowModel().rows.map((r) => r.original)

  const apiKeyTable = useDataTable({
    data: apiKeys,
    columns: React.useMemo(
      () => [createDataTableExpandColumn<ApiKeyRecord>(), createDataTableSelectColumn<ApiKeyRecord>(), ...apiKeyColumns],
      [apiKeyColumns],
    ),
    getRowId: (r) => r.id,
    getRowCanExpand: () => true,
    initialState: {
      sorting: [{ id: 'calls30d', desc: true }],
      pagination: { pageIndex: 0, pageSize: 5 },
    },
  })
  const apiKeyTableSelected = apiKeyTable.getFilteredSelectedRowModel().rows.map((r) => r.original)

  const deliveryTableColumns = React.useMemo(
    () => [createDataTableExpandColumn<DeliveryRecord>(), createDataTableSelectColumn<DeliveryRecord>(), ...deliveryColumns],
    [deliveryColumns],
  )
  const deliveryTable = useDataTable({
    data: deliveries,
    columns: deliveryTableColumns,
    getRowId: (r) => r.id,
    getRowCanExpand: () => true,
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  })
  const deliveryTableSelected = deliveryTable.getFilteredSelectedRowModel().rows.map((r) => r.original)

  const [highlightDensity, setHighlightDensity] = React.useState<TableDensity>('comfortable')
  const highlightTable = useDataTable({
    data: deliveries,
    columns: deliveryTableColumns,
    getRowId: (r) => r.id,
    getRowCanExpand: () => true,
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  })
  const highlightTableSelected = highlightTable.getFilteredSelectedRowModel().rows.map((r) => r.original)

  // Derive active breadcrumb & page header metadata
  const currentMeta = React.useMemo(() => {
    if (activeRoute.startsWith('project:')) {
      const pid = activeRoute.replace('project:', '')
      const proj = projects.find((p) => p.id === pid)
      return {
        section: '项目',
        parent: undefined as string | undefined,
        title: proj?.name ?? '项目',
        description: proj
          ? `分支 ${proj.branch} · ${proj.openIssues} 项待处理 · ${proj.updatedAt}更新`
          : undefined,
      }
    }
    if (activeRoute.startsWith('tag:')) {
      const tid = activeRoute.replace('tag:', '')
      const tag = TAG_VIEWS.find((t) => t.id === tid)
      return {
        section: '标签',
        parent: undefined as string | undefined,
        title: `# ${tag?.label ?? '标签'}`,
        description: tag ? `${tag.count} 项` : undefined,
      }
    }
    return ROUTES_META[activeRoute] ?? ROUTES_META.overview
  }, [activeRoute, projects])

  // Command palette grouped entries (filtered natively by cmdk)
  const commandRouteEntries = React.useMemo(
    () =>
      Object.values(ROUTES_META).map((r) => ({
        id: r.id,
        label: r.title,
        group: r.parent ? `${r.section} › ${r.parent}` : r.section,
        action: () => navigate(r.id),
      })),
    [navigate],
  )

  const commandProjectEntries = React.useMemo(
    () =>
      projects.map((p) => ({
        id: `project:${p.id}`,
        label: p.name,
        group: '项目',
        action: () => navigate(`project:${p.id}`),
      })),
    [navigate, projects],
  )

  const commandTagEntries = React.useMemo(
    () =>
      TAG_VIEWS.map((t) => ({
        id: `tag:${t.id}`,
        label: `# ${t.label}`,
        group: '标签',
        action: () => navigate(`tag:${t.id}`),
      })),
    [navigate],
  )

  // Workspace Switcher Menu items
  const workspaceMenuItems = (
    <>
      {WORKSPACES.map((ws) => (
        <MenuItem
          key={ws.id}
          onClick={() => {
            setWorkspaceId(ws.id)
            toast({ title: `已切换至「${ws.name}」`, description: `${ws.plan} · ${ws.members} 名成员`, status: 'info' })
          }}
        >
          {ws.id === workspaceId ? (
            <CheckIcon size={14} weight="bold" className="text-glaze-accent-700" />
          ) : (
            <BuildingsIcon size={14} weight="duotone" />
          )}
          {ws.name} · {ws.plan}
        </MenuItem>
      ))}
      <MenuSeparator />
      <MenuItem onClick={() => toast({ title: '已提交新建工作区申请', status: 'info' })}>
        <PlusIcon size={14} weight="bold" />
        新建工作区
      </MenuItem>
    </>
  )

  // User Profile Footer & Topbar Menu items
  const userMenuItems = (
    <>
      <MenuItem
        onClick={() => {
          setPresence('online')
          toast({ title: '状态已改为「在线」', status: 'normal' })
        }}
      >
        <span className="opacity-75"><StatusDot status="normal" /></span>
        在线
      </MenuItem>
      <MenuItem
        onClick={() => {
          setPresence('busy')
          toast({ title: '状态已改为「忙碌」', status: 'warning' })
        }}
      >
        <span className="opacity-75"><StatusDot status="error" /></span>
        忙碌
      </MenuItem>
      <MenuItem
        onClick={() => {
          setPresence('away')
          toast({ title: '状态已改为「离开」', status: 'info' })
        }}
      >
        <span className="opacity-75"><StatusDot status="warning" /></span>
        离开
      </MenuItem>
      <MenuSeparator />
      <MenuItem onClick={() => navigate('platform/access/roles')}>
        <UserCircleIcon size={15} />
        个人设置
        <MenuShortcut>⌘,</MenuShortcut>
      </MenuItem>
      <MenuSeparator />
      <MenuItem variant="danger" onClick={() => toast({ title: '已退出登录', status: 'info' })}>
        <SignOutIcon size={15} />
        退出登录
      </MenuItem>
    </>
  )

  // Sorted projects: pinned first
  const sortedProjects = React.useMemo(
    () => [...projects].sort((a, b) => Number(b.pinned) - Number(a.pinned)),
    [projects],
  )

  // Composable Glaze Sidebar (powered by @/components/ui/sidebar)
  const wsPalette = HUE_PALETTES[activeWorkspace.hue]

  const showOverview = matchesFilter('总览', 'overview', '首页', '工作台')
  const showLive = matchesFilter('实时监控', 'live', '监控')
  const showInbox = matchesFilter('收件箱', 'inbox', '通知', '未读')
  const showAi = matchesFilter('AI 助手', 'ai', '助手', 'new')
  const showGlobalSearch = matchesFilter('全局检索', 'search', '检索', '工作台')
  const showWorkspaceGroup = showOverview || showLive || showInbox || showAi || showGlobalSearch

  const analyticsChildren = [
    { id: 'analytics/traffic', label: '实时流量', trailing: <span className="text-xs font-medium text-glaze-n600">1.4k/s</span> },
    { id: 'analytics/funnel', label: '转化漏斗' },
    { id: 'analytics/retention', label: '留存分析' },
    { id: 'analytics/custom', label: '自定义报表', trailing: <HueTag hue="accent" size="xs">BETA</HueTag> },
  ].filter((c) => matchesFilter('数据中心', c.label, c.id))

  const accessChildren = [
    { id: 'platform/access/roles', label: '成员与角色' },
    { id: 'platform/access/api-keys', label: 'API 密钥', badge: <CountBadge count={activeApiKeyCount} hue="neutral" /> },
    { id: 'platform/access/sso', label: 'SSO 单点登录' },
  ].filter((c) => matchesFilter('平台管理', '访问控制', c.label, c.id))

  const billingChildren = [
    { id: 'platform/billing/usage', label: '用量明细' },
    { id: 'platform/billing/invoices', label: '发票与抬头' },
  ].filter((c) => matchesFilter('平台管理', '计费与账单', c.label, c.id))

  const showAudit = matchesFilter('平台管理', '审计日志', 'audit')
  const showIntegrations = matchesFilter('平台管理', '应用集成', 'integrations', 'webhook')
  const showPlatform =
    accessChildren.length > 0 || billingChildren.length > 0 || showAudit || showIntegrations

  const filteredProjects = sortedProjects.filter((p) => matchesFilter('项目', p.name, p.branch))
  const filteredTags = TAG_VIEWS.filter((t) => matchesFilter('标签', t.label))
  const showDnd = matchesFilter('免打扰', '偏好', '开关')
  const showCompact = matchesFilter('紧凑密度', '偏好')
  const showFullWidth = matchesFilter('全宽布局', '宽度', '居中', '偏好')
  const showEdgeSidebar = matchesFilter('贴边侧栏', '悬浮', '侧边栏', '布局', '偏好')
  const showCmdItem = matchesFilter('命令面板', '搜索', 'command')
  const showDocs = matchesFilter('开发者文档', 'api', 'docs', '外链')
  const showVault = matchesFilter('合规存档', '锁定', 'pro', '禁用')
  const showUtilityGroup =
    showDnd ||
    showCompact ||
    showFullWidth ||
    showEdgeSidebar ||
    showCmdItem ||
    showDocs ||
    showVault

  const hasAnyResult =
    showWorkspaceGroup ||
    analyticsChildren.length > 0 ||
    showPlatform ||
    filteredProjects.length > 0 ||
    filteredTags.length > 0 ||
    showUtilityGroup

  const sidebarElement = (
    <Sidebar collapsible="icon">
      {/* 1. Workspace Switcher + 2. Quick Menu Filter */}
      <SidebarHeader>
        <Menu>
          <MenuTrigger
            render={
              <button
                type="button"
                className={cn(
                  'flex w-full cursor-pointer items-center rounded-control transition-colors duration-150 outline-none',
                  'focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                  isCollapsed
                    ? 'mx-auto h-10 w-10 justify-center p-0 hover:bg-glaze-n25'
                    : 'gap-2.5 bg-glaze-n25 px-2.5 py-2 hover:bg-glaze-n150 data-popup-open:bg-glaze-n150',
                )}
              >
                <span className="sr-only">切换工作区</span>
                <span
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-item font-glaze-display text-sm font-semibold"
                  style={{ backgroundColor: wsPalette[100], color: wsPalette[700] }}
                >
                  {activeWorkspace.code}
                </span>
                {!isCollapsed && (
                  <>
                    <span className="flex min-w-0 flex-1 flex-col text-start">
                      <span className="truncate font-glaze-display text-sm font-semibold text-glaze-n900">
                        {activeWorkspace.name}
                      </span>
                      <span className="truncate text-xs font-medium text-glaze-n600">
                        {activeWorkspace.plan}
                      </span>
                    </span>
                    <CaretUpDownIcon size={15} weight="bold" className="shrink-0 text-glaze-n500" />
                  </>
                )}
              </button>
            }
          />
          <MenuContent align="start" side={isCollapsed ? 'right' : 'bottom'}>
            {workspaceMenuItems}
          </MenuContent>
        </Menu>

        {!isCollapsed && (
          <InputGroup size="sm" surface="soft">
            <InputGroupAddon>
              <MagnifyingGlassIcon size={14} weight="bold" />
            </InputGroupAddon>
            <InputGroupInput
              value={sidebarFilter}
              onChange={(e) => setSidebarFilter(e.target.value)}
              placeholder="筛选菜单"
            />
            <InputGroupAddon align="inline-end">
              {sidebarFilter ? (
                <InputGroupButton
                  onClick={() => setSidebarFilter('')}
                  aria-label="清空筛选"
                  className="h-5 min-w-5"
                >
                  <XIcon size={14} weight="bold" />
                </InputGroupButton>
              ) : (
                <span className="rounded-thumb bg-glaze-n0 px-1.5 py-0.5 font-glaze-mono text-xs font-medium text-glaze-n500">
                  /
                </span>
              )}
            </InputGroupAddon>
          </InputGroup>
        )}
      </SidebarHeader>

      {/* Scrollable Navigation Regions */}
      <SidebarContent>
        {!hasAnyResult && (
          <div className="mx-2 my-6 rounded-inner bg-glaze-n25 p-4 text-center">
            <p className="m-0 text-sm font-medium text-glaze-n700">没有匹配的菜单</p>
            <button
              type="button"
              onClick={() => setSidebarFilter('')}
              className="mt-2 cursor-pointer text-xs font-medium text-glaze-accent-700 hover:underline"
            >
              清空筛选
            </button>
          </div>
        )}

        {/* Section 1: Workspace Core */}
        {showWorkspaceGroup && (
          <SidebarGroup>
            <SidebarGroupLabel>工作台</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {showOverview && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={activeRoute === 'overview'}
                      tooltip="总览"
                      onClick={() => navigate('overview')}
                    >
                      <HouseIcon size={17} weight={activeRoute === 'overview' ? 'fill' : 'duotone'} />
                      <span>总览</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
                {showLive && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={activeRoute === 'live-monitor'}
                      tooltip="实时监控"
                      onClick={() => navigate('live-monitor')}
                    >
                      <BroadcastIcon size={17} weight={activeRoute === 'live-monitor' ? 'fill' : 'duotone'} />
                      <span>实时监控</span>
                      <span className="ms-auto flex shrink-0 items-center gap-1.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-glaze-mint-100 px-2 py-0.5 text-xs font-medium text-glaze-mint-700">
                          <StatusDot status="normal" mode="ripple" className="size-1.5" />
                          LIVE
                        </span>
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
                {showInbox && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={activeRoute === 'inbox'}
                      tooltip="收件箱"
                      onClick={() => navigate('inbox')}
                    >
                      <TrayIcon size={17} weight={activeRoute === 'inbox' ? 'fill' : 'duotone'} />
                      <span>收件箱</span>
                      <span className="ms-auto flex shrink-0 items-center gap-1.5">
                        {unreadCount > 0 ? (
                          <CountBadge count={unreadCount} hue="coral" />
                        ) : (
                          <CheckCircleIcon size={14} weight="fill" className="text-glaze-mint-500" />
                        )}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
                {showAi && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={activeRoute === 'ai-assistant'}
                      tooltip="AI 助手"
                      onClick={() => navigate('ai-assistant')}
                    >
                      <SparkleIcon size={17} weight={activeRoute === 'ai-assistant' ? 'fill' : 'duotone'} />
                      <span>AI 助手</span>
                      <span className="ms-auto flex shrink-0 items-center gap-1.5"><HueTag hue="accent" size="xs">NEW</HueTag></span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
                {showGlobalSearch && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={activeRoute === 'global-search'}
                      tooltip="全局检索"
                      onClick={() => navigate('global-search')}
                    >
                      <MagnifyingGlassIcon size={17} weight={activeRoute === 'global-search' ? 'fill' : 'duotone'} />
                      <span>全局检索</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Section 2: 2-Level & 3-Level Collapsible Tree Menus */}
        {(analyticsChildren.length > 0 || showPlatform) && (
          <SidebarGroup>
            <SidebarGroupLabel>业务与管理</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {analyticsChildren.length > 0 && (
                  <SidebarMenuItem>
                    <SidebarMenuCollapsible
                      open={Boolean(filterKeyword) || analyticsOpen}
                      onOpenChange={setAnalyticsOpen}
                    >
                      <SidebarMenuCollapsibleTrigger active={activeRoute.startsWith('analytics/')}>
                        <ChartLineUpIcon size={17} weight={activeRoute.startsWith('analytics/') ? 'fill' : 'duotone'} />
                        <span>数据中心</span>
                      </SidebarMenuCollapsibleTrigger>
                      <SidebarMenuCollapsibleContent>
                        <SidebarMenuSub>
                          {analyticsChildren.map((child) => (
                            <SidebarMenuSubItem key={child.id}>
                              <SidebarMenuSubButton
                                active={activeRoute === child.id}
                                onClick={() => navigate(child.id)}
                              >
                                <span>{child.label}</span>
                                {child.trailing && (
                                  <span className="ms-auto flex shrink-0 items-center gap-1.5">{child.trailing}</span>
                                )}
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </SidebarMenuCollapsibleContent>
                    </SidebarMenuCollapsible>
                  </SidebarMenuItem>
                )}

                {showPlatform && (
                  <SidebarMenuItem>
                    <SidebarMenuCollapsible
                      open={Boolean(filterKeyword) || platformOpen}
                      onOpenChange={setPlatformOpen}
                    >
                      <SidebarMenuCollapsibleTrigger active={activeRoute.startsWith('platform/')}>
                        <ShieldCheckIcon size={17} weight={activeRoute.startsWith('platform/') ? 'fill' : 'duotone'} />
                        <span>平台管理</span>
                      </SidebarMenuCollapsibleTrigger>
                      <SidebarMenuCollapsibleContent>
                        <SidebarMenuSub>
                          {accessChildren.length > 0 && (
                            <SidebarMenuSubItem>
                              <SidebarMenuCollapsible
                                open={Boolean(filterKeyword) || accessOpen}
                                onOpenChange={setAccessOpen}
                              >
                                <SidebarMenuCollapsibleTrigger
                                  size="sm"
                                  active={activeRoute.startsWith('platform/access/')}
                                >
                                  <UsersThreeIcon size={15} weight="duotone" />
                                  <span>访问控制</span>
                                </SidebarMenuCollapsibleTrigger>
                                <SidebarMenuCollapsibleContent>
                                  <SidebarMenuSub>
                                    {accessChildren.map((c) => (
                                      <SidebarMenuSubItem key={c.id}>
                                        <SidebarMenuSubButton
                                          size="sm"
                                          active={activeRoute === c.id}
                                          onClick={() => navigate(c.id)}
                                        >
                                          <span>{c.label}</span>
                                          {c.badge && (
                                            <span className="ms-auto flex shrink-0 items-center gap-1.5">{c.badge}</span>
                                          )}
                                        </SidebarMenuSubButton>
                                      </SidebarMenuSubItem>
                                    ))}
                                  </SidebarMenuSub>
                                </SidebarMenuCollapsibleContent>
                              </SidebarMenuCollapsible>
                            </SidebarMenuSubItem>
                          )}

                          {billingChildren.length > 0 && (
                            <SidebarMenuSubItem>
                              <SidebarMenuCollapsible
                                open={Boolean(filterKeyword) || billingOpen}
                                onOpenChange={setBillingOpen}
                              >
                                <SidebarMenuCollapsibleTrigger
                                  size="sm"
                                  active={activeRoute.startsWith('platform/billing/')}
                                >
                                  <CreditCardIcon size={15} weight="duotone" />
                                  <span>计费与账单</span>
                                </SidebarMenuCollapsibleTrigger>
                                <SidebarMenuCollapsibleContent>
                                  <SidebarMenuSub>
                                    {billingChildren.map((c) => (
                                      <SidebarMenuSubItem key={c.id}>
                                        <SidebarMenuSubButton
                                          size="sm"
                                          active={activeRoute === c.id}
                                          onClick={() => navigate(c.id)}
                                        >
                                          <span>{c.label}</span>
                                        </SidebarMenuSubButton>
                                      </SidebarMenuSubItem>
                                    ))}
                                  </SidebarMenuSub>
                                </SidebarMenuCollapsibleContent>
                              </SidebarMenuCollapsible>
                            </SidebarMenuSubItem>
                          )}

                          {showAudit && (
                            <SidebarMenuSubItem>
                              <SidebarMenuSubButton
                                active={activeRoute === 'platform/audit'}
                                onClick={() => navigate('platform/audit')}
                              >
                                <FileTextIcon size={15} weight="duotone" />
                                <span>审计日志</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          )}

                          {showIntegrations && (
                            <SidebarMenuSubItem>
                              <SidebarMenuSubButton
                                active={activeRoute === 'platform/integrations'}
                                onClick={() => navigate('platform/integrations')}
                              >
                                <PlugsIcon size={15} weight="duotone" />
                                <span>应用集成</span>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          )}
                        </SidebarMenuSub>
                      </SidebarMenuCollapsibleContent>
                    </SidebarMenuCollapsible>
                  </SidebarMenuItem>
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}

        {/* Section 3: Collapsible Group + Inline '+' Action + Hover '···' & Right-Click ContextMenu */}
        {filteredProjects.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel
              render={<button type="button" onClick={() => setProjectsSectionOpen((o) => !o)} />}
            >
              <CaretRightIcon
                size={14}
                weight="bold"
                className={cn(
                  'transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  filterKeyword || projectsSectionOpen ? 'rotate-90' : 'rtl:-scale-x-100',
                )}
              />
              项目
            </SidebarGroupLabel>
            <Tooltip>
              <TooltipTrigger
                render={
                  <SidebarGroupAction aria-label="新建项目" onClick={() => setNewProjectOpen(true)} />
                }
              >
                <PlusIcon size={14} weight="bold" />
              </TooltipTrigger>
              <TooltipContent>新建项目</TooltipContent>
            </Tooltip>

            {(isCollapsed || Boolean(filterKeyword) || projectsSectionOpen) && (
              <SidebarGroupContent>
                <SidebarMenu>
                  {filteredProjects.map((proj) => {
                    const isActive = activeRoute === `project:${proj.id}`
                    const swatch = HUE_PALETTES[proj.hue][500]
                    const projMenuItems = (
                      <>
                        <MenuItem onClick={() => handleTogglePinProject(proj.id)}>
                          <PushPinIcon size={14} weight={proj.pinned ? 'fill' : 'regular'} />
                          {proj.pinned ? '取消置顶' : '置顶'}
                        </MenuItem>
                        <MenuItem
                          onClick={() =>
                            toast({
                              title: '已复制链接',
                              description: `https://yunfan.cloud/projects/${proj.id}`,
                              status: 'normal',
                            })
                          }
                        >
                          <LinkIcon size={14} />
                          复制链接
                        </MenuItem>
                        <MenuSeparator />
                        <MenuItem variant="danger" onClick={() => handleArchiveProject(proj.id)}>
                          <TrashIcon size={14} />
                          归档
                        </MenuItem>
                      </>
                    )

                    if (isCollapsed) {
                      return (
                        <SidebarMenuItem key={proj.id}>
                          <SidebarMenuButton
                            active={isActive}
                            tooltip={`${proj.name}${proj.pinned ? '（已置顶）' : ''}`}
                            onClick={() => navigate(`project:${proj.id}`)}
                          >
                            <span
                              className="h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: swatch }}
                            />
                            <span>{proj.name}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      )
                    }

                    return (
                      <SidebarMenuItem key={proj.id}>
                        <ContextMenu>
                          <ContextMenuTrigger>
                            <div
                              className={cn(
                                'relative flex h-9 w-full items-center gap-2 rounded-control pe-1.5 ps-3 text-sm font-medium transition-colors duration-150',
                                isActive
                                  ? 'bg-glaze-accent-50 text-glaze-accent-900'
                                  : 'text-glaze-n700 hover:bg-glaze-n25 hover:text-glaze-n900',
                              )}
                            >
                              <button
                                type="button"
                                onClick={() => navigate(`project:${proj.id}`)}
                                className="flex min-w-0 flex-1 cursor-pointer items-center gap-2.5 text-start outline-none"
                              >
                                <span
                                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                                  style={{ backgroundColor: swatch }}
                                />
                                <span className="truncate">{proj.name}</span>
                              </button>

                              {proj.pinned && (
                                <PushPinIcon
                                  size={14}
                                  weight="fill"
                                  className="shrink-0 text-glaze-accent-500 transition-opacity group-hover/menu-item:hidden"
                                />
                              )}

                              <Menu>
                                <MenuTrigger
                                  render={
                                    <SidebarMenuAction
                                      showOnHover
                                      aria-label={`${proj.name} 更多操作`}
                                    >
                                      <DotsThreeIcon size={16} weight="bold" />
                                    </SidebarMenuAction>
                                  }
                                />
                                <MenuContent side="right" align="start">
                                  {projMenuItems}
                                </MenuContent>
                              </Menu>
                            </div>
                          </ContextMenuTrigger>
                          <ContextMenuContent>
                            <ContextMenuCheckboxItem
                              checked={proj.pinned}
                              onCheckedChange={() => handleTogglePinProject(proj.id)}
                            >
                              置顶
                            </ContextMenuCheckboxItem>
                            <ContextMenuSeparator />
                            <ContextMenuItem onClick={() => navigate(`project:${proj.id}`)}>
                              <FolderSimpleIcon size={14} />
                              打开
                            </ContextMenuItem>
                            <ContextMenuItem
                              onClick={() => toast({ title: `已复制 ${proj.id}`, status: 'info' })}
                            >
                              <CopyIcon size={14} />
                              复制 ID
                            </ContextMenuItem>
                            <ContextMenuSeparator />
                            <ContextMenuItem variant="danger" onClick={() => handleArchiveProject(proj.id)}>
                              <TrashIcon size={14} />
                              归档
                            </ContextMenuItem>
                          </ContextMenuContent>
                        </ContextMenu>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            )}
          </SidebarGroup>
        )}

        {/* Section 4: Color-Coded Tag Filter Views */}
        {filteredTags.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel
              render={<button type="button" onClick={() => setTagsSectionOpen((o) => !o)} />}
            >
              <CaretRightIcon
                size={14}
                weight="bold"
                className={cn(
                  'transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  filterKeyword || tagsSectionOpen ? 'rotate-90' : 'rtl:-scale-x-100',
                )}
              />
              标签
            </SidebarGroupLabel>
            {(isCollapsed || Boolean(filterKeyword) || tagsSectionOpen) && (
              <SidebarGroupContent>
                <SidebarMenu>
                  {filteredTags.map((tag) => {
                    const isActive = activeRoute === `tag:${tag.id}`
                    const palette = HUE_PALETTES[tag.hue]
                    return (
                      <SidebarMenuItem key={tag.id}>
                        <SidebarMenuButton
                          active={isActive}
                          tooltip={tag.label}
                          onClick={() => navigate(`tag:${tag.id}`)}
                        >
                          <TagIcon size={15} weight="fill" style={{ color: palette[500] }} />
                          <span>{tag.label}</span>
                          <SidebarMenuBadge>{tag.count}</SidebarMenuBadge>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            )}
          </SidebarGroup>
        )}

        {/* Section 5: Inline Switch Toggles, Shortcut Item, External Link, Disabled Locked Item */}
        {showUtilityGroup && (
          <SidebarGroup>
            <SidebarGroupLabel>偏好与工具</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {showDnd && !isCollapsed && (
                  <SidebarMenuItem>
                    <div className="flex h-9.5 items-center justify-between gap-2 rounded-control px-3 text-sm font-medium text-glaze-n700 hover:bg-glaze-n25">
                      <span className="flex min-w-0 items-center gap-2.5">
                        <BellSlashIcon
                          size={17}
                          weight={dndMode ? 'fill' : 'duotone'}
                          className={dndMode ? 'text-glaze-accent-700' : 'text-glaze-n600'}
                        />
                        <span className="truncate">免打扰</span>
                      </span>
                      <Switch
                        aria-label="免打扰"
                        size="sm"
                        hue="accent"
                        checked={dndMode}
                        onCheckedChange={(checked) => {
                          setDndMode(checked)
                          toast({
                            title: checked ? '已开启免打扰' : '已关闭免打扰',
                            status: 'info',
                          })
                        }}
                      />
                    </div>
                  </SidebarMenuItem>
                )}
                {showDnd && isCollapsed && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={dndMode}
                      tooltip={dndMode ? '免打扰：已开启' : '免打扰：已关闭'}
                      onClick={() => setDndMode((v) => !v)}
                    >
                      <BellSlashIcon size={17} weight={dndMode ? 'fill' : 'duotone'} />
                      <span>{dndMode ? '免打扰：已开启' : '免打扰：已关闭'}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}

                {showCompact && !isCollapsed && (
                  <SidebarMenuItem>
                    <div className="flex h-9.5 items-center justify-between gap-2 rounded-control px-3 text-sm font-medium text-glaze-n700 hover:bg-glaze-n25">
                      <span className="flex min-w-0 items-center gap-2.5">
                        <SlidersHorizontalIcon
                          size={17}
                          weight={compactDensity ? 'fill' : 'duotone'}
                          className={compactDensity ? 'text-glaze-accent-700' : 'text-glaze-n600'}
                        />
                        <span className="truncate">紧凑密度</span>
                      </span>
                      <Switch
                        aria-label="紧凑密度"
                        size="sm"
                        hue="accent"
                        checked={compactDensity}
                        onCheckedChange={(checked) => {
                          setCompactDensity(checked)
                          toast({
                            title: checked ? '已切换为紧凑密度' : '已切换为标准密度',
                            status: 'info',
                          })
                        }}
                      />
                    </div>
                  </SidebarMenuItem>
                )}

                {showFullWidth && !isCollapsed && (
                  <SidebarMenuItem>
                    <div className="flex h-9.5 items-center justify-between gap-2 rounded-control px-3 text-sm font-medium text-glaze-n700 hover:bg-glaze-n25">
                      <span className="flex min-w-0 items-center gap-2.5">
                        <ArrowsOutLineHorizontalIcon
                          size={17}
                          weight={isFullWidth ? 'fill' : 'duotone'}
                          className={isFullWidth ? 'text-glaze-accent-700' : 'text-glaze-n600'}
                        />
                        <span className="truncate">全宽布局</span>
                      </span>
                      <Switch
                        aria-label="全宽布局"
                        size="sm"
                        hue="accent"
                        checked={isFullWidth}
                        onCheckedChange={handleSetFullWidth}
                      />
                    </div>
                  </SidebarMenuItem>
                )}
                {showFullWidth && isCollapsed && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={isFullWidth}
                      tooltip={isFullWidth ? '布局：全宽' : '布局：居中'}
                      onClick={() => handleSetFullWidth(!isFullWidth)}
                    >
                      {isFullWidth ? (
                        <ArrowsInLineHorizontalIcon size={17} weight="fill" />
                      ) : (
                        <ArrowsOutLineHorizontalIcon size={17} weight="duotone" />
                      )}
                      <span>{isFullWidth ? '布局：全宽' : '布局：居中'}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}

                {showEdgeSidebar && !isCollapsed && (
                  <SidebarMenuItem>
                    <div className="flex h-9.5 items-center justify-between gap-2 rounded-control px-3 text-sm font-medium text-glaze-n700 hover:bg-glaze-n25">
                      <span className="flex min-w-0 items-center gap-2.5">
                        <LayoutIcon
                          size={17}
                          weight={isEdgeSidebar ? 'fill' : 'duotone'}
                          className={isEdgeSidebar ? 'text-glaze-accent-700' : 'text-glaze-n600'}
                        />
                        <span className="truncate">贴边侧栏</span>
                      </span>
                      <Switch
                        aria-label="贴边侧栏"
                        size="sm"
                        hue="accent"
                        checked={isEdgeSidebar}
                        onCheckedChange={handleSetEdgeSidebar}
                      />
                    </div>
                  </SidebarMenuItem>
                )}
                {showEdgeSidebar && isCollapsed && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={isEdgeSidebar}
                      tooltip={isEdgeSidebar ? '侧栏：贴边' : '侧栏：悬浮'}
                      onClick={() => handleSetEdgeSidebar(!isEdgeSidebar)}
                    >
                      <LayoutIcon size={17} weight={isEdgeSidebar ? 'fill' : 'duotone'} />
                      <span>{isEdgeSidebar ? '侧栏：贴边' : '侧栏：悬浮'}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}

                {showCmdItem && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      onClick={() => setCmdOpen(true)}
                      tooltip="命令面板"
                    >
                      <CommandIcon size={17} weight="duotone" />
                      <span>命令面板</span>
                      <span className="ms-auto flex shrink-0 items-center gap-1.5">
                        <span className="rounded-thumb bg-glaze-n50 px-2 py-0.5 font-glaze-mono text-xs font-medium text-glaze-n600">
                          ⌘K
                        </span>
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}

                {showDocs && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      tooltip="开发者文档"
                      render={<a href="/docs/components" target="_blank" rel="noopener noreferrer" />}
                    >
                      <TerminalIcon size={17} weight="duotone" />
                      <span>开发者文档</span>
                      <span className="ms-auto flex shrink-0 items-center gap-1.5"><ArrowUpRightIcon size={14} weight="bold" className="text-glaze-n500" /></span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}

                {showVault && (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      disabled
                      tooltip="仅企业版可用"
                    >
                      <LockSimpleIcon size={17} weight="duotone" />
                      <span>合规存档</span>
                      <span className="ms-auto flex shrink-0 items-center gap-1.5">
                        <HueTag hue="accent" size="sm">
                          <CrownIcon size={14} weight="fill" />
                          PRO
                        </HueTag>
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      {/* Bottom Area: Embedded Quota Progress Widget + User Account Menu */}
      <SidebarFooter>
        {!isCollapsed && showQuotaCard && (
          <div className="mb-1 rounded-inner bg-glaze-accent-50 p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-col">
                <span className="text-xs font-medium text-glaze-accent-900">API 调用配额</span>
                <span className="text-xs text-glaze-accent-700">本月已用 760k / 1M</span>
              </div>
              <button
                type="button"
                onClick={() => setShowQuotaCard(false)}
                aria-label="关闭配额提示"
                className="glaze-hit-area [--glaze-hit-size:32px] inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-glaze-accent-700 hover:bg-glaze-accent-100"
              >
                <XIcon size={14} weight="bold" />
              </button>
            </div>
            <Progress
              aria-label="API 调用配额"
              value={76}
              hue="accent"
              size="sm"
              className="mt-2.5 *:data-[slot=progress-track]:bg-glaze-accent-900/12"
            />
            <div className="mt-2.5 flex items-center justify-between">
              <span className="text-xs font-medium text-glaze-accent-900">76%</span>
              <button
                type="button"
                onClick={() => navigate('platform/billing/usage')}
                className="cursor-pointer rounded-full bg-glaze-n0 px-2.5 py-1 text-xs font-medium text-glaze-accent-900 transition-colors hover:bg-glaze-accent-100"
              >
                升级配额
              </button>
            </div>
          </div>
        )}

        <Menu>
          <MenuTrigger
            render={
              <button
                type="button"
                className={cn(
                  'flex w-full cursor-pointer items-center rounded-control transition-colors duration-150 outline-none',
                  'focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                  isCollapsed
                    ? 'mx-auto h-10 w-10 justify-center p-0 hover:bg-glaze-n25'
                    : 'gap-2.5 px-2 py-1.5 hover:bg-glaze-n25 data-popup-open:bg-glaze-n50',
                )}
              >
                <span className="sr-only">账号与状态菜单</span>
                <span className="relative shrink-0">
                  <Avatar hue="accent" size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
                  <span className="absolute -right-0.5 -bottom-0.5 flex rounded-full bg-glaze-n0 p-0.5">
                    <StatusDot status={PRESENCE_META[presence].status} size="sm" />
                  </span>
                </span>
                {!isCollapsed && (
                  <>
                    <span className="flex min-w-0 flex-1 flex-col text-start">
                      <span className="truncate text-sm font-semibold text-glaze-n900">林一</span>
                      <span className="truncate text-xs text-glaze-n600">
                        {PRESENCE_META[presence].label} · 管理员
                      </span>
                    </span>
                    <GearSixIcon size={16} weight="duotone" className="shrink-0 text-glaze-n500" />
                  </>
                )}
              </button>
            }
          />
          <MenuContent side="right" align="end">
            {userMenuItems}
          </MenuContent>
        </Menu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )

  // Main View Content Switcher (reacts to activeRoute & timeRange)
  const rangeData = RANGE_METRICS[timeRange]

  const renderMainContent = () => {
    // 1. Inbox View (Live-linked to Sidebar Counter Badge + NotificationsInboxBlock)
    if (activeRoute === 'inbox') {
      return (
        <div className="flex flex-col gap-6">
          <NotificationsInboxBlock
            defaultMuted={dndMode}
            onMutedChange={setDndMode}
            onReadAll={handleMarkAllRead}
          />
          <Grid>
            <AlertBannerCard
              tone={unreadCount > 0 ? 'accent' : 'mint'}
              title={
                unreadCount > 0 ? `${unreadCount} 条未读消息` : '消息已全部处理'
              }
              description={`共 ${inbox.length} 条消息`}
              actionLabel={unreadCount > 0 ? '全部已读' : '恢复未读'}
              onAction={() => {
                if (unreadCount > 0) {
                  handleMarkAllRead()
                } else {
                  setInbox(INITIAL_INBOX)
                  toast({ title: '已恢复 4 条未读', status: 'info' })
                }
              }}
            />
            <StatusCard
              tone="white"
              label="告警推送"
              statusText="正常"
              description={dndMode ? '免打扰中' : '飞书 / Webhook'}
            />
            <MetricCard
              tone="white"
              label="平均响应"
              value="4.2"
              unit="分钟"
            />
            <Tile size="f" className="justify-start gap-4 sm:px-7">
              <DataTableHeader>
                <DataTableTitle>通知记录</DataTableTitle>
              </DataTableHeader>
              <DataTableToolbar>
                <DataTableSearch table={inboxTable} placeholder="搜索主题、发送人或分类…" />
                <DataTableFacetFilter
                  table={inboxTable}
                  columnId="readState"
                  aria-label="收件箱筛选"
                  options={[
                    { value: 'unread', label: '未读', badge: unreadCount },
                    { value: 'read', label: '已读' },
                  ]}
                />
                <DataTableResetFilters table={inboxTable} />
                <div className="ms-auto flex items-center gap-2">
                  <DataTableColumnToggle table={inboxTable} />
                </div>
              </DataTableToolbar>
              <div className="relative">
                <DataTable
                  table={inboxTable}
                  density={compactDensity ? 'compact' : 'comfortable'}
                  onRowClick={(item) => {
                    if (item.unread) handleMarkRead(item.id)
                  }}
                  renderSubComponent={(row) => (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="m-0 text-sm text-glaze-n700">
                        <strong className="font-medium text-glaze-n900">消息详情：</strong>
                        {row.original.preview}
                      </p>
                      {row.original.unread && (
                        <Button
                          size="sm"
                          variant="soft"
                          onClick={() => handleMarkRead(row.original.id)}
                        >
                          标为已读
                        </Button>
                      )}
                    </div>
                  )}
                />
                <ActionBar position="floating" scope="container" open={inboxTableSelected.length > 0}>
                  <ActionBarCount count={inboxTableSelected.length}>
                    已选 {inboxTableSelected.length} 条
                  </ActionBarCount>
                  <ActionBarActions>
                    <Button
                      size="sm"
                      variant="dark-surface"
                      onClick={() => {
                        const idSet = new Set(inboxTableSelected.map((r) => r.id))
                        setInbox((prev) =>
                          prev.map((m) => (idSet.has(m.id) ? { ...m, unread: false } : m)),
                        )
                        inboxTable.setRowSelection({})
                        toast({ title: `已将 ${inboxTableSelected.length} 条标为已读`, status: 'normal' })
                      }}
                    >
                      标为已读
                    </Button>
                    <ActionBarDismiss onClick={() => inboxTable.setRowSelection({})}>取消选择</ActionBarDismiss>
                  </ActionBarActions>
                </ActionBar>
              </div>
              <DataTablePagination table={inboxTable} />
            </Tile>
          </Grid>
        </div>
      )
    }

    // 1b. Global Command Search View
    if (activeRoute === 'global-search') {
      return (
        <DashboardCommandSearchBlock
          onSelectResult={(item) => {
            if (item.path.includes('billing')) {
              navigate('platform/billing/usage')
            } else if (item.path.includes('overview')) {
              navigate('overview')
            } else {
              toast({ title: `已打开「${item.title}」`, description: item.path, status: 'info' })
            }
          }}
        />
      )
    }

    // 2. Analytics Submenu Views (2nd Level)
    if (activeRoute.startsWith('analytics/')) {
      if (activeRoute === 'analytics/retention' || activeRoute === 'analytics/funnel') {
        return (
          <AnalyticsGrowthBlock
            key={activeRoute}
            defaultRange={activeRoute === 'analytics/retention' ? '90d' : '30d'}
          />
        )
      }

      return (
        <Grid>
          <KpiStripCard
            tone="white"
            metrics={[
              { label: '活跃会话数', value: '84,920', delta: '+16.4%', status: 'normal', sub: '较上期 +1.2 万' },
              { label: '核心转化率', value: '12.8%', delta: '+1.9%', status: 'normal', sub: '试用 → 付费转化' },
              { label: '次月留存 NRR', value: '124.2%', delta: '+3.1%', status: 'info', sub: '企业版增购拉动' },
              { label: '平均停留时长', value: '9m 42s', delta: '+48s', status: 'normal', sub: '较上期 +48 秒' },
            ]}
          />
          <InteractiveAnalyticsCard
            tone="white"
            title={currentMeta.title}
            summaries={[
              { label: '总量', value: rangeData.revenue, delta: rangeData.delta, status: 'normal' },
              { label: '峰值吞吐', value: '48.2k/s', delta: '+8.4%', status: 'info' },
              { label: '异常波动', value: '0 次', delta: '稳定', status: 'normal' },
            ]}
            xKey="period"
            referenceLine={{ y: 120, label: '目标' }}
            data={[
              { period: '周一', primary: 96, secondary: 42 },
              { period: '周二', primary: 112, secondary: 51 },
              { period: '周三', primary: 108, secondary: 56 },
              { period: '周四', primary: 132, secondary: 64 },
              { period: '周五', primary: 148, secondary: 72 },
              { period: '周六', primary: 139, secondary: 68 },
              { period: '周日', primary: 162, secondary: 81 },
            ]}
            series={[
              { dataKey: 'primary', label: '核心指标', unit: 'k' },
              { dataKey: 'secondary', label: '增购贡献', unit: 'k' },
            ]}
          />
          <FunnelCard
            tone="accent"
            title="转化漏斗"
            steps={[
              { label: '官网自然访问', count: '48,200', pct: 100 },
              { label: '注册试用', count: '6,140', pct: 66 },
              { label: '邀请协作成员', count: '2,480', pct: 44 },
              { label: '开通企业订阅', count: '742', pct: 26 },
            ]}
          />
          <LeaderboardCard
            tone="white"
            title="活跃客户排行"
            entries={[
              { name: '星尘科技', initials: '星', hue: 'accent', score: '98.4', sub: '企业版 · 300 席' },
              { name: '蔚蓝能源', initials: '蔚', hue: 'accent', score: '94.1', sub: '私有化部署' },
              { name: '清风医疗', initials: '清', hue: 'accent', score: '91.6', sub: '企业版 · 180 席' },
              { name: '极光物流', initials: '极', hue: 'accent', score: '87.9', sub: '专业版' },
            ]}
          />
          <LineTrendCard
            size="l"
            tone="white"
            title="新增用户 vs 活跃回访"
            xKey="m"
            data={[
              { m: '1月', signup: 42, active: 64 },
              { m: '2月', signup: 48, active: 68 },
              { m: '3月', signup: 55, active: 72 },
              { m: '4月', signup: 52, active: 75 },
              { m: '5月', signup: 68, active: 81 },
              { m: '6月', signup: 76, active: 88 },
            ]}
            legends={[
              { name: '新增注册', current: '760', hue: 'accent' },
              { name: '活跃回访', current: '88%', hue: 'accent' },
            ]}
            series={[
              { dataKey: 'signup', label: '新增注册', strokeWidth: 2.5 },
              { dataKey: 'active', label: '活跃回访', strokeWidth: 2.5, dashed: true },
            ]}
          />
        </Grid>
      )
    }

    // 3. Project Space View (Hover '···' & Right-Click ContextMenu)
    if (activeRoute.startsWith('project:')) {
      const pid = activeRoute.replace('project:', '')
      const proj = projects.find((p) => p.id === pid) ?? projects[0]
      return (
        <Grid>
          <CodeDeployCard
            size="f"
            tone="white"
            repo={proj.id}
            branch={proj.branch}
            commit="f4b82e1"
            duration="36s"
            status="normal"
            statusLabel="预览就绪"
          />
          <KanbanMiniCard
            tone="white"
            title={`${proj.name} · 看板`}
            columns={[
              {
                name: '进行中',
                hue: 'accent',
                cards: [
                  { title: '订单导出按渠道筛选', tag: '需求', owner: '林一' },
                  { title: '结算页优惠券叠加规则', tag: '设计', owner: '周舟' },
                ],
              },
              {
                name: '待发版',
                hue: 'mint',
                cards: [
                  { title: '登录页接入短信验证码', tag: '安全', owner: '周舟' },
                  { title: '移动端支付失败重试', tag: '修复', owner: '陈晨' },
                ],
              },
            ]}
          />
          <ChecklistCard
            tone="white"
            title="发版检查"
            items={[
              { id: 'pc1', label: '回归测试全部通过', checked: true, tag: 'CI', hue: 'mint' },
              { id: 'pc2', label: '更新日志已同步客服', checked: true, tag: '文档', hue: 'accent' },
              { id: 'pc3', label: '灰度 10% 观察 24 小时', checked: false, tag: '发布', hue: 'accent' },
            ]}
          />
          <StatusCard
            tone="accent"
            label="项目状态"
            statusText={proj.pinned ? '已置顶' : '正常推进'}
            description={`默认分支 ${proj.branch} · ${proj.openIssues} 项待办`}
          />
          <MembersCard
            tone="white"
            label="项目成员"
            countLabel="6 人"
            members={[
              { label: '林', hue: 'accent' },
              { label: '周', hue: 'accent' },
              { label: '陈', hue: 'accent' },
              { label: '陆', hue: 'accent' },
            ]}
            description="2 人在线"
          />
        </Grid>
      )
    }

    // 3b. Tag Filter Views
    if (activeRoute.startsWith('tag:')) {
      return (
        <Grid>
          <Tile size="f" className="justify-start gap-4 sm:px-7">
            <DataTableHeader>
              <DataTableTitle>{currentMeta.title} · 交付清单</DataTableTitle>
            </DataTableHeader>
            <DataTableToolbar>
              <DataTableSearch table={deliveryTable} placeholder="搜索事项、编号或负责人…" />
              <DataTableFacetFilter
                table={deliveryTable}
                columnId="stateKey"
                aria-label="状态筛选"
                options={[
                  { value: 'doing', label: '进行中' },
                  { value: 'done', label: '已完成' },
                  { value: 'risk', label: '需关注' },
                ]}
              />
              <DataTableResetFilters table={deliveryTable} />
              <div className="ms-auto flex items-center gap-2">
                <DataTableColumnToggle table={deliveryTable} />
              </div>
            </DataTableToolbar>
            <div className="relative">
              <DataTable
                table={deliveryTable}
                density={compactDensity ? 'compact' : 'comfortable'}
                renderSubComponent={(row) => (
                  <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                    <p className="m-0 text-glaze-n700">
                      <strong className="font-medium text-glaze-n900">交付说明：</strong>
                      {row.original.summary}
                    </p>
                    <span className="text-xs text-glaze-n600">
                      目标日：{row.original.targetDate}
                    </span>
                  </div>
                )}
              />
              <ActionBar position="floating" scope="container" open={deliveryTableSelected.length > 0}>
                <ActionBarCount count={deliveryTableSelected.length}>
                  已选 {deliveryTableSelected.length} 条
                </ActionBarCount>
                <ActionBarActions>
                  <Button
                    size="sm"
                    variant="dark-surface"
                    onClick={() => {
                      handleMarkDeliveriesDone(deliveryTableSelected.map((r) => r.id))
                      deliveryTable.setRowSelection({})
                    }}
                  >
                    标为完成
                  </Button>
                  <ActionBarDismiss onClick={() => deliveryTable.setRowSelection({})}>取消选择</ActionBarDismiss>
                </ActionBarActions>
              </ActionBar>
            </div>
            <DataTablePagination table={deliveryTable} />
          </Tile>
        </Grid>
      )
    }

    // 4. Platform 3rd-Level Admin Views (Production Enterprise Blocks)
    if (activeRoute.startsWith('platform/')) {
      if (activeRoute === 'platform/access/roles') {
        return (
          <div className="flex flex-col gap-6">
            <RolesPermissionsBlock />
            <Grid>
              <StatusCard
                tone="white"
                label="安全策略"
                statusText="合规"
                description="已启用 MFA 和审计归档"
              />
              <MembersCard
                tone="white"
                label="成员"
                countLabel={`${activeWorkspace.members} 人`}
                members={[
                  { label: '林', hue: 'accent' },
                  { label: '陆', hue: 'accent' },
                  { label: '周', hue: 'accent' },
                  { label: '沈', hue: 'accent' },
                ]}
                description="4 位管理员"
              />
              <ProgressCard
                size="w"
                tone="white"
                label="席位用量"
                used={activeWorkspace.members}
                total={60}
                description={`还剩 ${60 - activeWorkspace.members} 个席位`}
              />
              <ResourceAllocationCard
                tone="white"
                title="席位分配"
                teams={[
                  { name: '研发工程', share: 42, hue: 'accent', members: ['林', '陈'], quota: '20 席位' },
                  { name: '产品设计', share: 24, hue: 'lilac', members: ['周'], quota: '12 席位' },
                  { name: '云运维 SRE', share: 20, hue: 'aqua', members: ['陆', '沈'], quota: '10 席位' },
                  { name: '增长运营', share: 14, hue: 'mint', members: ['吴'], quota: '6 席位' },
                ]}
              />
            </Grid>
          </div>
        )
      }

      if (activeRoute === 'platform/access/api-keys') {
        return (
          <div className="flex flex-col gap-6">
            <SettingsApiWebhooksBlock
              onCreateKey={(created) => {
                setApiKeys((prev) => [
                  {
                    id: created.id,
                    name: created.name,
                    prefix: `${created.keyPrefix}••••`,
                    env: 'Production',
                    envHue: 'mint',
                    scope: created.scopes.join(', ') || 'read:metrics',
                    calls30d: 0,
                    statusKey: 'active',
                    statusLabel: '活跃',
                    status: 'normal',
                    expiresAt: '2027-11-28',
                    owner: '林一',
                    lastUsed: created.lastUsed,
                    ipAllowlist: '10.24.0.0/16',
                  },
                  ...prev,
                ])
              }}
            />
            <Grid>
              <Tile size="f" className="justify-start gap-4 sm:px-7">
                <DataTableHeader>
                  <DataTableTitle>密钥调用清单</DataTableTitle>
                  <DataTableActions>
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => {
                        const rand = Math.random().toString(16).slice(2, 6)
                        const created: ApiKeyRecord = {
                          id: `key-${Date.now()}`,
                          name: `custom-service-${rand}`,
                          prefix: `yf_live_${rand}••••`,
                          env: 'Production',
                          envHue: 'mint',
                          scope: 'read:metrics',
                          calls30d: 0,
                          statusKey: 'active',
                          statusLabel: '活跃',
                          status: 'normal',
                          expiresAt: '2027-11-28',
                          owner: '林一',
                          lastUsed: '未使用',
                          ipAllowlist: '10.24.0.0/16',
                        }
                        setApiKeys((prev) => [created, ...prev])
                        toast({ title: `已创建密钥「${created.name}」`, status: 'normal' })
                      }}
                    >
                      <PlusIcon size={14} weight="bold" />
                      新建密钥
                    </Button>
                  </DataTableActions>
                </DataTableHeader>
                <DataTableToolbar>
                  <DataTableSearch table={apiKeyTable} placeholder="搜索密钥名、前缀或作用域…" />
                  <DataTableFacetFilter
                    table={apiKeyTable}
                    columnId="statusKey"
                    aria-label="密钥状态筛选"
                    options={[
                      { value: 'active', label: '活跃' },
                      { value: 'expiring', label: '即将到期' },
                      { value: 'revoked', label: '已吊销' },
                    ]}
                  />
                  <DataTableResetFilters table={apiKeyTable} />
                  <div className="ms-auto flex items-center gap-2">
                    <DataTableColumnToggle table={apiKeyTable} />
                  </div>
                </DataTableToolbar>
                <div className="relative">
                  <DataTable
                    table={apiKeyTable}
                    density={compactDensity ? 'compact' : 'comfortable'}
                    renderSubComponent={(row) => (
                      <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                        <div>
                          <span className="text-glaze-n600">创建人：</span>
                          <strong className="font-medium text-glaze-n900">{row.original.owner}</strong>
                        </div>
                        <div>
                          <span className="text-glaze-n600">最近调用：</span>
                          <strong className="font-medium text-glaze-n900">{row.original.lastUsed}</strong>
                        </div>
                        <div>
                          <span className="text-glaze-n600">IP 白名单：</span>
                          <code className="font-glaze-mono text-glaze-n900">{row.original.ipAllowlist}</code>
                        </div>
                      </div>
                    )}
                  />
                  <ActionBar position="floating" scope="container" open={apiKeyTableSelected.length > 0}>
                    <ActionBarCount count={apiKeyTableSelected.length}>
                      已选 {apiKeyTableSelected.length} 条
                    </ActionBarCount>
                    <ActionBarActions>
                      <Button
                        size="sm"
                        variant="dark-on-coral"
                        onClick={() => {
                          handleRevokeApiKeys(apiKeyTableSelected.map((r) => r.id))
                          apiKeyTable.setRowSelection({})
                        }}
                      >
                        批量吊销 ({apiKeyTableSelected.length})
                      </Button>
                      <ActionBarDismiss onClick={() => apiKeyTable.setRowSelection({})}>取消选择</ActionBarDismiss>
                    </ActionBarActions>
                  </ActionBar>
                </div>
                <DataTablePagination table={apiKeyTable} />
              </Tile>
            </Grid>
          </div>
        )
      }

      if (activeRoute === 'platform/billing/usage' || activeRoute === 'platform/billing/invoices') {
        return <BillingUsageBlock />
      }

      if (activeRoute === 'platform/audit') {
        return <AuditLogBlock />
      }

      if (activeRoute === 'platform/integrations' || activeRoute === 'platform/access/sso') {
        return (
          <SettingsIntegrationsBlock
            key={activeRoute}
            defaultCategory={activeRoute === 'platform/access/sso' ? 'engineering' : 'all'}
          />
        )
      }
    }

    // 5. Default Overview / Live Monitor / AI / Tag Views
    return (
      <Grid className={compactDensity ? 'gap-3!' : undefined}>
        <HeroMetricCard
          tone="sky-dark"
          label={`${activeWorkspace.name} · 累计营收`}
          value={rangeData.revenue}
          delta={rangeData.delta}
          points={rangeData.points}
          subMetrics={[
            { label: '活跃成员', value: `${activeWorkspace.members} 人` },
            { label: 'SLA 达成', value: '99.98%' },
            { label: '未读通知', value: `${unreadCount} 条` },
          ]}
        />

        <StatusCard
          tone="white"
          label="服务集群"
          statusText="运行正常"
          description="142 / 142 Pods 在线 · P99 18ms"
          onClick={() => navigate('live-monitor')}
        />

        <MetricCard
          tone="accent"
          label="边缘网关请求"
          value={rangeData.requests}
          unit="M"
          onClick={() => navigate('analytics/traffic')}
        />

        <AlertBannerCard
          tone="accent"
          title="10 月账单已出"
          description="应付 ¥86,400 · 11 月 30 日前付款"
          actionLabel="查看账单"
          onAction={() => navigate('platform/billing/invoices')}
        />

        <InteractiveAnalyticsCard
          tone="white"
          title="营收增长"
          summaries={[
            { label: '本季净增 ARR', value: '¥428万', delta: '+24.6%', status: 'normal' },
            { label: '未读消息', value: `${unreadCount} 条`, delta: dndMode ? '免打扰' : '实时提醒', status: dndMode ? 'disabled' : 'info' },
            { label: '活跃告警数', value: rangeData.alerts, delta: '低风险', status: 'normal' },
          ]}
          xKey="month"
          referenceLine={{ y: 140, label: '季度目标' }}
          data={[
            { month: '7月', newArr: 112, expansion: 44 },
            { month: '8月', newArr: 124, expansion: 51 },
            { month: '9月', newArr: 118, expansion: 56 },
            { month: '10月', newArr: 138, expansion: 64 },
            { month: '11月', newArr: 152, expansion: 72 },
            { month: '12月', newArr: 168, expansion: 84 },
          ]}
          series={[
            { dataKey: 'newArr', label: '新签营收', unit: '万' },
            { dataKey: 'expansion', label: '客户增购', unit: '万' },
          ]}
        />

        <ChecklistCard
          tone="white"
          title="今日待办"
          items={[
            { id: 'g1', label: '确认星尘科技续约合同', checked: true, tag: '客户', hue: 'accent' },
            { id: 'g2', label: '评审结算页改版方案', checked: true, tag: '评审', hue: 'lilac' },
            { id: 'g3', label: '轮换 prod-edge-02 密钥', checked: false, tag: '安全', hue: 'coral' },
            { id: 'g4', label: '排查账单对账队列拥塞', checked: false, tag: '计费', hue: 'aqua' },
            { id: 'g5', label: '更新 Q4 发版说明', checked: false, tag: '文档', hue: 'accent' },
          ]}
        />

        <EventTimelineCard
          tone="white"
          title="最近动态"
          subtitle="今天"
          events={[
            { time: '5 分钟前', text: '华东可用区 A 扩容完成', status: 'normal' },
            { time: '24 分钟前', text: '周舟 提交了结算页改版方案', status: 'info' },
            { time: '1 小时前', text: '星尘科技 完成 300 席企业续约', status: 'normal' },
            { time: '3 小时前', text: '密钥 prod-edge-02 即将到期', status: 'warning' },
          ]}
        />

        <AreaTrendCard
          size="l"
          tone="white"
          title="请求量趋势"
          summary={rangeData.trendSummary}
          points={rangeData.trendPoints}
          axisLabels={rangeData.axisLabels}
        />

        <Tile size="f" className="justify-start gap-4 sm:px-7">
          <DataTableHeader>
            <DataTableTitle>重点交付</DataTableTitle>
            <DataTableActions>
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  toast({
                    title: '已导出 deliveries.csv',
                    description: `共 ${deliveries.length} 条`,
                    status: 'normal',
                  })
                }
              >
                <ExportIcon size={14} weight="bold" />
                导出 CSV
              </Button>
            </DataTableActions>
          </DataTableHeader>
          <DataTableToolbar>
            <DataTableSearch table={highlightTable} placeholder="搜索交付名称、编号或负责人…" />
            <DataTableFacetFilter
              table={highlightTable}
              columnId="stateKey"
              aria-label="交付状态筛选"
              options={[
                { value: 'doing', label: '进行中' },
                { value: 'done', label: '已完成' },
                { value: 'risk', label: '需关注' },
              ]}
            />
            <DataTableResetFilters table={highlightTable} />
            <div className="ms-auto flex items-center gap-2">
              {!compactDensity && (
                <DataTableDensityToggle value={highlightDensity} onValueChange={setHighlightDensity} />
              )}
              <DataTableColumnToggle table={highlightTable} />
            </div>
          </DataTableToolbar>
          <div className="relative">
            <DataTable
              table={highlightTable}
              density={compactDensity ? 'compact' : highlightDensity}
              renderSubComponent={(row) => (
                <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-medium text-glaze-n900">
                      备注 · {row.original.pr}
                    </span>
                    <p className="m-0 text-glaze-n700">{row.original.summary}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="whitespace-nowrap text-xs text-glaze-n600">
                      目标日 {row.original.targetDate}
                    </span>
                    {row.original.stateKey !== 'done' && (
                      <Button
                        size="sm"
                        variant="soft"
                        onClick={() => handleMarkDeliveriesDone([row.original.id])}
                      >
                        标为完成
                      </Button>
                    )}
                  </div>
                </div>
              )}
            />
            <ActionBar position="floating" scope="container" open={highlightTableSelected.length > 0}>
              <ActionBarCount count={highlightTableSelected.length}>
                已选 {highlightTableSelected.length} 条
              </ActionBarCount>
              <ActionBarActions>
                <Button
                  size="sm"
                  variant="dark-surface"
                  onClick={() => {
                    handleMarkDeliveriesDone(highlightTableSelected.map((r) => r.id))
                    highlightTable.setRowSelection({})
                  }}
                >
                  标为完成
                </Button>
                <Button
                  size="sm"
                  variant="dark-surface"
                  onClick={() => {
                    toast({
                      title: `已导出 ${highlightTableSelected.length} 条`,
                      status: 'info',
                    })
                    highlightTable.setRowSelection({})
                  }}
                >
                  导出选中
                </Button>
                <ActionBarDismiss onClick={() => highlightTable.setRowSelection({})}>取消选择</ActionBarDismiss>
              </ActionBarActions>
            </ActionBar>
          </div>
          <DataTablePagination table={highlightTable} pageSizeOptions={[5, 8, 15]} />
        </Tile>
      </Grid>
    )
  }

  return (
    <>
      {sidebarElement}

      {/* Right Main Column: Sticky Top Bar + Reactive Bento Canvas */}
      <SidebarInset>
        <div
          className={cn(
            'flex w-full flex-1 flex-col transition-[max-width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
            isEdgeSidebar
              ? 'max-w-none'
              : cn('gap-4', isFullWidth ? 'max-w-none' : 'mx-auto max-w-312'),
          )}
        >
          {/* Top Bar: Floating Pill Bar (floating mode) or Edge-Flush Sticky Bar (sidebar mode) */}
          <header
            className={cn(
              'sticky z-30 w-full bg-glaze-n0',
              isEdgeSidebar
                ? 'top-0 lg:border-s lg:border-glaze-n50'
                : 'top-3 rounded-overlay sm:top-4',
            )}
          >
            <div
              className={cn(
                'flex w-full flex-wrap items-center justify-between gap-3 py-2.5',
                isEdgeSidebar ? 'px-4 sm:px-6' : 'px-3.5 sm:px-4',
              )}
            >
              {/* Left: Sidebar Trigger (Desktop Collapse + Mobile Drawer) + Dynamic Breadcrumbs */}
          <div className="flex min-w-0 items-center gap-2">
            <SidebarTrigger />

            {/* Dynamic Breadcrumbs */}
              <Breadcrumb className="min-w-0">
                <BreadcrumbList className="flex-nowrap">
                  <BreadcrumbItem className="hidden sm:inline-flex">
                    <BreadcrumbLink render={<button type="button" onClick={() => navigate('overview')} />}>
                      {activeWorkspace.name}
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator className="hidden sm:inline-flex" />
                  <BreadcrumbItem className="hidden md:inline-flex">
                    <span className="truncate font-medium text-glaze-n600">{currentMeta.section}</span>
                  </BreadcrumbItem>
                  {currentMeta.parent && currentMeta.parent !== currentMeta.section && (
                    <>
                      <BreadcrumbSeparator className="hidden md:inline-flex" />
                      <BreadcrumbItem className="hidden xl:inline-flex">
                        <span className="truncate font-medium text-glaze-n600">{currentMeta.parent}</span>
                      </BreadcrumbItem>
                    </>
                  )}
                  <BreadcrumbSeparator className="hidden md:inline-flex" />
                  <BreadcrumbItem>
                    <BreadcrumbPage className="text-glaze-n900">{currentMeta.title}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>

              {dndMode && (
                <HueTag hue="accent" size="sm" className="hidden sm:inline-flex">
                  <BellSlashIcon size={14} weight="fill" />
                  免打扰
                </HueTag>
              )}
            </div>

            {/* Right: Search Pill + Time Range + Quick Create + Notifications + Profile */}
            <div className="flex items-center gap-2">
              {/* Global Command Search Trigger */}
              <button
                type="button"
                onClick={() => setCmdOpen(true)}
                className="glaze-hit-area inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-glaze-n25 px-3.5 text-sm text-glaze-n600 transition-colors hover:bg-glaze-n150 hover:text-glaze-n900 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
              >
                <MagnifyingGlassIcon size={16} weight="bold" className="text-glaze-n500" />
                <span className="hidden md:inline">搜索页面或命令…</span>
                <Kbd variant="raised" className="hidden sm:inline-flex">
                  ⌘K
                </Kbd>
              </button>

              {/* Time Range Segmented Control */}
              <div className="hidden xl:block">
                <SegmentedControl
                  size="sm"
                  aria-label="时间范围"
                  value={timeRange}
                  onValueChange={setTimeRange}
                  options={[
                    { value: 'today', label: '今日' },
                    { value: '7d', label: '7天' },
                    { value: '30d', label: '30天' },
                  ]}
                />
              </div>

              {/* Quick Create Dropdown Menu */}
              <Menu>
                <MenuTrigger
                  render={
                    <Button variant="primary" size="sm">
                      <PlusIcon size={14} weight="bold" />
                      <span className="hidden sm:inline">新建</span>
                    </Button>
                  }
                />
                <MenuContent align="end">
                  <MenuItem onClick={() => setNewProjectOpen(true)}>
                    <FolderSimpleIcon size={15} />
                    新建项目
                    <MenuShortcut>N</MenuShortcut>
                  </MenuItem>
                  <MenuItem onClick={() => navigate('platform/access/roles')}>
                    <UserPlusIcon size={15} />
                    邀请成员
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem
                    onClick={() =>
                      toast({
                        title: '报表已导出',
                        description: `${currentMeta.title} (${timeRange}).pdf`,
                        status: 'normal',
                      })
                    }
                  >
                    <ExportIcon size={15} />
                    导出报表
                  </MenuItem>
                </MenuContent>
              </Menu>

              {/* Notification Center Popover */}
              <Popover>
                <PopoverTrigger
                  render={
                    <button
                      type="button"
                      aria-label="通知"
                      className="glaze-hit-area relative inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-glaze-n25 text-glaze-n700 transition-colors hover:bg-glaze-n150 hover:text-glaze-n900 data-popup-open:bg-glaze-n150"
                    >
                      {dndMode ? <BellSlashIcon size={17} weight="duotone" /> : <BellIcon size={17} weight="duotone" />}
                      {unreadCount > 0 && !dndMode && (
                        <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-glaze-coral-500" />
                      )}
                    </button>
                  }
                />
                <PopoverContent side="bottom" align="end" className="w-84 p-4">
                  <PopoverHeader>
                    <PopoverTitle>通知</PopoverTitle>
                    <PopoverDescription>
                      {dndMode
                        ? '免打扰中'
                        : unreadCount > 0
                          ? `${unreadCount} 条未读`
                          : '全部已读'}
                    </PopoverDescription>
                  </PopoverHeader>
                  <div className="flex flex-col gap-2">
                    {inbox.slice(0, 3).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          handleMarkRead(item.id)
                          navigate('inbox')
                        }}
                        className={cn(
                          'flex cursor-pointer flex-col gap-0.5 rounded-control p-2.5 text-start transition-colors hover:bg-glaze-n25',
                          item.unread && 'bg-glaze-accent-50/60',
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-semibold text-glaze-n900">
                            {item.title}
                          </span>
                          {item.unread && <StatusDot status="info" className="size-1.5" />}
                        </div>
                        <span className="text-xs text-glaze-n600">
                          {item.sender} · {item.time}
                        </span>
                      </button>
                    ))}
                    <div className="mt-1 flex items-center justify-between border-t border-glaze-n50 pt-2.5">
                      <button
                        type="button"
                        onClick={() => navigate('inbox')}
                        className="cursor-pointer text-xs font-medium text-glaze-accent-700 hover:underline"
                      >
                        查看全部
                      </button>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={handleMarkAllRead}
                          className="cursor-pointer text-xs font-medium text-glaze-n600 hover:text-glaze-n900"
                        >
                          全部已读
                        </button>
                      )}
                    </div>
                  </div>
                </PopoverContent>
              </Popover>

              {/* Topbar User Avatar Menu */}
              <Menu>
                <MenuTrigger
                  render={
                    <button
                      type="button"
                      aria-label="用户菜单"
                      className="relative inline-flex cursor-pointer items-center rounded-full p-0.5 transition-opacity hover:opacity-90 outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
                    >
                      <Avatar hue="accent" size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
                      <span className="absolute right-0 bottom-0 flex rounded-full bg-glaze-n0 p-0.5">
                        <StatusDot status={PRESENCE_META[presence].status} className="size-1.5" />
                      </span>
                    </button>
                  }
                />
                <MenuContent align="end">
                  {userMenuItems}
                </MenuContent>
              </Menu>
            </div>
            </div>
          </header>

          {/* Main Dashboard View Header & Bento Content */}
          <main
            className={cn(
              'flex w-full flex-1 flex-col gap-8 pb-10 transition-[max-width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
              isEdgeSidebar
                ? cn('px-4 pt-6 sm:px-6', isFullWidth ? 'max-w-none' : 'mx-auto max-w-312')
                : 'pt-2',
            )}
          >
            <div className="flex flex-wrap items-end justify-between gap-4 px-1">
              <div className="flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusPill status={dndMode ? 'warning' : 'normal'}>{dndMode ? '免打扰中' : '系统正常'}</StatusPill>
                </div>
                <h1 className="m-0 font-glaze-display text-3xl font-semibold tracking-tight text-glaze-n900 sm:text-4xl">
                  {currentMeta.title}
                </h1>
                {currentMeta.description && (
                  <p className="m-0 text-sm text-glaze-n600">{currentMeta.description}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="xl:hidden">
                  <SegmentedControl
                    size="sm"
                    aria-label="时间范围"
                    value={timeRange}
                    onValueChange={setTimeRange}
                    options={[
                      { value: 'today', label: '今日' },
                      { value: '7d', label: '7天' },
                      { value: '30d', label: '30天' },
                    ]}
                  />
                </div>
                <Button
                  variant={isFullWidth ? 'soft' : 'secondary'}
                  hue={isFullWidth ? 'accent' : undefined}
                  size="sm"
                  aria-pressed={isFullWidth}
                  onClick={() => handleSetFullWidth(!isFullWidth)}
                  className="hidden lg:inline-flex"
                >
                  {isFullWidth ? (
                    <ArrowsInLineHorizontalIcon size={14} weight="bold" />
                  ) : (
                    <ArrowsOutLineHorizontalIcon size={14} weight="bold" />
                  )}
                  <span>全宽布局</span>
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={toggleSidebar}
                  className="hidden lg:inline-flex"
                >
                  <SidebarSimpleIcon size={14} weight="bold" />
                  <span>{isCollapsed ? '展开侧栏' : '收起侧栏'}</span>
                </Button>
              </div>
            </div>

            {renderMainContent()}
          </main>
        </div>
      </SidebarInset>

      {/* Command Palette Dialog (⌘K) — powered by Glaze Command (cmdk) */}
      <CommandDialog
        open={cmdOpen}
        onOpenChange={(open) => {
          setCmdOpen(open)
          if (!open) setCmdQuery('')
        }}
      >
        <CommandDialogContent className="max-w-[540px]">
          <CommandDialogTitle>命令面板</CommandDialogTitle>
          <CommandMenu loop>
            <CommandInput
              autoFocus
              value={cmdQuery}
              onValueChange={setCmdQuery}
              placeholder="搜索页面、项目或标签…"
            />
            <CommandList className="max-h-72">
              <CommandEmpty>没有找到「{cmdQuery}」</CommandEmpty>

              <CommandGroup heading="页面">
                {commandRouteEntries.map((entry) => (
                  <CommandItem
                    key={entry.id}
                    value={`${entry.label} ${entry.group}`}
                    keywords={[entry.id, entry.group]}
                    onSelect={() => {
                      entry.action()
                      setCmdOpen(false)
                      setCmdQuery('')
                    }}
                    className="justify-between gap-3"
                  >
                    <span className="text-sm font-semibold">{entry.label}</span>
                    <span className="rounded-full bg-glaze-n50 px-2.5 py-0.5 text-xs font-medium text-glaze-n600">
                      {entry.group}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>

              <CommandSeparator />

              <CommandGroup heading="项目">
                {commandProjectEntries.map((entry) => (
                  <CommandItem
                    key={entry.id}
                    value={entry.label}
                    keywords={['项目', entry.group]}
                    onSelect={() => {
                      entry.action()
                      setCmdOpen(false)
                      setCmdQuery('')
                    }}
                    className="justify-between gap-3"
                  >
                    <span className="text-sm font-semibold">{entry.label}</span>
                    <span className="rounded-full bg-glaze-n50 px-2.5 py-0.5 text-xs font-medium text-glaze-n600">
                      {entry.group}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>

              <CommandSeparator />

              <CommandGroup heading="标签">
                {commandTagEntries.map((entry) => (
                  <CommandItem
                    key={entry.id}
                    value={entry.label}
                    keywords={['标签', entry.group]}
                    onSelect={() => {
                      entry.action()
                      setCmdOpen(false)
                      setCmdQuery('')
                    }}
                    className="justify-between gap-3"
                  >
                    <span className="text-sm font-semibold">{entry.label}</span>
                    <span className="rounded-full bg-glaze-n50 px-2.5 py-0.5 text-xs font-medium text-glaze-n600">
                      {entry.group}
                    </span>
                  </CommandItem>
                ))}
              </CommandGroup>

              <CommandSeparator />

              <CommandGroup heading="布局">
                <CommandItem
                  value="切换全宽布局 居中布局 宽度"
                  keywords={['全宽', '宽度', '居中', 'full', 'width', 'layout']}
                  onSelect={() => {
                    handleSetFullWidth(!isFullWidth)
                    setCmdOpen(false)
                    setCmdQuery('')
                  }}
                  className="justify-between gap-3"
                >
                  <span className="text-sm font-semibold">
                    {isFullWidth ? '切换为居中布局' : '切换为全宽布局'}
                  </span>
                  <span className="rounded-full bg-glaze-n50 px-2.5 py-0.5 text-xs font-medium text-glaze-n600">
                    当前：{isFullWidth ? '全宽' : '居中'}
                  </span>
                </CommandItem>
                <CommandItem
                  value="切换侧边栏外观 悬浮 贴边"
                  keywords={['侧边栏', '贴边', '悬浮', 'floating', 'sidebar', 'dock']}
                  onSelect={() => {
                    handleSetEdgeSidebar(!isEdgeSidebar)
                    setCmdOpen(false)
                    setCmdQuery('')
                  }}
                  className="justify-between gap-3"
                >
                  <span className="text-sm font-semibold">
                    {isEdgeSidebar ? '切换为悬浮侧栏' : '切换为贴边侧栏'}
                  </span>
                  <span className="rounded-full bg-glaze-n50 px-2.5 py-0.5 text-xs font-medium text-glaze-n600">
                    当前：{isEdgeSidebar ? '贴边' : '悬浮'}
                  </span>
                </CommandItem>
              </CommandGroup>
            </CommandList>
            <CommandFooter>
              <span>↑↓ 选择 · Enter 跳转 · Esc 关闭</span>
              <span>
                {commandRouteEntries.length + commandProjectEntries.length + commandTagEntries.length + 2}{' '}
                项命令
              </span>
            </CommandFooter>
          </CommandMenu>
        </CommandDialogContent>
      </CommandDialog>

      {/* New Project Dialog (Triggered from Sidebar Section '+' or Topbar '+ New') */}
      <Dialog open={newProjectOpen} onOpenChange={setNewProjectOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>新建项目</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <form id="new-project-form" onSubmit={handleAddProject} className="flex flex-col gap-4">
              <Field>
                <FieldLabel>项目名称</FieldLabel>
                <Input
                  value={newProjectName}
                  onChange={(e) => setNewProjectName(e.target.value)}
                  placeholder="例如：数据中台 3.0"
                  required
                />
              </Field>
              <Field>
                <FieldLabel>颜色</FieldLabel>
                <Select
                  items={PROJECT_HUE_OPTIONS}
                  value={newProjectHue}
                  onValueChange={(v) => v && setNewProjectHue(v)}
                >
                  <SelectTrigger aria-label="项目颜色">
                    <SelectValue placeholder="请选择" />
                  </SelectTrigger>
                  <SelectContent>
                    {PROJECT_HUE_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </form>
          </DialogBody>
          <DialogFooter>
            <DialogClose render={<Button variant="secondary">取消</Button>} />
            <Button variant="primary" type="submit" form="new-project-form">
              创建
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
