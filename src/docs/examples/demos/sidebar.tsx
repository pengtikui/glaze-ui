import * as React from 'react'
import {
  ChartLineUpIcon,
  DotsThreeIcon,
  FolderSimpleIcon,
  GearSixIcon,
  HouseIcon,
  PlusIcon,
  ShieldCheckIcon,
  TerminalIcon,
  TrayIcon,
} from '@phosphor-icons/react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { CountBadge } from '@/components/ui/count-badge'
import { HueTag } from '@/components/ui/hue-tag'
import { SegmentedControl } from '@/components/ui/segmented-control'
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
import type { ComponentDemoGroup } from '@/docs/examples/types'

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

          <SidebarContent aria-label="工作区导航">
            <SidebarGroup>
              <SidebarGroupLabel>工作台</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={active === 'overview'}
                      tooltip="总览"
                      onClick={() => setActive('overview')}
                    >
                      <HouseIcon size={16} weight={active === 'overview' ? 'fill' : 'duotone'} />
                      <span>总览</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={active === 'inbox'}
                      tooltip="收件箱"
                      onClick={() => setActive('inbox')}
                    >
                      <TrayIcon size={16} weight={active === 'inbox' ? 'fill' : 'duotone'} />
                      <span>收件箱</span>
                      <SidebarMenuBadge>
                        <CountBadge count={4} hue="coral" />
                      </SidebarMenuBadge>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuCollapsible open={analyticsOpen} onOpenChange={setAnalyticsOpen}>
                      <SidebarMenuCollapsibleTrigger active={active.startsWith('analytics/')}>
                        <ChartLineUpIcon size={16} weight="duotone" />
                        <span>数据中心</span>
                      </SidebarMenuCollapsibleTrigger>
                      <SidebarMenuCollapsibleContent>
                        <SidebarMenuSub>
                          <SidebarMenuSubItem>
                            <SidebarMenuSubButton
                              active={active === 'analytics/traffic'}
                              onClick={() => setActive('analytics/traffic')}
                            >
                              实时流量
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                          <SidebarMenuSubItem>
                            <SidebarMenuSubButton
                              active={active === 'analytics/funnel'}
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
            <SidebarContent aria-label="布局示例导航" className="pt-3">
              <SidebarGroup>
                <SidebarGroupLabel>工作区</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        active={active === 'projects'}
                        tooltip="项目空间"
                        onClick={() => setActive('projects')}
                      >
                        <FolderSimpleIcon size={16} weight="duotone" />
                        <span>项目空间</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        active={active === 'security'}
                        tooltip="访问控制"
                        onClick={() => setActive('security')}
                      >
                        <ShieldCheckIcon size={16} weight="duotone" />
                        <span>访问控制</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        active={active === 'settings'}
                        tooltip="系统设置"
                        onClick={() => setActive('settings')}
                      >
                        <GearSixIcon size={16} weight="duotone" />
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
          <SidebarContent aria-label="操作示例导航">
            <SidebarGroup>
              <SidebarGroupLabel>工作空间</SidebarGroupLabel>
              <SidebarGroupAction aria-label="新建分组">
                <PlusIcon size={14} weight="bold" />
              </SidebarGroupAction>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton active={active === 'overview'} onClick={() => setActive('overview')} tooltip="总览">
                      <HouseIcon size={16} />
                      <span>总览</span>
                    </SidebarMenuButton>
                    <SidebarMenuBadge>4</SidebarMenuBadge>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton active={active === 'logs'} onClick={() => setActive('logs')} tooltip="日志">
                      <TerminalIcon size={16} />
                      <span>日志流</span>
                    </SidebarMenuButton>
                    <SidebarMenuAction showOnHover aria-label="更多操作">
                      <DotsThreeIcon size={16} weight="bold" />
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

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    minHeight: 460,
    surface: 'canvas',
    render: () => <SidebarHeroDemo />,
    code: `import { ChartLineUpIcon, HouseIcon } from '@phosphor-icons/react'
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

export function Example() {
  return (
    <SidebarProvider className="[--sidebar-width:240px]">
      <Sidebar variant="floating" collapsible="icon">
        <SidebarHeader>{/* 工作区切换 */}</SidebarHeader>
        <SidebarContent aria-label="工作区导航">
          <SidebarGroup>
            <SidebarGroupLabel>工作台</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active tooltip="总览">
                    <HouseIcon size={16} weight="fill" />
                    <span>总览</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuCollapsible defaultOpen>
                    <SidebarMenuCollapsibleTrigger>
                      <ChartLineUpIcon size={16} />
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
      code: `import * as React from 'react'
import { FolderSimpleIcon, GearSixIcon, ShieldCheckIcon } from '@phosphor-icons/react'
import { SegmentedControl } from '@/components/ui/segmented-control'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  type SidebarCollapsible,
  type SidebarVariant,
} from '@/components/ui/sidebar'

export function Example() {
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
        <SidebarProvider contained variant={variant}>
          <Sidebar collapsible={collapsible}>
            <SidebarContent aria-label="布局示例导航" className="pt-3">
              <SidebarGroup>
                <SidebarGroupLabel>工作区</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        active={active === 'projects'}
                        tooltip="项目空间"
                        onClick={() => setActive('projects')}
                      >
                        <FolderSimpleIcon size={16} weight="duotone" />
                        <span>项目空间</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        active={active === 'security'}
                        tooltip="访问控制"
                        onClick={() => setActive('security')}
                      >
                        <ShieldCheckIcon size={16} weight="duotone" />
                        <span>访问控制</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        active={active === 'settings'}
                        tooltip="系统设置"
                        onClick={() => setActive('settings')}
                      >
                        <GearSixIcon size={16} weight="duotone" />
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
}`,
    },
    {
      id: 'actions-separator-skeleton',
      title: '操作按钮、分隔线、骨架屏与 useSidebar',
      description: '包含 SidebarGroupAction、SidebarMenuAction（支持 showOnHover）、SidebarSeparator、SidebarMenuSkeleton 与 useSidebar()。',
      align: 'start',
      surface: 'canvas',
      render: () => <SidebarActionsDemo />,
      code: `import { DotsThreeIcon, HouseIcon, PlusIcon, TerminalIcon } from '@phosphor-icons/react'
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
        <SidebarContent aria-label="操作示例导航">
          <SidebarGroup>
            <SidebarGroupLabel>工作空间</SidebarGroupLabel>
            <SidebarGroupAction aria-label="新建分组"><PlusIcon size={14} /></SidebarGroupAction>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton active tooltip="总览"><HouseIcon size={16} /><span>总览</span></SidebarMenuButton>
                  <SidebarMenuBadge>4</SidebarMenuBadge>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="日志"><TerminalIcon size={16} /><span>日志流</span></SidebarMenuButton>
                  <SidebarMenuAction showOnHover aria-label="更多"><DotsThreeIcon size={16} /></SidebarMenuAction>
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
}

export default demo
