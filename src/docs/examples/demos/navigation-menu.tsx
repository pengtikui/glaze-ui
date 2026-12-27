import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { useToast } from '@/components/ui/toast'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const NAV_PRODUCTS = [
  { title: '数据看板', description: '实时查看核心指标', badge: '新' },
  { title: '告警中心', description: '按规则通知到群和电话', badge: '3' },
]

const NAV_SOLUTIONS = [
  { title: '电商', description: '订单、库存与营销分析' },
  { title: '物联网', description: '设备监控与能耗管理', badge: '热门' },
]

function NavigationMenuSubLink({
  title,
  description,
  badge,
  onOpen,
}: {
  title: string
  description: string
  badge?: string
  onOpen?: () => void
}) {
  return (
    <NavigationMenuLink
      href={`#${title}`}
      onClick={(e) => {
        e.preventDefault()
        onOpen?.()
      }}
    >
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-glaze-n900">{title}</span>
        {badge && (
          <span className="rounded-full bg-glaze-accent-100 px-2 py-0.5 text-2xs font-medium text-glaze-accent-700">
            {badge}
          </span>
        )}
      </div>
      <span className="text-xs text-glaze-n600">{description}</span>
    </NavigationMenuLink>
  )
}

function NavigationMenuInteractiveDemo() {
  const toast = useToast()
  return (
    <NavigationMenu aria-label="产品导航">
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>产品</NavigationMenuTrigger>
          <NavigationMenuContent>
            {NAV_PRODUCTS.map((item) => (
              <NavigationMenuSubLink
                key={item.title}
                {...item}
                onOpen={() => toast({ title: `已打开${item.title}`, status: 'info' })}
              />
            ))}
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="solutions">
          <NavigationMenuTrigger>解决方案</NavigationMenuTrigger>
          <NavigationMenuContent>
            {NAV_SOLUTIONS.map((item) => (
              <NavigationMenuSubLink
                key={item.title}
                {...item}
                onOpen={() => toast({ title: `已打开${item.title}方案`, status: 'normal' })}
              />
            ))}
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="changelog">
          <NavigationMenuLink
            href="#changelog"
            onClick={(e) => {
              e.preventDefault()
              toast({ title: '已打开更新日志', status: 'normal' })
            }}
            className={`${navigationMenuTriggerStyle()} text-glaze-n700 hover:text-glaze-n900`}
          >
            更新日志
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <NavigationMenu aria-label="资源导航">
        <NavigationMenuList>
          <NavigationMenuItem value="product">
            <NavigationMenuTrigger>产品</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuSubLink title="数据看板" description="实时查看核心指标" badge="新" />
              <NavigationMenuSubLink title="告警中心" description="按规则通知到群和电话" />
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="resources">
            <NavigationMenuTrigger>资源</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuSubLink title="帮助文档" description="接入指南与常见问题" />
              <NavigationMenuSubLink title="更新日志" description="每两周更新一次" />
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    ),
    code: `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'

export function Example() {
  return (
    <NavigationMenu aria-label="产品导航">
      <NavigationMenuList>
        <NavigationMenuItem value="product">
          <NavigationMenuTrigger>产品</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/dashboard">
              <span className="text-sm font-semibold">数据看板</span>
              <span className="text-xs text-glaze-n600">实时查看核心指标</span>
            </NavigationMenuLink>
            <NavigationMenuLink href="/alerts">
              <span className="text-sm font-semibold">告警中心</span>
              <span className="text-xs text-glaze-n600">按规则通知到群和电话</span>
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>资源</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/docs">
              <span className="text-sm font-semibold">帮助文档</span>
              <span className="text-xs text-glaze-n600">接入指南与常见问题</span>
            </NavigationMenuLink>
            <NavigationMenuLink href="/changelog">
              <span className="text-sm font-semibold">更新日志</span>
              <span className="text-xs text-glaze-n600">每两周更新一次</span>
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}`,
  },
  examples: [
    {
      id: 'mixed-links-and-callbacks',
      title: '下拉与链接',
      description: '顶层链接用 navigationMenuTriggerStyle() 取得和触发器一致的样式。',
      render: () => <NavigationMenuInteractiveDemo />,
      code: `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

export function Example() {
  return (
    <NavigationMenu aria-label="资源导航">
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>产品</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/dashboard">
              <span className="text-sm font-semibold">数据看板</span>
              <span className="text-xs text-glaze-n600">实时查看核心指标</span>
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="changelog">
          <NavigationMenuLink href="/changelog" className={navigationMenuTriggerStyle()}>
            更新日志
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}`,
    },
    {
      id: 'canvas-navbar',
      title: '网站顶栏',
      surface: 'canvas',
      minHeight: 160,
      render: () => (
        <div className="flex w-full max-w-xl flex-wrap items-center justify-between gap-3 rounded-tile bg-glaze-n0 px-5 py-3">
          <span className="font-glaze-display text-base font-semibold text-glaze-n900">Acme</span>
          <NavigationMenu aria-label="网站导航">
            <NavigationMenuList>
              <NavigationMenuItem value="guides">
                <NavigationMenuTrigger>指南</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <NavigationMenuSubLink title="快速开始" description="5 分钟完成接入" badge="推荐" />
                  <NavigationMenuSubLink title="API 文档" description="接口说明与示例" />
                </NavigationMenuContent>
              </NavigationMenuItem>
              <NavigationMenuItem value="demos">
                <NavigationMenuLink
                  href="#demos"
                  onClick={(e) => e.preventDefault()}
                  className={`${navigationMenuTriggerStyle()} text-glaze-n700 hover:text-glaze-n900`}
                >
                  案例
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <Button size="sm" variant="primary">开始使用</Button>
        </div>
      ),
      code: `import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

export function Example() {
  return (
    <header className="flex items-center justify-between rounded-tile bg-glaze-n0 px-5 py-3">
      <span className="font-semibold">Acme</span>
      <NavigationMenu aria-label="网站导航">
        <NavigationMenuList>
          <NavigationMenuItem value="guides">
            <NavigationMenuTrigger>指南</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/guides/quick-start">
                <span className="text-sm font-semibold">快速开始</span>
                <span className="text-xs text-glaze-n600">5 分钟完成接入</span>
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem value="demos">
            <NavigationMenuLink href="/demos" className={navigationMenuTriggerStyle()}>
              案例
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <Button size="sm">开始使用</Button>
    </header>
  )
}`,
    },
    {
      id: 'multi-column-active',
      title: '双列面板与当前页激活态',
      description: 'NavigationMenuContent 可用 className 设为双列网格；NavigationMenuLink 的 active 标记当前页面。',
      minHeight: 160,
      render: () => (
        <NavigationMenu aria-label="双列导航">
          <NavigationMenuList>
            <NavigationMenuItem value="platform">
              <NavigationMenuTrigger>平台能力</NavigationMenuTrigger>
              <NavigationMenuContent className="grid w-110 grid-cols-2 gap-1.5">
                <NavigationMenuSubLink title="边缘计算" description="全球 80+ 节点就近响应" badge="新" />
                <NavigationMenuSubLink title="流量调度" description="按延迟与权重自动分流" />
                <NavigationMenuSubLink title="实时日志" description="毫秒级检索与告警联动" />
                <NavigationMenuSubLink title="安全防护" description="DDoS 清洗与零信任接入" />
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem value="pricing">
              <NavigationMenuLink
                href="#pricing"
                active
                onClick={(e) => e.preventDefault()}
                className={`${navigationMenuTriggerStyle()} data-active:bg-glaze-accent-100 data-active:text-glaze-accent-900`}
              >
                定价方案
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      ),
      code: `import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'

export function Example() {
  return (
    <NavigationMenu aria-label="双列导航">
      <NavigationMenuList>
        <NavigationMenuItem value="platform">
          <NavigationMenuTrigger>平台能力</NavigationMenuTrigger>
          <NavigationMenuContent className="grid w-110 grid-cols-2 gap-1.5">
            <NavigationMenuLink href="/edge">边缘计算</NavigationMenuLink>
            <NavigationMenuLink href="/routing">流量调度</NavigationMenuLink>
            <NavigationMenuLink href="/logs">实时日志</NavigationMenuLink>
            <NavigationMenuLink href="/security">安全防护</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="pricing">
          <NavigationMenuLink
            href="/pricing"
            active
            className={\`\${navigationMenuTriggerStyle()} data-active:bg-glaze-accent-100 data-active:text-glaze-accent-900\`}
          >
            定价方案
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}`,
    },
  ],
}

export default demo
