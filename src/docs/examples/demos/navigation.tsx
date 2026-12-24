import * as React from 'react'
import {
  ChartLineUp,
  Code,
  DotsThree,
  FileText,
  FolderSimple,
  GearSix,
  House,
  Plus,
  Pulse,
  ShieldCheck,
  Terminal,
  TextAlignCenter,
  TextAlignLeft,
  TextAlignRight,
  TextB,
  TextItalic,
  TextUnderline,
  Tray,
  WarningCircle,
} from '@phosphor-icons/react'
import BellRingIcon from 'kubai-icons-react/icons/bell-ring'
import BicycleIcon from 'kubai-icons-react/icons/bicycle'
import CalendarCheckIcon from 'kubai-icons-react/icons/calendar-check'
import CameraIcon from 'kubai-icons-react/icons/camera'
import CoffeeMachineIcon from 'kubai-icons-react/icons/coffee-machine'
import HeadphonesIcon from 'kubai-icons-react/icons/headphones'
import KeyboardIcon from 'kubai-icons-react/icons/keyboard'
import LampIcon from 'kubai-icons-react/icons/lamp'
import LeafIcon from 'kubai-icons-react/icons/leaf'
import MountainIcon from 'kubai-icons-react/icons/mountain'
import SailboatIcon from 'kubai-icons-react/icons/sailboat'
import TentIcon from 'kubai-icons-react/icons/tent'
import UsersIcon from 'kubai-icons-react/icons/users'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from '@/components/ui/carousel'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { CountBadge } from '@/components/ui/count-badge'
import { DirectionProvider } from '@/components/ui/direction-provider'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import {
  getPaginationRange,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import { Progress, ProgressLabel, ProgressValue } from '@/components/ui/progress'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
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
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
  type SidebarCollapsible,
  type SidebarVariant,
} from '@/components/ui/sidebar'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import { StatusPill } from '@/components/ui/status-pill'
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperSummary,
  StepperTitle,
} from '@/components/ui/stepper'
import { Switch } from '@/components/ui/switch'
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'
import {
  TreeView,
  TreeViewCheckbox,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'
import {
  createDataTableExpandColumn,
  createDataTableSelectColumn,
  createGlazeColumnHelper,
  DataTable,
  DataTableActions,
  DataTableColumnHeader,
  DataTableColumnToggle,
  DataTableDensityToggle,
  DataTableDescription,
  DataTableFacetFilter,
  DataTableHeader,
  DataTablePagination,
  DataTableResetFilters,
  DataTableSearch,
  DataTableTitle,
  DataTableToolbar,
  useDataTable,
} from '@/components/ui/data-table'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  type TableDensity,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tile } from '@/components/ui/tile'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from '@/components/ui/toolbar'
import type { ComponentDemoGroup } from '@/docs/examples/types'

interface TableDemoRow {
  id: string
  service: string
  region: string
  latency: number
  status: 'normal' | 'warning' | 'info'
  statusLabel: string
  uptime: string
  notes: string
}

const TABLE_DEMO_HELPER = createGlazeColumnHelper<TableDemoRow>()

const TABLE_DEMO_DATA: TableDemoRow[] = [
  { id: 's1', service: 'API Gateway Edge', region: '华东 · 上海', latency: 18, status: 'normal' as const, statusLabel: '运行中', uptime: '99.99%', notes: 'HTTP/3 QUIC 已开启，42 个边缘接入点全部健康。' },
  { id: 's2', service: 'Auth & SSO Core', region: '多活集群', latency: 24, status: 'normal' as const, statusLabel: '运行中', uptime: '100.0%', notes: 'SAML 2.0 与 OIDC 会话平均签发耗时 11ms。' },
  { id: 's3', service: 'Billing Reconciler', region: '华北 · 北京', latency: 86, status: 'warning' as const, statusLabel: '高负载', uptime: '99.82%', notes: '月末出账批处理队列峰值，已触发自动扩容。' },
  { id: 's4', service: 'Realtime Telemetry', region: '新加坡', latency: 31, status: 'info' as const, statusLabel: '灰度中', uptime: '99.95%', notes: 'v4.12 压缩管道正在 20% 流量金丝雀验证。' },
  { id: 's5', service: 'Search Indexer', region: '华南 · 深圳', latency: 42, status: 'normal' as const, statusLabel: '运行中', uptime: '99.94%', notes: '增量索引延迟 < 800ms，缓存命中率 94.6%。' },
  { id: 's6', service: 'AI Insight Worker', region: '华东 · 上海', latency: 64, status: 'info' as const, statusLabel: '灰度中', uptime: '99.91%', notes: '8 × H100 推理池批处理吞吐稳定。' },
]

const TABLE_DEMO_COLUMNS = TABLE_DEMO_HELPER.columns([
  TABLE_DEMO_HELPER.accessor('service', {
    header: '服务名称',
    meta: { label: '服务名称' },
    cell: (info) => <span className="font-medium text-glaze-n900">{info.getValue()}</span>,
  }),
  TABLE_DEMO_HELPER.accessor('region', {
    header: '区域',
    meta: { label: '区域' },
    cell: (info) => <span className="text-glaze-n700">{info.getValue()}</span>,
  }),
  TABLE_DEMO_HELPER.accessor('latency', {
    header: 'P99 延迟',
    meta: { label: 'P99 延迟', numeric: true },
    cell: (info) => <span>{info.getValue()} ms</span>,
  }),
  TABLE_DEMO_HELPER.accessor('status', {
    header: '状态',
    meta: { label: '状态' },
    cell: ({ row }) => <StatusPill status={row.original.status}>{row.original.statusLabel}</StatusPill>,
  }),
  TABLE_DEMO_HELPER.accessor('uptime', {
    header: '可用率',
    meta: { label: '可用率', numeric: true },
  }),
])

function TableDensityDemo() {
  const [density, setDensity] = React.useState<TableDensity>('comfortable')
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex justify-end">
        <SegmentedControl
          size="sm"
          aria-label="表格密度"
          value={density}
          onValueChange={setDensity}
          options={[
            { value: 'compact', label: '紧凑' },
            { value: 'comfortable', label: '标准' },
            { value: 'spacious', label: '宽松' },
          ]}
        />
      </div>
      <Table density={density}>
        <TableHeader>
          <TableRow>
            <TableHead>节点</TableHead>
            <TableHead>角色</TableHead>
            <TableHead className="text-right">CPU</TableHead>
            <TableHead className="text-right">内存</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">k8s-sh-01</TableCell>
            <TableCell><HueTag size="sm">Ingress</HueTag></TableCell>
            <TableCell className="text-right font-glaze-mono">38%</TableCell>
            <TableCell className="text-right font-glaze-mono">12.4 GB</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">k8s-sh-02</TableCell>
            <TableCell><HueTag hue="mint" size="sm">Postgres</HueTag></TableCell>
            <TableCell className="text-right font-glaze-mono">64%</TableCell>
            <TableCell className="text-right font-glaze-mono">48.2 GB</TableCell>
          </TableRow>
          <TableRow data-state="selected">
            <TableCell className="font-medium">k8s-sg-01</TableCell>
            <TableCell><HueTag hue="aqua" size="sm">Worker</HueTag></TableCell>
            <TableCell className="text-right font-glaze-mono">72%</TableCell>
            <TableCell className="text-right font-glaze-mono">29.8 GB</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}

const TABLE_DEMO_SHOWCASE_COLUMNS = [
  createDataTableExpandColumn<TableDemoRow>(),
  createDataTableSelectColumn<TableDemoRow>(),
  ...TABLE_DEMO_COLUMNS.slice(0, 4),
]

function DataTableShowcaseDemo() {
  const [density, setDensity] = React.useState<TableDensity>('comfortable')
  const table = useDataTable({
    data: TABLE_DEMO_DATA,
    columns: TABLE_DEMO_SHOWCASE_COLUMNS,
    getRowId: (r) => r.id,
    getRowCanExpand: () => true,
    initialState: {
      pagination: { pageIndex: 0, pageSize: 4 },
      rowSelection: { s1: true, s2: true },
    },
  })
  const selectedCount = table.getFilteredSelectedRowModel().rows.length

  return (
    <div className="relative flex w-full flex-col gap-4 pb-16">
      <DataTableToolbar>
        <DataTableSearch table={table} placeholder="搜索服务或区域…" />
        <DataTableFacetFilter
          table={table}
          columnId="status"
          options={[
            { value: 'normal', label: '运行中' },
            { value: 'info', label: '灰度中' },
            { value: 'warning', label: '高负载' },
          ]}
        />
        <DataTableResetFilters table={table} />
        <div className="ml-auto flex items-center gap-2">
          <DataTableDensityToggle value={density} onValueChange={setDensity} />
          <DataTableColumnToggle table={table} />
        </div>
      </DataTableToolbar>
      <DataTable
        table={table}
        density={density}
        renderSubComponent={(row) => (
          <div className="text-sm leading-relaxed text-glaze-n700">
            <strong className="text-glaze-n900">运行备注：</strong>
            {row.original.notes}
          </div>
        )}
      />
      <DataTablePagination table={table} pageSizeOptions={[4, 6]} />
      <ActionBar position="floating" scope="container" open={selectedCount > 0}>
        <ActionBarCount count={selectedCount}>已选 {selectedCount} 条</ActionBarCount>
        <ActionBarActions>
          <Button size="sm" variant="dark-surface" onClick={() => table.setRowSelection({})}>
            巡检
          </Button>
          <ActionBarDismiss onClick={() => table.setRowSelection({})}>取消选择</ActionBarDismiss>
        </ActionBarActions>
      </ActionBar>
    </div>
  )
}

const TABLE_DEMO_COMPACT_DATA = TABLE_DEMO_DATA.slice(0, 4)

function DataTableCompactDemo() {
  const table = useDataTable({
    data: TABLE_DEMO_COMPACT_DATA,
    columns: TABLE_DEMO_COLUMNS,
    getRowId: (r) => r.id,
    manualPagination: true,
  })
  return (
    <div className="w-full">
      <DataTable table={table} density="compact" striped />
    </div>
  )
}

const SIDEBAR_HERO_PAGES: Record<string, { title: string; summary: string }> = {
  overview: { title: '总览', summary: '今日访问 12,480 · 订单 326' },
  inbox: { title: '收件箱', summary: '4 条未读' },
  'analytics/traffic': { title: '实时流量', summary: '当前在线 1,204 人' },
  'analytics/funnel': { title: '转化漏斗', summary: '下单转化率 3.8%' },
}

function SidebarHeroDemo() {
  const [active, setActive] = React.useState('overview')
  const [analyticsOpen, setAnalyticsOpen] = React.useState(true)
  const page = SIDEBAR_HERO_PAGES[active] ?? SIDEBAR_HERO_PAGES.overview

  return (
    <div className="h-112 w-full">
      <SidebarProvider contained className="[--sidebar-width-icon:68px] [--sidebar-width:236px]">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2.5 rounded-inner bg-glaze-n25 px-2.5 py-2">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-icon bg-glaze-accent-100 font-glaze-display text-xs font-medium text-glaze-accent-700">
                云帆
              </span>
              <div className="min-w-0 flex-1 overflow-hidden group-data-[state=collapsed]/sidebar:hidden">
                <div className="truncate font-glaze-display text-sm font-medium text-glaze-n900">
                  云帆科技
                </div>
                <div className="truncate text-2xs text-glaze-n600">企业版</div>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>工作台</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={active === 'overview'}
                      tooltip="总览"
                      onClick={() => setActive('overview')}
                    >
                      <House size={16} weight={active === 'overview' ? 'fill' : 'duotone'} />
                      <span>总览</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      isActive={active === 'inbox'}
                      tooltip="收件箱"
                      onClick={() => setActive('inbox')}
                    >
                      <Tray size={16} weight={active === 'inbox' ? 'fill' : 'duotone'} />
                      <span>收件箱</span>
                      <SidebarMenuBadge>
                        <CountBadge count={4} hue="coral" />
                      </SidebarMenuBadge>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuCollapsible open={analyticsOpen} onOpenChange={setAnalyticsOpen}>
                      <SidebarMenuCollapsibleTrigger isActive={active.startsWith('analytics/')}>
                        <ChartLineUp size={16} weight="duotone" />
                        <span>数据中心</span>
                      </SidebarMenuCollapsibleTrigger>
                      <SidebarMenuCollapsibleContent>
                        <SidebarMenuSub>
                          <SidebarMenuSubItem>
                            <SidebarMenuSubButton
                              isActive={active === 'analytics/traffic'}
                              onClick={() => setActive('analytics/traffic')}
                            >
                              实时流量
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                          <SidebarMenuSubItem>
                            <SidebarMenuSubButton
                              isActive={active === 'analytics/funnel'}
                              onClick={() => setActive('analytics/funnel')}
                            >
                              转化漏斗
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        </SidebarMenuSub>
                      </SidebarMenuCollapsibleContent>
                    </SidebarMenuCollapsible>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter>
            <div className="flex items-center gap-2.5 px-1.5 py-1">
              <Avatar size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
              <div className="min-w-0 flex-1 overflow-hidden group-data-[state=collapsed]/sidebar:hidden">
                <div className="truncate text-sm font-semibold text-glaze-n900">林一</div>
                <div className="truncate text-2xs text-glaze-n600">管理员</div>
              </div>
            </div>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <SidebarInset>
          <header className="flex items-center gap-2 rounded-tile bg-glaze-n0 px-3.5 py-2">
            <SidebarTrigger />
            <span className="font-glaze-display text-sm font-semibold text-glaze-n900">
              {page.title}
            </span>
          </header>
          <div className="flex flex-1 flex-col justify-center rounded-tile bg-glaze-n0 p-6">
            <span className="font-glaze-display text-lg font-semibold text-glaze-n900">
              {page.summary}
            </span>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

function SidebarVariantsDemo() {
  const [variant, setVariant] = React.useState<SidebarVariant>('floating')
  const [collapsible, setCollapsible] = React.useState<SidebarCollapsible>('icon')
  const [active, setActive] = React.useState('projects')

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <SegmentedControl
          size="sm"
          value={variant}
          onValueChange={setVariant}
          options={[
            { value: 'floating', label: '悬浮' },
            { value: 'sidebar', label: '贴边' },
            { value: 'inset', label: '内嵌' },
          ]}
        />
        <SegmentedControl
          size="sm"
          value={collapsible}
          onValueChange={setCollapsible}
          options={[
            { value: 'icon', label: '收成图标' },
            { value: 'offcanvas', label: '完全隐藏' },
          ]}
        />
      </div>

      <div className="h-84 w-full">
        <SidebarProvider
          contained
          variant={variant}
          className="[--sidebar-width-icon:68px] [--sidebar-width:216px]"
        >
          <Sidebar collapsible={collapsible}>
            <SidebarContent className="pt-3">
              <SidebarGroup>
                <SidebarGroupLabel>工作区</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={active === 'projects'}
                        tooltip="项目空间"
                        onClick={() => setActive('projects')}
                      >
                        <FolderSimple size={16} weight="duotone" />
                        <span>项目空间</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={active === 'security'}
                        tooltip="访问控制"
                        onClick={() => setActive('security')}
                      >
                        <ShieldCheck size={16} weight="duotone" />
                        <span>访问控制</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={active === 'settings'}
                        tooltip="系统设置"
                        onClick={() => setActive('settings')}
                      >
                        <GearSix size={16} weight="duotone" />
                        <span>系统设置</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            </SidebarContent>
          </Sidebar>

          <SidebarInset className={variant === 'sidebar' ? 'p-3' : undefined}>
            <div className="flex h-full flex-col gap-3 p-4">
              <div className="flex items-center gap-2">
                <SidebarTrigger />
                <span className="font-glaze-display text-sm font-semibold text-glaze-n900">
                  variant=&quot;{variant}&quot; · collapsible=&quot;{collapsible}&quot;
                </span>
              </div>
              <div className="flex-1 rounded-inner bg-glaze-n25" />
            </div>
          </SidebarInset>
        </SidebarProvider>
      </div>
    </div>
  )
}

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

function AccordionControlledDemo() {
  const allKeys = ['network', 'storage', 'security']
  const [openItems, setOpenItems] = React.useState<string[]>(['network'])
  const allOpen = openItems.length === allKeys.length

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-glaze-n600">已展开 {openItems.length} / 3 项</span>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => setOpenItems(allOpen ? [] : allKeys)}
        >
          {allOpen ? '全部收起' : '全部展开'}
        </Button>
      </div>
      <Accordion multiple value={openItems} onValueChange={(val) => setOpenItems(val as string[])}>
        <AccordionItem value="network">
          <AccordionTrigger>
            <span className="flex min-w-0 flex-col">
              网络与边缘加速
              <span className="text-xs font-normal text-glaze-n600">Anycast BGP · TLS 1.3</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            全球 42 个边缘接入点自动开启 HTTP/3 QUIC 加速与智能健康探测。
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="storage">
          <AccordionTrigger>
            <span className="flex min-w-0 flex-col">
              持久化快照策略
              <span className="text-xs font-normal text-glaze-n600">每 6 小时增量归档</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            异地双活冷备份，最快 30 秒完成卷级恢复。
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="security">
          <AccordionTrigger>
            <span className="flex min-w-0 flex-col">
              零信任访问控制
              <span className="text-xs font-normal text-glaze-n600">mTLS 双向证书校验</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            内部东西向微服务流量默认加密并按最小权限签发短期令牌。
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}

const FONT_SIZES = [
  { value: '12', label: '12 px' },
  { value: '14', label: '14 px' },
  { value: '16', label: '16 px' },
  { value: '20', label: '20 px' },
]

function ToolbarRichDemo() {
  const [formats, setFormats] = React.useState<string[]>(['bold'])
  const [align, setAlign] = React.useState<string[]>(['left'])
  const [fontSize, setFontSize] = React.useState('14')

  return (
    <div className="flex flex-col items-center gap-3">
      <Toolbar className="flex-wrap">
        <ToggleGroup size="sm" multiple value={formats} onValueChange={setFormats} className="bg-transparent p-0">
          <ToggleGroupItem value="bold" aria-label="加粗">
            <TextB size={15} weight="bold" />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="斜体">
            <TextItalic size={15} weight="bold" />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="下划线">
            <TextUnderline size={15} weight="bold" />
          </ToggleGroupItem>
        </ToggleGroup>
        <ToolbarSeparator />
        <ToggleGroup size="sm" value={align} onValueChange={setAlign} className="bg-transparent p-0">
          <ToggleGroupItem value="left" aria-label="左对齐">
            <TextAlignLeft size={15} />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="居中">
            <TextAlignCenter size={15} />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="右对齐">
            <TextAlignRight size={15} />
          </ToggleGroupItem>
        </ToggleGroup>
        <ToolbarSeparator />
        <div className="w-24">
          <Select items={FONT_SIZES} value={fontSize} onValueChange={(v) => v && setFontSize(v)}>
            <SelectTrigger size="sm" surface="white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FONT_SIZES.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Toolbar>
    </div>
  )
}

function DirectionHeroDemo() {
  const [rtl, setRtl] = React.useState(false)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
        <Switch checked={rtl} onCheckedChange={setRtl} />
        <span>从右到左</span>
      </label>
      <DirectionProvider direction={rtl ? 'rtl' : 'ltr'}>
        <div dir={rtl ? 'rtl' : 'ltr'} className="rounded-inner bg-glaze-n25 p-4">
          <Slider defaultValue={62}>
            <div className="flex items-center justify-between">
              <SliderLabel>音量</SliderLabel>
              <SliderValue>{([value]) => `${value}%`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
        </div>
      </DirectionProvider>
    </div>
  )
}

function DirectionMultiComponentsDemo() {
  const [rtl, setRtl] = React.useState(true)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
        <Switch checked={rtl} onCheckedChange={setRtl} />
        <span>从右到左</span>
      </label>
      <DirectionProvider direction={rtl ? 'rtl' : 'ltr'}>
        <div dir={rtl ? 'rtl' : 'ltr'} className="flex flex-col gap-4 rounded-inner bg-glaze-n25 p-5">
          <Tabs defaultValue="a">
            <TabsList>
              <TabsTrigger value="a">لوحة التحكم</TabsTrigger>
              <TabsTrigger value="b">التحليلات</TabsTrigger>
              <TabsTrigger value="c">الإعدادات</TabsTrigger>
            </TabsList>
          </Tabs>
          <Input surface="white" placeholder="ابحث عن المكونات..." />
          <Progress value={74}>
            <ProgressLabel>نسبة الإنجاز</ProgressLabel>
            <ProgressValue />
          </Progress>
        </div>
      </DirectionProvider>
    </div>
  )
}

function PaginationInteractiveDemo() {
  const [page, setPage] = React.useState(4)
  const totalPages = 12
  return (
    <div className="flex flex-col items-center gap-3">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationFirst disabled={page <= 1} onClick={() => setPage(1)} />
          </PaginationItem>
          <PaginationItem>
            <PaginationPrevious disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} />
          </PaginationItem>
          {getPaginationRange(page, totalPages).map((item, idx) => (
            <PaginationItem key={item === 'ellipsis' ? `el-${idx}` : item}>
              {item === 'ellipsis' ? (
                <PaginationEllipsis />
              ) : (
                <PaginationLink isActive={item === page} onClick={() => setPage(item)}>
                  {item}
                </PaginationLink>
              )}
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationLast disabled={page >= totalPages} onClick={() => setPage(totalPages)} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
      <span className="text-xs text-glaze-n600 tabular-nums">
        第 {page} / {totalPages} 页
      </span>
    </div>
  )
}

function StepperInteractiveDemo() {
  const [step, setStep] = React.useState(1)
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Stepper value={step} orientation="vertical">
        <StepperItem value={0}>
          <StepperSeparator />
          <StepperIndicator />
          <StepperContent>
            <StepperTitle>选择区域</StepperTitle>
            <StepperSummary>华东 · 上海（cn-shanghai）</StepperSummary>
          </StepperContent>
        </StepperItem>
        <StepperItem value={1}>
          <StepperSeparator />
          <StepperIndicator />
          <StepperContent>
            <StepperTitle>配置规格</StepperTitle>
            <StepperDescription>选择节点数量与内存配额</StepperDescription>
            <StepperSummary>4 节点 · 16 GB</StepperSummary>
          </StepperContent>
        </StepperItem>
        <StepperItem value={2}>
          <StepperSeparator />
          <StepperIndicator />
          <StepperContent>
            <StepperTitle>确认创建</StepperTitle>
            <StepperDescription>核对费用并启动集群</StepperDescription>
          </StepperContent>
        </StepperItem>
      </Stepper>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" disabled={step <= 0} onClick={() => setStep((s) => s - 1)}>
          上一步
        </Button>
        <Button size="sm" disabled={step >= 3} onClick={() => setStep((s) => s + 1)}>
          {step >= 2 ? '完成' : '下一步'}
        </Button>
      </div>
    </div>
  )
}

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

function DataTableHeaderRowClickDemo() {
  const [selectedRow, setSelectedRow] = React.useState<string | null>(null)
  const columns = React.useMemo(
    () =>
      TABLE_DEMO_HELPER.columns([
        TABLE_DEMO_HELPER.accessor('service', {
          header: ({ column }) => <DataTableColumnHeader column={column}>服务名称</DataTableColumnHeader>,
        }),
        TABLE_DEMO_HELPER.accessor('region', { header: '区域' }),
        TABLE_DEMO_HELPER.accessor('latency', {
          header: ({ column }) => <DataTableColumnHeader column={column}>P99 延迟</DataTableColumnHeader>,
          meta: { numeric: true },
          cell: (info) => `${info.getValue()} ms`,
        }),
        TABLE_DEMO_HELPER.accessor('status', {
          header: '状态',
          cell: ({ row }) => (
            <StatusPill status={row.original.status} size="sm">{row.original.statusLabel}</StatusPill>
          ),
        }),
      ]),
    [],
  )
  const table = useDataTable({ data: TABLE_DEMO_DATA, columns, manualPagination: true })

  return (
    <div className="flex w-full flex-col gap-3">
      <DataTableHeader>
        <div>
          <DataTableTitle>核心服务列表</DataTableTitle>
          <DataTableDescription>
            {selectedRow ? `当前点击行：${selectedRow}` : '点击任意行查看详情'}
          </DataTableDescription>
        </div>
        <DataTableActions>
          <Button size="sm" variant="secondary" onClick={() => setSelectedRow(null)}>重置选中</Button>
        </DataTableActions>
      </DataTableHeader>
      <DataTable
        table={table}
        stickyHeader
        className="[&_[data-slot=table-container]]:max-h-56"
        onRowClick={(row) => setSelectedRow(`${row.service}（${row.region}）`)}
      />
    </div>
  )
}

function DataTableLoadingEmptyDemo() {
  const [mode, setMode] = React.useState<'loading' | 'empty'>('loading')
  const columns = React.useMemo(
    () =>
      TABLE_DEMO_HELPER.columns([
        TABLE_DEMO_HELPER.accessor('service', { header: '服务名称' }),
        TABLE_DEMO_HELPER.accessor('region', { header: '区域' }),
        TABLE_DEMO_HELPER.accessor('latency', { header: '延迟', meta: { numeric: true } }),
      ]),
    [],
  )
  const table = useDataTable({ data: [], columns, manualPagination: true })

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex items-center gap-2">
        <SegmentedControl
          size="sm"
          value={mode}
          onValueChange={(v) => setMode(v as 'loading' | 'empty')}
          options={[
            { value: 'loading', label: '加载骨架屏' },
            { value: 'empty', label: '自定义空态' },
          ]}
        />
      </div>
      <DataTable
        table={table}
        loading={mode === 'loading'}
        empty={
          <div className="flex flex-col items-center gap-1 py-6 text-center">
            <span className="text-sm font-semibold text-glaze-n900">暂无告警服务</span>
            <span className="text-xs text-glaze-n600">当前筛选条件下没有需要处理的实例</span>
          </div>
        }
      />
    </div>
  )
}

function SidebarStatusReadout() {
  const { open, toggleSidebar } = useSidebar()
  return (
    <div className="flex items-center gap-2">
      <HueTag size="xs">{open ? '侧栏已展开' : '侧栏已收起'}</HueTag>
      <Button size="sm" variant="secondary" onClick={toggleSidebar}>切换侧栏</Button>
    </div>
  )
}

function SidebarActionsDemo() {
  const [active, setActive] = React.useState('overview')
  return (
    <div className="h-80 w-full overflow-hidden rounded-tile border border-glaze-n150">
      <SidebarProvider contained variant="sidebar" className="min-h-full [--sidebar-width:220px]">
        <Sidebar collapsible="icon">
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>工作空间</SidebarGroupLabel>
              <SidebarGroupAction aria-label="新建分组">
                <Plus size={14} weight="bold" />
              </SidebarGroupAction>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive={active === 'overview'} onClick={() => setActive('overview')} tooltip="总览">
                      <House size={16} />
                      <span>总览</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>4</SidebarMenuBadge>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive={active === 'logs'} onClick={() => setActive('logs')} tooltip="日志">
                      <Terminal size={16} />
                      <span>日志流</span>
                    </SidebarMenuButton>
                    <SidebarMenuAction showOnHover aria-label="更多操作">
                      <DotsThree size={16} weight="bold" />
                    </SidebarMenuAction>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
            <SidebarSeparator />
            <SidebarGroup>
              <SidebarGroupLabel>加载骨架</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem><SidebarMenuSkeleton showIcon /></SidebarMenuItem>
                  <SidebarMenuItem><SidebarMenuSkeleton /></SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="p-4">
          <div className="flex items-center justify-between">
            <SidebarTrigger />
            <SidebarStatusReadout />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </div>
  )
}

function PaginationLabeledDemo() {
  const [page, setPage] = React.useState(2)
  return (
    <Pagination size="md">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            上一页
          </PaginationPrevious>
        </PaginationItem>
        {[1, 2, 3, 4].map((p) => (
          <PaginationItem key={p}>
            <PaginationLink isActive={p === page} onClick={() => setPage(p)}>
              {p}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext disabled={page >= 4} onClick={() => setPage((p) => p + 1)}>
            下一页
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

function TreeViewCheckboxesDemo() {
  const [checked, setChecked] = React.useState<Record<string, boolean>>({
    'perm/read': true,
    'perm/write': true,
    'perm/deploy': false,
  })
  const toggle = (key: string) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }))
  const count = Object.values(checked).filter(Boolean).length

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <TreeView defaultExpanded={['perm']}>
        <TreeViewItem value="perm" branch>
          <TreeViewItemTrigger>项目权限</TreeViewItemTrigger>
          <TreeViewItemContent>
            {[
              { id: 'perm/read', label: '只读查看' },
              { id: 'perm/write', label: '修改配置' },
              { id: 'perm/deploy', label: '发布到生产' },
            ].map((item) => (
              <TreeViewItem key={item.id} value={item.id}>
                <TreeViewItemTrigger hideIcon>
                  <TreeViewCheckbox
                    checked={Boolean(checked[item.id])}
                    onCheckedChange={() => toggle(item.id)}
                  />
                  <span>{item.label}</span>
                </TreeViewItemTrigger>
              </TreeViewItem>
            ))}
          </TreeViewItemContent>
        </TreeViewItem>
      </TreeView>
      <span className="text-xs text-glaze-n600">已勾选 {count} 项权限</span>
    </div>
  )
}

function TreeViewControlledDemo() {
  const [selectedId, setSelectedId] = React.useState('svc/gateway')
  const [expandedIds, setExpandedIds] = React.useState<string[]>(['svc', 'svc/edge'])

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setExpandedIds(['svc', 'svc/edge'])}>
          全部展开
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setExpandedIds([])}>
          全部收起
        </Button>
      </div>
      <TreeView
        value={selectedId}
        onValueChange={setSelectedId}
        expanded={expandedIds}
        onExpandedChange={setExpandedIds}
      >
        <TreeViewItem value="svc" branch>
          <TreeViewItemTrigger icon={<FolderSimple size={15} weight="duotone" className="text-glaze-n600" />}>
            集群服务
          </TreeViewItemTrigger>
          <TreeViewItemContent>
            <TreeViewItem value="svc/edge" branch>
              <TreeViewItemTrigger icon={<Pulse size={15} weight="duotone" className="text-glaze-accent-700" />}>
                边缘接入层
              </TreeViewItemTrigger>
              <TreeViewItemContent>
                <TreeViewItem value="svc/gateway">
                  <TreeViewItemTrigger icon={<ShieldCheck size={15} weight="duotone" className="text-glaze-mint-700" />}>
                    <span>api-gateway</span>
                    <HueTag hue="mint" size="xs" className="ml-auto">健康</HueTag>
                  </TreeViewItemTrigger>
                </TreeViewItem>
              </TreeViewItemContent>
            </TreeViewItem>
          </TreeViewItemContent>
        </TreeViewItem>
      </TreeView>
      <span className="font-glaze-mono text-xs text-glaze-n600">选中节点：{selectedId}</span>
    </div>
  )
}

const TRIPS = [
  { name: '莫干山竹海徒步', days: '2 天 1 晚', price: '¥680', tone: 'mint', icon: <MountainIcon /> },
  { name: '舟山海岛露营', days: '3 天 2 晚', price: '¥1,280', tone: 'sky', icon: <TentIcon /> },
  { name: '千岛湖环湖骑行', days: '2 天 1 晚', price: '¥760', tone: 'peach', icon: <BicycleIcon /> },
  { name: '安吉茶园采茶', days: '1 天', price: '¥320', tone: 'lemon', icon: <LeafIcon /> },
  { name: '太湖帆船体验', days: '1 天', price: '¥450', tone: 'aqua', icon: <SailboatIcon /> },
] as const

function CarouselHeroDemo() {
  return (
    <Carousel aria-label="周末线路" opts={{ align: 'start' }} className="max-w-2xl">
      <CarouselContent>
        {TRIPS.map((trip) => (
          <CarouselItem key={trip.name} className="basis-4/5 sm:basis-1/2">
            <Tile tone={trip.tone} className="h-full">
              <FeatureIcon hue={trip.tone}>{trip.icon}</FeatureIcon>
              <div>
                <div className="text-xl font-semibold tracking-tight">{trip.name}</div>
                <div className="mt-1 flex justify-between text-sm text-(--tile-soft)">
                  <span>{trip.days}</span>
                  <span className="font-medium">{trip.price} 起</span>
                </div>
              </div>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselPrevious />
        <CarouselIndicators />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}

const PRODUCTS = [
  { name: '降噪耳机', price: '¥1,299', icon: <HeadphonesIcon /> },
  { name: '机械键盘', price: '¥599', icon: <KeyboardIcon /> },
  { name: '护眼台灯', price: '¥239', icon: <LampIcon /> },
  { name: '拍立得相机', price: '¥749', icon: <CameraIcon /> },
  { name: '胶囊咖啡机', price: '¥899', icon: <CoffeeMachineIcon /> },
  { name: '双人帐篷', price: '¥469', icon: <TentIcon /> },
]

function CarouselMultipleDemo() {
  return (
    <Carousel aria-label="猜你喜欢" opts={{ align: 'start', slidesToScroll: 'auto' }}>
      <CarouselContent>
        {PRODUCTS.map((product) => (
          <CarouselItem key={product.name} className="basis-1/2 sm:basis-1/3">
            <Tile className="h-full">
              <FeatureIcon>{product.icon}</FeatureIcon>
              <div>
                <div className="text-sm text-glaze-n700">{product.name}</div>
                <div className="text-xl font-semibold tracking-tight">{product.price}</div>
              </div>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselPrevious />
        <CarouselIndicators />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}

const REVIEWS = [
  { name: '周敏', room: '湖景大床房', text: '推开窗就是湖，早餐的片儿川很地道，下次还住这间。' },
  { name: '陈浩', room: '家庭套房', text: '前台帮忙订了游船，孩子玩得很开心，退房也很快。' },
  { name: '林一', room: '庭院双床房', text: '离地铁站走路五分钟，晚上很安静，枕头可以换。' },
]

function CarouselCount() {
  const { value, count } = useCarousel()
  return (
    <span className="mr-1 text-xs text-glaze-n600">{count > 0 && `${value + 1} / ${count}`}</span>
  )
}

function CarouselHeaderDemo() {
  return (
    <Tile className="min-h-0 w-full max-w-md">
      <Carousel aria-labelledby="reviews-title">
        <div className="flex items-center gap-2">
          <h3 id="reviews-title" className="m-0 flex-1 text-xl font-semibold tracking-tight">
            住客评价
          </h3>
          <CarouselCount />
          <CarouselPrevious className="h-8 w-8" />
          <CarouselNext className="h-8 w-8" />
        </div>
        <CarouselContent>
          {REVIEWS.map((review) => (
            <CarouselItem key={review.name}>
              <p className="m-0 text-base text-glaze-n900">{review.text}</p>
              <p className="m-0 mt-3 text-sm text-glaze-n600">
                {review.name} · {review.room}
              </p>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </Tile>
  )
}

const TOUR = [
  { title: '创建日程', text: '在日历上按住拖动，选好起止时间。', icon: <CalendarCheckIcon /> },
  { title: '邀请同事', text: '输入姓名，空闲时间会自动对齐。', icon: <UsersIcon /> },
  { title: '打开提醒', text: '会议开始前 10 分钟收到通知。', icon: <BellRingIcon /> },
]

function CarouselControlledDemo() {
  const [step, setStep] = React.useState(0)
  const last = step === TOUR.length - 1

  return (
    <Tile className="w-full max-w-sm gap-5">
      <Carousel aria-label="新手引导" value={step} onValueChange={setStep}>
        <CarouselContent>
          {TOUR.map((item) => (
            <CarouselItem key={item.title} className="flex flex-col items-center text-center">
              <FeatureIcon size="xl">{item.icon}</FeatureIcon>
              <h3 className="m-0 mt-4 text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="m-0 mt-1 text-sm text-glaze-n600">{item.text}</p>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselControls>
          <CarouselIndicators />
        </CarouselControls>
      </Carousel>
      <div className="flex justify-between">
        <Button variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
          上一步
        </Button>
        <Button onClick={() => setStep(last ? 0 : step + 1)}>{last ? '重新查看' : '下一步'}</Button>
      </div>
    </Tile>
  )
}

const BANNERS = [
  { title: '年货节满 300 减 50', text: '1 月 5 日 – 1 月 12 日', tone: 'ink' },
  { title: '新会员首单包邮', text: '注册后 7 天内有效', tone: 'lilac-dark' },
  { title: '旧机换新最高补 800', text: '手机、平板、笔记本', tone: 'aqua-dark' },
] as const

function CarouselLoopDemo() {
  return (
    <Carousel aria-label="活动" opts={{ loop: true }} className="glaze-on-dark max-w-2xl">
      <CarouselContent>
        {BANNERS.map((banner) => (
          <CarouselItem key={banner.title}>
            <Tile
              tone={banner.tone}
              className="h-full items-center justify-center px-16 text-center"
            >
              <div className="text-2xl font-semibold tracking-tight">{banner.title}</div>
              <div className="mt-2 text-sm text-(--tile-soft)">{banner.text}</div>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        variant="dark-surface"
        className="absolute top-1/2 left-4 -translate-y-1/2"
      />
      <CarouselNext
        variant="dark-surface"
        className="absolute top-1/2 right-4 -translate-y-1/2"
      />
      <CarouselIndicators className="absolute inset-x-0 bottom-3" />
    </Carousel>
  )
}

const NOTICES = [
  { title: '电梯检修', text: '12 月 26 日 9:00 – 12:00，2 号楼', time: '今天' },
  { title: '停水通知', text: '12 月 27 日 14:00 – 17:00，全小区', time: '昨天' },
  { title: '快递柜搬迁', text: '新位置在南门岗亭旁', time: '12 月 21 日' },
  { title: '元旦值班安排', text: '物业前台 8:00 – 20:00', time: '12 月 20 日' },
]

function CarouselVerticalDemo() {
  return (
    <Carousel
      aria-label="小区公告"
      orientation="vertical"
      opts={{ align: 'start' }}
      className="max-w-lg"
    >
      <CarouselContent className="h-64">
        {NOTICES.map((notice) => (
          <CarouselItem key={notice.title} className="basis-1/2">
            <Tile className="h-full min-h-0 justify-center gap-1 px-5 py-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-base font-semibold">{notice.title}</span>
                <span className="text-xs text-glaze-n600">{notice.time}</span>
              </div>
              <div className="text-sm text-glaze-n600">{notice.text}</div>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselPrevious />
        <CarouselIndicators />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}

export const NAVIGATION_DEMOS: Record<string, ComponentDemoGroup> = {
  tabs: {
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
                <Pulse size={15} weight="bold" />
                <span>实时监控</span>
              </TabsTrigger>
              <TabsTrigger value="alerts">
                <ChartLineUp size={15} weight="bold" />
                <span>告警</span>
                <CountBadge count={3} hue="coral" />
              </TabsTrigger>
              <TabsTrigger value="terminal">
                <Terminal size={15} weight="bold" />
                <span>终端</span>
              </TabsTrigger>
            </TabsList>
            <TabsContent value="activity" className="rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
              14 个边缘节点在线，平均心跳延迟 11ms。
            </TabsContent>
            <TabsContent value="alerts" className="rounded-inner bg-glaze-n25 p-4 text-sm text-glaze-n700">
              3 条未确认告警待处理（NAS 卷水位与证书续期提醒）。
            </TabsContent>
            <TabsContent value="terminal" className="rounded-inner bg-glaze-n25 p-4 font-glaze-mono text-xs text-glaze-n900">
              $ kubectl get nodes --context prod-shanghai
            </TabsContent>
          </Tabs>
        ),
        code: `import { ChartLineUp, Pulse } from '@phosphor-icons/react'
import { CountBadge } from '@/components/ui/count-badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  return (
    <Tabs defaultValue="activity">
      <TabsList>
        <TabsTrigger value="activity">
          <Pulse size={15} weight="bold" />
          <span>实时监控</span>
        </TabsTrigger>
        <TabsTrigger value="alerts">
          <ChartLineUp size={15} weight="bold" />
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
                <Code size={15} weight="bold" />
                <span>源码</span>
              </TabsTrigger>
              <TabsTrigger value="docs">
                <FileText size={15} weight="bold" />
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
  },

  accordion: {
    hero: {
      render: () => (
        <div className="w-full max-w-md">
          <Accordion defaultValue={['a']}>
            <AccordionItem value="a">
              <AccordionTrigger>怎么申请发票？</AccordionTrigger>
              <AccordionContent>
                付款后在「订单详情」里申请，电子发票 1 个工作日内发到邮箱。
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="b">
              <AccordionTrigger>可以用哪些方式付款？</AccordionTrigger>
              <AccordionContent>
                支付宝、微信支付和银行卡。企业客户可以对公转账。
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="c">
              <AccordionTrigger>订阅可以随时取消吗？</AccordionTrigger>
              <AccordionContent>
                可以。取消后当前计费周期内仍可使用，到期不再续费。
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      ),
      code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export function Example() {
  return (
    <Accordion defaultValue={['a']}>
      <AccordionItem value="a">
        <AccordionTrigger>怎么申请发票？</AccordionTrigger>
        <AccordionContent>
          付款后在「订单详情」里申请，电子发票 1 个工作日内发到邮箱。
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>可以用哪些方式付款？</AccordionTrigger>
        <AccordionContent>
          支付宝、微信支付和银行卡。企业客户可以对公转账。
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`,
    },
    examples: [
      {
        id: 'multiple-controlled',
        title: '多项展开',
        render: () => <AccordionControlledDemo />,
        code: `import * as React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'

export function Example() {
  const [openItems, setOpenItems] = React.useState<string[]>(['network'])
  return (
    <div className="flex flex-col gap-3">
      <Button size="sm" variant="secondary" onClick={() => setOpenItems(['network', 'storage'])}>
        全部展开
      </Button>
      <Accordion multiple value={openItems} onValueChange={(v) => setOpenItems(v as string[])}>
        <AccordionItem value="network">
          <AccordionTrigger>
            <span className="flex min-w-0 flex-col">
              网络与边缘加速
              <span className="text-xs font-normal text-glaze-n600">Anycast BGP · TLS 1.3</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            全球 42 个边缘接入点自动开启 HTTP/3 加速。
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="storage">
          <AccordionTrigger>
            <span className="flex min-w-0 flex-col">
              持久化快照策略
              <span className="text-xs font-normal text-glaze-n600">每 6 小时增量归档</span>
            </span>
          </AccordionTrigger>
          <AccordionContent>
            异地双活冷备份，秒级恢复。
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}`,
      },
      {
        id: 'rich-subtitle',
        title: '副标题',
        render: () => (
          <div className="w-full max-w-md">
            <Accordion defaultValue={['node-1']}>
              <AccordionItem value="node-1">
                <AccordionTrigger>
                  <span className="flex min-w-0 flex-col">
                    华东主集群 · cn-sh-01
                    <span className="text-xs font-normal text-glaze-n600">14 节点在线 · 延迟 11ms</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <StatusPill status="normal" size="sm">健康检查通过</StatusPill>
                    <HueTag tone="neutral" size="xs">Kubernetes 1.31</HueTag>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="node-2">
                <AccordionTrigger>
                  <span className="flex min-w-0 flex-col">
                    亚太边缘集群 · ap-sg-02
                    <span className="text-xs font-normal text-glaze-n600">6 节点在线 · 磁盘水位 84%</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <StatusPill status="warning" size="sm">建议扩容存储卷</StatusPill>
                    <HueTag tone="neutral" size="xs">自动伸缩开启</HueTag>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        ),
        code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <Accordion defaultValue={['node-1']}>
      <AccordionItem value="node-1">
        <AccordionTrigger>
          <span className="flex min-w-0 flex-col">
            华东主集群
            <span className="text-xs font-normal text-glaze-n600">14 节点在线 · 延迟 11ms</span>
          </span>
        </AccordionTrigger>
        <AccordionContent>
          <StatusPill status="normal" size="sm">健康检查通过</StatusPill>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`,
      },
      {
        id: 'disabled-item',
        title: '禁用单项',
        render: () => (
          <div className="w-full max-w-md">
            <Accordion defaultValue={['basic']}>
              <AccordionItem value="basic">
                <AccordionTrigger>基础配置</AccordionTrigger>
                <AccordionContent>支持自由修改实例规格与自动备份周期。</AccordionContent>
              </AccordionItem>
              <AccordionItem value="enterprise" disabled>
                <AccordionTrigger>专属合规审计（企业版）</AccordionTrigger>
                <AccordionContent>未开通</AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        ),
        code: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'

export function Example() {
  return (
    <Accordion defaultValue={['basic']}>
      <AccordionItem value="basic">
        <AccordionTrigger>基础配置</AccordionTrigger>
        <AccordionContent>支持自由修改实例规格与自动备份周期。</AccordionContent>
      </AccordionItem>
      <AccordionItem value="enterprise" disabled>
        <AccordionTrigger>专属合规审计（企业版）</AccordionTrigger>
        <AccordionContent>未开通</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`,
      },
    ],
  },

  collapsible: {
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
  },

  toolbar: {
    hero: {
      render: () => (
        <Toolbar>
          <ToolbarGroup>
            <ToolbarButton aria-label="加粗"><TextB size={16} weight="bold" /></ToolbarButton>
            <ToolbarButton aria-label="斜体"><TextItalic size={16} weight="bold" /></ToolbarButton>
            <ToolbarButton aria-label="下划线"><TextUnderline size={16} weight="bold" /></ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarLink href="#preview" onClick={(e) => e.preventDefault()}>帮助</ToolbarLink>
        </Toolbar>
      ),
      code: `import { TextB, TextItalic, TextUnderline } from '@phosphor-icons/react'
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarLink, ToolbarSeparator } from '@/components/ui/toolbar'

export function Example() {
  return (
    <Toolbar>
      <ToolbarGroup>
        <ToolbarButton aria-label="加粗"><TextB size={16} weight="bold" /></ToolbarButton>
        <ToolbarButton aria-label="斜体"><TextItalic size={16} weight="bold" /></ToolbarButton>
        <ToolbarButton aria-label="下划线"><TextUnderline size={16} weight="bold" /></ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarLink href="#docs">帮助</ToolbarLink>
    </Toolbar>
  )
}`,
    },
    examples: [
      {
        id: 'rich-editor',
        title: '编辑器工具栏',
        render: () => <ToolbarRichDemo />,
        code: `import * as React from 'react'
import { TextB, TextItalic } from '@phosphor-icons/react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Toolbar, ToolbarSeparator } from '@/components/ui/toolbar'

const FONT_SIZES = [
  { value: '14', label: '14 px' },
  { value: '16', label: '16 px' },
]

export function Example() {
  const [formats, setFormats] = React.useState(['bold'])
  const [fontSize, setFontSize] = React.useState('14')
  return (
    <Toolbar>
      <ToggleGroup size="sm" multiple value={formats} onValueChange={setFormats} className="bg-transparent p-0">
        <ToggleGroupItem value="bold" aria-label="加粗"><TextB size={15} /></ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="斜体"><TextItalic size={15} /></ToggleGroupItem>
      </ToggleGroup>
      <ToolbarSeparator />
      <Select items={FONT_SIZES} value={fontSize} onValueChange={(v) => v && setFontSize(v)}>
        <SelectTrigger size="sm" surface="white" className="w-24">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {FONT_SIZES.map((o) => (
            <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Toolbar>
  )
}`,
      },
      {
        id: 'disabled-items',
        title: '分组与禁用',
        minHeight: 150,
        render: () => (
          <Toolbar>
            <ToolbarGroup>
              <ToolbarButton>撤销</ToolbarButton>
              <ToolbarButton disabled>重做</ToolbarButton>
            </ToolbarGroup>
            <ToolbarSeparator />
            <ToolbarGroup>
              <ToolbarButton>格式化</ToolbarButton>
              <ToolbarButton>导出</ToolbarButton>
            </ToolbarGroup>
          </Toolbar>
        ),
        code: `import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from '@/components/ui/toolbar'

export function Example() {
  return (
    <Toolbar>
      <ToolbarGroup>
        <ToolbarButton>撤销</ToolbarButton>
        <ToolbarButton disabled>重做</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarButton>格式化</ToolbarButton>
      </ToolbarGroup>
    </Toolbar>
  )
}`,
      },
      {
        id: 'input-and-vertical',
        title: '内置输入框与纵向工具栏',
        description: 'ToolbarInput 在工具栏中嵌入搜索框；orientation="vertical" 改为纵向排布。',
        render: () => (
          <div className="flex flex-wrap items-center gap-6">
            <Toolbar>
              <ToolbarInput placeholder="过滤日志…" className="w-40" />
              <ToolbarSeparator />
              <ToolbarButton>刷新</ToolbarButton>
            </Toolbar>
            <Toolbar orientation="vertical" className="flex-col rounded-inner">
              <ToolbarButton aria-label="加粗"><TextB size={15} weight="bold" /></ToolbarButton>
              <ToolbarButton aria-label="斜体"><TextItalic size={15} weight="bold" /></ToolbarButton>
              <ToolbarButton aria-label="下划线"><TextUnderline size={15} weight="bold" /></ToolbarButton>
            </Toolbar>
          </div>
        ),
        code: `import { TextB, TextItalic, TextUnderline } from '@phosphor-icons/react'
import { Toolbar, ToolbarButton, ToolbarInput, ToolbarSeparator } from '@/components/ui/toolbar'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <Toolbar>
        <ToolbarInput placeholder="过滤日志…" className="w-40" />
        <ToolbarSeparator />
        <ToolbarButton>刷新</ToolbarButton>
      </Toolbar>
      <Toolbar orientation="vertical" className="flex-col rounded-inner">
        <ToolbarButton aria-label="加粗"><TextB size={15} /></ToolbarButton>
        <ToolbarButton aria-label="斜体"><TextItalic size={15} /></ToolbarButton>
        <ToolbarButton aria-label="下划线"><TextUnderline size={15} /></ToolbarButton>
      </Toolbar>
    </div>
  )
}`,
      },
    ],
  },

  'scroll-area': {
    hero: {
      render: () => (
        <ScrollArea className="h-44 w-full max-w-md rounded-inner bg-glaze-n25 p-4">
          <div className="flex flex-col gap-2.5">
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i} className="flex items-center justify-between rounded-control bg-glaze-n0 px-3.5 py-2.5 text-sm">
                <span className="font-semibold">集群事件记录 #{i + 1}</span>
                <span className="text-glaze-n600">12:0{i}</span>
              </div>
            ))}
          </div>
        </ScrollArea>
      ),
      code: `import { ScrollArea } from '@/components/ui/scroll-area'

export function Example() {
  return (
    <ScrollArea className="h-44 rounded-inner bg-glaze-n25 p-4">
      <div className="flex flex-col gap-2.5">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="rounded-control bg-glaze-n0 px-3.5 py-2.5 text-sm">
            集群事件记录 #{i + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}`,
    },
    examples: [
      {
        id: 'horizontal-gallery',
        title: '横向滚动',
        description: '内层设 w-max，children 里加横向 ScrollBar。',
        render: () => (
          <ScrollArea className="w-full max-w-lg rounded-inner bg-glaze-n25 p-4">
            <div className="flex w-max gap-3 pb-1">
              {(['accent', 'sky', 'mint', 'peach', 'lilac', 'rose', 'aqua'] as const).map((hue, idx) => (
                <div
                  key={hue}
                  className="flex h-24 w-32 shrink-0 flex-col justify-between rounded-inner bg-glaze-n0 p-3"
                >
                  <HueTag hue={hue} size="xs">{hue}</HueTag>
                  <span className="font-glaze-display text-lg font-semibold">0{idx + 1}</span>
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        ),
        code: `import { HueTag } from '@/components/ui/hue-tag'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'

export function Example() {
  return (
    <ScrollArea className="w-full max-w-lg rounded-inner bg-glaze-n25 p-4">
      <div className="flex w-max gap-3">
        {(['sky', 'mint', 'peach', 'lilac', 'rose'] as const).map((hue) => (
          <div key={hue} className="h-24 w-32 shrink-0 rounded-inner bg-glaze-n0 p-3">
            <HueTag hue={hue} size="xs">{hue}</HueTag>
          </div>
        ))}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}`,
      },
      {
        id: 'both-axes',
        title: '双向滚动',
        render: () => (
          <ScrollArea className="h-44 w-full max-w-lg rounded-inner bg-glaze-n25 p-3">
            <div className="w-[640px] rounded-inner bg-glaze-n0 p-3 text-xs">
              <div className="grid grid-cols-5 border-b border-glaze-n150 pb-2 font-medium text-glaze-n600">
                <span>节点</span>
                <span>区域</span>
                <span>CPU</span>
                <span>内存</span>
                <span>P95 延迟</span>
              </div>
              {Array.from({ length: 8 }, (_, i) => (
                <div key={i} className="grid grid-cols-5 border-b border-glaze-n50 py-2 last:border-0">
                  <span className="font-medium">edge-0{i + 1}</span>
                  <span>cn-shanghai</span>
                  <span>{24 + i * 5}%</span>
                  <span>{41 + i * 3}%</span>
                  <span>{12 + i}ms</span>
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        ),
        code: `import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'

export function Example() {
  return (
    <ScrollArea className="h-44 w-full max-w-lg rounded-inner bg-glaze-n25 p-3">
      <div className="w-[640px] rounded-inner bg-glaze-n0 p-4">
        {/* 宽表格内容 */}
      </div>
      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )
}`,
      },
    ],
  },

  separator: {
    hero: {
      render: () => (
        <div className="flex w-full max-w-sm flex-col gap-4">
          <div className="text-sm font-medium">账户设置</div>
          <Separator />
          <div className="flex h-6 items-center gap-3 text-sm text-glaze-n700">
            <span>资料</span>
            <Separator orientation="vertical" />
            <span>安全</span>
            <Separator orientation="vertical" />
            <span>通知</span>
          </div>
        </div>
      ),
      code: `import { Separator } from '@/components/ui/separator'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <div>账户设置</div>
      <Separator />
      <div className="flex h-6 items-center gap-3">
        <span>资料</span>
        <Separator orientation="vertical" />
        <span>安全</span>
      </div>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'card-sections',
        title: '卡片内分隔',
        surface: 'canvas',
        render: () => (
          <Tile tone="white" className="w-full max-w-sm">
            <div className="flex items-center justify-between">
              <span className="font-glaze-display text-base font-semibold text-glaze-n900">华东主集群</span>
              <HueTag hue="mint" size="xs">运行中</HueTag>
            </div>
            <p className="m-0 mt-1 text-sm text-glaze-n700">cn-sh-01 · Kubernetes 1.31</p>
            <Separator className="my-4" />
            <div className="flex h-5 items-center justify-between text-xs font-medium text-glaze-n600">
              <span>14 节点</span>
              <Separator orientation="vertical" />
              <span>326 容器</span>
              <Separator orientation="vertical" />
              <span>可用率 99.98%</span>
            </div>
          </Tile>
        ),
        code: `import { Separator } from '@/components/ui/separator'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="white">
      <div className="font-semibold">华东主集群</div>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-3 text-xs">
        <span>14 节点</span>
        <Separator orientation="vertical" />
        <span>326 容器</span>
      </div>
    </Tile>
  )
}`,
      },
      {
        id: 'action-bar',
        title: '操作栏分隔',
        minHeight: 140,
        render: () => (
          <div className="flex h-10 items-center gap-3 rounded-full bg-glaze-n25 px-4">
            <span className="text-sm font-semibold text-glaze-n900">在线 14</span>
            <Separator orientation="vertical" className="h-4" />
            <span className="text-sm font-medium text-glaze-n700">P95 18ms</span>
            <Separator orientation="vertical" className="h-4" />
            <Button size="sm" variant="soft">刷新</Button>
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export function Example() {
  return (
    <div className="flex h-10 items-center gap-3 rounded-full bg-glaze-n25 px-4">
      <span>在线 14</span>
      <Separator orientation="vertical" className="h-4" />
      <span>P95 18ms</span>
      <Separator orientation="vertical" className="h-4" />
      <Button size="sm" variant="soft">刷新</Button>
    </div>
  )
}`,
      },
    ],
  },

  'direction-provider': {
    hero: {
      render: () => <DirectionHeroDemo />,
      code: `import * as React from 'react'
import { DirectionProvider } from '@/components/ui/direction-provider'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'

export function Example() {
  const [rtl, setRtl] = React.useState(false)
  return (
    <div className="flex flex-col gap-4">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Switch checked={rtl} onCheckedChange={setRtl} />
        从右到左
      </label>
      <DirectionProvider direction={rtl ? 'rtl' : 'ltr'}>
        <div dir={rtl ? 'rtl' : 'ltr'}>
          <Slider defaultValue={62}>
            <div className="flex items-center justify-between">
              <SliderLabel>音量</SliderLabel>
              <SliderValue>{([value]) => \`\${value}%\`}</SliderValue>
            </div>
            <SliderControl />
          </Slider>
        </div>
      </DirectionProvider>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'multi-components-rtl',
        title: 'RTL 适配',
        description: '除了 direction，外层元素也要设 dir="rtl"。',
        render: () => <DirectionMultiComponentsDemo />,
        code: `import { DirectionProvider } from '@/components/ui/direction-provider'
import { Input } from '@/components/ui/input'
import { Progress, ProgressValue } from '@/components/ui/progress'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

export function Example() {
  return (
    <DirectionProvider direction="rtl">
      <div dir="rtl" className="flex flex-col gap-4">
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">لوحة التحكم</TabsTrigger>
            <TabsTrigger value="b">التحليلات</TabsTrigger>
          </TabsList>
        </Tabs>
        <Input placeholder="ابحث..." />
        <Progress value={74}>
          <ProgressValue />
        </Progress>
      </div>
    </DirectionProvider>
  )
}`,
      },
      {
        id: 'side-by-side-override',
        title: '方向对比',
        align: 'start',
        render: () => (
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
            <DirectionProvider direction="ltr">
              <div dir="ltr" className="flex flex-col gap-3 rounded-inner bg-glaze-n25 p-4">
                <span className="text-xs font-medium text-glaze-n600">从左到右</span>
                <Slider defaultValue={70}>
                  <div className="flex items-center justify-between">
                    <SliderLabel>进度</SliderLabel>
                    <SliderValue>{([value]) => `${value}%`}</SliderValue>
                  </div>
                  <SliderControl />
                </Slider>
              </div>
            </DirectionProvider>
            <DirectionProvider direction="rtl">
              <div dir="rtl" className="flex flex-col gap-3 rounded-inner bg-glaze-n25 p-4">
                <span className="text-xs font-medium text-glaze-n600">从右到左</span>
                <Slider defaultValue={70}>
                  <div className="flex items-center justify-between">
                    <SliderLabel>التقدم</SliderLabel>
                    <SliderValue>{([value]) => `${value}%`}</SliderValue>
                  </div>
                  <SliderControl />
                </Slider>
              </div>
            </DirectionProvider>
          </div>
        ),
        code: `import { DirectionProvider } from '@/components/ui/direction-provider'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <DirectionProvider direction="ltr">
        <Slider dir="ltr" defaultValue={70}>
          <div className="flex items-center justify-between">
            <SliderLabel>进度</SliderLabel>
            <SliderValue />
          </div>
          <SliderControl />
        </Slider>
      </DirectionProvider>
      <DirectionProvider direction="rtl">
        <Slider dir="rtl" defaultValue={70}>
          <div className="flex items-center justify-between">
            <SliderLabel>التقدم</SliderLabel>
            <SliderValue />
          </div>
          <SliderControl />
        </Slider>
      </DirectionProvider>
    </div>
  )
}`,
      },
    ],
  },

  table: {
    hero: {
      align: 'start',
      minHeight: 280,
      render: () => (
        <div className="w-full">
          <Table>
            <TableCaption>核心集群节点资源用量</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>节点</TableHead>
                <TableHead>角色</TableHead>
                <TableHead>状态</TableHead>
                <TableHead className="text-right">CPU</TableHead>
                <TableHead className="text-right">内存</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">k8s-sh-01</TableCell>
                <TableCell><HueTag size="sm">Ingress</HueTag></TableCell>
                <TableCell><StatusPill status="normal">在线</StatusPill></TableCell>
                <TableCell className="text-right font-glaze-mono">38%</TableCell>
                <TableCell className="text-right font-glaze-mono">12.4 GB</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">k8s-sh-02</TableCell>
                <TableCell><HueTag hue="mint" size="sm">Postgres</HueTag></TableCell>
                <TableCell><StatusPill status="normal">在线</StatusPill></TableCell>
                <TableCell className="text-right font-glaze-mono">64%</TableCell>
                <TableCell className="text-right font-glaze-mono">48.2 GB</TableCell>
              </TableRow>
              <TableRow data-state="selected">
                <TableCell className="font-medium">k8s-sg-01</TableCell>
                <TableCell><HueTag hue="aqua" size="sm">Worker</HueTag></TableCell>
                <TableCell><StatusPill status="warning">高负载</StatusPill></TableCell>
                <TableCell className="text-right font-glaze-mono">72%</TableCell>
                <TableCell className="text-right font-glaze-mono">29.8 GB</TableCell>
              </TableRow>
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell colSpan={3}>集群合计</TableCell>
                <TableCell className="text-right font-glaze-mono">平均 58%</TableCell>
                <TableCell className="text-right font-glaze-mono">90.4 GB</TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </div>
      ),
      code: `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <Table>
      <TableCaption>核心集群节点资源用量</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>节点</TableHead>
          <TableHead>角色</TableHead>
          <TableHead>状态</TableHead>
          <TableHead className="text-right">CPU</TableHead>
          <TableHead className="text-right">内存</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">k8s-sh-01</TableCell>
          <TableCell><HueTag size="sm">Ingress</HueTag></TableCell>
          <TableCell><StatusPill status="normal">在线</StatusPill></TableCell>
          <TableCell className="text-right font-glaze-mono">38%</TableCell>
          <TableCell className="text-right font-glaze-mono">12.4 GB</TableCell>
        </TableRow>
        <TableRow data-state="selected">
          <TableCell className="font-medium">k8s-sg-01</TableCell>
          <TableCell><HueTag hue="aqua" size="sm">Worker</HueTag></TableCell>
          <TableCell><StatusPill status="warning">高负载</StatusPill></TableCell>
          <TableCell className="text-right font-glaze-mono">72%</TableCell>
          <TableCell className="text-right font-glaze-mono">29.8 GB</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>集群合计</TableCell>
          <TableCell className="text-right font-glaze-mono">平均 58%</TableCell>
          <TableCell className="text-right font-glaze-mono">90.4 GB</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}`,
    },
    examples: [
      {
        id: 'density-variants',
        title: '密度切换',
        description: 'density 可选 compact、comfortable、spacious。',
        align: 'start',
        render: () => <TableDensityDemo />,
        code: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function Example() {
  return (
    <Table density="compact">
      <TableHeader>
        <TableRow>
          <TableHead>节点</TableHead>
          <TableHead className="text-right">CPU</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">k8s-sh-01</TableCell>
          <TableCell className="text-right font-glaze-mono">38%</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}`,
      },
      {
        id: 'sticky-header',
        title: '固定表头滚动',
        description: '传 stickyHeader 并给 [data-slot=table-container] 限定最大高度，滚动时表头固定在顶部。',
        align: 'start',
        render: () => (
          <div className="w-full">
            <Table stickyHeader density="compact" className="[&_[data-slot=table-container]]:max-h-56">
              <TableHeader>
                <TableRow>
                  <TableHead>节点</TableHead>
                  <TableHead>区域</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead className="text-right">CPU</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {Array.from({ length: 10 }, (_, i) => (
                  <TableRow key={i}>
                    <TableCell className="font-medium">edge-node-{String(i + 1).padStart(2, '0')}</TableCell>
                    <TableCell>{i % 2 === 0 ? '华东 · 上海' : '亚太 · 新加坡'}</TableCell>
                    <TableCell>
                      <StatusPill size="sm" status={i === 6 ? 'warning' : 'normal'}>
                        {i === 6 ? '高负载' : '在线'}
                      </StatusPill>
                    </TableCell>
                    <TableCell className="text-right font-glaze-mono">{22 + i * 6}%</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ),
        code: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function Example() {
  return (
    <Table stickyHeader density="compact" className="[&_[data-slot=table-container]]:max-h-56">
      <TableHeader>
        <TableRow>
          <TableHead>节点</TableHead>
          <TableHead>区域</TableHead>
          <TableHead className="text-right">CPU</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: 10 }, (_, i) => (
          <TableRow key={i}>
            <TableCell className="font-medium">edge-node-0{i + 1}</TableCell>
            <TableCell>华东 · 上海</TableCell>
            <TableCell className="text-right font-glaze-mono">{22 + i * 6}%</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}`,
      },
    ],
  },

  'data-table': {
    hero: {
      align: 'start',
      minHeight: 360,
      render: () => <DataTableShowcaseDemo />,
      code: `import * as React from 'react'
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
  DataTableColumnToggle,
  DataTableDensityToggle,
  DataTableFacetFilter,
  DataTablePagination,
  DataTableResetFilters,
  DataTableSearch,
  DataTableToolbar,
  useDataTable,
} from '@/components/ui/data-table'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import type { TableDensity } from '@/components/ui/table'

const helper = createGlazeColumnHelper<ServiceRow>()
const columns = [
  createDataTableExpandColumn<ServiceRow>(),
  createDataTableSelectColumn<ServiceRow>(),
  ...helper.columns([
    helper.accessor('service', { header: '服务名称' }),
    helper.accessor('region', {
      header: '区域',
      cell: (info) => <span className="text-glaze-n700">{info.getValue()}</span>,
    }),
    helper.accessor('latency', {
      header: 'P99 延迟',
      meta: { numeric: true },
      cell: (info) => \`\${info.getValue()} ms\`,
    }),
    helper.accessor('status', {
      header: '状态',
      cell: ({ row }) => <StatusPill status={row.original.status}>{row.original.statusLabel}</StatusPill>,
    }),
  ]),
]

export function Example() {
  const [density, setDensity] = React.useState<TableDensity>('comfortable')
  const table = useDataTable({
    data: rows,
    columns,
    getRowId: (r) => r.id,
    getRowCanExpand: () => true,
    initialState: { pagination: { pageIndex: 0, pageSize: 4 } },
  })
  const selectedCount = table.getFilteredSelectedRowModel().rows.length

  return (
    <div className="relative flex flex-col gap-4 pb-16">
      <DataTableToolbar>
        <DataTableSearch table={table} placeholder="搜索服务或区域…" />
        <DataTableFacetFilter
          table={table}
          columnId="status"
          options={[
            { value: 'normal', label: '运行中' },
            { value: 'warning', label: '高负载' },
          ]}
        />
        <DataTableResetFilters table={table} />
        <div className="ml-auto flex items-center gap-2">
          <DataTableDensityToggle value={density} onValueChange={setDensity} />
          <DataTableColumnToggle table={table} />
        </div>
      </DataTableToolbar>
      <DataTable
        table={table}
        density={density}
        renderSubComponent={(row) => <div>{row.original.notes}</div>}
      />
      <DataTablePagination table={table} pageSizeOptions={[4, 6]} />
      <ActionBar position="floating" scope="container" open={selectedCount > 0}>
        <ActionBarCount count={selectedCount}>已选 {selectedCount} 条</ActionBarCount>
        <ActionBarActions>
          <Button size="sm" variant="dark-surface" onClick={() => table.setRowSelection({})}>
            巡检
          </Button>
          <ActionBarDismiss onClick={() => table.setRowSelection({})}>取消选择</ActionBarDismiss>
        </ActionBarActions>
      </ActionBar>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'compact',
        title: '只要表格',
        description: '不放工具栏和分页；manualPagination 设为 true 显示全部行。',
        align: 'start',
        render: () => <DataTableCompactDemo />,
        code: `import { DataTable, useDataTable } from '@/components/ui/data-table'

export function CompactExample() {
  const table = useDataTable({ data: rows, columns, manualPagination: true })
  return <DataTable table={table} density="compact" striped />
}`,
      },
      {
        id: 'header-and-row-click',
        title: '标题栏、排序表头、吸顶与行点击',
        description: '组合 DataTableHeader / DataTableTitle / DataTableDescription / DataTableActions，支持 DataTableColumnHeader 排序、stickyHeader 与 onRowClick。',
        align: 'start',
        render: () => <DataTableHeaderRowClickDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  DataTable,
  DataTableActions,
  DataTableColumnHeader,
  DataTableDescription,
  DataTableHeader,
  DataTableTitle,
  useDataTable,
} from '@/components/ui/data-table'

export function Example({ rows, columns }: { rows: any[]; columns: any[] }) {
  const [selected, setSelected] = React.useState<string | null>(null)
  const table = useDataTable({ data: rows, columns, manualPagination: true })
  return (
    <div className="flex flex-col gap-3">
      <DataTableHeader>
        <div>
          <DataTableTitle>核心服务列表</DataTableTitle>
          <DataTableDescription>{selected ?? '点击任意行查看详情'}</DataTableDescription>
        </div>
        <DataTableActions>
          <Button size="sm" variant="secondary" onClick={() => setSelected(null)}>重置</Button>
        </DataTableActions>
      </DataTableHeader>
      <DataTable
        table={table}
        stickyHeader
        className="[&_[data-slot=table-container]]:max-h-56"
        onRowClick={(row) => setSelected(row.service)}
      />
    </div>
  )
}`,
      },
      {
        id: 'loading-and-empty',
        title: '加载骨架屏与自定义空态',
        description: 'loading 显示骨架行，empty 定制无数据时的占位视图。',
        align: 'start',
        render: () => <DataTableLoadingEmptyDemo />,
        code: `import { DataTable, useDataTable } from '@/components/ui/data-table'

export function Example({ columns }: { columns: any[] }) {
  const table = useDataTable({ data: [], columns, manualPagination: true })
  return (
    <DataTable
      table={table}
      loading={false}
      empty={<div className="py-6 text-center text-sm">暂无告警服务</div>}
    />
  )
}`,
      },
    ],
  },

  sidebar: {
    hero: {
      align: 'start',
      minHeight: 460,
      surface: 'canvas',
      render: () => <SidebarHeroDemo />,
      code: `import { House, Tray, ChartLineUp } from '@phosphor-icons/react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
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
} from '@/components/ui/sidebar'

export function AppShell() {
  return (
    <SidebarProvider className="[--sidebar-width:240px]">
      <Sidebar variant="floating" collapsible="icon">
        <SidebarHeader>{/* 工作区切换 */}</SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>工作台</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive tooltip="总览">
                    <House size={16} weight="fill" />
                    <span>总览</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuCollapsible defaultOpen>
                    <SidebarMenuCollapsibleTrigger>
                      <ChartLineUp size={16} />
                      <span>数据中心</span>
                    </SidebarMenuCollapsibleTrigger>
                    <SidebarMenuCollapsibleContent>
                      <SidebarMenuSub>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton>实时流量</SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </SidebarMenuCollapsibleContent>
                  </SidebarMenuCollapsible>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>{/* 当前用户 */}</SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header><SidebarTrigger /></header>
        <main>{/* 页面内容 */}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}`,
    },
    examples: [
      {
        id: 'variants-and-collapsible',
        title: '布局与收起',
        description: 'variant 可选 floating、sidebar、inset，collapsible 可选 icon、offcanvas。本页示例启用了 contained，侧边栏快捷键已停用。',
        align: 'start',
        surface: 'canvas',
        render: () => <SidebarVariantsDemo />,
        code: `<SidebarProvider variant="inset">
  <Sidebar collapsible="offcanvas">...</Sidebar>
  <SidebarInset>...</SidebarInset>
</SidebarProvider>`,
      },
      {
        id: 'actions-separator-skeleton',
        title: '操作按钮、分隔线、骨架屏与 useSidebar',
        description: '包含 SidebarGroupAction、SidebarMenuAction（支持 showOnHover）、SidebarSeparator、SidebarMenuSkeleton 与 useSidebar()。',
        align: 'start',
        surface: 'canvas',
        render: () => <SidebarActionsDemo />,
        code: `import { DotsThree, House, Plus, Terminal } from '@phosphor-icons/react'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar'

function StatusBar() {
  const { open, toggleSidebar } = useSidebar()
  return <button onClick={toggleSidebar}>{open ? '收起' : '展开'}</button>
}

export function Example() {
  return (
    <SidebarProvider contained variant="sidebar">
      <Sidebar collapsible="icon">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>工作空间</SidebarGroupLabel>
            <SidebarGroupAction aria-label="新建分组"><Plus size={14} /></SidebarGroupAction>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton isActive tooltip="总览"><House size={16} /><span>总览</span></SidebarMenuButton>
                  <SidebarMenuBadge>4</SidebarMenuBadge>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="日志"><Terminal size={16} /><span>日志流</span></SidebarMenuButton>
                  <SidebarMenuAction showOnHover aria-label="更多"><DotsThree size={16} /></SidebarMenuAction>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel>加载骨架</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem><SidebarMenuSkeleton showIcon /></SidebarMenuItem>
                <SidebarMenuItem><SidebarMenuSkeleton /></SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
        <StatusBar />
      </SidebarInset>
    </SidebarProvider>
  )
}`,
      },
    ],
  },

  breadcrumb: {
    hero: {
      render: () => (
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#home">工作空间</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#clusters">集群管理</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>华东主节点</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      ),
      code: `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

export function Example() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">工作空间</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="#clusters">集群管理</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>华东主节点</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}`,
    },
    examples: [
      {
        id: 'collapsed',
        title: '折叠中间层级',
        render: () => (
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#root">
                  <House size={14} weight="bold" />
                  <span>首页</span>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#settings">设置</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>访问密钥</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        ),
        code: `import { House } from '@phosphor-icons/react'
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

export function Example() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#root"><House size={14} /><span>首页</span></BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink href="#settings">设置</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>访问密钥</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}`,
      },
      {
        id: 'custom-separator',
        title: '自定义分隔符与按钮链接',
        description: 'BreadcrumbSeparator 支持自定义子元素；BreadcrumbLink 的 render 可替换成任意路由或按钮组件。',
        render: () => (
          <Breadcrumb aria-label="文档路径">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<button type="button" />}>全部项目</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbLink render={<button type="button" />}>支付网关</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator>/</BreadcrumbSeparator>
              <BreadcrumbItem>
                <BreadcrumbPage>回调日志</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        ),
        code: `import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

export function Example() {
  return (
    <Breadcrumb aria-label="文档路径">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<button type="button" />}>全部项目</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbLink render={<button type="button" />}>支付网关</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>/</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>回调日志</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  )
}`,
      },
    ],
  },

  pagination: {
    hero: {
      render: () => <PaginationInteractiveDemo />,
      code: `import * as React from 'react'
import {
  getPaginationRange,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

export function Example() {
  const [page, setPage] = React.useState(4)
  const totalPages = 12
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled={page <= 1} onClick={() => setPage(page - 1)} />
        </PaginationItem>
        {getPaginationRange(page, totalPages).map((item, i) => (
          <PaginationItem key={item === 'ellipsis' ? \`el-\${i}\` : item}>
            {item === 'ellipsis' ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink isActive={item === page} onClick={() => setPage(item)}>
                {item}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext disabled={page >= totalPages} onClick={() => setPage(page + 1)} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,
    },
    examples: [
      {
        id: 'labeled-nav',
        title: '带文字的上下页',
        render: () => <PaginationLabeledDemo />,
        code: `import * as React from 'react'
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

export function Example() {
  const [page, setPage] = React.useState(2)
  return (
    <Pagination size="md">
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            上一页
          </PaginationPrevious>
        </PaginationItem>
        {[1, 2, 3, 4].map((p) => (
          <PaginationItem key={p}>
            <PaginationLink isActive={p === page} onClick={() => setPage(p)}>{p}</PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext disabled={page >= 4} onClick={() => setPage((p) => p + 1)}>
            下一页
          </PaginationNext>
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,
      },
      {
        id: 'first-last-and-links',
        title: '首尾页按钮与链接渲染',
        description: 'PaginationFirst / PaginationLast 跳到首尾页；render 传入 <a> 支持服务端分页链接，getPaginationRange 支持自定义 siblingCount。',
        render: () => (
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationFirst render={<a href="#page-1" onClick={(e) => e.preventDefault()} />} />
              </PaginationItem>
              <PaginationItem>
                <PaginationPrevious render={<a href="#page-5" onClick={(e) => e.preventDefault()} />} />
              </PaginationItem>
              {getPaginationRange(6, 20, 2).map((item, i) => (
                <PaginationItem key={item === 'ellipsis' ? `el-${i}` : item}>
                  {item === 'ellipsis' ? (
                    <PaginationEllipsis />
                  ) : (
                    <PaginationLink
                      isActive={item === 6}
                      render={<a href={`#page-${item}`} onClick={(e) => e.preventDefault()} />}
                    >
                      {item}
                    </PaginationLink>
                  )}
                </PaginationItem>
              ))}
              <PaginationItem>
                <PaginationNext render={<a href="#page-7" onClick={(e) => e.preventDefault()} />} />
              </PaginationItem>
              <PaginationItem>
                <PaginationLast render={<a href="#page-20" onClick={(e) => e.preventDefault()} />} />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        ),
        code: `import {
  getPaginationRange,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationFirst,
  PaginationItem,
  PaginationLast,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'

export function Example() {
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationFirst render={<a href="?page=1" />} /></PaginationItem>
        <PaginationItem><PaginationPrevious render={<a href="?page=5" />} /></PaginationItem>
        {getPaginationRange(6, 20, 2).map((item, i) => (
          <PaginationItem key={item === 'ellipsis' ? \`el-\${i}\` : item}>
            {item === 'ellipsis' ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink isActive={item === 6} render={<a href={\`?page=\${item}\`} />}>
                {item}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem><PaginationNext render={<a href="?page=7" />} /></PaginationItem>
        <PaginationItem><PaginationLast render={<a href="?page=20" />} /></PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,
      },
    ],
  },

  carousel: {
    hero: {
      surface: 'canvas',
      render: () => <CarouselHeroDemo />,
      code: `import BicycleIcon from 'kubai-icons-react/icons/bicycle'
import LeafIcon from 'kubai-icons-react/icons/leaf'
import MountainIcon from 'kubai-icons-react/icons/mountain'
import SailboatIcon from 'kubai-icons-react/icons/sailboat'
import TentIcon from 'kubai-icons-react/icons/tent'
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'

const TRIPS = [
  { name: '莫干山竹海徒步', days: '2 天 1 晚', price: '¥680', tone: 'mint', icon: <MountainIcon /> },
  { name: '舟山海岛露营', days: '3 天 2 晚', price: '¥1,280', tone: 'sky', icon: <TentIcon /> },
  { name: '千岛湖环湖骑行', days: '2 天 1 晚', price: '¥760', tone: 'peach', icon: <BicycleIcon /> },
  { name: '安吉茶园采茶', days: '1 天', price: '¥320', tone: 'lemon', icon: <LeafIcon /> },
  { name: '太湖帆船体验', days: '1 天', price: '¥450', tone: 'aqua', icon: <SailboatIcon /> },
] as const

export function Example() {
  return (
    <Carousel aria-label="周末线路" opts={{ align: 'start' }} className="max-w-2xl">
      <CarouselContent>
        {TRIPS.map((trip) => (
          <CarouselItem key={trip.name} className="basis-4/5 sm:basis-1/2">
            <Tile tone={trip.tone} className="h-full">
              <FeatureIcon hue={trip.tone}>{trip.icon}</FeatureIcon>
              <div>
                <div className="text-xl font-semibold tracking-tight">{trip.name}</div>
                <div className="mt-1 flex justify-between text-sm text-(--tile-soft)">
                  <span>{trip.days}</span>
                  <span className="font-medium">{trip.price} 起</span>
                </div>
              </div>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselPrevious />
        <CarouselIndicators />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}`,
    },
    examples: [
      {
        id: 'multiple',
        title: '一次显示多张',
        description: 'basis-* 决定一屏几张；slidesToScroll 设为 auto 时整屏翻动。',
        surface: 'canvas',
        render: () => <CarouselMultipleDemo />,
        code: `import CameraIcon from 'kubai-icons-react/icons/camera'
import CoffeeMachineIcon from 'kubai-icons-react/icons/coffee-machine'
import HeadphonesIcon from 'kubai-icons-react/icons/headphones'
import KeyboardIcon from 'kubai-icons-react/icons/keyboard'
import LampIcon from 'kubai-icons-react/icons/lamp'
import TentIcon from 'kubai-icons-react/icons/tent'
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'

const PRODUCTS = [
  { name: '降噪耳机', price: '¥1,299', icon: <HeadphonesIcon /> },
  { name: '机械键盘', price: '¥599', icon: <KeyboardIcon /> },
  { name: '护眼台灯', price: '¥239', icon: <LampIcon /> },
  { name: '拍立得相机', price: '¥749', icon: <CameraIcon /> },
  { name: '胶囊咖啡机', price: '¥899', icon: <CoffeeMachineIcon /> },
  { name: '双人帐篷', price: '¥469', icon: <TentIcon /> },
]

export function Example() {
  return (
    <Carousel aria-label="猜你喜欢" opts={{ align: 'start', slidesToScroll: 'auto' }}>
      <CarouselContent>
        {PRODUCTS.map((product) => (
          <CarouselItem key={product.name} className="basis-1/2 sm:basis-1/3">
            <Tile className="h-full">
              <FeatureIcon>{product.icon}</FeatureIcon>
              <div>
                <div className="text-sm text-glaze-n700">{product.name}</div>
                <div className="text-xl font-semibold tracking-tight">{product.price}</div>
              </div>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselPrevious />
        <CarouselIndicators />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}`,
      },
      {
        id: 'header-controls',
        title: '按钮放在标题旁',
        description: 'useCarousel 读取当前位置和总数。',
        surface: 'canvas',
        render: () => <CarouselHeaderDemo />,
        code: `import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
} from '@/components/ui/carousel'
import { Tile } from '@/components/ui/tile'

const REVIEWS = [
  { name: '周敏', room: '湖景大床房', text: '推开窗就是湖，早餐的片儿川很地道，下次还住这间。' },
  { name: '陈浩', room: '家庭套房', text: '前台帮忙订了游船，孩子玩得很开心，退房也很快。' },
  { name: '林一', room: '庭院双床房', text: '离地铁站走路五分钟，晚上很安静，枕头可以换。' },
]

function CarouselCount() {
  const { value, count } = useCarousel()
  return (
    <span className="mr-1 text-xs text-glaze-n600">{count > 0 && \`\${value + 1} / \${count}\`}</span>
  )
}

export function Example() {
  return (
    <Tile className="min-h-0 w-full max-w-md">
      <Carousel aria-labelledby="reviews-title">
        <div className="flex items-center gap-2">
          <h3 id="reviews-title" className="m-0 flex-1 text-xl font-semibold tracking-tight">
            住客评价
          </h3>
          <CarouselCount />
          <CarouselPrevious className="h-8 w-8" />
          <CarouselNext className="h-8 w-8" />
        </div>
        <CarouselContent>
          {REVIEWS.map((review) => (
            <CarouselItem key={review.name}>
              <p className="m-0 text-base text-glaze-n900">{review.text}</p>
              <p className="m-0 mt-3 text-sm text-glaze-n600">
                {review.name} · {review.room}
              </p>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </Tile>
  )
}`,
      },
      {
        id: 'controlled',
        title: '受控切换',
        surface: 'canvas',
        render: () => <CarouselControlledDemo />,
        code: `import * as React from 'react'
import BellRingIcon from 'kubai-icons-react/icons/bell-ring'
import CalendarCheckIcon from 'kubai-icons-react/icons/calendar-check'
import UsersIcon from 'kubai-icons-react/icons/users'
import { Button } from '@/components/ui/button'
import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
} from '@/components/ui/carousel'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'

const TOUR = [
  { title: '创建日程', text: '在日历上按住拖动，选好起止时间。', icon: <CalendarCheckIcon /> },
  { title: '邀请同事', text: '输入姓名，空闲时间会自动对齐。', icon: <UsersIcon /> },
  { title: '打开提醒', text: '会议开始前 10 分钟收到通知。', icon: <BellRingIcon /> },
]

export function Example() {
  const [step, setStep] = React.useState(0)
  const last = step === TOUR.length - 1

  return (
    <Tile className="w-full max-w-sm gap-5">
      <Carousel aria-label="新手引导" value={step} onValueChange={setStep}>
        <CarouselContent>
          {TOUR.map((item) => (
            <CarouselItem key={item.title} className="flex flex-col items-center text-center">
              <FeatureIcon size="xl">{item.icon}</FeatureIcon>
              <h3 className="m-0 mt-4 text-xl font-semibold tracking-tight">{item.title}</h3>
              <p className="m-0 mt-1 text-sm text-glaze-n600">{item.text}</p>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselControls>
          <CarouselIndicators />
        </CarouselControls>
      </Carousel>
      <div className="flex justify-between">
        <Button variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
          上一步
        </Button>
        <Button onClick={() => setStep(last ? 0 : step + 1)}>{last ? '重新查看' : '下一步'}</Button>
      </div>
    </Tile>
  )
}`,
      },
      {
        id: 'loop',
        title: '首尾循环',
        surface: 'canvas',
        render: () => <CarouselLoopDemo />,
        code: `import {
  Carousel,
  CarouselContent,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Tile } from '@/components/ui/tile'

const BANNERS = [
  { title: '年货节满 300 减 50', text: '1 月 5 日 – 1 月 12 日', tone: 'ink' },
  { title: '新会员首单包邮', text: '注册后 7 天内有效', tone: 'lilac-dark' },
  { title: '旧机换新最高补 800', text: '手机、平板、笔记本', tone: 'aqua-dark' },
] as const

export function Example() {
  return (
    <Carousel aria-label="活动" opts={{ loop: true }} className="glaze-on-dark max-w-2xl">
      <CarouselContent>
        {BANNERS.map((banner) => (
          <CarouselItem key={banner.title}>
            <Tile
              tone={banner.tone}
              className="h-full items-center justify-center px-16 text-center"
            >
              <div className="text-2xl font-semibold tracking-tight">{banner.title}</div>
              <div className="mt-2 text-sm text-(--tile-soft)">{banner.text}</div>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious
        variant="dark-surface"
        className="absolute top-1/2 left-4 -translate-y-1/2"
      />
      <CarouselNext
        variant="dark-surface"
        className="absolute top-1/2 right-4 -translate-y-1/2"
      />
      <CarouselIndicators className="absolute inset-x-0 bottom-3" />
    </Carousel>
  )
}`,
      },
      {
        id: 'vertical',
        title: '纵向',
        description: 'CarouselContent 需要固定高度。',
        surface: 'canvas',
        render: () => <CarouselVerticalDemo />,
        code: `import {
  Carousel,
  CarouselContent,
  CarouselControls,
  CarouselIndicators,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import { Tile } from '@/components/ui/tile'

const NOTICES = [
  { title: '电梯检修', text: '12 月 26 日 9:00 – 12:00，2 号楼', time: '今天' },
  { title: '停水通知', text: '12 月 27 日 14:00 – 17:00，全小区', time: '昨天' },
  { title: '快递柜搬迁', text: '新位置在南门岗亭旁', time: '12 月 21 日' },
  { title: '元旦值班安排', text: '物业前台 8:00 – 20:00', time: '12 月 20 日' },
]

export function Example() {
  return (
    <Carousel
      aria-label="小区公告"
      orientation="vertical"
      opts={{ align: 'start' }}
      className="max-w-lg"
    >
      <CarouselContent className="h-64">
        {NOTICES.map((notice) => (
          <CarouselItem key={notice.title} className="basis-1/2">
            <Tile className="h-full min-h-0 justify-center gap-1 px-5 py-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-base font-semibold">{notice.title}</span>
                <span className="text-xs text-glaze-n600">{notice.time}</span>
              </div>
              <div className="text-sm text-glaze-n600">{notice.text}</div>
            </Tile>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselControls>
        <CarouselPrevious />
        <CarouselIndicators />
        <CarouselNext />
      </CarouselControls>
    </Carousel>
  )
}`,
      },
    ],
  },

  timeline: {
    hero: {
      render: () => (
        <Timeline className="max-w-md">
          <TimelineItem status="normal">
            <TimelineConnector />
            <TimelineDot />
            <TimelineContent>
              <TimelineTitle>生产环境发布完成</TimelineTitle>
              <TimelineDescription>14 个边缘节点已切换至 v2.5.0</TimelineDescription>
              <TimelineTime>10:24</TimelineTime>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem status="info">
            <TimelineConnector />
            <TimelineDot />
            <TimelineContent>
              <TimelineTitle>灰度验证通过</TimelineTitle>
              <TimelineTime>10:12</TimelineTime>
            </TimelineContent>
          </TimelineItem>
          <TimelineItem status="warning">
            <TimelineConnector />
            <TimelineDot />
            <TimelineContent>
              <TimelineTitle>触发自动扩容</TimelineTitle>
              <TimelineTime>09:48</TimelineTime>
            </TimelineContent>
          </TimelineItem>
        </Timeline>
      ),
      code: `import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'

export function Example() {
  return (
    <Timeline>
      <TimelineItem status="normal">
        <TimelineConnector />
        <TimelineDot />
        <TimelineContent>
          <TimelineTitle>生产环境发布完成</TimelineTitle>
          <TimelineDescription>14 个边缘节点已切换至 v2.5.0</TimelineDescription>
          <TimelineTime>10:24</TimelineTime>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  )
}`,
    },
    examples: [
      {
        id: 'icon-dots-and-statuses',
        title: '图标节点、全部状态与自定义色',
        description: 'TimelineDot 传入图标子元素切换为图标圆点；支持 5 种状态与 color 覆盖。',
        render: () => (
          <Timeline className="max-w-md">
            <TimelineItem status="normal">
              <TimelineConnector />
              <TimelineDot><ShieldCheck size={12} weight="bold" /></TimelineDot>
              <TimelineContent>
                <TimelineTitle>安全扫描通过</TimelineTitle>
                <TimelineDescription>零高危漏洞，镜像已签名</TimelineDescription>
                <TimelineTime>11:05</TimelineTime>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem status="error">
              <TimelineConnector />
              <TimelineDot><WarningCircle size={12} weight="bold" /></TimelineDot>
              <TimelineContent>
                <TimelineTitle>压测节点超限</TimelineTitle>
                <TimelineDescription>华南 2 号机 P99 超过 400ms</TimelineDescription>
                <TimelineTime>10:42</TimelineTime>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem status="info">
              <TimelineConnector />
              <TimelineDot color="var(--glaze-accent-500)"><Pulse size={12} weight="bold" /></TimelineDot>
              <TimelineContent>
                <TimelineTitle>切换流量镜像（自定义颜色）</TimelineTitle>
                <TimelineTime>10:15</TimelineTime>
              </TimelineContent>
            </TimelineItem>
            <TimelineItem status="disabled">
              <TimelineConnector />
              <TimelineDot />
              <TimelineContent>
                <TimelineTitle>旧版本已下线</TimelineTitle>
                <TimelineTime>昨天</TimelineTime>
              </TimelineContent>
            </TimelineItem>
          </Timeline>
        ),
        code: `import { Pulse, ShieldCheck, WarningCircle } from '@phosphor-icons/react'
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'

export function Example() {
  return (
    <Timeline>
      <TimelineItem status="normal">
        <TimelineConnector />
        <TimelineDot><ShieldCheck size={12} weight="bold" /></TimelineDot>
        <TimelineContent>
          <TimelineTitle>安全扫描通过</TimelineTitle>
          <TimelineDescription>零高危漏洞，镜像已签名</TimelineDescription>
          <TimelineTime>11:05</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem status="error">
        <TimelineConnector />
        <TimelineDot><WarningCircle size={12} weight="bold" /></TimelineDot>
        <TimelineContent>
          <TimelineTitle>压测节点超限</TimelineTitle>
          <TimelineTime>10:42</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem status="info">
        <TimelineConnector />
        <TimelineDot color="var(--glaze-accent-500)"><Pulse size={12} weight="bold" /></TimelineDot>
        <TimelineContent>
          <TimelineTitle>切换流量镜像</TimelineTitle>
          <TimelineTime>10:15</TimelineTime>
        </TimelineContent>
      </TimelineItem>
      <TimelineItem status="disabled">
        <TimelineConnector />
        <TimelineDot />
        <TimelineContent>
          <TimelineTitle>旧版本已下线</TimelineTitle>
          <TimelineTime>昨天</TimelineTime>
        </TimelineContent>
      </TimelineItem>
    </Timeline>
  )
}`,
      },
      {
        id: 'on-tinted-tile',
        title: '深色卡片适配',
        surface: 'canvas',
        render: () => (
          <Tile tone="ink" className="w-full max-w-md p-5">
            <Timeline>
              <TimelineItem status="normal">
                <TimelineConnector />
                <TimelineDot />
                <TimelineContent>
                  <TimelineTitle>证书自动续签完成</TimelineTitle>
                  <TimelineDescription>新证书有效期至 2027-12-20</TimelineDescription>
                  <TimelineTime>03:00</TimelineTime>
                </TimelineContent>
              </TimelineItem>
              <TimelineItem status="info">
                <TimelineConnector />
                <TimelineDot />
                <TimelineContent>
                  <TimelineTitle>触发定时巡检</TimelineTitle>
                  <TimelineTime>02:45</TimelineTime>
                </TimelineContent>
              </TimelineItem>
            </Timeline>
          </Tile>
        ),
        code: `import { Tile } from '@/components/ui/tile'
import {
  Timeline,
  TimelineConnector,
  TimelineContent,
  TimelineDescription,
  TimelineDot,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from '@/components/ui/timeline'

export function Example() {
  return (
    <Tile tone="ink" className="p-5">
      <Timeline>
        <TimelineItem status="normal">
          <TimelineConnector />
          <TimelineDot />
          <TimelineContent>
            <TimelineTitle>证书自动续签完成</TimelineTitle>
            <TimelineDescription>新证书有效期至 2027-12-20</TimelineDescription>
            <TimelineTime>03:00</TimelineTime>
          </TimelineContent>
        </TimelineItem>
      </Timeline>
    </Tile>
  )
}`,
      },
    ],
  },

  stepper: {
    hero: {
      render: () => <StepperInteractiveDemo />,
      code: `import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperSummary,
  StepperTitle,
} from '@/components/ui/stepper'

export function Example() {
  return (
    <Stepper value={1} orientation="vertical">
      <StepperItem value={0}>
        <StepperSeparator />
        <StepperIndicator />
        <StepperContent>
          <StepperTitle>选择区域</StepperTitle>
          <StepperSummary>华东 · 上海</StepperSummary>
        </StepperContent>
      </StepperItem>
      <StepperItem value={1}>
        <StepperSeparator />
        <StepperIndicator />
        <StepperContent>
          <StepperTitle>配置规格</StepperTitle>
        </StepperContent>
      </StepperItem>
    </Stepper>
  )
}`,
    },
    examples: [
      {
        id: 'horizontal',
        title: '横向步骤条',
        align: 'start',
        render: () => (
          <Stepper value={1} orientation="horizontal">
            <StepperItem value={0}>
              <StepperIndicator />
              <StepperSeparator />
              <StepperContent>
                <StepperTitle>上传数据</StepperTitle>
                <StepperDescription>导入 CSV 文件</StepperDescription>
              </StepperContent>
            </StepperItem>
            <StepperItem value={1}>
              <StepperIndicator />
              <StepperSeparator />
              <StepperContent>
                <StepperTitle>字段映射</StepperTitle>
                <StepperDescription>匹配目标列</StepperDescription>
              </StepperContent>
            </StepperItem>
            <StepperItem value={2}>
              <StepperIndicator />
              <StepperSeparator />
              <StepperContent>
                <StepperTitle>校验导入</StepperTitle>
                <StepperDescription>确认入库</StepperDescription>
              </StepperContent>
            </StepperItem>
          </Stepper>
        ),
        code: `import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
} from '@/components/ui/stepper'

export function Example() {
  return (
    <Stepper value={1} orientation="horizontal">
      <StepperItem value={0}>
        <StepperIndicator />
        <StepperSeparator />
        <StepperContent>
          <StepperTitle>上传数据</StepperTitle>
          <StepperDescription>导入 CSV 文件</StepperDescription>
        </StepperContent>
      </StepperItem>
      <StepperItem value={1}>
        <StepperIndicator />
        <StepperSeparator />
        <StepperContent>
          <StepperTitle>字段映射</StepperTitle>
          <StepperDescription>匹配目标列</StepperDescription>
        </StepperContent>
      </StepperItem>
      <StepperItem value={2}>
        <StepperIndicator />
        <StepperSeparator />
        <StepperContent>
          <StepperTitle>校验导入</StepperTitle>
          <StepperDescription>确认入库</StepperDescription>
        </StepperContent>
      </StepperItem>
    </Stepper>
  )
}`,
      },
      {
        id: 'hue-and-custom-indicator',
        title: '色系、自定义图标与卡片适配',
        description: '传 hue 指定步骤条强调色，StepperIndicator 支持自定义图标子元素。',
        surface: 'canvas',
        render: () => (
          <div className="flex w-full max-w-xl flex-col gap-4">
            <Tile tone="white" className="min-h-0 p-5">
              <Stepper value={1} orientation="horizontal" hue="mint">
                <StepperItem value={0}>
                  <StepperIndicator><Code size={14} weight="bold" /></StepperIndicator>
                  <StepperSeparator />
                  <StepperContent>
                    <StepperTitle>构建镜像</StepperTitle>
                  </StepperContent>
                </StepperItem>
                <StepperItem value={1}>
                  <StepperIndicator><ShieldCheck size={14} weight="bold" /></StepperIndicator>
                  <StepperSeparator />
                  <StepperContent>
                    <StepperTitle>安全检查</StepperTitle>
                  </StepperContent>
                </StepperItem>
                <StepperItem value={2}>
                  <StepperIndicator><Pulse size={14} weight="bold" /></StepperIndicator>
                  <StepperSeparator />
                  <StepperContent>
                    <StepperTitle>上线观测</StepperTitle>
                  </StepperContent>
                </StepperItem>
              </Stepper>
            </Tile>
            <Tile tone="accent" className="min-h-0 p-5">
              <Stepper value={2} orientation="horizontal">
                <StepperItem value={0}>
                  <StepperIndicator />
                  <StepperSeparator />
                  <StepperContent><StepperTitle>提交工单</StepperTitle></StepperContent>
                </StepperItem>
                <StepperItem value={1}>
                  <StepperIndicator />
                  <StepperSeparator />
                  <StepperContent><StepperTitle>主管审批</StepperTitle></StepperContent>
                </StepperItem>
                <StepperItem value={2}>
                  <StepperIndicator />
                  <StepperSeparator />
                  <StepperContent><StepperTitle>已发放权限</StepperTitle></StepperContent>
                </StepperItem>
              </Stepper>
            </Tile>
          </div>
        ),
        code: `import { Code, Pulse, ShieldCheck } from '@phosphor-icons/react'
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
} from '@/components/ui/stepper'

export function Example() {
  return (
    <Stepper value={1} orientation="horizontal" hue="mint">
      <StepperItem value={0}>
        <StepperIndicator><Code size={14} weight="bold" /></StepperIndicator>
        <StepperSeparator />
        <StepperContent><StepperTitle>构建镜像</StepperTitle></StepperContent>
      </StepperItem>
      <StepperItem value={1}>
        <StepperIndicator><ShieldCheck size={14} weight="bold" /></StepperIndicator>
        <StepperSeparator />
        <StepperContent><StepperTitle>安全检查</StepperTitle></StepperContent>
      </StepperItem>
      <StepperItem value={2}>
        <StepperIndicator><Pulse size={14} weight="bold" /></StepperIndicator>
        <StepperSeparator />
        <StepperContent><StepperTitle>上线观测</StepperTitle></StepperContent>
      </StepperItem>
    </Stepper>
  )
}`,
      },
    ],
  },

  'tree-view': {
    hero: {
      render: () => (
        <TreeView
          defaultValue="src/button.tsx"
          defaultExpanded={['src', 'src/ui']}
          className="max-w-xs"
        >
          <TreeViewItem value="src" branch>
            <TreeViewItemTrigger>src</TreeViewItemTrigger>
            <TreeViewItemContent>
              <TreeViewItem value="src/ui" branch>
                <TreeViewItemTrigger>ui</TreeViewItemTrigger>
                <TreeViewItemContent>
                  <TreeViewItem value="src/button.tsx">
                    <TreeViewItemTrigger>button.tsx</TreeViewItemTrigger>
                  </TreeViewItem>
                  <TreeViewItem value="src/tree-view.tsx">
                    <TreeViewItemTrigger>tree-view.tsx</TreeViewItemTrigger>
                  </TreeViewItem>
                </TreeViewItemContent>
              </TreeViewItem>
              <TreeViewItem value="src/index.ts">
                <TreeViewItemTrigger>index.ts</TreeViewItemTrigger>
              </TreeViewItem>
            </TreeViewItemContent>
          </TreeViewItem>
        </TreeView>
      ),
      code: `import {
  TreeView,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'

export function Example() {
  return (
    <TreeView defaultValue="src/button.tsx" defaultExpanded={['src']}>
      <TreeViewItem value="src" branch>
        <TreeViewItemTrigger>src</TreeViewItemTrigger>
        <TreeViewItemContent>
          <TreeViewItem value="src/button.tsx">
            <TreeViewItemTrigger>button.tsx</TreeViewItemTrigger>
          </TreeViewItem>
        </TreeViewItemContent>
      </TreeViewItem>
    </TreeView>
  )
}`,
    },
    examples: [
      {
        id: 'with-checkboxes',
        title: '复选框多选',
        description: 'TreeViewCheckbox 阻止事件冒泡，勾选时不会触发节点展开或收起；hideIcon 隐藏默认文件图标。',
        render: () => <TreeViewCheckboxesDemo />,
        code: `import * as React from 'react'
import {
  TreeView,
  TreeViewCheckbox,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'

export function Example() {
  const [checked, setChecked] = React.useState<Record<string, boolean>>({
    'perm/read': true,
    'perm/write': true,
  })
  return (
    <TreeView defaultExpanded={['perm']}>
      <TreeViewItem value="perm" branch>
        <TreeViewItemTrigger>项目权限</TreeViewItemTrigger>
        <TreeViewItemContent>
          <TreeViewItem value="perm/read">
            <TreeViewItemTrigger hideIcon>
              <TreeViewCheckbox
                checked={Boolean(checked['perm/read'])}
                onCheckedChange={(v) => setChecked((p) => ({ ...p, 'perm/read': Boolean(v) }))}
              />
              <span>只读查看</span>
            </TreeViewItemTrigger>
          </TreeViewItem>
          <TreeViewItem value="perm/write">
            <TreeViewItemTrigger hideIcon>
              <TreeViewCheckbox
                checked={Boolean(checked['perm/write'])}
                onCheckedChange={(v) => setChecked((p) => ({ ...p, 'perm/write': Boolean(v) }))}
              />
              <span>修改配置</span>
            </TreeViewItemTrigger>
          </TreeViewItem>
        </TreeViewItemContent>
      </TreeViewItem>
    </TreeView>
  )
}`,
      },
      {
        id: 'controlled-and-custom-icons',
        title: '受控展开与自定义图标',
        description: '通过 value / expanded 受控管理选中与展开状态；icon 替换默认目录/文件图标。',
        render: () => <TreeViewControlledDemo />,
        code: `import * as React from 'react'
import { FolderSimple, Pulse, ShieldCheck } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import {
  TreeView,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'

export function Example() {
  const [selectedId, setSelectedId] = React.useState('svc/gateway')
  const [expandedIds, setExpandedIds] = React.useState(['svc', 'svc/edge'])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => setExpandedIds(['svc', 'svc/edge'])}>全部展开</Button>
        <Button size="sm" variant="ghost" onClick={() => setExpandedIds([])}>全部收起</Button>
      </div>
      <TreeView
        value={selectedId}
        onValueChange={setSelectedId}
        expanded={expandedIds}
        onExpandedChange={setExpandedIds}
      >
        <TreeViewItem value="svc" branch>
          <TreeViewItemTrigger icon={<FolderSimple size={15} />}>集群服务</TreeViewItemTrigger>
          <TreeViewItemContent>
            <TreeViewItem value="svc/edge" branch>
              <TreeViewItemTrigger icon={<Pulse size={15} />}>边缘接入层</TreeViewItemTrigger>
              <TreeViewItemContent>
                <TreeViewItem value="svc/gateway">
                  <TreeViewItemTrigger icon={<ShieldCheck size={15} />}>
                    <span>api-gateway</span>
                    <HueTag hue="mint" size="xs" className="ml-auto">健康</HueTag>
                  </TreeViewItemTrigger>
                </TreeViewItem>
              </TreeViewItemContent>
            </TreeViewItem>
          </TreeViewItemContent>
        </TreeViewItem>
      </TreeView>
    </div>
  )
}`,
      },
    ],
  },
}
