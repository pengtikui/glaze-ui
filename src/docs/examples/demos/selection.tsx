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
import { Autocomplete } from '@/components/ui/autocomplete'
import { Button } from '@/components/ui/button'
import { Combobox, MultiCombobox, type ComboboxOption } from '@/components/ui/combobox'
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
import { ContextMenu } from '@/components/ui/context-menu'
import { HueTag } from '@/components/ui/hue-tag'
import { Menu } from '@/components/ui/menu'
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from '@/components/ui/menubar'
import { NavigationMenu } from '@/components/ui/navigation-menu'
import { Select } from '@/components/ui/select'
import { useToast } from '@/components/ui/toast'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const REGION_OPTIONS = [
  { value: 'cn-sh', label: '华东 · 上海', description: '低延迟 12ms', group: '中国区' },
  { value: 'cn-bj', label: '华北 · 北京', description: '双活主节点', group: '中国区' },
  { value: 'ap-sg', label: '亚太 · 新加坡', description: '跨境专线', group: '海外节点' },
  { value: 'us-w', label: '美西 · 硅谷', description: '边缘缓存', group: '海外节点' },
]

const TEAM_ITEMS: ComboboxOption[] = [
  { value: 'frontend', label: '前端', meta: '12 人' },
  { value: 'backend', label: '后端', meta: '18 人' },
  { value: 'design', label: '设计', meta: '5 人' },
  { value: 'qa', label: '测试', meta: '7 人' },
  { value: 'ops', label: '运维', meta: '4 人' },
  { value: 'data', label: '数据', meta: '6 人' },
]

function SelectHeroDemo() {
  const [val, setVal] = React.useState('cn-sh')
  return (
    <div className="w-full max-w-xs">
      <Select
        value={val}
        onValueChange={(v) => setVal(v ?? 'cn-sh')}
        options={REGION_OPTIONS}
        placeholder="选择节点区域"
      />
    </div>
  )
}

function SelectControlledDemo() {
  const [env, setEnv] = React.useState('prod')
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Select
        value={env}
        onValueChange={setEnv}
        options={[
          { value: 'dev', label: '开发环境', description: '自动热更新，无缓存' },
          { value: 'staging', label: '预发环境', description: '与生产镜像一致' },
          { value: 'prod', label: '生产环境', description: '多活边缘分发' },
        ]}
      />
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
  const [single, setSingle] = React.useState<ComboboxOption | null>(TEAM_ITEMS[0])
  const [multi, setMulti] = React.useState<ComboboxOption[]>([TEAM_ITEMS[0], TEAM_ITEMS[2]])
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Combobox items={TEAM_ITEMS} value={single} onValueChange={setSingle} placeholder="选择团队" />
      <MultiCombobox items={TEAM_ITEMS} value={multi} onValueChange={setMulti} placeholder="添加团队" />
    </div>
  )
}

function MultiComboboxPresetsDemo() {
  const [tags, setTags] = React.useState<ComboboxOption[]>([TEAM_ITEMS[0], TEAM_ITEMS[3]])
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <MultiCombobox
        items={TEAM_ITEMS}
        value={tags}
        onValueChange={setTags}
        placeholder="添加团队"
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="soft"
          hue="periwinkle"
          onClick={() => setTags([TEAM_ITEMS[0], TEAM_ITEMS[1], TEAM_ITEMS[3]])}
        >
          常用组合
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setTags([])}>
          清空 ({tags.length})
        </Button>
      </div>
    </div>
  )
}

function ComboboxWhiteSurfaceDemo() {
  const [selected, setSelected] = React.useState<ComboboxOption | null>(null)
  return (
    <div className="w-full max-w-sm">
      <Combobox
        surface="white"
        items={TEAM_ITEMS}
        value={selected}
        onValueChange={setSelected}
        placeholder="搜索团队"
        emptyText="没有匹配的团队"
      />
    </div>
  )
}

function AutocompleteHeroDemo() {
  const [val, setVal] = React.useState('')
  return (
    <div className="w-full max-w-sm">
      <Autocomplete
        value={val}
        onValueChange={setVal}
        items={[
          'deploy --env=production',
          'backup --target=nas-raid',
          'restart --service=gateway',
          'inspect --cluster=k3s-edge',
          'prune --images --force',
        ]}
        placeholder="输入命令"
      />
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
      <Autocomplete
        value={val}
        onValueChange={setVal}
        items={suggestions}
        placeholder="收件人邮箱"
      />
      <div className="flex items-center justify-between text-[12px] text-glaze-n600">
        <span>当前输入：{val || '空'}</span>
        {val && (
          <Button size="sm" variant="ghost" onClick={() => setVal('')}>
            清空
          </Button>
        )}
      </div>
    </div>
  )
}

function MenuToastDemo() {
  const toast = useToast()
  return (
    <Menu
      trigger={<Button variant="primary">部署操作</Button>}
      items={[
        {
          id: 'edit',
          label: '编辑环境变量',
          icon: <PencilSimple size={15} />,
          shortcut: '⌘E',
          onSelect: () => toast({ title: '已打开环境变量面板', status: 'info' }),
        },
        {
          id: 'copy',
          label: '复制访问地址',
          icon: <Copy size={15} />,
          shortcut: '⌘C',
          onSelect: () => toast({ title: '已复制地址', status: 'normal' }),
        },
        {
          id: 'rollback',
          label: '回滚到上一版本',
          icon: <Sparkle size={15} />,
          disabled: true,
        },
        {
          id: 'destroy',
          label: '销毁实例',
          icon: <Trash size={15} />,
          danger: true,
          separatorBefore: true,
          onSelect: () => toast({ title: '实例已销毁', status: 'error' }),
        },
      ]}
    />
  )
}

function ContextMenuHeroDemo() {
  const toast = useToast()
  return (
    <ContextMenu
      items={[
        { id: 'copy', label: '复制链接', icon: <Copy size={15} />, shortcut: '⌘C', onSelect: () => toast({ title: '已复制链接', status: 'info' }) },
        { id: 'share', label: '分享', icon: <ShareNetwork size={15} />, shortcut: '⌘S', onSelect: () => toast({ title: '已生成分享链接', status: 'normal' }) },
        { id: 'delete', label: '删除', icon: <Trash size={15} />, danger: true, separatorBefore: true, onSelect: () => toast({ title: '已移入回收站', status: 'warning' }) },
      ]}
    >
      <div className="flex h-32 w-full max-w-sm cursor-context-menu items-center justify-center rounded-[20px] border border-dashed border-glaze-n300 bg-glaze-n25 text-[13px] font-medium text-glaze-n700">
        右键点击这里
      </div>
    </ContextMenu>
  )
}

function ContextMenuCheckedDemo() {
  const [showGrid, setShowGrid] = React.useState(true)
  const [showLabels, setShowLabels] = React.useState(false)
  return (
    <ContextMenu
      items={[
        {
          id: 'grid',
          label: '显示参考网格',
          icon: <GridFour size={15} />,
          checked: showGrid,
          onSelect: () => setShowGrid((v) => !v),
        },
        {
          id: 'labels',
          label: '显示延迟标签',
          icon: <Eye size={15} />,
          checked: showLabels,
          onSelect: () => setShowLabels((v) => !v),
        },
        {
          id: 'reset',
          label: '恢复默认视图',
          icon: <Gear size={15} />,
          separatorBefore: true,
          onSelect: () => {
            setShowGrid(true)
            setShowLabels(false)
          },
        },
      ]}
    >
      <div className="flex h-36 w-full max-w-md cursor-context-menu flex-col items-center justify-center gap-2 rounded-[20px] border border-dashed border-glaze-n300 bg-glaze-n25 p-4 text-center">
        <span className="text-[13px] font-semibold text-glaze-n900">右键点击这里</span>
        <div className="flex gap-2">
          <HueTag hue={showGrid ? 'mint' : 'periwinkle'} tone={showGrid ? 'soft' : 'neutral'} size="xs">
            参考网格：{showGrid ? '开' : '关'}
          </HueTag>
          <HueTag hue={showLabels ? 'sky' : 'periwinkle'} tone={showLabels ? 'soft' : 'neutral'} size="xs">
            延迟标签：{showLabels ? '开' : '关'}
          </HueTag>
        </div>
      </div>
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
            <MenubarItem shortcut="⌘N" onClick={() => toast({ title: '已新建画板', status: 'normal' })}>
              新建画板
            </MenubarItem>
            <MenubarItem shortcut="⌘E" onClick={() => toast({ title: '正在导出 PDF', status: 'info' })}>
              导出 PDF
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>编辑</MenubarTrigger>
          <MenubarContent>
            <MenubarItem shortcut="⌘Z" onClick={() => toast({ title: '已撤销', status: 'info' })}>
              撤销
            </MenubarItem>
            <MenubarItem shortcut="⇧⌘Z" onClick={() => toast({ title: '已重做', status: 'info' })}>
              重做
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>视图</MenubarTrigger>
          <MenubarContent>
            <MenubarItem shortcut="⌘4" onClick={() => setCols('桌面视图')}>
              桌面视图
            </MenubarItem>
            <MenubarItem shortcut="⌘2" onClick={() => setCols('平板视图')}>
              平板视图
            </MenubarItem>
            <MenubarItem shortcut="⌘1" onClick={() => setCols('手机视图')}>
              手机视图
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <span className="text-[12px] text-glaze-n600">当前视图：{cols}</span>
    </div>
  )
}

function NavigationMenuInteractiveDemo() {
  const toast = useToast()
  return (
    <NavigationMenu
      menus={[
        {
          id: 'components',
          label: '产品',
          items: [
            {
              title: '数据看板',
              description: '实时查看核心指标',
              badge: '新',
              onClick: () => toast({ title: '已打开数据看板', status: 'info' }),
            },
            {
              title: '告警中心',
              description: '按规则通知到群和电话',
              badge: '3',
              onClick: () => toast({ title: '已打开告警中心', status: 'info' }),
            },
          ],
        },
        {
          id: 'blocks',
          label: '解决方案',
          items: [
            {
              title: '电商',
              description: '订单、库存与营销分析',
              onClick: () => toast({ title: '已打开电商方案', status: 'normal' }),
            },
            {
              title: '物联网',
              description: '设备监控与能耗管理',
              badge: '热门',
              onClick: () => toast({ title: '已打开物联网方案', status: 'normal' }),
            },
          ],
        },
        {
          id: 'changelog',
          label: '更新日志',
          onClick: () => toast({ title: '已打开更新日志', status: 'normal' }),
        },
      ]}
    />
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
        <kbd className="rounded bg-white/20 px-1.5 py-0.5 font-glaze-mono text-[11px]">⌘K</kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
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
      </CommandDialog>
    </div>
  )
}

export const SELECTION_DEMOS: Record<string, ComponentDemoGroup> = {
  select: {
    hero: {
      render: () => <SelectHeroDemo />,
      code: `import * as React from 'react'
import { Select } from '@/components/ui/select'

export function Example() {
  const [region, setRegion] = React.useState('cn-sh')
  return (
    <Select
      value={region}
      onValueChange={setRegion}
      options={[
        { value: 'cn-sh', label: '华东 · 上海', description: '低延迟 12ms', group: '中国区' },
        { value: 'cn-bj', label: '华北 · 北京', description: '双活主节点', group: '中国区' },
        { value: 'ap-sg', label: '亚太 · 新加坡', description: '跨境专线', group: '海外节点' },
      ]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'sizes-and-surface',
        title: '尺寸与白底',
        description: 'surface="white" 用在灰色页面背景上。',
        surface: 'canvas',
        minHeight: 160,
        render: () => (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Select
              size="sm"
              surface="white"
              defaultValue="cn-sh"
              options={REGION_OPTIONS}
            />
            <Select
              size="md"
              surface="white"
              defaultValue="ap-sg"
              options={REGION_OPTIONS}
            />
          </div>
        ),
        code: `import { Select } from '@/components/ui/select'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Select size="sm" surface="white" defaultValue="cn-sh" options={[{ value: 'cn-sh', label: '华东 · 上海' }]} />
      <Select size="md" surface="white" defaultValue="ap-sg" options={[{ value: 'ap-sg', label: '亚太 · 新加坡' }]} />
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
              options={[
                { value: 'standard', label: '标准 NVMe 存储' },
                { value: 'ultra', label: '极速 RAID-10（售罄）', disabled: true },
                { value: 'archive', label: '冷归档对象存储' },
              ]}
            />
            <Select
              disabled
              defaultValue="locked"
              options={[{ value: 'locked', label: '默认集群' }]}
            />
          </div>
        ),
        code: `import { Select } from '@/components/ui/select'

export function Example() {
  return (
    <Select
      defaultValue="standard"
      options={[
        { value: 'standard', label: '标准 NVMe 存储' },
        { value: 'ultra', label: '极速 RAID-10（售罄）', disabled: true },
      ]}
    />
  )
}`,
      },
      {
        id: 'controlled',
        title: '受控模式',
        render: () => <SelectControlledDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'

export function Example() {
  const [env, setEnv] = React.useState('prod')
  return (
    <div className="flex flex-col gap-3">
      <Select
        value={env}
        onValueChange={setEnv}
        options={[
          { value: 'dev', label: '开发环境' },
          { value: 'prod', label: '生产环境' },
        ]}
      />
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
import { Combobox, MultiCombobox, type ComboboxOption } from '@/components/ui/combobox'

const ITEMS: ComboboxOption[] = [
  { value: 'frontend', label: '前端', meta: '12 人' },
  { value: 'backend', label: '后端', meta: '18 人' },
  { value: 'design', label: '设计', meta: '5 人' },
]

export function Example() {
  const [single, setSingle] = React.useState<ComboboxOption | null>(ITEMS[0])
  const [multi, setMulti] = React.useState<ComboboxOption[]>([ITEMS[0]])
  return (
    <div className="flex flex-col gap-3">
      <Combobox items={ITEMS} value={single} onValueChange={setSingle} placeholder="选择团队" />
      <MultiCombobox items={ITEMS} value={multi} onValueChange={setMulti} placeholder="添加团队" />
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'multi-presets',
        title: '多选',
        render: () => <MultiComboboxPresetsDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { MultiCombobox, type ComboboxOption } from '@/components/ui/combobox'

const ITEMS: ComboboxOption[] = [
  { value: 'frontend', label: '前端', meta: '12 人' },
  { value: 'backend', label: '后端', meta: '18 人' },
]

export function Example() {
  const [tags, setTags] = React.useState<ComboboxOption[]>([ITEMS[0]])
  return (
    <div className="flex flex-col gap-3">
      <MultiCombobox items={ITEMS} value={tags} onValueChange={setTags} placeholder="添加团队" />
      <Button size="sm" variant="ghost" onClick={() => setTags([])}>清空</Button>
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
        code: `import { Combobox } from '@/components/ui/combobox'

export function Example() {
  return (
    <Combobox
      surface="white"
      items={[{ value: 'frontend', label: '前端', meta: '12 人' }]}
      placeholder="搜索团队"
      emptyText="没有匹配的团队"
    />
  )
}`,
      },
    ],
  },

  autocomplete: {
    hero: {
      render: () => <AutocompleteHeroDemo />,
      code: `import { Autocomplete } from '@/components/ui/autocomplete'

export function Example() {
  return (
    <Autocomplete
      items={['deploy --env=production', 'backup --target=nas-raid', 'restart --service=gateway']}
      placeholder="输入命令"
    />
  )
}`,
    },
    examples: [
      {
        id: 'controlled-email',
        title: '邮箱补全',
        render: () => <AutocompleteEmailDemo />,
        code: `import * as React from 'react'
import { Autocomplete } from '@/components/ui/autocomplete'

export function Example() {
  const [val, setVal] = React.useState('ops@')
  return (
    <Autocomplete
      value={val}
      onValueChange={setVal}
      items={['ops@example.com', 'security@example.com', 'release@example.com']}
      placeholder="收件人邮箱"
    />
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
              surface="white"
              items={['cn-shanghai-edge', 'cn-beijing-core', 'ap-singapore-01', 'us-silicon-valley']}
              placeholder="搜索节点"
            />
          </div>
        ),
        code: `import { Autocomplete } from '@/components/ui/autocomplete'

export function Example() {
  return (
    <Autocomplete
      surface="white"
      items={['cn-shanghai-edge', 'ap-singapore-01']}
      placeholder="搜索节点"
    />
  )
}`,
      },
    ],
  },

  menu: {
    hero: {
      render: () => (
        <Menu
          trigger={<Button variant="secondary">更多操作</Button>}
          items={[
            { id: 'copy', label: '复制配置', icon: <Copy size={15} />, shortcut: '⌘C' },
            { id: 'export', label: '导出 JSON', icon: <DownloadSimple size={15} />, shortcut: '⌘E' },
            { id: 'destroy', label: '销毁实例', icon: <Trash size={15} />, danger: true, separatorBefore: true },
          ]}
        />
      ),
      code: `import { Copy, DownloadSimple, Trash } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

export function Example() {
  return (
    <Menu
      trigger={<Button variant="secondary">更多操作</Button>}
      items={[
        { id: 'copy', label: '复制配置', icon: <Copy size={15} />, shortcut: '⌘C' },
        { id: 'export', label: '导出 JSON', icon: <DownloadSimple size={15} />, shortcut: '⌘E' },
        { id: 'del', label: '销毁实例', icon: <Trash size={15} />, danger: true, separatorBefore: true },
      ]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'interactive-disabled',
        title: '回调与禁用',
        description: 'separatorBefore 在该项上方加分隔线。',
        minHeight: 160,
        render: () => <MenuToastDemo />,
        code: `import { Copy, Trash } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <Menu
      trigger={<Button>部署操作</Button>}
      items={[
        { id: 'copy', label: '复制访问地址', icon: <Copy size={15} />, onSelect: () => toast({ title: '已复制地址' }) },
        { id: 'rollback', label: '回滚到上一版本', disabled: true },
        { id: 'destroy', label: '销毁实例', icon: <Trash size={15} />, danger: true, separatorBefore: true },
      ]}
    />
  )
}`,
      },
      {
        id: 'placement',
        title: '弹出位置',
        minHeight: 160,
        render: () => (
          <div className="flex flex-wrap items-center gap-3">
            <Menu
              side="bottom"
              align="start"
              trigger={<Button variant="secondary" size="sm">下方左对齐</Button>}
              items={[
                { id: 'a', label: '新建目录', icon: <FolderPlus size={15} /> },
                { id: 'b', label: '重命名', icon: <PencilSimple size={15} /> },
              ]}
            />
            <Menu
              side="top"
              align="center"
              trigger={<Button variant="secondary" size="sm">上方居中</Button>}
              items={[
                { id: 'a', label: '复制配置', icon: <Copy size={15} /> },
                { id: 'b', label: '分享链接', icon: <ShareNetwork size={15} /> },
              ]}
            />
            <Menu
              side="right"
              align="start"
              trigger={<Button variant="secondary" size="sm">右侧展开</Button>}
              items={[
                { id: 'a', label: '查看详情', icon: <Eye size={15} /> },
                { id: 'b', label: '系统设置', icon: <Gear size={15} /> },
              ]}
            />
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'
import { Menu } from '@/components/ui/menu'

export function Example() {
  return (
    <div className="flex gap-3">
      <Menu side="bottom" align="start" trigger={<Button size="sm">下方左对齐</Button>} items={[{ id: 'a', label: '新建' }]} />
      <Menu side="top" align="center" trigger={<Button size="sm">上方居中</Button>} items={[{ id: 'a', label: '复制' }]} />
      <Menu side="right" align="start" trigger={<Button size="sm">右侧展开</Button>} items={[{ id: 'a', label: '详情' }]} />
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
import { ContextMenu } from '@/components/ui/context-menu'

export function Example() {
  return (
    <ContextMenu
      items={[
        { id: 'copy', label: '复制链接', icon: <Copy size={15} />, shortcut: '⌘C' },
        { id: 'share', label: '分享', icon: <ShareNetwork size={15} />, shortcut: '⌘S' },
        { id: 'delete', label: '删除', icon: <Trash size={15} />, danger: true, separatorBefore: true },
      ]}
    >
      <div className="rounded-[20px] bg-glaze-n25 p-8 text-center">右键点击这里</div>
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
import { GridFour } from '@phosphor-icons/react'
import { ContextMenu } from '@/components/ui/context-menu'

export function Example() {
  const [showGrid, setShowGrid] = React.useState(true)
  return (
    <ContextMenu
      items={[
        { id: 'grid', label: '显示参考网格', icon: <GridFour size={15} />, checked: showGrid, onSelect: () => setShowGrid((v) => !v) },
      ]}
    >
      <div className="rounded-[20px] bg-glaze-n25 p-8 text-center">右键点击这里</div>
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
              <ContextMenu
                key={node.id}
                items={[
                  { id: 'inspect', label: `查看 ${node.id} 日志`, icon: <Eye size={15} /> },
                  { id: 'copy', label: '复制节点 ID', icon: <Copy size={15} />, shortcut: '⌘C' },
                  { id: 'restart', label: '重启节点', icon: <Trash size={15} />, danger: true, separatorBefore: true },
                ]}
              >
                <div className="flex cursor-context-menu flex-col gap-1 rounded-[20px] bg-glaze-n0 p-4">
                  <span className="text-[13px] font-bold text-glaze-sky-900">{node.name}</span>
                  <span className="text-[12px] text-glaze-n600">延迟 {node.latency}</span>
                </div>
              </ContextMenu>
            ))}
          </div>
        ),
        code: `import { Copy, Eye, Trash } from '@phosphor-icons/react'
import { ContextMenu } from '@/components/ui/context-menu'

export function Example() {
  return (
    <ContextMenu
      items={[
        { id: 'inspect', label: '查看节点日志', icon: <Eye size={15} /> },
        { id: 'copy', label: '复制节点 ID', icon: <Copy size={15} />, shortcut: '⌘C' },
        { id: 'restart', label: '重启节点', icon: <Trash size={15} />, danger: true, separatorBefore: true },
      ]}
    >
      <div className="rounded-[20px] bg-glaze-n0 p-4">华东边缘 #1</div>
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
              <MenubarItem shortcut="⌘N">新建画板</MenubarItem>
              <MenubarItem shortcut="⌘E">导出 PDF</MenubarItem>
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
      code: `import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from '@/components/ui/menubar'

export function Example() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>文件</MenubarTrigger>
        <MenubarContent>
          <MenubarItem shortcut="⌘N">新建画板</MenubarItem>
          <MenubarItem shortcut="⌘E">导出 PDF</MenubarItem>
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
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from '@/components/ui/menubar'

export function Example() {
  const [cols, setCols] = React.useState('桌面视图')
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>视图</MenubarTrigger>
        <MenubarContent>
          <MenubarItem shortcut="⌘4" onClick={() => setCols('桌面视图')}>桌面视图</MenubarItem>
          <MenubarItem shortcut="⌘2" onClick={() => setCols('平板视图')}>平板视图</MenubarItem>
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
                  <MenubarItem shortcut="⌘O">切换工作区</MenubarItem>
                  <MenubarItem shortcut="⌘,">偏好设置</MenubarItem>
                </MenubarContent>
              </MenubarMenu>
              <MenubarMenu>
                <MenubarTrigger>部署</MenubarTrigger>
                <MenubarContent>
                  <MenubarItem shortcut="⌘D">发布到预发</MenubarItem>
                  <MenubarItem shortcut="⇧⌘D">发布到生产</MenubarItem>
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
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from '@/components/ui/menubar'

export function Example() {
  return (
    <div className="flex items-center justify-between rounded-[20px] bg-glaze-n0 px-4 py-2.5">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>项目</MenubarTrigger>
          <MenubarContent>
            <MenubarItem shortcut="⌘O">切换工作区</MenubarItem>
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
        <NavigationMenu
          menus={[
            {
              id: 'product',
              label: '产品',
              items: [
                { title: '数据看板', description: '实时查看核心指标', badge: '新' },
                { title: '告警中心', description: '按规则通知到群和电话' },
              ],
            },
            {
              id: 'resources',
              label: '资源',
              items: [
                { title: '帮助文档', description: '接入指南与常见问题' },
                { title: '更新日志', description: '每两周更新一次' },
              ],
            },
          ]}
        />
      ),
      code: `import { NavigationMenu } from '@/components/ui/navigation-menu'

export function Example() {
  return (
    <NavigationMenu
      menus={[
        {
          id: 'product',
          label: '产品',
          items: [
            { title: '数据看板', description: '实时查看核心指标', badge: '新' },
            { title: '告警中心', description: '按规则通知到群和电话' },
          ],
        },
        {
          id: 'resources',
          label: '资源',
          items: [
            { title: '帮助文档', description: '接入指南与常见问题' },
            { title: '更新日志', description: '每两周更新一次' },
          ],
        },
      ]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'mixed-links-and-callbacks',
        title: '下拉与链接',
        description: '不传 items、只传 onClick 的菜单项直接响应点击。',
        render: () => <NavigationMenuInteractiveDemo />,
        code: `import { NavigationMenu } from '@/components/ui/navigation-menu'

export function Example() {
  return (
    <NavigationMenu
      menus={[
        {
          id: 'components',
          label: '产品',
          items: [{ title: '数据看板', description: '实时查看核心指标', badge: '新' }],
        },
        {
          id: 'changelog',
          label: '更新日志',
          onClick: () => console.log('open changelog'),
        },
      ]}
    />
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
            <span className="font-glaze-display text-[17px] font-extrabold text-glaze-sky-900">Acme</span>
            <NavigationMenu
              menus={[
                {
                  id: 'guides',
                  label: '指南',
                  items: [
                    { title: '快速开始', description: '5 分钟完成接入', badge: '推荐' },
                    { title: 'API 文档', description: '接口说明与示例' },
                  ],
                },
                { id: 'demos', label: '案例', onClick: () => {} },
              ]}
            />
            <Button size="sm" variant="primary">开始使用</Button>
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'
import { NavigationMenu } from '@/components/ui/navigation-menu'

export function Example() {
  return (
    <header className="flex items-center justify-between rounded-[22px] bg-glaze-n0 px-5 py-3">
      <span className="font-bold">Acme</span>
      <NavigationMenu
        menus={[
          { id: 'guides', label: '指南', items: [{ title: '快速开始', description: '5 分钟完成接入', badge: '推荐' }] },
          { id: 'demos', label: '案例', onClick: () => {} },
        ]}
      />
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
      </CommandDialog>
    </>
  )
}`,
      },
    ],
  },
}
