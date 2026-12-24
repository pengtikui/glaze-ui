import * as React from 'react'
import {
  Copy,
  DownloadSimple,
  Eye,
  FolderPlus,
  Gear,
  GridFour,
  ListBullets,
  PencilSimple,
  ShareNetwork,
  Sparkle,
  Translate,
  Trash,
} from '@phosphor-icons/react'
import {
  AiPromptInput,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
} from '@/components/ui/ai-prompt-input'
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
} from '@/components/ui/autocomplete'
import { Button } from '@/components/ui/button'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTagInput,
  ComboboxValue,
  useComboboxAnchor,
} from '@/components/ui/combobox'
import {
  Command,
  CommandDialog,
  CommandDialogContent,
  CommandDialogTitle,
  CommandEmpty,
  CommandFooter,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandLoading,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import { HueTag } from '@/components/ui/hue-tag'
import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuEmpty,
  MenuFilterProvider,
  MenuGroup,
  MenuInput,
  MenuItem,
  MenuLabel,
  MenuLinkItem,
  MenuList,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@/components/ui/menu'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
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
  SelectEmpty,
  SelectFilterProvider,
  SelectGroup,
  SelectInput,
  SelectItem,
  SelectLabel,
  SelectList,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { StatusDot } from '@/components/ui/status-dot'
import { useToast } from '@/components/ui/toast'
import {
  TriggerMenu,
  TriggerMenuCollection,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuLabel,
  TriggerMenuList,
  TriggerMenuStatus,
} from '@/components/ui/trigger-menu'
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
  const [error, setError] = React.useState('')
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <ComboboxTagInput
        value={emails}
        onValueChange={setEmails}
        validate={(tag) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(tag)}
        onInput={() => setError('')}
        onReject={(rejections) => {
          const invalid = rejections.filter((r) => r.reason === 'invalid')
          setError(invalid.length > 0 ? `${invalid.length} 个邮箱格式不正确` : '')
        }}
        placeholder="输入邮箱回车，或粘贴逗号分隔列表…"
      />
      <p role="alert" className="m-0 text-sm text-glaze-coral-700 empty:hidden">
        {error}
      </p>
      <p className="m-0 text-xs text-glaze-n600">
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
      <div className="flex items-center justify-between text-xs text-glaze-n600">
        <span>当前环境：{env}</span>
        <div className="flex gap-1.5">
          <Button size="sm" variant="secondary" onClick={() => setEnv('dev')}>
            切到开发
          </Button>
          <Button size="sm" variant="soft" onClick={() => setEnv('prod')}>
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
                <span className="text-xs font-normal text-glaze-n600">{item.meta}</span>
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
      <div className="text-xs text-glaze-n600">当前输入：{val || '空'}</div>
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
      <ContextMenuTrigger
        tabIndex={0}
        className="flex h-32 w-full max-w-sm cursor-context-menu items-center justify-center rounded-inner border border-dashed border-glaze-n300 bg-glaze-n25 text-sm font-medium text-glaze-n700 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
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
      <ContextMenuTrigger
        tabIndex={0}
        className="flex h-36 w-full max-w-md cursor-context-menu flex-col items-center justify-center gap-2 rounded-inner border border-dashed border-glaze-n300 bg-glaze-n25 p-4 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        <span className="text-sm font-medium text-glaze-n900">右键点击这里</span>
        <div className="flex gap-2">
          <HueTag tone={showGrid ? 'soft' : 'neutral'} size="xs">
            参考网格：{showGrid ? '开' : '关'}
          </HueTag>
          <HueTag tone={showLabels ? 'soft' : 'neutral'} size="xs">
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
      <span className="text-xs text-glaze-n600">当前视图：{cols}</span>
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
            <FolderPlus size={16} weight="duotone" className="text-glaze-n700" />
            <span>新建项目</span>
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => toast({ title: '已打开 AI 助手', status: 'info' })}
            keywords={['ai', 'agent', '智能体']}
          >
            <Sparkle size={16} weight="duotone" className="text-glaze-n700" />
            <span>打开 AI 助手</span>
            <CommandShortcut>⌘J</CommandShortcut>
          </CommandItem>
          <CommandItem
            onSelect={() => toast({ title: '报表已导出', status: 'normal' })}
            keywords={['export', 'download', '导出']}
          >
            <DownloadSimple size={16} weight="duotone" className="text-glaze-n700" />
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
        命令面板
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandDialogContent>
          <CommandDialogTitle>命令面板</CommandDialogTitle>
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
                  <GridFour size={16} weight="duotone" className="text-glaze-n700" />
                  <span>打开项目列表</span>
                  <CommandShortcut>G C</CommandShortcut>
                </CommandItem>
                <CommandItem
                  onSelect={() => {
                    setOpen(false)
                    toast({ title: '已复制邀请链接', status: 'normal' })
                  }}
                >
                  <Copy size={16} weight="duotone" className="text-glaze-n700" />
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
                  <ShareNetwork size={16} weight="duotone" className="text-glaze-n700" />
                  <span>分享工作区</span>
                  <CommandShortcut>⌘⇧S</CommandShortcut>
                </CommandItem>
              </CommandGroup>
            </CommandList>
            <CommandFooter>
              <span>↑↓ 切换 · Enter 确认 · Esc 关闭</span>
            </CommandFooter>
          </Command>
        </CommandDialogContent>
      </CommandDialog>
    </div>
  )
}

const SERVICE_STATUS_OPTIONS = [
  { value: 'normal', label: '运行正常', status: 'normal' as const },
  { value: 'warning', label: '高负载', status: 'warning' as const },
  { value: 'error', label: '故障降级', status: 'error' as const },
]

function SelectCustomValueDemo() {
  const [status, setStatus] = React.useState('normal')
  return (
    <div className="w-full max-w-xs">
      <Select items={SERVICE_STATUS_OPTIONS} value={status} onValueChange={(v) => v && setStatus(v)}>
        <SelectTrigger>
          <SelectValue>
            {(val: string | null) => {
              const found = SERVICE_STATUS_OPTIONS.find((item) => item.value === val)
              return found ? (
                <span className="inline-flex items-center gap-2">
                  <StatusDot status={found.status} size="sm" />
                  <span>{found.label}</span>
                </span>
              ) : (
                '选择状态'
              )
            }}
          </SelectValue>
        </SelectTrigger>
        <SelectContent alignItemWithTrigger>
          {SERVICE_STATUS_OPTIONS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              <span className="inline-flex items-center gap-2">
                <StatusDot status={item.status} size="sm" />
                <span>{item.label}</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

interface TeamGroup {
  value: string
  items: Team[]
}

const TEAM_GROUPS: TeamGroup[] = [
  {
    value: '研发与架构',
    items: [
      { value: 'frontend', label: '前端', meta: '12 人' },
      { value: 'backend', label: '后端', meta: '18 人' },
      { value: 'data', label: '数据', meta: '6 人' },
    ],
  },
  {
    value: '设计与保障',
    items: [
      { value: 'design', label: '设计', meta: '5 人' },
      { value: 'qa', label: '测试', meta: '7 人' },
      { value: 'ops', label: '运维', meta: '4 人' },
    ],
  },
]

function ComboboxGroupedDemo() {
  const [team, setTeam] = React.useState<Team | null>(TEAM_GROUPS[0].items[0])
  return (
    <div className="w-full max-w-sm">
      <Combobox items={TEAM_GROUPS} value={team} onValueChange={setTeam}>
        <ComboboxInput placeholder="按分组搜索团队" />
        <ComboboxContent>
          <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
          <ComboboxList>
            {(group: TeamGroup, index: number) => (
              <React.Fragment key={group.value}>
                {index > 0 && <ComboboxSeparator />}
                <ComboboxGroup items={group.items}>
                  <ComboboxLabel>{group.value}</ComboboxLabel>
                  <ComboboxCollection>
                    {(item: Team) => (
                      <ComboboxItem key={item.value} value={item}>
                        <span>{item.label}</span>
                        <span className="text-xs font-normal text-glaze-n600">{item.meta}</span>
                      </ComboboxItem>
                    )}
                  </ComboboxCollection>
                </ComboboxGroup>
              </React.Fragment>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

const COMMAND_GROUPS = [
  {
    value: '发布与重启',
    items: ['deploy --env=production', 'restart --service=gateway'],
  },
  {
    value: '巡检与维护',
    items: ['backup --target=nas-raid', 'inspect --cluster=k3s-edge', 'prune --images --force'],
  },
]

function AutocompleteGroupedDemo() {
  const [val, setVal] = React.useState('')
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Autocomplete items={COMMAND_GROUPS} value={val} onValueChange={setVal}>
        <AutocompleteInput size="sm" showIcon={false} showClear placeholder="输入运维命令…" />
        <AutocompleteContent>
          <AutocompleteEmpty>没有匹配的命令</AutocompleteEmpty>
          <AutocompleteList>
            {(group: (typeof COMMAND_GROUPS)[number], index: number) => (
              <React.Fragment key={group.value}>
                {index > 0 && <AutocompleteSeparator />}
                <AutocompleteGroup items={group.items}>
                  <AutocompleteLabel>{group.value}</AutocompleteLabel>
                  <AutocompleteCollection>
                    {(item: string) => (
                      <AutocompleteItem key={item} value={item}>
                        {item}
                      </AutocompleteItem>
                    )}
                  </AutocompleteCollection>
                </AutocompleteGroup>
              </React.Fragment>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <Autocomplete items={CLI_COMMANDS} disabled defaultValue="inspect --cluster=k3s-edge">
        <AutocompleteInput size="sm" disabled />
        <AutocompleteContent>
          <AutocompleteList>
            {(item: string) => (
              <AutocompleteItem key={item} value={item}>{item}</AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </div>
  )
}

type RefreshInterval = '10s' | '30s' | '5m'

function MenuCheckboxRadioDemo() {
  const [showMetric, setShowMetric] = React.useState(true)
  const [autoRefresh, setAutoRefresh] = React.useState(false)
  const [interval, setInterval] = React.useState<RefreshInterval>('30s')

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Menu>
        <MenuTrigger render={<Button variant="secondary">看板选项</Button>} />
        <MenuContent align="start">
          <MenuGroup>
            <MenuLabel>显示内容</MenuLabel>
            <MenuCheckboxItem checked={showMetric} onCheckedChange={setShowMetric}>
              显示同比趋势
            </MenuCheckboxItem>
            <MenuCheckboxItem checked={autoRefresh} onCheckedChange={setAutoRefresh}>
              自动刷新数据
            </MenuCheckboxItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuGroup>
            <MenuLabel>刷新频率</MenuLabel>
            <MenuRadioGroup value={interval} onValueChange={setInterval}>
              <MenuRadioItem value="10s">每 10 秒</MenuRadioItem>
              <MenuRadioItem value="30s">每 30 秒</MenuRadioItem>
              <MenuRadioItem value="5m">每 5 分钟</MenuRadioItem>
            </MenuRadioGroup>
          </MenuGroup>
        </MenuContent>
      </Menu>
      <HueTag size="sm">频率：{interval}</HueTag>
    </div>
  )
}

function MenuSubmenuLinkDemo() {
  const toast = useToast()
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">工作区菜单</Button>} />
      <MenuContent align="start">
        <MenuItem onClick={() => toast({ title: '已新建项目', status: 'normal' })}>
          <FolderPlus size={15} />
          新建项目
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger>
            <ShareNetwork size={15} />
            导出格式
          </MenuSubTrigger>
          <MenuSubContent>
            <MenuItem onClick={() => toast({ title: '正在导出 CSV', status: 'info' })}>导出为 CSV</MenuItem>
            <MenuItem onClick={() => toast({ title: '正在导出 JSON', status: 'info' })}>导出为 JSON</MenuItem>
            <MenuItem onClick={() => toast({ title: '正在导出 PDF', status: 'info' })}>导出为 PDF</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuLinkItem href="#examples">
          <Eye size={15} />
          查看完整示例
        </MenuLinkItem>
      </MenuContent>
    </Menu>
  )
}

function MenuSearchDemo() {
  const toast = useToast()
  const run = (title: string) => toast({ title, status: 'normal' })
  return (
    <MenuFilterProvider autoHighlight>
      <Menu>
        <MenuTrigger render={<Button variant="secondary">实例操作</Button>} />
        <MenuContent align="start" className="min-w-60">
          <MenuInput aria-label="搜索操作" placeholder="搜索操作" />
          <MenuEmpty>没有这个操作</MenuEmpty>
          <MenuList>
            <MenuGroup>
              <MenuLabel>运行</MenuLabel>
              <MenuItem onClick={() => run('重启实例')}>重启实例</MenuItem>
              <MenuItem onClick={() => run('查看监控')}>查看监控</MenuItem>
              <MenuItem onClick={() => run('打开终端')}>打开终端</MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>配置</MenuLabel>
              <MenuItem label="调整规格 扩容 升级" onClick={() => run('调整规格')}>调整规格</MenuItem>
              <MenuItem onClick={() => run('更换系统盘')}>更换系统盘</MenuItem>
              <MenuItem onClick={() => run('创建备份')}>创建备份</MenuItem>
              <MenuItem onClick={() => run('绑定域名')}>绑定域名</MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>计费</MenuLabel>
              <MenuItem onClick={() => run('续费')}>续费</MenuItem>
              <MenuItem variant="danger" onClick={() => run('释放实例')}>释放实例</MenuItem>
            </MenuGroup>
          </MenuList>
        </MenuContent>
      </Menu>
    </MenuFilterProvider>
  )
}

const FOLDERS = ['产品文档', '合同', '财务报表', '招聘', '市场素材', '设计稿', '客户资料', '归档']

function MenuSearchSubmenuDemo() {
  const toast = useToast()
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">文件操作</Button>} />
      <MenuContent align="start">
        <MenuItem>重命名</MenuItem>
        <MenuItem>创建副本</MenuItem>
        <MenuFilterProvider autoHighlight>
          <MenuSub>
            <MenuSubTrigger>移动到文件夹</MenuSubTrigger>
            <MenuSubContent>
              <MenuInput aria-label="搜索文件夹" placeholder="搜索文件夹" />
              <MenuEmpty>没有这个文件夹</MenuEmpty>
              <MenuList>
                {FOLDERS.map((folder) => (
                  <MenuItem key={folder} onClick={() => toast({ title: `已移至「${folder}」`, status: 'normal' })}>
                    {folder}
                  </MenuItem>
                ))}
              </MenuList>
            </MenuSubContent>
          </MenuSub>
        </MenuFilterProvider>
        <MenuSeparator />
        <MenuItem variant="danger">移到回收站</MenuItem>
      </MenuContent>
    </Menu>
  )
}

function ContextMenuRichDemo() {
  const [sortBy, setSortBy] = React.useState('updated')
  const toast = useToast()
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="flex h-36 w-full max-w-md cursor-context-menu flex-col items-center justify-center gap-2 rounded-inner border border-dashed border-glaze-n300 bg-glaze-n25 p-4 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        <span className="text-sm font-medium text-glaze-n900">右键体验单选与多级子菜单</span>
        <HueTag size="xs">排序：{sortBy}</HueTag>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>排序方式</ContextMenuLabel>
          <ContextMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
            <ContextMenuRadioItem value="updated">按更新时间</ContextMenuRadioItem>
            <ContextMenuRadioItem value="name">按名称</ContextMenuRadioItem>
            <ContextMenuRadioItem value="size">按大小</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <MenuFilterProvider autoHighlight>
          <ContextMenuSub>
            <ContextMenuSubTrigger>移动到文件夹</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <MenuInput aria-label="搜索文件夹" placeholder="搜索文件夹" />
              <MenuEmpty>没有这个文件夹</MenuEmpty>
              <MenuList>
                {FOLDERS.map((folder) => (
                  <ContextMenuItem key={folder} onClick={() => toast({ title: `已移至「${folder}」`, status: 'normal' })}>
                    {folder}
                  </ContextMenuItem>
                ))}
              </MenuList>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </MenuFilterProvider>
        <ContextMenuItem disabled>恢复历史版本</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

function MenubarRichDemo() {
  const [showRuler, setShowRuler] = React.useState(true)
  const [zoom, setZoom] = React.useState('100%')
  const toast = useToast()
  return (
    <div className="flex flex-col items-center gap-3">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>文件</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => toast({ title: '已保存', status: 'normal' })}>
              保存<MenubarShortcut>⌘S</MenubarShortcut>
            </MenubarItem>
            <MenubarSub>
              <MenubarSubTrigger>导出</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem onClick={() => toast({ title: '导出 PNG', status: 'info' })}>PNG 图片</MenubarItem>
                <MenubarItem onClick={() => toast({ title: '导出 SVG', status: 'info' })}>SVG 矢量</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem disabled>回滚到快照</MenubarItem>
            <MenubarItem variant="danger" onClick={() => toast({ title: '已关闭文档', status: 'warning' })}>
              删除文档
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>视图</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarLabel>辅助线</MenubarLabel>
              <MenubarCheckboxItem checked={showRuler} onCheckedChange={setShowRuler}>
                显示标尺
              </MenubarCheckboxItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarLabel>缩放比例</MenubarLabel>
              <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
                <MenubarRadioItem value="75%">75%</MenubarRadioItem>
                <MenubarRadioItem value="100%">100%</MenubarRadioItem>
                <MenubarRadioItem value="125%">125%</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <span className="text-xs text-glaze-n600">
        标尺：{showRuler ? '开' : '关'} · 缩放：{zoom}
      </span>
    </div>
  )
}

function CommandAsyncSoftDemo() {
  const [query, setQuery] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [results, setResults] = React.useState<string[]>([
    'cn-sh-gateway-01',
    'cn-bj-worker-04',
    'ap-sg-edge-02',
  ])

  React.useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => {
      const all = [
        'cn-sh-gateway-01',
        'cn-bj-worker-04',
        'ap-sg-edge-02',
        'us-w-cache-07',
        'eu-de-relay-03',
      ]
      const q = query.trim().toLowerCase()
      setResults(q ? all.filter((item) => item.includes(q)) : all.slice(0, 3))
      setLoading(false)
    }, 320)
    return () => window.clearTimeout(timer)
  }, [query])

  return (
    <Command surface="soft" shouldFilter={false} className="max-w-md">
      <CommandInput
        value={query}
        onValueChange={setQuery}
        placeholder="远程搜索节点（如 sg / edge）…"
      />
      <CommandList className="max-h-52">
        {loading && <CommandLoading>正在查询集群节点…</CommandLoading>}
        {!loading && results.length === 0 && <CommandEmpty>未找到匹配节点</CommandEmpty>}
        {!loading && results.length > 0 && (
          <CommandGroup heading="在线节点">
            {results.map((node) => (
              <CommandItem key={node} value={node}>
                <GridFour size={15} weight="duotone" className="text-glaze-accent-700" />
                <span className="font-glaze-mono">{node}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </Command>
  )
}

const CITY_GROUPS = [
  {
    label: '国内',
    items: [
      { value: 'sha', label: '上海', pinyin: 'shanghai' },
      { value: 'bjs', label: '北京', pinyin: 'beijing' },
      { value: 'can', label: '广州', pinyin: 'guangzhou' },
      { value: 'szx', label: '深圳', pinyin: 'shenzhen' },
      { value: 'ctu', label: '成都', pinyin: 'chengdu' },
    ],
  },
  {
    label: '海外',
    items: [
      { value: 'tyo', label: '东京', pinyin: 'dongjing' },
      { value: 'sin', label: '新加坡', pinyin: 'xinjiapo' },
      { value: 'lon', label: '伦敦', pinyin: 'lundun' },
    ],
  },
]

const CITIES = CITY_GROUPS.flatMap((group) => group.items)

function SelectFilterDemo() {
  return (
    <div className="w-full max-w-xs">
      <SelectFilterProvider autoHighlight>
        <Select items={CITIES} defaultValue="sha">
          <SelectTrigger aria-label="出发城市">
            <SelectValue placeholder="选择城市" />
          </SelectTrigger>
          <SelectContent>
            <SelectInput aria-label="搜索城市" placeholder="城市名或拼音" />
            <SelectEmpty>没有这个城市</SelectEmpty>
            <SelectList>
              {CITY_GROUPS.map((group, index) => (
                <React.Fragment key={group.label}>
                  {index > 0 && <SelectSeparator />}
                  <SelectGroup>
                    <SelectLabel>{group.label}</SelectLabel>
                    {group.items.map((city) => (
                      <SelectItem
                        key={city.value}
                        value={city.value}
                        label={`${city.label} ${city.pinyin}`}
                      >
                        {city.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </React.Fragment>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      </SelectFilterProvider>
    </div>
  )
}

const LANGUAGES = [
  { value: 'zh', label: '中文' },
  { value: 'en', label: '英语' },
  { value: 'ja', label: '日语' },
  { value: 'ko', label: '韩语' },
  { value: 'fr', label: '法语' },
  { value: 'de', label: '德语' },
  { value: 'es', label: '西班牙语' },
]

function SelectFilterMultipleDemo() {
  return (
    <div className="w-full max-w-xs">
      <SelectFilterProvider
        onValueChange={(_query, details) => {
          if (details.isItemPress) details.cancel()
        }}
      >
        <Select multiple items={LANGUAGES} defaultValue={['zh', 'en']}>
          <SelectTrigger aria-label="字幕语言">
            <SelectValue placeholder="选择语言" />
          </SelectTrigger>
          <SelectContent>
            <SelectInput aria-label="搜索语言" placeholder="搜索语言" />
            <SelectEmpty>没有这种语言</SelectEmpty>
            <SelectList>
              {LANGUAGES.map((language) => (
                <SelectItem key={language.value} value={language.value}>
                  {language.label}
                </SelectItem>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      </SelectFilterProvider>
    </div>
  )
}

const ROOMS = [
  { value: '301', label: '301 会议室', description: '8 人 · 投屏' },
  { value: '302', label: '302 会议室', description: '4 人 · 白板' },
  { value: '501', label: '501 会议室', description: '20 人 · 视频会议' },
  { value: '502', label: '502 会议室', description: '维修中', disabled: true },
]

function ListboxHeroDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox defaultValue="301">
        <ListboxLabel>会议室</ListboxLabel>
        <ListboxList>
          {ROOMS.map((room) => (
            <ListboxItem
              key={room.value}
              value={room.value}
              description={room.description}
              disabled={room.disabled}
            >
              {room.label}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}

const ISSUE_LABELS = ['缺陷', '设计', '文档', '新功能', '性能', '安全', '测试']

function ListboxMultipleDemo() {
  const [labels, setLabels] = React.useState(['缺陷', '性能'])
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox multiple value={labels} onValueChange={setLabels}>
        <div className="flex items-center justify-between">
          <ListboxLabel>标签</ListboxLabel>
          <span className="text-xs text-glaze-n600">已选 {labels.length} 项</span>
        </div>
        <ListboxList className="max-h-56">
          {ISSUE_LABELS.map((label) => (
            <ListboxItem key={label} value={label}>
              {label}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}

const FILES = ['合同终稿.pdf', '报价单.xlsx', '产品照片.zip', '会议纪要.docx', '发票.pdf']

function ListboxOptInDemo() {
  const [files, setFiles] = React.useState(['合同终稿.pdf'])
  return (
    <div className="w-full max-w-xs">
      <Listbox multiple="opt-in" activateOnFocus value={files} onValueChange={setFiles}>
        <ListboxList aria-label="文件">
          {FILES.map((file) => (
            <ListboxItem key={file} value={file}>
              {file}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}

const ASSIGNEES = [
  {
    team: '工程',
    members: [
      { id: 'chen', name: '陈屿' },
      { id: 'zhou', name: '周宁' },
    ],
  },
  {
    team: '设计',
    members: [
      { id: 'lin', name: '林夏' },
      { id: 'xu', name: '许安' },
    ],
  },
]

function ListboxGroupedDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox defaultValue="zhou">
        <ListboxLabel>负责人</ListboxLabel>
        <ListboxList>
          {ASSIGNEES.map((group) => (
            <ListboxGroup key={group.team}>
              <ListboxGroupLabel>{group.team}</ListboxGroupLabel>
              {group.members.map((member) => (
                <ListboxItem key={member.id} value={member.id}>
                  {member.name}
                </ListboxItem>
              ))}
            </ListboxGroup>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}

const TIME_SLOTS = ['09:00', '10:30', '14:00', '15:30']

function ListboxHorizontalDemo() {
  return (
    <div className="flex flex-col gap-2">
      <Listbox orientation="horizontal" defaultValue="10:30">
        <ListboxLabel>预约时间</ListboxLabel>
        <ListboxList>
          {TIME_SLOTS.map((time) => (
            <ListboxItem key={time} value={time} disabled={time === '14:00'}>
              {time}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}

const MEMBERS = [
  { value: 'lin', label: '林悦', role: '产品' },
  { value: 'chen', label: '陈舟', role: '设计' },
  { value: 'zhou', label: '周宁', role: '后端' },
  { value: 'xu', label: '许然', role: '测试' },
]

const ISSUES = [
  { value: '1042', label: '1042', role: '导出报表超时' },
  { value: '1038', label: '1038', role: '退款金额显示错误' },
  { value: '1025', label: '1025', role: '搜索结果重复' },
]

const COMMANDS = [
  { value: 'summary', label: '总结', icon: <ListBullets size={16} /> },
  { value: 'translate', label: '翻译', icon: <Translate size={16} /> },
  { value: 'clear', label: '清空对话', icon: <Trash size={16} /> },
]

function TriggerMenuCommandDemo() {
  const [text, setText] = React.useState('')
  const [command, setCommand] = React.useState<string | null>(null)

  return (
    <AiPromptInput
      surface="soft"
      className="max-w-md"
      onSubmit={() => {
        setText('')
        setCommand(null)
      }}
    >
      <TriggerMenu
        triggers={[{ char: '/', items: COMMANDS, position: 'line' }]}
        value={text}
        onValueChange={setText}
        itemToInsertText={() => ''}
        onItemSelect={(item) => setCommand(item.label)}
      >
        <TriggerMenuInput
          aria-label="消息"
          placeholder="输入 / 选择命令"
          render={<AiPromptInputTextarea />}
        />
        <TriggerMenuContent>
          <TriggerMenuEmpty>没有这个命令</TriggerMenuEmpty>
          <TriggerMenuList>
            {(item: (typeof COMMANDS)[number]) => (
              <TriggerMenuItem key={item.value} value={item}>
                {item.icon}
                {item.label}
              </TriggerMenuItem>
            )}
          </TriggerMenuList>
        </TriggerMenuContent>
      </TriggerMenu>
      <AiPromptInputToolbar>
        <AiPromptInputTools>
          {command && <HueTag size="sm">{command}</HueTag>}
        </AiPromptInputTools>
        <AiPromptInputSubmit disabled={!text.trim() && !command} />
      </AiPromptInputToolbar>
    </AiPromptInput>
  )
}

const CUSTOMERS = ['青禾超市', '青山书店', '南风咖啡', '南巷面馆', '北岸花店']

/** Stands in for a request to the server. */
function searchCustomers(query: string): Promise<string[]> {
  return new Promise((resolve) => {
    const matches = CUSTOMERS.filter((name) => name.toLowerCase().includes(query.toLowerCase()))
    setTimeout(() => resolve(matches), 500)
  })
}

function TriggerMenuRemoteDemo() {
  const [query, setQuery] = React.useState<string | null>(null)
  const [items, setItems] = React.useState<string[]>([])
  const [isLoading, setIsLoading] = React.useState(false)

  React.useEffect(() => {
    if (query === null) return
    let isCurrent = true
    setIsLoading(true)
    searchCustomers(query).then((result) => {
      if (!isCurrent) return
      setItems(result)
      setIsLoading(false)
    })
    return () => {
      isCurrent = false
    }
  }, [query])

  return (
    <TriggerMenu
      triggers={[{ char: '@', items: isLoading ? [] : items }]}
      filter={null}
      onQueryChange={(next) => setQuery(next && next.query)}
    >
      <TriggerMenuInput aria-label="跟进记录" placeholder="输入 @ 查找客户" />
      <TriggerMenuContent>
        <TriggerMenuStatus>{isLoading && '正在查找…'}</TriggerMenuStatus>
        <TriggerMenuEmpty>{!isLoading && '没有这个客户'}</TriggerMenuEmpty>
        <TriggerMenuList>
          {(name: string) => (
            <TriggerMenuItem key={name} value={name}>
              {name}
            </TriggerMenuItem>
          )}
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  )
}

const TEAMS = [
  { value: '设计组', items: ['陈舟', '苏晴'] },
  { value: '研发组', items: ['周宁', '许然', '何川'] },
]

export const SELECTION_DEMOS: Record<string, ComponentDemoGroup> = {
  'trigger-menu': {
    hero: {
      minHeight: 260,
      render: () => (
        <div className="w-full max-w-md">
          <TriggerMenu
            triggers={[
              { char: '@', items: MEMBERS },
              { char: '#', items: ISSUES },
            ]}
          >
            <TriggerMenuInput aria-label="评论" placeholder="输入 @ 提到同事，# 引用工单" />
            <TriggerMenuContent>
              <TriggerMenuEmpty>没有匹配的结果</TriggerMenuEmpty>
              <TriggerMenuList>
                {(item: (typeof MEMBERS)[number]) => (
                  <TriggerMenuItem key={item.value} value={item}>
                    <span className="font-medium">{item.label}</span>
                    <span className="ml-auto truncate text-glaze-n600">{item.role}</span>
                  </TriggerMenuItem>
                )}
              </TriggerMenuList>
            </TriggerMenuContent>
          </TriggerMenu>
        </div>
      ),
      code: `import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
} from '@/components/ui/trigger-menu'

const MEMBERS = [
  { value: 'lin', label: '林悦', role: '产品' },
  { value: 'chen', label: '陈舟', role: '设计' },
  { value: 'zhou', label: '周宁', role: '后端' },
  { value: 'xu', label: '许然', role: '测试' },
]

const ISSUES = [
  { value: '1042', label: '1042', role: '导出报表超时' },
  { value: '1038', label: '1038', role: '退款金额显示错误' },
  { value: '1025', label: '1025', role: '搜索结果重复' },
]

export function Example() {
  return (
    <TriggerMenu
      triggers={[
        { char: '@', items: MEMBERS },
        { char: '#', items: ISSUES },
      ]}
    >
      <TriggerMenuInput aria-label="评论" placeholder="输入 @ 提到同事，# 引用工单" />
      <TriggerMenuContent>
        <TriggerMenuEmpty>没有匹配的结果</TriggerMenuEmpty>
        <TriggerMenuList>
          {(item: (typeof MEMBERS)[number]) => (
            <TriggerMenuItem key={item.value} value={item}>
              <span className="font-medium">{item.label}</span>
              <span className="ml-auto truncate text-glaze-n600">{item.role}</span>
            </TriggerMenuItem>
          )}
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  )
}`,
    },
    examples: [
      {
        id: 'commands',
        title: '选择命令',
        description: 'position: "line" 只在行首触发，itemToInsertText 返回空字符串时不留下文字。',
        minHeight: 230,
        render: () => <TriggerMenuCommandDemo />,
        code: `import * as React from 'react'
import { ListBullets, Translate, Trash } from '@phosphor-icons/react'
import {
  AiPromptInput,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
} from '@/components/ui/ai-prompt-input'
import { HueTag } from '@/components/ui/hue-tag'
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
} from '@/components/ui/trigger-menu'

const COMMANDS = [
  { value: 'summary', label: '总结', icon: <ListBullets size={16} /> },
  { value: 'translate', label: '翻译', icon: <Translate size={16} /> },
  { value: 'clear', label: '清空对话', icon: <Trash size={16} /> },
]

export function Example() {
  const [text, setText] = React.useState('')
  const [command, setCommand] = React.useState<string | null>(null)

  return (
    <AiPromptInput
      surface="soft"
      className="max-w-md"
      onSubmit={() => {
        setText('')
        setCommand(null)
      }}
    >
      <TriggerMenu
        triggers={[{ char: '/', items: COMMANDS, position: 'line' }]}
        value={text}
        onValueChange={setText}
        itemToInsertText={() => ''}
        onItemSelect={(item) => setCommand(item.label)}
      >
        <TriggerMenuInput
          aria-label="消息"
          placeholder="输入 / 选择命令"
          render={<AiPromptInputTextarea />}
        />
        <TriggerMenuContent>
          <TriggerMenuEmpty>没有这个命令</TriggerMenuEmpty>
          <TriggerMenuList>
            {(item: (typeof COMMANDS)[number]) => (
              <TriggerMenuItem key={item.value} value={item}>
                {item.icon}
                {item.label}
              </TriggerMenuItem>
            )}
          </TriggerMenuList>
        </TriggerMenuContent>
      </TriggerMenu>
      <AiPromptInputToolbar>
        <AiPromptInputTools>
          {command && <HueTag size="sm">{command}</HueTag>}
        </AiPromptInputTools>
        <AiPromptInputSubmit disabled={!text.trim() && !command} />
      </AiPromptInputToolbar>
    </AiPromptInput>
  )
}`,
      },
      {
        id: 'groups',
        title: '分组',
        minHeight: 230,
        render: () => (
          <div className="w-full max-w-md">
            <TriggerMenu triggers={[{ char: '@', items: TEAMS }]}>
              <TriggerMenuInput aria-label="备注" placeholder="输入 @ 选择成员" />
              <TriggerMenuContent>
                <TriggerMenuEmpty>没有匹配的成员</TriggerMenuEmpty>
                <TriggerMenuList>
                  {(team: (typeof TEAMS)[number]) => (
                    <TriggerMenuGroup key={team.value} items={team.items}>
                      <TriggerMenuLabel>{team.value}</TriggerMenuLabel>
                      <TriggerMenuCollection>
                        {(name: string) => (
                          <TriggerMenuItem key={name} value={name}>
                            {name}
                          </TriggerMenuItem>
                        )}
                      </TriggerMenuCollection>
                    </TriggerMenuGroup>
                  )}
                </TriggerMenuList>
              </TriggerMenuContent>
            </TriggerMenu>
          </div>
        ),
        code: `import {
  TriggerMenu,
  TriggerMenuCollection,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuLabel,
  TriggerMenuList,
} from '@/components/ui/trigger-menu'

const TEAMS = [
  { value: '设计组', items: ['陈舟', '苏晴'] },
  { value: '研发组', items: ['周宁', '许然', '何川'] },
]

export function Example() {
  return (
    <TriggerMenu triggers={[{ char: '@', items: TEAMS }]}>
      <TriggerMenuInput aria-label="备注" placeholder="输入 @ 选择成员" />
      <TriggerMenuContent>
        <TriggerMenuEmpty>没有匹配的成员</TriggerMenuEmpty>
        <TriggerMenuList>
          {(team: (typeof TEAMS)[number]) => (
            <TriggerMenuGroup key={team.value} items={team.items}>
              <TriggerMenuLabel>{team.value}</TriggerMenuLabel>
              <TriggerMenuCollection>
                {(name: string) => (
                  <TriggerMenuItem key={name} value={name}>
                    {name}
                  </TriggerMenuItem>
                )}
              </TriggerMenuCollection>
            </TriggerMenuGroup>
          )}
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  )
}`,
      },
      {
        id: 'remote',
        title: '从服务器查找',
        description: 'onQueryChange 给出触发字符后面的文字，filter={null} 关闭本地筛选。',
        minHeight: 230,
        render: () => (
          <div className="w-full max-w-md">
            <TriggerMenuRemoteDemo />
          </div>
        ),
        code: `import * as React from 'react'
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
  TriggerMenuStatus,
} from '@/components/ui/trigger-menu'

const CUSTOMERS = ['青禾超市', '青山书店', '南风咖啡', '南巷面馆', '北岸花店']

/** Stands in for a request to the server. */
function searchCustomers(query: string): Promise<string[]> {
  return new Promise((resolve) => {
    const matches = CUSTOMERS.filter((name) => name.toLowerCase().includes(query.toLowerCase()))
    setTimeout(() => resolve(matches), 500)
  })
}

export function Example() {
  const [query, setQuery] = React.useState<string | null>(null)
  const [items, setItems] = React.useState<string[]>([])
  const [isLoading, setIsLoading] = React.useState(false)

  React.useEffect(() => {
    if (query === null) return
    let isCurrent = true
    setIsLoading(true)
    searchCustomers(query).then((result) => {
      if (!isCurrent) return
      setItems(result)
      setIsLoading(false)
    })
    return () => {
      isCurrent = false
    }
  }, [query])

  return (
    <TriggerMenu
      triggers={[{ char: '@', items: isLoading ? [] : items }]}
      filter={null}
      onQueryChange={(next) => setQuery(next && next.query)}
    >
      <TriggerMenuInput aria-label="跟进记录" placeholder="输入 @ 查找客户" />
      <TriggerMenuContent>
        <TriggerMenuStatus>{isLoading && '正在查找…'}</TriggerMenuStatus>
        <TriggerMenuEmpty>{!isLoading && '没有这个客户'}</TriggerMenuEmpty>
        <TriggerMenuList>
          {(name: string) => (
            <TriggerMenuItem key={name} value={name}>
              {name}
            </TriggerMenuItem>
          )}
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  )
}`,
      },
    ],
  },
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
      {
        id: 'custom-value',
        title: '自定义选中内容与对齐触发器',
        description: 'SelectValue 传入渲染函数定制展示，SelectContent 设 alignItemWithTrigger 使选中项与触发器对齐。',
        render: () => <SelectCustomValueDemo />,
        code: `import * as React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { StatusDot } from '@/components/ui/status-dot'

const OPTIONS = [
  { value: 'normal', label: '运行正常', status: 'normal' as const },
  { value: 'warning', label: '高负载', status: 'warning' as const },
  { value: 'error', label: '故障降级', status: 'error' as const },
]

export function Example() {
  const [status, setStatus] = React.useState('normal')
  return (
    <Select items={OPTIONS} value={status} onValueChange={(v) => v && setStatus(v)}>
      <SelectTrigger>
        <SelectValue>
          {(val: string | null) => {
            const found = OPTIONS.find((item) => item.value === val)
            return found ? (
              <span className="inline-flex items-center gap-2">
                <StatusDot status={found.status} size="sm" />
                <span>{found.label}</span>
              </span>
            ) : (
              '选择状态'
            )
          }}
        </SelectValue>
      </SelectTrigger>
      <SelectContent alignItemWithTrigger>
        {OPTIONS.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            <span className="inline-flex items-center gap-2">
              <StatusDot status={item.status} size="sm" />
              <span>{item.label}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}`,
      },
      {
        id: 'filterable',
        title: '下拉内搜索',
        description: '外面套 SelectFilterProvider，选项放进 SelectList；SelectItem 的 label 用来补充可搜索的文字，比如拼音。',
        render: () => <SelectFilterDemo />,
        code: `import * as React from 'react'
import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectFilterProvider,
  SelectGroup,
  SelectInput,
  SelectItem,
  SelectLabel,
  SelectList,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const CITY_GROUPS = [
  {
    label: '国内',
    items: [
      { value: 'sha', label: '上海', pinyin: 'shanghai' },
      { value: 'bjs', label: '北京', pinyin: 'beijing' },
      { value: 'can', label: '广州', pinyin: 'guangzhou' },
      { value: 'szx', label: '深圳', pinyin: 'shenzhen' },
      { value: 'ctu', label: '成都', pinyin: 'chengdu' },
    ],
  },
  {
    label: '海外',
    items: [
      { value: 'tyo', label: '东京', pinyin: 'dongjing' },
      { value: 'sin', label: '新加坡', pinyin: 'xinjiapo' },
      { value: 'lon', label: '伦敦', pinyin: 'lundun' },
    ],
  },
]

const CITIES = CITY_GROUPS.flatMap((group) => group.items)

export function Example() {
  return (
    <div className="w-full max-w-xs">
      <SelectFilterProvider autoHighlight>
        <Select items={CITIES} defaultValue="sha">
          <SelectTrigger aria-label="出发城市">
            <SelectValue placeholder="选择城市" />
          </SelectTrigger>
          <SelectContent>
            <SelectInput aria-label="搜索城市" placeholder="城市名或拼音" />
            <SelectEmpty>没有这个城市</SelectEmpty>
            <SelectList>
              {CITY_GROUPS.map((group, index) => (
                <React.Fragment key={group.label}>
                  {index > 0 && <SelectSeparator />}
                  <SelectGroup>
                    <SelectLabel>{group.label}</SelectLabel>
                    {group.items.map((city) => (
                      <SelectItem
                        key={city.value}
                        value={city.value}
                        label={\`\${city.label} \${city.pinyin}\`}
                      >
                        {city.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </React.Fragment>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      </SelectFilterProvider>
    </div>
  )
}`,
      },
      {
        id: 'filterable-multiple',
        title: '多选时保留搜索词',
        description: '多选默认在选中后清空搜索词，在 onValueChange 里取消即可保留。',
        render: () => <SelectFilterMultipleDemo />,
        code: `import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectFilterProvider,
  SelectInput,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const LANGUAGES = [
  { value: 'zh', label: '中文' },
  { value: 'en', label: '英语' },
  { value: 'ja', label: '日语' },
  { value: 'ko', label: '韩语' },
  { value: 'fr', label: '法语' },
  { value: 'de', label: '德语' },
  { value: 'es', label: '西班牙语' },
]

export function Example() {
  return (
    <div className="w-full max-w-xs">
      <SelectFilterProvider
        onValueChange={(_query, details) => {
          if (details.isItemPress) details.cancel()
        }}
      >
        <Select multiple items={LANGUAGES} defaultValue={['zh', 'en']}>
          <SelectTrigger aria-label="字幕语言">
            <SelectValue placeholder="选择语言" />
          </SelectTrigger>
          <SelectContent>
            <SelectInput aria-label="搜索语言" placeholder="搜索语言" />
            <SelectEmpty>没有这种语言</SelectEmpty>
            <SelectList>
              {LANGUAGES.map((language) => (
                <SelectItem key={language.value} value={language.value}>
                  {language.label}
                </SelectItem>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      </SelectFilterProvider>
    </div>
  )
}`,
      },
    ],
  },

  listbox: {
    hero: {
      render: () => <ListboxHeroDemo />,
      code: `import {
  Listbox,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'

const ROOMS = [
  { value: '301', label: '301 会议室', description: '8 人 · 投屏' },
  { value: '302', label: '302 会议室', description: '4 人 · 白板' },
  { value: '501', label: '501 会议室', description: '20 人 · 视频会议' },
  { value: '502', label: '502 会议室', description: '维修中', disabled: true },
]

export function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox defaultValue="301">
        <ListboxLabel>会议室</ListboxLabel>
        <ListboxList>
          {ROOMS.map((room) => (
            <ListboxItem
              key={room.value}
              value={room.value}
              description={room.description}
              disabled={room.disabled}
            >
              {room.label}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'multiple',
        title: '多选',
        description: '按住 Shift 点击可以连选一段。',
        render: () => <ListboxMultipleDemo />,
        code: `import * as React from 'react'
import {
  Listbox,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'

const ISSUE_LABELS = ['缺陷', '设计', '文档', '新功能', '性能', '安全', '测试']

export function Example() {
  const [labels, setLabels] = React.useState(['缺陷', '性能'])
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox multiple value={labels} onValueChange={setLabels}>
        <div className="flex items-center justify-between">
          <ListboxLabel>标签</ListboxLabel>
          <span className="text-xs text-glaze-n600">已选 {labels.length} 项</span>
        </div>
        <ListboxList className="max-h-56">
          {ISSUE_LABELS.map((label) => (
            <ListboxItem key={label} value={label}>
              {label}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}`,
      },
      {
        id: 'opt-in',
        title: '像文件列表那样选择',
        description: 'multiple="opt-in" 时点击只选一项，按住 ⌘ 或 Ctrl 再点可以多选。',
        render: () => <ListboxOptInDemo />,
        code: `import * as React from 'react'
import { Listbox, ListboxItem, ListboxList } from '@/components/ui/listbox'

const FILES = ['合同终稿.pdf', '报价单.xlsx', '产品照片.zip', '会议纪要.docx', '发票.pdf']

export function Example() {
  const [files, setFiles] = React.useState(['合同终稿.pdf'])
  return (
    <div className="w-full max-w-xs">
      <Listbox multiple="opt-in" activateOnFocus value={files} onValueChange={setFiles}>
        <ListboxList aria-label="文件">
          {FILES.map((file) => (
            <ListboxItem key={file} value={file}>
              {file}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}`,
      },
      {
        id: 'grouped',
        title: '分组',
        render: () => <ListboxGroupedDemo />,
        code: `import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'

const ASSIGNEES = [
  {
    team: '工程',
    members: [
      { id: 'chen', name: '陈屿' },
      { id: 'zhou', name: '周宁' },
    ],
  },
  {
    team: '设计',
    members: [
      { id: 'lin', name: '林夏' },
      { id: 'xu', name: '许安' },
    ],
  },
]

export function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox defaultValue="zhou">
        <ListboxLabel>负责人</ListboxLabel>
        <ListboxList>
          {ASSIGNEES.map((group) => (
            <ListboxGroup key={group.team}>
              <ListboxGroupLabel>{group.team}</ListboxGroupLabel>
              {group.members.map((member) => (
                <ListboxItem key={member.id} value={member.id}>
                  {member.name}
                </ListboxItem>
              ))}
            </ListboxGroup>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}`,
      },
      {
        id: 'horizontal',
        title: '横排与禁用',
        render: () => <ListboxHorizontalDemo />,
        code: `import {
  Listbox,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'

const TIME_SLOTS = ['09:00', '10:30', '14:00', '15:30']

export function Example() {
  return (
    <div className="flex flex-col gap-2">
      <Listbox orientation="horizontal" defaultValue="10:30">
        <ListboxLabel>预约时间</ListboxLabel>
        <ListboxList>
          {TIME_SLOTS.map((time) => (
            <ListboxItem key={time} value={time} disabled={time === '14:00'}>
              {time}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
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
              <span className="text-xs font-normal text-glaze-n600">{item.meta}</span>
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
        description: 'ComboboxTagInput 不需要预设选项；没通过 validate 的内容留在输入框里，用 onReject 显示原因。',
        minHeight: 160,
        render: () => <ComboboxTagInputDemo />,
        code: `import * as React from 'react'
import { ComboboxTagInput } from '@/components/ui/combobox'

export function Example() {
  const [emails, setEmails] = React.useState(['lin@acme.dev', 'ops@acme.dev'])
  const [error, setError] = React.useState('')
  return (
    <div className="flex flex-col gap-2">
      <ComboboxTagInput
        value={emails}
        onValueChange={setEmails}
        validate={(tag) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(tag)}
        onInput={() => setError('')}
        onReject={(rejections) => {
          const invalid = rejections.filter((r) => r.reason === 'invalid')
          setError(invalid.length > 0 ? \`\${invalid.length} 个邮箱格式不正确\` : '')
        }}
        placeholder="输入邮箱回车，或粘贴逗号分隔列表…"
      />
      <p role="alert" className="m-0 text-sm text-glaze-coral-700 empty:hidden">
        {error}
      </p>
    </div>
  )
}`,
      },
      {
        id: 'grouped-items',
        title: '分组选项',
        description: '使用 ComboboxGroup、ComboboxLabel、ComboboxSeparator 和 ComboboxCollection 渲染分组列表。',
        render: () => <ComboboxGroupedDemo />,
        code: `import * as React from 'react'
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
} from '@/components/ui/combobox'

const GROUPS = [
  { value: '研发与架构', items: [{ value: 'frontend', label: '前端' }, { value: 'backend', label: '后端' }] },
  { value: '设计与保障', items: [{ value: 'design', label: '设计' }, { value: 'ops', label: '运维' }] },
]

export function Example() {
  return (
    <Combobox items={GROUPS}>
      <ComboboxInput placeholder="按分组搜索团队" />
      <ComboboxContent>
        <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof GROUPS)[number], index: number) => (
            <React.Fragment key={group.value}>
              {index > 0 && <ComboboxSeparator />}
              <ComboboxGroup items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item: (typeof GROUPS)[number]['items'][number]) => (
                    <ComboboxItem key={item.value} value={item}>{item.label}</ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            </React.Fragment>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}`,
      },
      {
        id: 'input-options',
        title: '尺寸、图标开关与上限控制',
        description: 'ComboboxInput 支持 size="sm"、showIcon、showClear、disabled；ComboboxTagInput 支持 maxTags 与 surface="white"。',
        surface: 'canvas',
        render: () => (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Combobox items={TEAM_ITEMS} defaultValue={TEAM_ITEMS[0]}>
              <ComboboxInput size="sm" surface="white" showIcon={false} showClear={false} />
              <ComboboxContent>
                <ComboboxList>
                  {(item: Team) => (
                    <ComboboxItem key={item.value} value={item}>{item.label}</ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
            <ComboboxTagInput
              surface="white"
              defaultValue={['prod', 'edge']}
              maxTags={4}
              placeholder="最多添加 4 个标签…"
            />
          </div>
        ),
        code: `import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTagInput,
} from '@/components/ui/combobox'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Combobox items={[{ value: 'frontend', label: '前端' }]}>
        <ComboboxInput size="sm" surface="white" showIcon={false} showClear={false} />
        <ComboboxContent>
          <ComboboxList>
            {(item: { value: string; label: string }) => (
              <ComboboxItem key={item.value} value={item}>{item.label}</ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <ComboboxTagInput surface="white" defaultValue={['prod', 'edge']} maxTags={4} />
    </div>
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
      {
        id: 'grouped-and-disabled',
        title: '分组建议、紧凑尺寸与禁用',
        description: 'AutocompleteGroup、AutocompleteLabel、AutocompleteSeparator 与 AutocompleteCollection 组合分组；支持 size="sm"、showIcon={false} 与 disabled。',
        render: () => <AutocompleteGroupedDemo />,
        code: `import * as React from 'react'
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
} from '@/components/ui/autocomplete'

const GROUPS = [
  { value: '发布与重启', items: ['deploy --env=production', 'restart --service=gateway'] },
  { value: '巡检与维护', items: ['backup --target=nas-raid', 'inspect --cluster=k3s-edge'] },
]

export function Example() {
  return (
    <Autocomplete items={GROUPS}>
      <AutocompleteInput size="sm" showIcon={false} showClear placeholder="输入运维命令…" />
      <AutocompleteContent>
        <AutocompleteEmpty>没有匹配的命令</AutocompleteEmpty>
        <AutocompleteList>
          {(group: (typeof GROUPS)[number], index: number) => (
            <React.Fragment key={group.value}>
              {index > 0 && <AutocompleteSeparator />}
              <AutocompleteGroup items={group.items}>
                <AutocompleteLabel>{group.value}</AutocompleteLabel>
                <AutocompleteCollection>
                  {(item: string) => (
                    <AutocompleteItem key={item} value={item}>{item}</AutocompleteItem>
                  )}
                </AutocompleteCollection>
              </AutocompleteGroup>
            </React.Fragment>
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
      {
        id: 'checkbox-and-radio',
        title: '分组、勾选与单选',
        description: '使用 MenuGroup、MenuLabel、MenuCheckboxItem、MenuRadioGroup 与 MenuRadioItem 组织选项；onValueChange 收到的值与 value 同类型。',
        minHeight: 160,
        render: () => <MenuCheckboxRadioDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@/components/ui/menu'

type RefreshInterval = '10s' | '30s' | '5m'

export function Example() {
  const [showMetric, setShowMetric] = React.useState(true)
  const [interval, setInterval] = React.useState<RefreshInterval>('30s')

  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">看板选项</Button>} />
      <MenuContent align="start">
        <MenuGroup>
          <MenuLabel>显示内容</MenuLabel>
          <MenuCheckboxItem checked={showMetric} onCheckedChange={setShowMetric}>
            显示同比趋势
          </MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuLabel>刷新频率</MenuLabel>
          <MenuRadioGroup value={interval} onValueChange={setInterval}>
            <MenuRadioItem value="10s">每 10 秒</MenuRadioItem>
            <MenuRadioItem value="30s">每 30 秒</MenuRadioItem>
            <MenuRadioItem value="5m">每 5 分钟</MenuRadioItem>
          </MenuRadioGroup>
        </MenuGroup>
      </MenuContent>
    </Menu>
  )
}`,
      },
      {
        id: 'submenu-and-link',
        title: '多级子菜单与链接项',
        description: 'MenuSub / MenuSubTrigger / MenuSubContent 构建嵌套菜单；MenuLinkItem 渲染链接导航项。',
        minHeight: 160,
        render: () => <MenuSubmenuLinkDemo />,
        code: `import { Eye, FolderPlus, ShareNetwork } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@/components/ui/menu'

export function Example() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">工作区菜单</Button>} />
      <MenuContent align="start">
        <MenuItem><FolderPlus size={15} />新建项目</MenuItem>
        <MenuSub>
          <MenuSubTrigger><ShareNetwork size={15} />导出格式</MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>导出为 CSV</MenuItem>
            <MenuItem>导出为 JSON</MenuItem>
            <MenuItem>导出为 PDF</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuLinkItem href="#examples"><Eye size={15} />查看完整示例</MenuLinkItem>
      </MenuContent>
    </Menu>
  )
}`,
      },
      {
        id: 'searchable',
        title: '搜索菜单项',
        description: '外面套 MenuFilterProvider，菜单项放进 MenuList；MenuItem 的 label 用来补充可搜索的文字，比如同义词。',
        minHeight: 160,
        render: () => <MenuSearchDemo />,
        code: `import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuContent,
  MenuEmpty,
  MenuFilterProvider,
  MenuGroup,
  MenuInput,
  MenuItem,
  MenuLabel,
  MenuList,
  MenuSeparator,
  MenuTrigger,
} from '@/components/ui/menu'

export function Example() {
  return (
    <MenuFilterProvider autoHighlight>
      <Menu>
        <MenuTrigger render={<Button variant="secondary">实例操作</Button>} />
        <MenuContent align="start" className="min-w-60">
          <MenuInput aria-label="搜索操作" placeholder="搜索操作" />
          <MenuEmpty>没有这个操作</MenuEmpty>
          <MenuList>
            <MenuGroup>
              <MenuLabel>运行</MenuLabel>
              <MenuItem>重启实例</MenuItem>
              <MenuItem>查看监控</MenuItem>
              <MenuItem>打开终端</MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>配置</MenuLabel>
              <MenuItem label="调整规格 扩容 升级">调整规格</MenuItem>
              <MenuItem>更换系统盘</MenuItem>
              <MenuItem>创建备份</MenuItem>
              <MenuItem>绑定域名</MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>计费</MenuLabel>
              <MenuItem>续费</MenuItem>
              <MenuItem variant="danger">释放实例</MenuItem>
            </MenuGroup>
          </MenuList>
        </MenuContent>
      </Menu>
    </MenuFilterProvider>
  )
}`,
      },
      {
        id: 'searchable-submenu',
        title: '只搜索子菜单',
        description: '把 MenuFilterProvider 套在 MenuSub 外面，外层菜单不受影响。',
        minHeight: 160,
        render: () => <MenuSearchSubmenuDemo />,
        code: `import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuContent,
  MenuEmpty,
  MenuFilterProvider,
  MenuInput,
  MenuItem,
  MenuList,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@/components/ui/menu'

const FOLDERS = ['产品文档', '合同', '财务报表', '招聘', '市场素材', '设计稿', '客户资料', '归档']

export function Example() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">文件操作</Button>} />
      <MenuContent align="start">
        <MenuItem>重命名</MenuItem>
        <MenuItem>创建副本</MenuItem>
        <MenuFilterProvider autoHighlight>
          <MenuSub>
            <MenuSubTrigger>移动到文件夹</MenuSubTrigger>
            <MenuSubContent>
              <MenuInput aria-label="搜索文件夹" placeholder="搜索文件夹" />
              <MenuEmpty>没有这个文件夹</MenuEmpty>
              <MenuList>
                {FOLDERS.map((folder) => (
                  <MenuItem key={folder}>{folder}</MenuItem>
                ))}
              </MenuList>
            </MenuSubContent>
          </MenuSub>
        </MenuFilterProvider>
        <MenuSeparator />
        <MenuItem variant="danger">移到回收站</MenuItem>
      </MenuContent>
    </Menu>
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
      <ContextMenuTrigger
        tabIndex={0}
        className="rounded-inner bg-glaze-n25 p-8 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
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
      <ContextMenuTrigger
        tabIndex={0}
        className="rounded-inner bg-glaze-n25 p-8 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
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
                <ContextMenuTrigger
                  tabIndex={0}
                  className="flex cursor-context-menu flex-col gap-1 rounded-tile bg-glaze-n0 p-4 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
                >
                  <span className="text-sm font-semibold text-glaze-n900">{node.name}</span>
                  <span className="text-xs text-glaze-n600">延迟 {node.latency}</span>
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
      <ContextMenuTrigger
        tabIndex={0}
        className="rounded-tile bg-glaze-n0 p-4 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        华东边缘 #1
      </ContextMenuTrigger>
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
      {
        id: 'radio-and-submenu',
        title: '分组、单选与子菜单',
        description: 'ContextMenuGroup / ContextMenuLabel / ContextMenuRadioGroup 组合单选，ContextMenuSub 构建嵌套菜单，外面套 MenuFilterProvider 后可搜索。',
        render: () => <ContextMenuRichDemo />,
        code: `import * as React from 'react'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import {
  MenuEmpty,
  MenuFilterProvider,
  MenuInput,
  MenuList,
} from '@/components/ui/menu'

const FOLDERS = ['产品文档', '合同', '财务报表', '招聘', '市场素材', '设计稿', '客户资料', '归档']

export function Example() {
  const [sortBy, setSortBy] = React.useState('updated')
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="rounded-inner bg-glaze-n25 p-8 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        右键体验单选与多级子菜单
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>排序方式</ContextMenuLabel>
          <ContextMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
            <ContextMenuRadioItem value="updated">按更新时间</ContextMenuRadioItem>
            <ContextMenuRadioItem value="name">按名称</ContextMenuRadioItem>
            <ContextMenuRadioItem value="size">按大小</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <MenuFilterProvider autoHighlight>
          <ContextMenuSub>
            <ContextMenuSubTrigger>移动到文件夹</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <MenuInput aria-label="搜索文件夹" placeholder="搜索文件夹" />
              <MenuEmpty>没有这个文件夹</MenuEmpty>
              <MenuList>
                {FOLDERS.map((folder) => (
                  <ContextMenuItem key={folder}>{folder}</ContextMenuItem>
                ))}
              </MenuList>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </MenuFilterProvider>
        <ContextMenuItem disabled>恢复历史版本</ContextMenuItem>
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
        title: '快捷键标签与回调',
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
          <div className="flex w-full max-w-lg flex-wrap items-center justify-between gap-3 rounded-tile bg-glaze-n0 px-4 py-2.5">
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
    <div className="flex items-center justify-between rounded-tile bg-glaze-n0 px-4 py-2.5">
      <Menubar className="bg-transparent p-0">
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
      {
        id: 'checkbox-radio-submenu',
        title: '勾选、单选与多级子菜单',
        description: '覆盖 MenubarCheckboxItem、MenubarRadioGroup、MenubarGroup / MenubarLabel、MenubarSub、MenubarSeparator 与危险项。',
        render: () => <MenubarRichDemo />,
        code: `import * as React from 'react'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@/components/ui/menubar'

export function Example() {
  const [showRuler, setShowRuler] = React.useState(true)
  const [zoom, setZoom] = React.useState('100%')
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>文件</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>保存<MenubarShortcut>⌘S</MenubarShortcut></MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>导出</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PNG 图片</MenubarItem>
              <MenubarItem>SVG 矢量</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem disabled>回滚到快照</MenubarItem>
          <MenubarItem variant="danger">删除文档</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>视图</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarLabel>辅助线</MenubarLabel>
            <MenubarCheckboxItem checked={showRuler} onCheckedChange={setShowRuler}>
              显示标尺
            </MenubarCheckboxItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarLabel>缩放比例</MenubarLabel>
            <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
              <MenubarRadioItem value="75%">75%</MenubarRadioItem>
              <MenubarRadioItem value="100%">100%</MenubarRadioItem>
              <MenubarRadioItem value="125%">125%</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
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
    <NavigationMenu>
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
    <header className="flex items-center justify-between rounded-tile bg-glaze-n0 px-5 py-3">
      <span className="font-semibold">Acme</span>
      <NavigationMenu>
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
          <NavigationMenu>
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
    <NavigationMenu>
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
        description: '此处用按钮打开弹窗。本站的 ⌘K / Ctrl+K 打开全站搜索。',
        render: () => <CommandDialogDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandDialog,
  CommandDialogContent,
  CommandDialogTitle,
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
      <Button onClick={() => setOpen(true)}>命令面板</Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandDialogContent>
          <CommandDialogTitle>命令面板</CommandDialogTitle>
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
        </CommandDialogContent>
      </CommandDialog>
    </>
  )
}`,
      },
      {
        id: 'async-loading-soft',
        title: '异步加载与浅灰底面',
        description: 'surface="soft" 适合嵌在白卡内；shouldFilter={false} 交由接口检索，搭配 CommandLoading 展示加载态。',
        render: () => <CommandAsyncSoftDemo />,
        code: `import * as React from 'react'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandLoading,
} from '@/components/ui/command'

export function Example() {
  const [query, setQuery] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  const [results, setResults] = React.useState(['cn-sh-gateway-01', 'cn-bj-worker-04'])

  React.useEffect(() => {
    setLoading(true)
    const timer = window.setTimeout(() => {
      const all = ['cn-sh-gateway-01', 'cn-bj-worker-04', 'ap-sg-edge-02']
      setResults(query ? all.filter((n) => n.includes(query)) : all)
      setLoading(false)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [query])

  return (
    <Command surface="soft" shouldFilter={false} className="max-w-md">
      <CommandInput value={query} onValueChange={setQuery} placeholder="远程搜索节点…" />
      <CommandList>
        {loading && <CommandLoading>正在查询集群节点…</CommandLoading>}
        {!loading && results.length === 0 && <CommandEmpty>未找到匹配节点</CommandEmpty>}
        {!loading && results.length > 0 && (
          <CommandGroup heading="在线节点">
            {results.map((node) => (
              <CommandItem key={node} value={node}>{node}</CommandItem>
            ))}
          </CommandGroup>
        )}
      </CommandList>
    </Command>
  )
}`,
      },
    ],
  },
}
