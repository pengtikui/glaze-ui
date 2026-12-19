import * as React from 'react'
import {
  Copy,
  DownloadSimple,
  Eye,
  FolderPlus,
  Gear,
  GridFour,
  PencilSimple,
  ShareNetwork,
  Sparkle,
  Trash,
} from '@phosphor-icons/react'
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from '@/components/ui/autocomplete'
import { Button } from '@/components/ui/button'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTagInput,
  ComboboxValue,
  useComboboxAnchor,
} from '@/components/ui/combobox'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import { HueTag } from '@/components/ui/hue-tag'
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from '@/components/ui/menu'
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/components/ui/toast'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const REGION_GROUPS = [
  {
    label: '中国区',
    items: [
      { value: 'cn-sh', label: '华东 · 上海', description: '低延迟 12ms' },
      { value: 'cn-bj', label: '华北 · 北京', description: '双活主节点' },
    ],
  },
  {
    label: '海外节点',
    items: [
      { value: 'ap-sg', label: '亚太 · 新加坡', description: '跨境专线' },
      { value: 'us-w', label: '美西 · 硅谷', description: '边缘缓存' },
    ],
  },
]

const REGION_ITEMS = REGION_GROUPS.flatMap((group) => group.items)

const ENV_ITEMS = [
  { value: 'dev', label: '开发环境', description: '自动热更新，无缓存' },
  { value: 'staging', label: '预发环境', description: '与生产镜像一致' },
  { value: 'prod', label: '生产环境', description: '多活边缘分发' },
]

interface Team {
  value: string
  label: string
  meta: string
}

const TEAM_ITEMS: Team[] = [
  { value: 'frontend', label: '前端', meta: '12 人' },
  { value: 'backend', label: '后端', meta: '18 人' },
  { value: 'design', label: '设计', meta: '5 人' },
  { value: 'qa', label: '测试', meta: '7 人' },
  { value: 'ops', label: '运维', meta: '4 人' },
  { value: 'data', label: '数据', meta: '6 人' },
]

const CLI_COMMANDS = [
  'deploy --env=production',
  'backup --target=nas-raid',
  'restart --service=gateway',
  'inspect --cluster=k3s-edge',
  'prune --images --force',
]

function ComboboxTagInputDemo() {
  const [emails, setEmails] = React.useState(['lin@acme.dev', 'ops@acme.dev'])
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <ComboboxTagInput
        value={emails}
        onValueChange={setEmails}
        validate={(tag) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(tag)}
        placeholder="输入邮箱回车，或粘贴逗号分隔列表…"
      />
      <p className="m-0 text-[12px] text-glaze-n600">
        当前 {emails.length} 个收件人；空输入时连按两次 Backspace 可删掉最后一个。
      </p>
    </div>
  )
}

function SelectHeroDemo() {
  const [val, setVal] = React.useState('cn-sh')
  return (
    <div className="w-full max-w-xs">
      <Select items={REGION_ITEMS} value={val} onValueChange={(v) => setVal(v ?? 'cn-sh')}>
        <SelectTrigger>
          <SelectValue placeholder="选择节点区域" />
        </SelectTrigger>
        <SelectContent>
          {REGION_GROUPS.map((group, index) => (
            <React.Fragment key={group.label}>
              {index > 0 && <SelectSeparator />}
              <SelectGroup>
                <SelectLabel>{group.label}</SelectLabel>
                {group.items.map((item) => (
                  <SelectItem key={item.value} value={item.value} description={item.description}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </React.Fragment>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function SelectSizesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2.5">
      <Select items={REGION_ITEMS} defaultValue="cn-sh">
        <SelectTrigger size="sm" surface="white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {REGION_ITEMS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select items={REGION_ITEMS} defaultValue="ap-sg">
        <SelectTrigger surface="white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {REGION_ITEMS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function SelectControlledDemo() {
  const [env, setEnv] = React.useState('prod')
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Select items={ENV_ITEMS} value={env} onValueChange={(v) => v && setEnv(v)}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ENV_ITEMS.map((item) => (
            <SelectItem key={item.value} value={item.value} description={item.description}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="flex items-center justify-between text-[12px] text-glaze-n600">
        <span>当前环境：{env}</span>
        <div className="flex gap-1.5">
          <Button size="sm" variant="secondary" onClick={() => setEnv('dev')}>
            切到开发
          </Button>
          <Button size="sm" variant="soft" hue="mint" onClick={() => setEnv('prod')}>
            切到生产
          </Button>
        </div>
      </div>
    </div>
  )
}

function ComboboxHeroDemo() {
  const [team, setTeam] = React.useState<Team | null>(TEAM_ITEMS[0])
  return (
    <div className="w-full max-w-sm">
      <Combobox items={TEAM_ITEMS} value={team} onValueChange={setTeam}>
        <ComboboxInput placeholder="选择团队" />
        <ComboboxContent>
          <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
          <ComboboxList>
            {(item: Team) => (
              <ComboboxItem key={item.value} value={item}>
                <span className="truncate">{item.label}</span>
                <span className="text-[12px] font-normal text-glaze-n600">{item.meta}</span>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

function ComboboxMultipleDemo() {
  const anchor = useComboboxAnchor()
  const [teams, setTeams] = React.useState<Team[]>([TEAM_ITEMS[0], TEAM_ITEMS[3]])
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Combobox multiple items={TEAM_ITEMS} value={teams} onValueChange={setTeams}>
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(selected: Team[]) => (
              <>
                {selected.map((item) => (
                  <ComboboxChip key={item.value}>{item.label}</ComboboxChip>
                ))}
                <ComboboxChipsInput placeholder={selected.length === 0 ? '添加团队' : ''} />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
          <ComboboxList>
            {(item: Team) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="soft"
          hue="periwinkle"
          onClick={() => setTeams([TEAM_ITEMS[0], TEAM_ITEMS[1], TEAM_ITEMS[3]])}
        >
          常用组合
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setTeams([])}>
          清空 ({teams.length})
        </Button>
      </div>
    </div>
  )
}

function ComboboxWhiteSurfaceDemo() {
  const [team, setTeam] = React.useState<Team | null>(null)
  return (
    <div className="w-full max-w-sm">
      <Combobox items={TEAM_ITEMS} value={team} onValueChange={setTeam}>
        <ComboboxInput surface="white" placeholder="搜索团队" />
        <ComboboxContent>
          <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
          <ComboboxList>
            {(item: Team) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

function AutocompleteHeroDemo() {
  const [val, setVal] = React.useState('')
  return (
    <div className="w-full max-w-sm">
      <Autocomplete items={CLI_COMMANDS} value={val} onValueChange={setVal}>
        <AutocompleteInput placeholder="输入命令" />
        <AutocompleteContent>
          <AutocompleteEmpty>没有匹配的命令</AutocompleteEmpty>
          <AutocompleteList>
            {(item: string) => (
              <AutocompleteItem key={item} value={item}>
                {item}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </div>
  )
}

function AutocompleteEmailDemo() {
  const [val, setVal] = React.useState('ops@')
  const suggestions = [
    'ops@example.com',
    'security@example.com',
    'release@example.com',
    'billing@example.com',
    'support@example.com',
  ]
  return (
    <div className="flex w-full max-w-sm flex-col gap-2.5">
      <Autocomplete items={suggestions} value={val} onValueChange={setVal}>
        <AutocompleteInput placeholder="收件人邮箱" showClear />
        <AutocompleteContent>
          <AutocompleteEmpty>没有匹配的邮箱</AutocompleteEmpty>
          <AutocompleteList>
            {(item: string) => (
              <AutocompleteItem key={item} value={item}>
                {item}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <div className="text-[12px] text-glaze-n600">当前输入：{val || '空'}</div>
    </div>
  )
}

function MenuToastDemo() {
  const toast = useToast()
  return (
    <Menu>
      <MenuTrigger render={<Button variant="primary">部署操作</Button>} />
      <MenuContent align="end">
        <MenuItem onClick={() => toast({ title: '已打开环境变量面板', status: 'info' })}>
          <PencilSimple size={15} />
          编辑环境变量
          <MenuShortcut>⌘E</MenuShortcut>
        </MenuItem>
        <MenuItem onClick={() => toast({ title: '已复制地址', status: 'normal' })}>
          <Copy size={15} />
          复制访问地址
          <MenuShortcut>⌘C</MenuShortcut>
        </MenuItem>
        <MenuItem disabled>
          <Sparkle size={15} />
          回滚到上一版本
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger" onClick={() => toast({ title: '实例已销毁', status: 'error' })}>
          <Trash size={15} />
          销毁实例
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

function ContextMenuHeroDemo() {
  const toast = useToast()
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-32 w-full max-w-sm cursor-context-menu items-center justify-center rounded-[20px] border border-dashed border-glaze-n300 bg-glaze-n25 text-[13px] font-medium text-glaze-n700">
        右键点击这里
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={() => toast({ title: '已复制链接', status: 'info' })}>
          <Copy size={15} />
          复制链接
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem onClick={() => toast({ title: '已生成分享链接', status: 'normal' })}>
          <ShareNetwork size={15} />
          分享
          <ContextMenuShortcut>⌘S</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger" onClick={() => toast({ title: '已移入回收站', status: 'warning' })}>
          <Trash size={15} />
          删除
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

function ContextMenuCheckedDemo() {
  const [showGrid, setShowGrid] = React.useState(true)
  const [showLabels, setShowLabels] = React.useState(false)
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-full max-w-md cursor-context-menu flex-col items-center justify-center gap-2 rounded-[20px] border border-dashed border-glaze-n300 bg-glaze-n25 p-4 text-center">
        <span className="text-[13px] font-semibold text-glaze-n900">右键点击这里</span>
        <div className="flex gap-2">
          <HueTag hue={showGrid ? 'mint' : 'periwinkle'} tone={showGrid ? 'soft' : 'neutral'} size="xs">
            参考网格：{showGrid ? '开' : '关'}
          </HueTag>
          <HueTag hue={showLabels ? 'sky' : 'periwinkle'} tone={showLabels ? 'soft' : 'neutral'} size="xs">
            延迟标签：{showLabels ? '开' : '关'}
          </HueTag>
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
          显示参考网格
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem checked={showLabels} onCheckedChange={setShowLabels}>
          显示延迟标签
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem
          onClick={() => {
            setShowGrid(true)
            setShowLabels(false)
          }}
        >
          <Gear size={15} />
          恢复默认视图
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

function MenubarInteractiveDemo() {
  const toast = useToast()
  const [cols, setCols] = React.useState('桌面视图')
  return (
    <div className="flex flex-col items-center gap-3">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>文件</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => toast({ title: '已新建画板', status: 'normal' })}>
              新建画板
              <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onClick={() => toast({ title: '正在导出 PDF', status: 'info' })}>
              导出 PDF
              <MenubarShortcut>⌘E</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>编辑</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => toast({ title: '已撤销', status: 'info' })}>
              撤销
              <MenubarShortcut>⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onClick={() => toast({ title: '已重做', status: 'info' })}>
              重做
              <MenubarShortcut>⇧⌘Z</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>视图</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => setCols('桌面视图')}>
              桌面视图
              <MenubarShortcut>⌘4</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onClick={() => setCols('平板视图')}>
              平板视图
              <MenubarShortcut>⌘2</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onClick={() => setCols('手机视图')}>
              手机视图
              <MenubarShortcut>⌘1</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <span className="text-[12px] text-glaze-n600">当前视图：{cols}</span>
    </div>
  )
}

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
        <span className="text-[13px] font-bold text-glaze-n900">{title}</span>
        {badge && (
          <span className="rounded-full bg-glaze-periwinkle-100 px-2 py-0.5 text-[10px] font-semibold text-glaze-periwinkle-700">
            {badge}
          </span>
        )}
      </div>
      <span className="text-[12px] text-glaze-n600">{description}</span>
    </NavigationMenuLink>
  )
}

function NavigationMenuInteractiveDemo() {
  const toast = useToast()
  return (
    <NavigationMenu>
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

function CommandInlineDemo() {
  const toast = useToast()
  return (
    <Command className="max-w-md border border-glaze-n150">
      <CommandInput placeholder="搜索命令或页面" />
      <CommandList className="max-h-64">
        <CommandEmpty>没有匹配的命令</CommandEmpty>
        <CommandGroup heading="快捷操作">
          <CommandItem
            onSelect={() => toast({ title: '已新建项目', status: 'normal' })}
            keywords={['new', 'project', '创建']}
          >
            <FolderPlus size={16} weight="duotone" className="text-glaze-periwinkle-700" />
            <span>新建项目</span>
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => toast({ title: '已打开 AI 助手', status: 'info' })}
            keywords={['ai', 'agent', '智能体']}
          >
            <Sparkle size={16} weight="duotone" className="text-glaze-periwinkle-500" />
            <span>打开 AI 助手</span>
            <CommandShortcut>⌘J</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => toast({ title: '报表已导出', status: 'normal' })}
            keywords={['export', 'download', '导出']}
          >
            <DownloadSimple size={16} weight="duotone" className="text-glaze-aqua-500" />
            <span>导出报表</span>
            <CommandShortcut>⌘E</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="系统设置">
          <CommandItem
            onSelect={() => toast({ title: '已打开偏好设置', status: 'info' })}
            keywords={['settings', 'theme', '设置']}
          >
            <Gear size={16} weight="duotone" className="text-glaze-n700" />
            <span>偏好设置</span>
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
          <CommandItem disabled>
            <Trash size={16} weight="duotone" className="text-glaze-coral-700" />
            <span>清空生产缓存</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <CommandFooter>
        <span>↑↓ 选择 · Enter 执行</span>
      </CommandFooter>
    </Command>
  )
}

function CommandDialogDemo() {
  const toast = useToast()
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex flex-col items-center gap-3">
      <Button variant="primary" onClick={() => setOpen(true)}>
        <span>命令面板</span>
        <kbd className="rounded bg-glaze-on-inverse/20 px-1.5 py-0.5 font-glaze-mono text-[11px]">⌘K</kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command loop>
          <CommandInput autoFocus placeholder="搜索页面或操作" />
          <CommandList>
            <CommandEmpty>没有匹配的结果</CommandEmpty>
            <CommandGroup heading="常用跳转">
              <CommandItem
                onSelect={() => {
                  setOpen(false)
                  toast({ title: '已打开项目列表', status: 'info' })
                }}
              >
                <GridFour size={16} weight="duotone" className="text-glaze-sky-500" />
                <span>打开项目列表</span>
                <CommandShortcut>G C</CommandShortcut>
              </CommandItem>
              <CommandItem
                onSelect={() => {
                  setOpen(false)
                  toast({ title: '已复制邀请链接', status: 'normal' })
                }}
              >
                <Copy size={16} weight="duotone" className="text-glaze-mint-500" />
                <span>复制邀请链接</span>
                <CommandShortcut>⌘⇧C</CommandShortcut>
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="协作">
              <CommandItem
                onSelect={() => {
                  setOpen(false)
                  toast({ title: '已生成分享链接', status: 'normal' })
                }}
              >
                <ShareNetwork size={16} weight="duotone" className="text-glaze-lilac-500" />
                <span>分享工作区</span>
                <CommandShortcut>⌘⇧S</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
          <CommandFooter>
            <span>↑↓ 切换 · Enter 确认 · Esc 关闭</span>
          </CommandFooter>
        </Command>
      </CommandDialog>
    </div>
  )
}

export const SELECTION_DEMOS: Record<string, ComponentDemoGroup> = {
  select: {
    hero: {
      render: () => <SelectHeroDemo />,
      code: `import * as React from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const REGIONS = [
  { value: 'cn-sh', label: '华东 · 上海', description: '低延迟 12ms' },
  { value: 'cn-bj', label: '华北 · 北京', description: '双活主节点' },
  { value: 'ap-sg', label: '亚太 · 新加坡', description: '跨境专线' },
]

export function Example() {
  const [region, setRegion] = React.useState('cn-sh')
  return (
    <Select items={REGIONS} value={region} onValueChange={(v) => v && setRegion(v)}>
      <SelectTrigger>
        <SelectValue placeholder="选择节点区域" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>中国区</SelectLabel>
          {REGIONS.slice(0, 2).map((item) => (
            <SelectItem key={item.value} value={item.value} description={item.description}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>海外节点</SelectLabel>
          <SelectItem value="ap-sg" description="跨境专线">
            亚太 · 新加坡
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}`,
    },
    examples: [
      {
        id: 'sizes-and-surface',
        title: '尺寸与白底',
        description: 'size 和 surface 加在 SelectTrigger 上；surface="white" 用在灰色页面背景上。',
        surface: 'canvas',
        minHeight: 160,
        render: () => <SelectSizesDemo />,
        code: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const REGIONS = [
  { value: 'cn-sh', label: '华东 · 上海' },
  { value: 'ap-sg', label: '亚太 · 新加坡' },
]

export function Example() {
  return (
    <div className="flex flex-col gap-2.5">
      <Select items={REGIONS} defaultValue="cn-sh">
        <SelectTrigger size="sm" surface="white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {REGIONS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select items={REGIONS} defaultValue="ap-sg">
        <SelectTrigger surface="white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {REGIONS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}`,
      },
      {
        id: 'disabled-options',
        title: '禁用状态',
        minHeight: 160,
        render: () => (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Select
              defaultValue="standard"
              items={[
                { value: 'standard', label: '标准 NVMe 存储' },
                { value: 'ultra', label: '极速 RAID-10（售罄）' },
                { value: 'archive', label: '冷归档对象存储' },
              ]}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="standard">标准 NVMe 存储</SelectItem>
                <SelectItem value="ultra" disabled>
                  极速 RAID-10（售罄）
                </SelectItem>
                <SelectItem value="archive">冷归档对象存储</SelectItem>
              </SelectContent>
            </Select>
            <Select disabled defaultValue="locked" items={[{ value: 'locked', label: '默认集群' }]}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="locked">默认集群</SelectItem>
              </SelectContent>
            </Select>
          </div>
        ),
        code: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Select
        defaultValue="standard"
        items={[
          { value: 'standard', label: '标准 NVMe 存储' },
          { value: 'ultra', label: '极速 RAID-10（售罄）' },
        ]}
      >
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="standard">标准 NVMe 存储</SelectItem>
          <SelectItem value="ultra" disabled>
            极速 RAID-10（售罄）
          </SelectItem>
        </SelectContent>
      </Select>
      <Select disabled defaultValue="locked" items={[{ value: 'locked', label: '默认集群' }]}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="locked">默认集群</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}`,
      },
      {
        id: 'controlled',
        title: '受控模式',
        render: () => <SelectControlledDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const ENVS = [
  { value: 'dev', label: '开发环境' },
  { value: 'prod', label: '生产环境' },
]

export function Example() {
  const [env, setEnv] = React.useState('prod')
  return (
    <div className="flex flex-col gap-3">
      <Select items={ENVS} value={env} onValueChange={(v) => v && setEnv(v)}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ENVS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button size="sm" onClick={() => setEnv('dev')}>切到开发</Button>
    </div>
  )
}`,
      },
    ],
  },

  combobox: {
    hero: {
      render: () => <ComboboxHeroDemo />,
      code: `import * as React from 'react'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'

interface Team {
  value: string
  label: string
  meta: string
}

const TEAMS: Team[] = [
  { value: 'frontend', label: '前端', meta: '12 人' },
  { value: 'backend', label: '后端', meta: '18 人' },
  { value: 'design', label: '设计', meta: '5 人' },
]

export function Example() {
  const [team, setTeam] = React.useState<Team | null>(TEAMS[0])
  return (
    <Combobox items={TEAMS} value={team} onValueChange={setTeam}>
      <ComboboxInput placeholder="选择团队" />
      <ComboboxContent>
        <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
        <ComboboxList>
          {(item: Team) => (
            <ComboboxItem key={item.value} value={item}>
              <span className="truncate">{item.label}</span>
              <span className="text-[12px] font-normal text-glaze-n600">{item.meta}</span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}`,
    },
    examples: [
      {
        id: 'multi-presets',
        title: '多选',
        description: '传 multiple，输入框换成 ComboboxChips；useComboboxAnchor 让下拉面板对齐整个标签框。',
        render: () => <ComboboxMultipleDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from '@/components/ui/combobox'

interface Team {
  value: string
  label: string
}

const TEAMS: Team[] = [
  { value: 'frontend', label: '前端' },
  { value: 'backend', label: '后端' },
  { value: 'qa', label: '测试' },
]

export function Example() {
  const anchor = useComboboxAnchor()
  const [teams, setTeams] = React.useState<Team[]>([TEAMS[0]])
  return (
    <div className="flex flex-col gap-3">
      <Combobox multiple items={TEAMS} value={teams} onValueChange={setTeams}>
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(selected: Team[]) => (
              <>
                {selected.map((item) => (
                  <ComboboxChip key={item.value}>{item.label}</ComboboxChip>
                ))}
                <ComboboxChipsInput placeholder={selected.length === 0 ? '添加团队' : ''} />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
          <ComboboxList>
            {(item: Team) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Button size="sm" variant="ghost" onClick={() => setTeams([])}>
        清空
      </Button>
    </div>
  )
}`,
      },
      {
        id: 'empty-and-surface',
        title: '无结果提示',
        surface: 'canvas',
        minHeight: 160,
        render: () => <ComboboxWhiteSurfaceDemo />,
        code: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'

const TEAMS = [{ value: 'frontend', label: '前端' }]

export function Example() {
  return (
    <Combobox items={TEAMS}>
      <ComboboxInput surface="white" placeholder="搜索团队" />
      <ComboboxContent>
        <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
        <ComboboxList>
          {(item: (typeof TEAMS)[number]) => (
            <ComboboxItem key={item.value} value={item}>
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}`,
      },
      {
        id: 'tag-input',
        title: '自由标签输入',
        description: 'ComboboxTagInput 无需预设选项，回车或粘贴逗号自动拆成标签，可配 validate 校验。',
        minHeight: 160,
        render: () => <ComboboxTagInputDemo />,
        code: `import * as React from 'react'
import { ComboboxTagInput } from '@/components/ui/combobox'

export function Example() {
  const [emails, setEmails] = React.useState(['lin@acme.dev', 'ops@acme.dev'])
  return (
    <ComboboxTagInput
      value={emails}
      onValueChange={setEmails}
      validate={(tag) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(tag)}
      placeholder="输入邮箱回车，或粘贴逗号分隔列表…"
    />
  )
}`,
      },
    ],
  },

  autocomplete: {
    hero: {
      render: () => <AutocompleteHeroDemo />,
      code: `import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from '@/components/ui/autocomplete'

const COMMANDS = ['deploy --env=production', 'backup --target=nas-raid', 'restart --service=gateway']

export function Example() {
  return (
    <Autocomplete items={COMMANDS}>
      <AutocompleteInput placeholder="输入命令" />
      <AutocompleteContent>
        <AutocompleteEmpty>没有匹配的命令</AutocompleteEmpty>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>
              {item}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}`,
    },
    examples: [
      {
        id: 'controlled-email',
        title: '邮箱补全',
        render: () => <AutocompleteEmailDemo />,
        code: `import * as React from 'react'
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from '@/components/ui/autocomplete'

const EMAILS = ['ops@example.com', 'security@example.com', 'release@example.com']

export function Example() {
  const [val, setVal] = React.useState('ops@')
  return (
    <Autocomplete items={EMAILS} value={val} onValueChange={setVal}>
      <AutocompleteInput placeholder="收件人邮箱" showClear />
      <AutocompleteContent>
        <AutocompleteEmpty>没有匹配的邮箱</AutocompleteEmpty>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>
              {item}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}`,
      },
      {
        id: 'white-surface',
        title: '白底样式',
        surface: 'canvas',
        minHeight: 150,
        render: () => (
          <div className="w-full max-w-sm">
            <Autocomplete
              items={['cn-shanghai-edge', 'cn-beijing-core', 'ap-singapore-01', 'us-silicon-valley']}
            >
              <AutocompleteInput surface="white" placeholder="搜索节点" />
              <AutocompleteContent>
                <AutocompleteList>
                  {(item: string) => (
                    <AutocompleteItem key={item} value={item}>
                      {item}
                    </AutocompleteItem>
                  )}
                </AutocompleteList>
              </AutocompleteContent>
            </Autocomplete>
          </div>
        ),
        code: `import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from '@/components/ui/autocomplete'

export function Example() {
  return (
    <Autocomplete items={['cn-shanghai-edge', 'ap-singapore-01']}>
      <AutocompleteInput surface="white" placeholder="搜索节点" />
      <AutocompleteContent>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>
              {item}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}`,
      },
    ],
  },

  menu: {
    hero: {
      render: () => (
        <Menu>
          <MenuTrigger render={<Button variant="secondary">更多操作</Button>} />
          <MenuContent align="end">
            <MenuItem>
              <Copy size={15} />
              复制配置
              <MenuShortcut>⌘C</MenuShortcut>
            </MenuItem>
            <MenuItem>
              <DownloadSimple size={15} />
              导出 JSON
              <MenuShortcut>⌘E</MenuShortcut>
            </MenuItem>
            <MenuSeparator />
            <MenuItem variant="danger">
              <Trash size={15} />
              销毁实例
            </MenuItem>
          </MenuContent>
        </Menu>
      ),
      code: `import { Copy, DownloadSimple, Trash } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from '@/components/ui/menu'

export function Example() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">更多操作</Button>} />
      <MenuContent align="end">
        <MenuItem>
          <Copy size={15} />
          复制配置
          <MenuShortcut>⌘C</MenuShortcut>
        </MenuItem>
        <MenuItem>
          <DownloadSimple size={15} />
          导出 JSON
          <MenuShortcut>⌘E</MenuShortcut>
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger">
          <Trash size={15} />
          销毁实例
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}`,
    },
    examples: [
      {
        id: 'interactive-disabled',
        title: '回调与禁用',
        minHeight: 160,
        render: () => <MenuToastDemo />,
        code: `import { Copy, Sparkle, Trash } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@/components/ui/menu'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <Menu>
      <MenuTrigger render={<Button>部署操作</Button>} />
      <MenuContent align="end">
        <MenuItem onClick={() => toast({ title: '已复制地址', status: 'normal' })}>
          <Copy size={15} />
          复制访问地址
        </MenuItem>
        <MenuItem disabled>
          <Sparkle size={15} />
          回滚到上一版本
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger" onClick={() => toast({ title: '实例已销毁', status: 'error' })}>
          <Trash size={15} />
          销毁实例
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}`,
      },
      {
        id: 'placement',
        title: '弹出位置',
        description: '在 MenuContent 上设置 side 和 align。',
        minHeight: 160,
        render: () => (
          <div className="flex flex-wrap items-center gap-3">
            <Menu>
              <MenuTrigger render={<Button variant="secondary" size="sm">下方左对齐</Button>} />
              <MenuContent side="bottom" align="start">
                <MenuItem>
                  <FolderPlus size={15} />
                  新建目录
                </MenuItem>
                <MenuItem>
                  <PencilSimple size={15} />
                  重命名
                </MenuItem>
              </MenuContent>
            </Menu>
            <Menu>
              <MenuTrigger render={<Button variant="secondary" size="sm">上方居中</Button>} />
              <MenuContent side="top" align="center">
                <MenuItem>
                  <Copy size={15} />
                  复制配置
                </MenuItem>
                <MenuItem>
                  <ShareNetwork size={15} />
                  分享链接
                </MenuItem>
              </MenuContent>
            </Menu>
            <Menu>
              <MenuTrigger render={<Button variant="secondary" size="sm">右侧展开</Button>} />
              <MenuContent side="right" align="start">
                <MenuItem>
                  <Eye size={15} />
                  查看详情
                </MenuItem>
                <MenuItem>
                  <Gear size={15} />
                  系统设置
                </MenuItem>
              </MenuContent>
            </Menu>
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'

export function Example() {
  return (
    <div className="flex gap-3">
      <Menu>
        <MenuTrigger render={<Button size="sm">下方左对齐</Button>} />
        <MenuContent side="bottom" align="start">
          <MenuItem>新建目录</MenuItem>
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger render={<Button size="sm">上方居中</Button>} />
        <MenuContent side="top" align="center">
          <MenuItem>复制配置</MenuItem>
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger render={<Button size="sm">右侧展开</Button>} />
        <MenuContent side="right" align="start">
          <MenuItem>查看详情</MenuItem>
        </MenuContent>
      </Menu>
    </div>
  )
}`,
      },
    ],
  },

  'context-menu': {
    hero: {
      render: () => <ContextMenuHeroDemo />,
      code: `import { Copy, ShareNetwork, Trash } from '@phosphor-icons/react'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="rounded-[20px] bg-glaze-n25 p-8 text-center">
        右键点击这里
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Copy size={15} />
          复制链接
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <ShareNetwork size={15} />
          分享
          <ContextMenuShortcut>⌘S</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">
          <Trash size={15} />
          删除
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`,
    },
    examples: [
      {
        id: 'checked-options',
        title: '勾选项',
        render: () => <ContextMenuCheckedDemo />,
        code: `import * as React from 'react'
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'

export function Example() {
  const [showGrid, setShowGrid] = React.useState(true)
  return (
    <ContextMenu>
      <ContextMenuTrigger className="rounded-[20px] bg-glaze-n25 p-8 text-center">
        右键点击这里
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
          显示参考网格
        </ContextMenuCheckboxItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`,
      },
      {
        id: 'per-card-actions',
        title: '卡片菜单',
        surface: 'canvas',
        render: () => (
          <div className="grid w-full max-w-md grid-cols-2 gap-3">
            {[
              { id: 'cn-sh-01', name: '华东边缘 #1', latency: '11ms' },
              { id: 'ap-sg-02', name: '新加坡节点 #2', latency: '38ms' },
            ].map((node) => (
              <ContextMenu key={node.id}>
                <ContextMenuTrigger className="flex cursor-context-menu flex-col gap-1 rounded-[20px] bg-glaze-n0 p-4">
                  <span className="text-[13px] font-bold text-glaze-sky-900">{node.name}</span>
                  <span className="text-[12px] text-glaze-n600">延迟 {node.latency}</span>
                </ContextMenuTrigger>
                <ContextMenuContent>
                  <ContextMenuItem>
                    <Eye size={15} />
                    查看 {node.id} 日志
                  </ContextMenuItem>
                  <ContextMenuItem>
                    <Copy size={15} />
                    复制节点 ID
                    <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                  </ContextMenuItem>
                  <ContextMenuSeparator />
                  <ContextMenuItem variant="danger">
                    <Trash size={15} />
                    重启节点
                  </ContextMenuItem>
                </ContextMenuContent>
              </ContextMenu>
            ))}
          </div>
        ),
        code: `import { Copy, Eye, Trash } from '@phosphor-icons/react'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="rounded-[20px] bg-glaze-n0 p-4">华东边缘 #1</ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <Eye size={15} />
          查看节点日志
        </ContextMenuItem>
        <ContextMenuItem>
          <Copy size={15} />
          复制节点 ID
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">
          <Trash size={15} />
          重启节点
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`,
      },
    ],
  },

  menubar: {
    hero: {
      render: () => (
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>文件</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>新建画板<MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
              <MenubarItem>导出 PDF<MenubarShortcut>⌘E</MenubarShortcut></MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>视图</MenubarTrigger>
            <MenubarContent>
              <MenubarItem>桌面视图</MenubarItem>
              <MenubarItem>平板视图</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      ),
      code: `import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'

export function Example() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>文件</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>新建画板<MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
          <MenubarItem>导出 PDF<MenubarShortcut>⌘E</MenubarShortcut></MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>视图</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>桌面视图</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`,
    },
    examples: [
      {
        id: 'shortcuts-and-actions',
        title: '快捷键与回调',
        render: () => <MenubarInteractiveDemo />,
        code: `import * as React from 'react'
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'

export function Example() {
  const [cols, setCols] = React.useState('桌面视图')
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>视图</MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => setCols('桌面视图')}>桌面视图<MenubarShortcut>⌘4</MenubarShortcut></MenubarItem>
          <MenubarItem onClick={() => setCols('平板视图')}>平板视图<MenubarShortcut>⌘2</MenubarShortcut></MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`,
      },
      {
        id: 'workspace-header',
        title: '顶部工具栏',
        surface: 'canvas',
        minHeight: 150,
        render: () => (
          <div className="flex w-full max-w-lg flex-wrap items-center justify-between gap-3 rounded-[20px] bg-glaze-n0 px-4 py-2.5">
            <Menubar className="bg-transparent p-0">
              <MenubarMenu>
                <MenubarTrigger>项目</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>切换工作区<MenubarShortcut>⌘O</MenubarShortcut></MenubarItem>
                  <MenubarItem>偏好设置<MenubarShortcut>⌘,</MenubarShortcut></MenubarItem>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger>部署</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem>发布到预发<MenubarShortcut>⌘D</MenubarShortcut></MenubarItem>
                  <MenubarItem>发布到生产<MenubarShortcut>⇧⌘D</MenubarShortcut></MenubarItem>
                </MenubarContent>
              </MenubarMenu>
            </Menubar>
            <div className="flex items-center gap-2">
              <HueTag hue="mint" size="xs">已同步</HueTag>
              <Button size="sm" variant="primary">发布</Button>
            </div>
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'

export function Example() {
  return (
    <div className="flex items-center justify-between rounded-[20px] bg-glaze-n0 px-4 py-2.5">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>项目</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>切换工作区<MenubarShortcut>⌘O</MenubarShortcut></MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <Button size="sm">发布</Button>
    </div>
  )
}`,
      },
    ],
  },

  'navigation-menu': {
    hero: {
      render: () => (
        <NavigationMenu>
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
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem value="product">
          <NavigationMenuTrigger>产品</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/dashboard">
              <span className="text-[13px] font-bold">数据看板</span>
              <span className="text-[12px] text-glaze-n600">实时查看核心指标</span>
            </NavigationMenuLink>
            <NavigationMenuLink href="/alerts">
              <span className="text-[13px] font-bold">告警中心</span>
              <span className="text-[12px] text-glaze-n600">按规则通知到群和电话</span>
            </NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>资源</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/docs">
              <span className="text-[13px] font-bold">帮助文档</span>
              <span className="text-[12px] text-glaze-n600">接入指南与常见问题</span>
            </NavigationMenuLink>
            <NavigationMenuLink href="/changelog">
              <span className="text-[13px] font-bold">更新日志</span>
              <span className="text-[12px] text-glaze-n600">每两周更新一次</span>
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
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>产品</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/dashboard">
              <span className="text-[13px] font-bold">数据看板</span>
              <span className="text-[12px] text-glaze-n600">实时查看核心指标</span>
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
          <div className="flex w-full max-w-xl flex-wrap items-center justify-between gap-3 rounded-[22px] bg-glaze-n0 px-5 py-3">
            <span className="font-glaze-display text-[17px] font-semibold text-glaze-sky-900">Acme</span>
            <NavigationMenu>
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
    <header className="flex items-center justify-between rounded-[22px] bg-glaze-n0 px-5 py-3">
      <span className="font-bold">Acme</span>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem value="guides">
            <NavigationMenuTrigger>指南</NavigationMenuTrigger>
            <NavigationMenuContent>
              <NavigationMenuLink href="/guides/quick-start">
                <span className="text-[13px] font-bold">快速开始</span>
                <span className="text-[12px] text-glaze-n600">5 分钟完成接入</span>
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
    ],
  },

  command: {
    hero: {
      surface: 'canvas',
      render: () => <CommandInlineDemo />,
      code: `import { FolderPlus, Gear, Sparkle } from '@phosphor-icons/react'
import {
  Command,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'

export function Example() {
  return (
    <Command className="max-w-md">
      <CommandInput placeholder="搜索命令或页面" />
      <CommandList>
        <CommandEmpty>没有匹配的命令</CommandEmpty>
        <CommandGroup heading="快捷操作">
          <CommandItem onSelect={() => console.log('new')}>
            <FolderPlus size={16} />
            <span>新建项目</span>
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem onSelect={() => console.log('ai')}>
            <Sparkle size={16} />
            <span>打开 AI 助手</span>
            <CommandShortcut>⌘J</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="系统设置">
          <CommandItem onSelect={() => console.log('settings')}>
            <Gear size={16} />
            <span>偏好设置</span>
            <CommandShortcut>⌘,</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
      <CommandFooter>
        <span>↑↓ 选择 · Enter 执行</span>
      </CommandFooter>
    </Command>
  )
}`,
    },
    examples: [
      {
        id: 'dialog',
        title: '弹窗形式',
        render: () => <CommandDialogDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from '@/components/ui/command'

export function Example() {
  const [open, setOpen] = React.useState(false)
  return (
    <>
      <Button onClick={() => setOpen(true)}>命令面板 ⌘K</Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <Command loop>
          <CommandInput autoFocus placeholder="搜索页面或操作" />
          <CommandList>
            <CommandEmpty>没有匹配的结果</CommandEmpty>
            <CommandGroup heading="常用跳转">
              <CommandItem onSelect={() => setOpen(false)}>
                <span>打开项目列表</span>
                <CommandShortcut>G C</CommandShortcut>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}`,
      },
    ],
  },
}
