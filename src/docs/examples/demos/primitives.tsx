import * as React from 'react'
import {
  Archive,
  ArrowUpRight,
  Bell,
  CalendarBlank,
  CaretRight,
  ChartBar,
  CloudCheck,
  Copy,
  Cpu,
  DownloadSimple,
  FolderSimple,
  Gear,
  House,
  ListBullets,
  ShareNetwork,
  ShieldCheck,
  Sparkle,
  SquaresFour,
  TerminalWindow,
} from '@phosphor-icons/react'
import { RiWechatFill } from '@remixicon/react'
import RocketDuotone from 'kubai-icons-react/duotone/icons/rocket'
import WalletDuotone from 'kubai-icons-react/duotone/icons/wallet'
import BellIcon from 'kubai-icons-react/icons/bell'
import CalendarIcon from 'kubai-icons-react/icons/calendar'
import ChartPieIcon from 'kubai-icons-react/icons/chart-pie'
import ClockIcon from 'kubai-icons-react/icons/clock'
import DatabaseIcon from 'kubai-icons-react/icons/database'
import FolderIcon from 'kubai-icons-react/icons/folder'
import GamepadIcon from 'kubai-icons-react/icons/gamepad'
import RocketIcon from 'kubai-icons-react/icons/rocket'
import SettingsIcon from 'kubai-icons-react/icons/settings'
import SparklesIcon from 'kubai-icons-react/icons/sparkles'
import WalletIcon from 'kubai-icons-react/icons/wallet'
import RocketLine from 'kubai-icons-react/line/icons/rocket'
import WalletLine from 'kubai-icons-react/line/icons/wallet'
import { CloudUpload } from 'lucide-react'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Button } from '@/components/ui/button'
import { CountBadge } from '@/components/ui/count-badge'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Grid } from '@/components/ui/grid'
import { HueTag } from '@/components/ui/hue-tag'
import { ItemIcon } from '@/components/ui/item-icon'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { JsonViewer } from '@/components/ui/json-viewer'
import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueSecret,
  KeyValueValue,
} from '@/components/ui/key-value-list'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'
import { OverflowList, OverflowListCount } from '@/components/ui/overflow-list'
import { RollingNumber } from '@/components/ui/rolling-number'
import {
  SegmentedControl,
  SegmentedControlBadge,
  SegmentedControlItem,
} from '@/components/ui/segmented-control'
import { Skeleton, SkeletonText } from '@/components/ui/skeleton'
import { Slider } from '@/components/ui/slider'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile, useTileTheme } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const ALL_HUES = [
  'accent',
  'sky',
  'mint',
  'peach',
  'lilac',
  'rose',
  'lemon',
  'aqua',
  'periwinkle',
  'coral',
] as const

/** Stand-ins for photos: one landscape, one portrait. */
const LAKE_PHOTO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#7693FF"/><stop offset="1" stop-color="#FFD9C2"/></linearGradient><linearGradient id="w" x2="0" y2="1"><stop stop-color="#F6C7B4"/><stop offset="1" stop-color="#4F6BD8"/></linearGradient></defs><rect width="1200" height="800" fill="url(#s)"/><circle cx="800" cy="390" r="70" fill="#FFF3DC"/><path d="M0 430 210 260 390 400 560 300 790 470 1010 330 1200 450V540H0Z" fill="#6C7FCB"/><path d="M0 500 260 400 520 510 820 440 1200 520V560H0Z" fill="#43539B"/><rect y="545" width="1200" height="255" fill="url(#w)"/><path d="M700 580H900M660 620H940M720 660H880" stroke="#FFF3DC" stroke-width="8" stroke-linecap="round" opacity=".7"/></svg>',
  )
const FOREST_PHOTO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#BFE9DF"/><stop offset="1" stop-color="#FFF1C9"/></linearGradient></defs><rect width="800" height="1200" fill="url(#s)"/><circle cx="560" cy="470" r="60" fill="#FFFBEA"/><path d="M0 640 220 470 430 640 620 520 800 650V1200H0Z" fill="#7CC4AE"/><path d="M90 860 190 560 290 860ZM250 900 370 520 490 900ZM470 880 590 570 710 880Z" fill="#3E917B"/><path d="M0 820Q400 720 800 840V1200H0Z" fill="#246B5B"/></svg>',
  )

function TileThemeReader() {
  const theme = useTileTheme()
  return (
    <div className="mt-2 flex items-center justify-between text-xs" style={{ color: theme.soft }}>
      <span>dark: {String(Boolean(theme.dark))}</span>
      <span className="font-glaze-mono" style={{ color: theme.accent }}>
        {theme.accent}
      </span>
    </div>
  )
}

function CountBadgeInteractiveDemo() {
  const [count, setCount] = React.useState(7)
  const display = count > 99 ? '99+' : count
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2 rounded-control bg-glaze-n25 px-4 py-2">
        <Bell size={16} weight="bold" className="text-glaze-n900" />
        <span className="text-sm font-medium">未读消息</span>
        <CountBadge count={display} hue="coral" />
      </div>
      <div className="flex items-center gap-1.5">
        <Button size="sm" variant="secondary" onClick={() => setCount((c) => Math.max(0, c - 1))}>
          -1
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setCount((c) => c + 1)}>
          +1
        </Button>
        <Button size="sm" variant="soft" onClick={() => setCount(120)}>
          设为 120
        </Button>
      </div>
    </div>
  )
}

function TextareaControlledDemo() {
  const [text, setText] = React.useState('修复订单导出超时，列表页加载更快了。')
  const max = 140
  const remaining = max - text.length
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <Textarea
        rows={3}
        maxLength={max}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="更新说明"
      />
      <div className="flex items-center justify-end text-xs">
        <span className={remaining < 20 ? 'font-medium text-glaze-coral-700' : 'font-medium text-glaze-n600'}>
          {text.length} / {max}
        </span>
      </div>
    </div>
  )
}

function SegmentedBasicDemo() {
  const [v, setV] = React.useState<'day' | 'week' | 'month'>('week')
  return (
    <SegmentedControl
      value={v}
      onValueChange={setV}
      aria-label="时间范围"
      options={[
        { value: 'day', label: '今日' },
        { value: 'week', label: '近 7 天' },
        { value: 'month', label: '本月' },
      ]}
    />
  )
}

function SegmentedIconsDemo() {
  const [view, setView] = React.useState<'bento' | 'list' | 'chart'>('bento')
  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl
        value={view}
        onValueChange={setView}
        aria-label="视图切换"
        options={[
          { value: 'bento', label: '网格', icon: <SquaresFour size={15} weight="bold" /> },
          { value: 'list', label: '列表', icon: <ListBullets size={15} weight="bold" />, badge: 12 },
          { value: 'chart', label: '趋势', icon: <ChartBar size={15} weight="bold" />, badge: '新' },
        ]}
      />
    </div>
  )
}

function SegmentedSizesDemo() {
  const [sm, setSm] = React.useState<'all' | 'online' | 'alert'>('all')
  const [md, setMd] = React.useState<'all' | 'online' | 'alert'>('online')
  const opts = [
    { value: 'all' as const, label: '全部节点' },
    { value: 'online' as const, label: '在线' },
    { value: 'alert' as const, label: '告警' },
  ]
  return (
    <div className="flex flex-col items-center gap-4">
      <SegmentedControl size="sm" value={sm} onValueChange={setSm} options={opts} />
      <SegmentedControl size="md" value={md} onValueChange={setMd} options={opts} />
    </div>
  )
}

function SegmentedCompositionDemo() {
  const [status, setStatus] = React.useState('open')
  return (
    <SegmentedControl
      value={status}
      onValueChange={setStatus}
      aria-label="工单状态"
      className="w-full max-w-96 [&_[data-slot=segmented-control-item]]:flex-1"
    >
      <SegmentedControlItem value="open">
        待处理
        <SegmentedControlBadge>8</SegmentedControlBadge>
      </SegmentedControlItem>
      <SegmentedControlItem value="pending">等待回复</SegmentedControlItem>
      <SegmentedControlItem value="closed">已关闭</SegmentedControlItem>
    </SegmentedControl>
  )
}

function SegmentedDarkDemo() {
  const [tab, setTab] = React.useState<'realtime' | 'history' | 'forecast'>('realtime')
  return (
    <SegmentedControl
      dark
      value={tab}
      onValueChange={setTab}
      options={[
        { value: 'realtime', label: '实时流量' },
        { value: 'history', label: '历史回放' },
        { value: 'forecast', label: '容量预测', badge: 'AI' },
      ]}
    />
  )
}

function RollingNumberInteractiveDemo() {
  const [amount, setAmount] = React.useState(12840)
  return (
    <div className="flex flex-col items-center gap-4">
      <RollingNumber
        value={amount}
        prefix="¥"
        className="font-glaze-display text-4xl font-bold tracking-tight text-glaze-n900"
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setAmount((v) => Math.max(0, v - 1250))}>
          -1,250
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setAmount((v) => v + 2400)}>
          +2,400
        </Button>
        <Button size="sm" variant="soft" onClick={() => setAmount(89600)}>
          设为 89,600
        </Button>
      </div>
    </div>
  )
}

function RollingNumberMountLocaleDemo() {
  const [runKey, setRunKey] = React.useState(0)
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-baseline justify-center gap-8">
        <div className="flex flex-col items-center gap-1">
          <RollingNumber
            key={`cn-${runKey}`}
            value={48290}
            animateOnMount
            prefix="¥"
            className="font-glaze-display text-3xl font-bold text-glaze-n900"
          />
          <span className="text-xs text-glaze-n600">zh-CN · 挂载滚动</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <RollingNumber
            key={`us-${runKey}`}
            value={1248500}
            animateOnMount
            locale="en-US"
            format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
            className="font-glaze-display text-3xl font-bold text-glaze-n900"
          />
          <span className="text-xs text-glaze-n600">en-US · USD</span>
        </div>
        <div className="flex flex-col items-center gap-1">
          <RollingNumber
            key={`de-${runKey}`}
            value={3640.5}
            animateOnMount
            locale="de-DE"
            format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
            suffix=" €"
            className="font-glaze-display text-3xl font-bold text-glaze-n900"
          />
          <span className="text-xs text-glaze-n600">de-DE</span>
        </div>
      </div>
      <Button size="sm" variant="secondary" onClick={() => setRunKey((k) => k + 1)}>
        重播入场动画
      </Button>
    </div>
  )
}

function FeatureIconMotionDemo() {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="flex cursor-pointer items-center gap-3 rounded-inner bg-glaze-n25 px-4 py-3"
      >
        <FeatureIcon hue="accent" surface="tinted"><RocketIcon hover={hovered} /></FeatureIcon>
        <div>
          <div className="text-sm font-semibold">受控联动</div>
          <div className="text-xs text-glaze-n600">悬停整张卡片触发</div>
        </div>
      </div>
      <div data-kubai-trigger="" className="flex items-center gap-3 rounded-inner bg-glaze-n25 px-4 py-3">
        <FeatureIcon hue="accent" surface="tinted"><BellIcon trigger="parent" /></FeatureIcon>
        <div>
          <div className="text-sm font-semibold">trigger=&quot;parent&quot;</div>
          <div className="text-xs text-glaze-n600">悬停整行触发</div>
        </div>
      </div>
      <div className="flex items-center gap-3 rounded-inner bg-glaze-n25 px-4 py-3">
        <FeatureIcon hue="accent" surface="tinted"><WalletIcon trigger="none" /></FeatureIcon>
        <div>
          <div className="text-sm font-semibold">trigger=&quot;none&quot;</div>
          <div className="text-xs text-glaze-n600">关闭悬停动效</div>
        </div>
      </div>
    </div>
  )
}

const ORDER_TAGS = ['生鲜', '加急', '冷链运输', '华东仓', '货到付款', '需要发票', '老客户']

function OverflowListHeroDemo() {
  const [width, setWidth] = React.useState(300)
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <div style={{ width }} className="max-w-full">
        <OverflowList items={ORDER_TAGS}>{(tag) => <HueTag size="sm">{tag}</HueTag>}</OverflowList>
      </div>
      <Slider
        aria-label="宽度"
        min={80}
        max={448}
        value={width}
        onValueChange={(next) => setWidth(next as number)}
      />
    </div>
  )
}

const FOLDER_PATH = ['项目', '2026 年', '秋季新品', '包装设计', '第三版', '印刷文件']

const EDIT_ACTIONS = [
  { id: 'copy', label: '复制', icon: <Copy size={16} /> },
  { id: 'move', label: '移动', icon: <FolderSimple size={16} /> },
  { id: 'share', label: '分享', icon: <ShareNetwork size={16} /> },
  { id: 'download', label: '下载', icon: <DownloadSimple size={16} /> },
  { id: 'archive', label: '归档', icon: <Archive size={16} /> },
]

export const PRIMITIVES_DEMOS: Record<string, ComponentDemoGroup> = {
  'overflow-list': {
    hero: {
      render: () => <OverflowListHeroDemo />,
      code: `import { HueTag } from '@/components/ui/hue-tag'
import { OverflowList } from '@/components/ui/overflow-list'

const TAGS = ['生鲜', '加急', '冷链运输', '华东仓', '货到付款', '需要发票', '老客户']

export function Example() {
  return (
    <div className="w-75">
      <OverflowList items={TAGS}>{(tag) => <HueTag size="sm">{tag}</HueTag>}</OverflowList>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'middle',
        title: '折叠路径中间',
        description: 'collapseFrom="middle" 先折叠第一项后面的内容，minVisible 设为 2 可保留首尾。',
        render: () => (
          <nav aria-label="文件位置" className="w-full max-w-72">
            <OverflowList items={FOLDER_PATH} collapseFrom="middle" minVisible={2} className="gap-1">
              {(name, index) => (
                <span className="inline-flex items-center gap-1 text-sm">
                  {index > 0 && <CaretRight size={14} className="shrink-0 text-glaze-n500" />}
                  <a
                    href="#middle"
                    aria-current={index === FOLDER_PATH.length - 1 ? 'page' : undefined}
                    className="truncate rounded-full px-1 text-glaze-n600 no-underline outline-none hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 aria-[current=page]:font-medium aria-[current=page]:text-glaze-n900"
                  >
                    {name}
                  </a>
                </span>
              )}
            </OverflowList>
          </nav>
        ),
        code: `import { CaretRight } from '@phosphor-icons/react'
import { OverflowList } from '@/components/ui/overflow-list'

const PATH = ['项目', '2026 年', '秋季新品', '包装设计', '第三版', '印刷文件']

export function Example() {
  return (
    <nav aria-label="文件位置" className="w-72">
      <OverflowList items={PATH} collapseFrom="middle" minVisible={2} className="gap-1">
        {(name, index) => (
          <span className="inline-flex items-center gap-1 text-sm">
            {index > 0 && <CaretRight size={14} className="shrink-0 text-glaze-n500" />}
            <a href="/files" className="truncate px-1 text-glaze-n600">
              {name}
            </a>
          </span>
        )}
      </OverflowList>
    </nav>
  )
}`,
      },
      {
        id: 'menu',
        title: '收进菜单',
        description: 'renderOverflow 拿到被折叠的项，可以放进 Menu。',
        render: () => (
          <div className="w-full max-w-64">
            <OverflowList
              items={EDIT_ACTIONS}
              itemToKey={(action) => action.id}
              renderOverflow={(hidden) => (
                <Menu>
                  <MenuTrigger
                    render={<OverflowListCount count={hidden.length} className="h-8 px-3" />}
                  />
                  <MenuContent align="end">
                    {hidden.map((action) => (
                      <MenuItem key={action.id}>
                        {action.icon}
                        {action.label}
                      </MenuItem>
                    ))}
                  </MenuContent>
                </Menu>
              )}
            >
              {(action) => (
                <Button variant="secondary" size="sm">
                  {action.icon}
                  {action.label}
                </Button>
              )}
            </OverflowList>
          </div>
        ),
        code: `import { Archive, Copy, DownloadSimple, FolderSimple, ShareNetwork } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'
import { OverflowList, OverflowListCount } from '@/components/ui/overflow-list'

const ACTIONS = [
  { id: 'copy', label: '复制', icon: <Copy size={16} /> },
  { id: 'move', label: '移动', icon: <FolderSimple size={16} /> },
  { id: 'share', label: '分享', icon: <ShareNetwork size={16} /> },
  { id: 'download', label: '下载', icon: <DownloadSimple size={16} /> },
  { id: 'archive', label: '归档', icon: <Archive size={16} /> },
]

export function Example() {
  return (
    <div className="w-64">
      <OverflowList
        items={ACTIONS}
        itemToKey={(action) => action.id}
        renderOverflow={(hidden) => (
          <Menu>
            <MenuTrigger
              render={<OverflowListCount count={hidden.length} className="h-8 px-3" />}
            />
            <MenuContent align="end">
              {hidden.map((action) => (
                <MenuItem key={action.id}>
                  {action.icon}
                  {action.label}
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        )}
      >
        {(action) => (
          <Button variant="secondary" size="sm">
            {action.icon}
            {action.label}
          </Button>
        )}
      </OverflowList>
    </div>
  )
}`,
      },
      {
        id: 'narrow',
        title: '空间不够一项时',
        description: '保留的最后一项会缩短，minVisible={0} 则只显示 +N。',
        render: () => (
          <div className="flex w-full max-w-32 flex-col gap-3">
            <OverflowList items={['上海浦东国际机场货运区', '加急']}>
              {(tag) => <HueTag size="sm" className="block">{tag}</HueTag>}
            </OverflowList>
            <OverflowList items={['上海浦东国际机场货运区', '加急']} minVisible={0}>
              {(tag) => <HueTag size="sm">{tag}</HueTag>}
            </OverflowList>
          </div>
        ),
        code: `import { HueTag } from '@/components/ui/hue-tag'
import { OverflowList } from '@/components/ui/overflow-list'

const TAGS = ['上海浦东国际机场货运区', '加急']

export function Example() {
  return (
    <div className="flex w-32 flex-col gap-3">
      <OverflowList items={TAGS}>
        {(tag) => <HueTag size="sm" className="block">{tag}</HueTag>}
      </OverflowList>
      <OverflowList items={TAGS} minVisible={0}>
        {(tag) => <HueTag size="sm">{tag}</HueTag>}
      </OverflowList>
    </div>
  )
}`,
      },
    ],
  },
  grid: {
    hero: {
      align: 'start',
      surface: 'canvas',
      render: () => (
        <Grid>
          <Tile size="s" tone="accent">
            <span className="text-sm font-semibold">在线设备</span>
            <span className="font-glaze-display text-3xl font-bold">24</span>
          </Tile>
          <Tile size="s" tone="white">
            <span className="text-sm font-semibold">可用率</span>
            <span className="font-glaze-display text-3xl font-bold">99.9%</span>
          </Tile>
          <Tile size="w" tone="white">
            <span className="text-sm font-semibold">本周订单</span>
            <span className="text-sm text-glaze-n700">1,284 笔，比上周多 12%</span>
          </Tile>
        </Grid>
      ),
      code: `import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Grid>
      <Tile size="s" tone="accent">在线设备</Tile>
      <Tile size="s" tone="white">可用率</Tile>
      <Tile size="w" tone="white">本周订单</Tile>
    </Grid>
  )
}`,
    },
    examples: [
      {
        id: 'tile-sizes',
        title: '尺寸',
        description: 'size 取 s / w / t / l / f，对应 1×1、2×1、1×2、2×2 和整行。',
        align: 'start',
        surface: 'canvas',
        render: () => (
          <Grid>
            <Tile size="l" tone="ink">
              <span className="text-xs font-medium opacity-75">size=&quot;l&quot; · 2×2</span>
              <span className="mt-auto font-glaze-display text-4xl font-bold">42.8k</span>
              <span className="text-sm opacity-80">当前在线连接</span>
            </Tile>
            <Tile size="t" tone="white">
              <span className="text-xs font-medium text-glaze-n600">size=&quot;t&quot; · 1×2</span>
              <span className="mt-auto text-sm text-glaze-n700">待办 6 项</span>
            </Tile>
            <Tile size="s" tone="accent">
              <span className="text-xs font-medium">size=&quot;s&quot; · 1×1</span>
              <span className="mt-auto font-glaze-display text-3xl font-bold">14/14</span>
            </Tile>
            <Tile size="s" tone="white">
              <span className="text-xs font-medium">size=&quot;s&quot; · 1×1</span>
              <span className="mt-auto font-glaze-display text-3xl font-bold">18ms</span>
            </Tile>
            <Tile size="f" tone="white" className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">size=&quot;f&quot; · 整行</span>
                <HueTag size="sm">128 条记录</HueTag>
              </div>
            </Tile>
          </Grid>
        ),
        code: `import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Grid>
      <Tile size="l" tone="ink">2×2</Tile>
      <Tile size="t" tone="white">1×2</Tile>
      <Tile size="s" tone="accent">1×1</Tile>
      <Tile size="s" tone="white">1×1</Tile>
      <Tile size="f" tone="white">整行</Tile>
    </Grid>
  )
}`,
      },
      {
        id: 'force-cols',
        title: '固定列数',
        align: 'start',
        surface: 'canvas',
        render: () => (
          <Grid className="glaze-grid-cols-2">
            <Tile tone="white" className="p-5 min-h-24">
              <span className="text-xs text-glaze-n600">已用</span>
              <span className="font-glaze-display text-xl font-semibold">68%</span>
            </Tile>
            <Tile tone="accent" className="p-5 min-h-24">
              <span className="text-xs opacity-75">剩余</span>
              <span className="font-glaze-display text-xl font-semibold">32%</span>
            </Tile>
          </Grid>
        ),
        code: `import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Grid className="glaze-grid-cols-2">
      <Tile tone="white" className="p-5">已用 68%</Tile>
      <Tile tone="accent" className="p-5">剩余 32%</Tile>
    </Grid>
  )
}`,
      },
    ],
  },

  tile: {
    hero: {
      align: 'start',
      surface: 'canvas',
      render: () => (
        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
          {(['white', 'accent', 'sky', 'ink'] as const).map((tone) => (
            <Tile key={tone} tone={tone} interactive className="min-h-32">
              <span className="text-xs font-medium opacity-75">tone=&quot;{tone}&quot;</span>
              <span className="mt-auto font-glaze-display text-xl font-semibold">卡片</span>
            </Tile>
          ))}
        </div>
      ),
      code: `import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="accent" size="s" interactive>
      <span>活跃节点</span>
      <strong className="font-glaze-display text-5xl font-bold">14</strong>
    </Tile>
  )
}`,
    },
    examples: [
      {
        id: 'pastel-hues',
        title: '颜色',
        align: 'start',
        surface: 'canvas',
        render: () => (
          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-5">
            {ALL_HUES.map((hue) => (
              <Tile key={hue} tone={hue} className="p-5 min-h-24">
                <span className="font-glaze-mono text-2xs font-medium opacity-75">{hue}</span>
              </Tile>
            ))}
          </div>
        ),
        code: `import { Tile } from '@/components/ui/tile'

const HUES = ['accent', 'sky', 'mint', 'peach', 'lilac', 'rose', 'lemon', 'aqua', 'periwinkle', 'coral'] as const

export function Example() {
  return (
    <div className="grid grid-cols-5 gap-3">
      {HUES.map((hue) => (
        <Tile key={hue} tone={hue} className="p-5">
          <span>{hue}</span>
        </Tile>
      ))}
    </div>
  )
}`,
      },
      {
        id: 'dark-tones',
        title: '深色卡',
        align: 'start',
        surface: 'canvas',
        render: () => (
          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
            {(['sky-dark', 'lilac-dark', 'aqua-dark', 'ink'] as const).map((tone) => (
              <Tile key={tone} tone={tone} className="p-5 min-h-28">
                <span className="font-glaze-mono text-2xs opacity-75">{tone}</span>
                <span className="mt-auto font-glaze-display text-xl font-semibold">深色卡</span>
              </Tile>
            ))}
          </div>
        ),
        code: `import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Tile tone="sky-dark" className="p-5">sky-dark</Tile>
      <Tile tone="lilac-dark" className="p-5">lilac-dark</Tile>
      <Tile tone="aqua-dark" className="p-5">aqua-dark</Tile>
      <Tile tone="ink" className="p-5">ink</Tile>
    </div>
  )
}`,
      },
      {
        id: 'interactive-and-context',
        title: '链接与配色',
        description: '用 render 把卡片换成链接；子组件用 useTileTheme() 读取卡片配色。',
        align: 'start',
        surface: 'canvas',
        render: () => (
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            <Tile
              tone="white"
              interactive
              render={<a href="#example-interactive-and-context" />}
              className="min-h-32"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold">链接卡片</span>
                <ArrowUpRight size={16} weight="bold" />
              </div>
              <TileThemeReader />
            </Tile>
            <Tile tone="accent" className="p-5 min-h-32">
              <span className="text-sm font-semibold">className=&quot;p-5&quot;</span>
              <TileThemeReader />
            </Tile>
            <Tile tone="ink" className="p-5 min-h-32">
              <span className="text-sm font-semibold">深色卡片</span>
              <TileThemeReader />
            </Tile>
          </div>
        ),
        code: `import { Tile, useTileTheme } from '@/components/ui/tile'

function ThemeBadge() {
  const theme = useTileTheme()
  return <span style={{ color: theme.accent }}>dark: {String(Boolean(theme.dark))}</span>
}

export function Example() {
  return (
    <Tile tone="ink" interactive href="#details">
      <span className="font-semibold">深色卡片</span>
      <ThemeBadge />
    </Tile>
  )
}`,
      },
    ],
  },

  'aspect-ratio': {
    hero: {
      render: () => (
        <AspectRatio ratio={16 / 9} className="max-w-md">
          <img src={LAKE_PHOTO} alt="湖边日落" className="size-full rounded-inner object-cover" />
        </AspectRatio>
      ),
      code: `import { AspectRatio } from '@/components/ui/aspect-ratio'

export function Example() {
  return (
    <AspectRatio ratio={16 / 9} className="max-w-md">
      <img src="/photos/lake.jpg" alt="湖边日落" className="size-full rounded-inner object-cover" />
    </AspectRatio>
  )
}`,
    },
    examples: [
      {
        id: 'ratios',
        title: '常用比例',
        render: () => (
          <div className="grid w-full max-w-xl grid-cols-2 items-end gap-4 sm:grid-cols-4">
            {[
              { label: '4 / 3', ratio: 4 / 3 },
              { label: '1 / 1', ratio: 1 },
              { label: '3 / 4', ratio: 3 / 4 },
              { label: '9 / 16', ratio: 9 / 16 },
            ].map(({ label, ratio }) => (
              <div key={label} className="flex flex-col items-center gap-2">
                <AspectRatio ratio={ratio}>
                  <img src={LAKE_PHOTO} alt="湖边日落" className="size-full rounded-inner object-cover" />
                </AspectRatio>
                <span className="text-xs text-glaze-n600">{label}</span>
              </div>
            ))}
          </div>
        ),
        code: `import { AspectRatio } from '@/components/ui/aspect-ratio'

export function Example() {
  return (
    <div className="grid grid-cols-4 items-end gap-4">
      {[4 / 3, 1, 3 / 4, 9 / 16].map((ratio) => (
        <AspectRatio key={ratio} ratio={ratio}>
          <img src="/photos/lake.jpg" alt="湖边日落" className="size-full rounded-inner object-cover" />
        </AspectRatio>
      ))}
    </div>
  )
}`,
      },
      {
        id: 'card-cover',
        title: '卡片封面',
        description: '两张原图一横一竖，封面高度相同。',
        surface: 'canvas',
        render: () => (
          <div className="grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { name: '湖畔木屋', meta: '2 室 · 可住 4 人', price: '¥680 / 晚', photo: LAKE_PHOTO },
              { name: '林间小院', meta: '3 室 · 可住 6 人', price: '¥920 / 晚', photo: FOREST_PHOTO },
            ].map((stay) => (
              <Tile key={stay.name} tone="white" className="gap-3 p-3">
                <AspectRatio ratio={4 / 3}>
                  <img src={stay.photo} alt={stay.name} className="size-full rounded-inner object-cover" />
                </AspectRatio>
                <div className="flex items-end justify-between gap-3 px-1 pb-1">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{stay.name}</div>
                    <div className="truncate text-xs text-glaze-n600">{stay.meta}</div>
                  </div>
                  <span className="shrink-0 text-sm font-medium">{stay.price}</span>
                </div>
              </Tile>
            ))}
          </div>
        ),
        code: `import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Tile } from '@/components/ui/tile'

const STAYS = [
  { name: '湖畔木屋', price: '¥680 / 晚', photo: '/photos/lake.jpg' },
  { name: '林间小院', price: '¥920 / 晚', photo: '/photos/forest.jpg' },
]

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      {STAYS.map((stay) => (
        <Tile key={stay.name} tone="white" className="gap-3 p-3">
          <AspectRatio ratio={4 / 3}>
            <img src={stay.photo} alt={stay.name} className="size-full rounded-inner object-cover" />
          </AspectRatio>
          <div className="flex justify-between px-1 pb-1 text-sm">
            <span className="font-semibold">{stay.name}</span>
            <span className="font-medium">{stay.price}</span>
          </div>
        </Tile>
      ))}
    </div>
  )
}`,
      },
      {
        id: 'loading',
        title: '加载占位',
        description: '图片加载前放 Skeleton，加载后高度不变。',
        render: () => (
          <div className="grid w-full max-w-xl grid-cols-1 gap-4 sm:grid-cols-2">
            <AspectRatio ratio={16 / 9}>
              <Skeleton shape="box" className="size-full" />
            </AspectRatio>
            <AspectRatio ratio={16 / 9}>
              <img src={LAKE_PHOTO} alt="湖边日落" className="size-full rounded-inner object-cover" />
            </AspectRatio>
          </div>
        ),
        code: `import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Skeleton } from '@/components/ui/skeleton'

export function Cover({ src, alt }: { src?: string; alt: string }) {
  return (
    <AspectRatio ratio={16 / 9}>
      {src ? (
        <img src={src} alt={alt} className="size-full rounded-inner object-cover" />
      ) : (
        <Skeleton shape="box" className="size-full" />
      )}
    </AspectRatio>
  )
}`,
      },
    ],
  },

  'status-pill': {
    hero: {
      render: () => (
        <div className="flex flex-wrap items-center gap-2.5">
          <StatusPill status="normal">运行正常</StatusPill>
          <StatusPill status="warning">容量偏高</StatusPill>
          <StatusPill status="error">节点离线</StatusPill>
          <StatusPill status="info">构建部署中</StatusPill>
          <StatusPill status="disabled">已停用</StatusPill>
        </div>
      ),
      code: `import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusPill status="normal">运行正常</StatusPill>
      <StatusPill status="warning">容量偏高</StatusPill>
      <StatusPill status="error">节点离线</StatusPill>
      <StatusPill status="info">构建部署中</StatusPill>
      <StatusPill status="disabled">已停用</StatusPill>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'sizes',
        title: '尺寸',
        minHeight: 150,
        render: () => (
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill size="sm" status="normal">在线</StatusPill>
              <StatusPill size="sm" status="warning">排队中</StatusPill>
              <StatusPill size="sm" status="error">失败</StatusPill>
              <StatusPill size="sm" status="info">同步中</StatusPill>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill size="md" status="normal">在线</StatusPill>
              <StatusPill size="md" status="warning">排队中</StatusPill>
              <StatusPill size="md" status="error">失败</StatusPill>
              <StatusPill size="md" status="info">同步中</StatusPill>
            </div>
          </div>
        ),
        code: `import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <StatusPill size="sm" status="normal">在线</StatusPill>
      <StatusPill size="md" status="normal">在线</StatusPill>
    </div>
  )
}`,
      },
      {
        id: 'without-dot',
        title: '圆点与文案',
        description: 'showDot={false} 隐藏圆点；不传 label 时显示默认文案。',
        minHeight: 150,
        render: () => (
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusPill status="normal" showDot={false}>SLA 99.99%</StatusPill>
            <StatusPill status="info" showDot={false}>v2.4.0-rc1</StatusPill>
            <StatusPill status="warning" showDot={false}>仅剩 3 天</StatusPill>
            <StatusPill status="normal" />
            <StatusPill status="error" />
          </div>
        ),
        code: `import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusPill status="normal" showDot={false}>SLA 99.99%</StatusPill>
      <StatusPill status="info" showDot={false}>v2.4.0-rc1</StatusPill>
      <StatusPill status="normal" />
    </div>
  )
}`,
      },
    ],
  },

  'hue-tag': {
    hero: {
      render: () => (
        <div className="flex flex-wrap items-center gap-2">
          {ALL_HUES.map((h) => (
            <HueTag key={h} hue={h}>
              {h}
            </HueTag>
          ))}
        </div>
      ),
      code: `import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <HueTag hue="accent">新功能</HueTag>
      <HueTag hue="mint">生产环境</HueTag>
      <HueTag hue="coral">高优先级</HueTag>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'tones',
        title: '填充样式',
        minHeight: 160,
        render: () => (
          <div className="flex flex-col items-center gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <HueTag hue="sky" tone="soft">进行中</HueTag>
              <HueTag hue="mint" tone="soft">已完成</HueTag>
              <HueTag hue="coral" tone="soft">已逾期</HueTag>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <HueTag hue="accent" tone="solid">新功能</HueTag>
              <HueTag hue="lilac" tone="solid">推荐</HueTag>
              <HueTag hue="coral" tone="solid">紧急</HueTag>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <HueTag tone="neutral">草稿</HueTag>
              <HueTag tone="neutral">只读</HueTag>
              <HueTag tone="neutral">v2.4.0</HueTag>
            </div>
          </div>
        ),
        code: `import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <HueTag hue="sky" tone="soft">进行中</HueTag>
      <HueTag hue="lilac" tone="solid">推荐</HueTag>
      <HueTag tone="neutral">草稿</HueTag>
    </div>
  )
}`,
      },
      {
        id: 'sizes',
        title: '尺寸',
        minHeight: 140,
        render: () => (
          <div className="flex flex-wrap items-center gap-3">
            <HueTag size="xs">XS</HueTag>
            <HueTag size="sm">SM</HueTag>
            <HueTag size="md">MD</HueTag>
          </div>
        ),
        code: `import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <HueTag size="xs">XS</HueTag>
      <HueTag size="sm">SM</HueTag>
      <HueTag size="md">MD</HueTag>
    </div>
  )
}`,
      },
    ],
  },

  'status-dot': {
    hero: {
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          {(['normal', 'warning', 'error', 'info', 'disabled'] as const).map((s) => (
            <div key={s} className="flex items-center gap-2">
              <StatusDot status={s} mode="ripple" size="lg" />
              <span className="text-sm font-medium text-glaze-n700">{s}</span>
            </div>
          ))}
        </div>
      ),
      code: `import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return <StatusDot status="normal" mode="ripple" size="lg" />
}`,
    },
    examples: [
      {
        id: 'modes',
        title: '动效',
        minHeight: 150,
        render: () => (
          <div className="flex flex-wrap items-center gap-8">
            <div className="flex items-center gap-2.5">
              <StatusDot status="normal" mode="static" size="lg" />
              <span className="text-sm font-medium">static</span>
            </div>
            <div className="flex items-center gap-2.5">
              <StatusDot status="normal" mode="ripple" size="lg" />
              <span className="text-sm font-medium">ripple</span>
            </div>
            <div className="flex items-center gap-2.5">
              <StatusDot status="error" mode="blink" size="lg" />
              <span className="text-sm font-medium">blink</span>
            </div>
          </div>
        ),
        code: `import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <StatusDot status="normal" mode="static" size="lg" />
      <StatusDot status="normal" mode="ripple" size="lg" />
      <StatusDot status="error" mode="blink" size="lg" />
    </div>
  )
}`,
      },
      {
        id: 'sizes-and-color',
        title: '尺寸与颜色',
        description: 'className 里写 size-* 改直径、text-* 换颜色。',
        minHeight: 150,
        render: () => (
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <StatusDot status="info" size="sm" />
              <span className="text-xs text-glaze-n600">sm</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusDot status="info" size="md" />
              <span className="text-xs text-glaze-n600">md</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusDot status="info" size="lg" />
              <span className="text-xs text-glaze-n600">lg</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusDot mode="ripple" className="text-glaze-accent-500 size-3.5" />
              <span className="text-xs text-glaze-n600">14px 自定义色</span>
            </div>
          </div>
        ),
        code: `import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <StatusDot status="info" size="sm" />
      <StatusDot status="info" size="md" />
      <StatusDot status="info" size="lg" />
      <StatusDot mode="ripple" className="text-glaze-accent-500 size-3.5" />
    </div>
  )
}`,
      },
    ],
  },

  'count-badge': {
    hero: {
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <CountBadge count={3} hue="coral" />
          <CountBadge count={18} hue="accent" />
          <CountBadge count={99} hue="mint" />
          <CountBadge count="99+" hue="sky" />
          <CountBadge count={12} hue="ink" />
          <CountBadge count={5} hue="neutral" />
        </div>
      ),
      code: `import { CountBadge } from '@/components/ui/count-badge'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <CountBadge count={3} hue="coral" />
      <CountBadge count="99+" hue="sky" />
      <CountBadge count={12} hue="ink" />
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'interactive-counter',
        title: '动态计数',
        description: '超过 99 时自己传字符串 "99+"。',
        minHeight: 150,
        render: () => <CountBadgeInteractiveDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { CountBadge } from '@/components/ui/count-badge'

export function Example() {
  const [count, setCount] = React.useState(7)
  return (
    <div className="flex items-center gap-3">
      <CountBadge count={count > 99 ? '99+' : count} hue="coral" />
      <Button size="sm" variant="secondary" onClick={() => setCount((c) => c + 1)}>+1</Button>
    </div>
  )
}`,
      },
      {
        id: 'in-navigation',
        title: '列表计数',
        minHeight: 160,
        render: () => (
          <div className="flex w-full max-w-xs flex-col gap-1.5">
            {[
              { label: '告警事件', count: 4, hue: 'coral' as const },
              { label: '待审批工单', count: 16, hue: 'accent' as const },
              { label: '已归档快照', count: '99+', hue: 'neutral' as const },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-control bg-glaze-n25 px-4 py-2.5 text-sm font-medium"
              >
                <span>{row.label}</span>
                <CountBadge count={row.count} hue={row.hue} />
              </div>
            ))}
          </div>
        ),
        code: `import { CountBadge } from '@/components/ui/count-badge'

export function Example() {
  return (
    <div className="flex items-center justify-between rounded-control bg-glaze-n25 px-4 py-2.5">
      <span className="text-sm font-medium">待审批工单</span>
      <CountBadge count={16} hue="accent" />
    </div>
  )
}`,
      },
    ],
  },

  'item-icon': {
    hero: {
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <ItemIcon hue="accent"><House weight="duotone" /></ItemIcon>
          <ItemIcon hue="mint"><Sparkle weight="duotone" /></ItemIcon>
          <ItemIcon hue="peach"><Bell weight="duotone" /></ItemIcon>
          <ItemIcon hue="sky"><Gear weight="duotone" /></ItemIcon>
          <ItemIcon hue="rose" className="text-base font-semibold">林</ItemIcon>
        </div>
      ),
      code: `import { House } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <ItemIcon hue="accent">
      <House weight="duotone" />
    </ItemIcon>
  )
}`,
    },
    examples: [
      {
        id: 'sizes-and-radius',
        title: '尺寸与圆角',
        minHeight: 170,
        render: () => (
          <div className="flex flex-col items-center gap-5">
            <div className="flex items-end gap-3">
              <ItemIcon hue="accent" size="sm"><Cpu weight="duotone" /></ItemIcon>
              <ItemIcon hue="accent" size="md"><Cpu weight="duotone" /></ItemIcon>
            </div>
            <div className="flex items-center gap-3">
              <ItemIcon hue="accent" className="rounded-icon"><TerminalWindow weight="duotone" /></ItemIcon>
              <ItemIcon hue="accent"><TerminalWindow weight="duotone" /></ItemIcon>
              <ItemIcon hue="accent" className="rounded-full"><TerminalWindow weight="duotone" /></ItemIcon>
            </div>
          </div>
        ),
        code: `import { Cpu } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <ItemIcon hue="accent" size="sm" className="rounded-icon"><Cpu /></ItemIcon>
      <ItemIcon hue="accent" size="md"><Cpu /></ItemIcon>
      <ItemIcon hue="accent" size="md" className="rounded-full"><Cpu /></ItemIcon>
    </div>
  )
}`,
      },
      {
        id: 'in-list',
        title: '列表行',
        minHeight: 200,
        render: () => (
          <Tile tone="white" className="p-5 min-h-0 w-full max-w-sm gap-3">
            {[
              { icon: <ShieldCheck size={16} weight="duotone" />, hue: 'accent' as const, title: '防火墙规则', meta: '12 条 · 2 分钟前同步' },
              { icon: <CloudCheck size={16} weight="duotone" />, hue: 'accent' as const, title: '异地备份', meta: '今天 03:00 完成' },
              { icon: <CalendarBlank size={16} weight="duotone" />, hue: 'accent' as const, title: '证书续签', meta: '7 天后到期' },
            ].map((row) => (
              <div key={row.title} className="flex items-center gap-3">
                <ItemIcon hue={row.hue} size="sm" className="rounded-icon">{row.icon}</ItemIcon>
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold">{row.title}</div>
                  <div className="truncate text-xs text-glaze-n600">{row.meta}</div>
                </div>
              </div>
            ))}
          </Tile>
        ),
        code: `import { ShieldCheck } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <ItemIcon hue="accent" size="sm" className="rounded-icon">
        <ShieldCheck weight="duotone" />
      </ItemIcon>
      <div>
        <div className="text-sm font-semibold">防火墙规则</div>
        <div className="text-xs text-glaze-n600">12 条 · 2 分钟前同步</div>
      </div>
    </div>
  )
}`,
      },
      {
        id: 'tile-adaptation',
        title: '不同底色与中性色',
        description: '支持 hue="neutral"；在柔彩卡、深色卡内自动适配，也可通过 onTone 手动指定底色。',
        surface: 'canvas',
        minHeight: 170,
        render: () => (
          <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
            <Tile tone="white" className="p-4 min-h-0 flex-row items-center gap-3">
              <ItemIcon hue="neutral"><Gear weight="duotone" /></ItemIcon>
              <span className="text-sm font-medium">中性底托</span>
            </Tile>
            <Tile tone="accent" className="p-4 min-h-0 flex-row items-center gap-3">
              <ItemIcon hue="accent"><CloudCheck weight="duotone" /></ItemIcon>
              <span className="text-sm font-medium">同色柔彩卡</span>
            </Tile>
            <Tile tone="ink" className="p-4 min-h-0 flex-row items-center gap-3">
              <ItemIcon hue="accent" onTone="ink"><Sparkle weight="duotone" /></ItemIcon>
              <span className="text-sm font-medium">深色卡</span>
            </Tile>
          </div>
        ),
        code: `import { CloudCheck, Gear, Sparkle } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-3">
      <Tile tone="white" className="p-4 flex-row items-center gap-3">
        <ItemIcon hue="neutral"><Gear weight="duotone" /></ItemIcon>
        <span>中性底托</span>
      </Tile>
      <Tile tone="accent" className="p-4 flex-row items-center gap-3">
        <ItemIcon hue="accent"><CloudCheck weight="duotone" /></ItemIcon>
        <span>同色柔彩卡</span>
      </Tile>
      <Tile tone="ink" className="p-4 flex-row items-center gap-3">
        <ItemIcon hue="accent" onTone="ink"><Sparkle weight="duotone" /></ItemIcon>
        <span>深色卡</span>
      </Tile>
    </div>
  )
}`,
      },
    ],
  },

  textarea: {
    hero: {
      render: () => (
        <div className="w-full max-w-md">
          <Textarea rows={4} placeholder="输入备注" />
        </div>
      ),
      code: `import { Textarea } from '@/components/ui/textarea'

export function Example() {
  return <Textarea rows={4} placeholder="输入备注" />
}`,
    },
    examples: [
      {
        id: 'white-surface',
        title: '白色背景',
        description: '放在页面背景或彩色卡片上时用 surface="white"。',
        surface: 'canvas',
        minHeight: 170,
        render: () => (
          <div className="w-full max-w-md">
            <Textarea surface="white" rows={3} placeholder="输入备注" />
          </div>
        ),
        code: `import { Textarea } from '@/components/ui/textarea'

export function Example() {
  return <Textarea surface="white" rows={3} placeholder="输入备注" />
}`,
      },
      {
        id: 'auto-grow',
        title: '自动增高',
        description: '高度随内容增加，到 320px 后滚动；用 max-h-* 改上限，rows 改起始高度。',
        minHeight: 210,
        render: () => (
          <div className="w-full max-w-md">
            <Textarea
              className="max-h-40"
              defaultValue={'周三例会\n1. 华东仓补货\n2. 退货流程\n3. 新人培训\n4. 十二月排班'}
            />
          </div>
        ),
        code: `import { Textarea } from '@/components/ui/textarea'

export function Example() {
  return <Textarea className="max-h-40" placeholder="输入会议记录" />
}`,
      },
      {
        id: 'controlled-counter',
        title: '字数统计',
        render: () => <TextareaControlledDemo />,
        code: `import * as React from 'react'
import { Textarea } from '@/components/ui/textarea'

export function Example() {
  const [text, setText] = React.useState('')
  return (
    <div className="flex flex-col gap-2">
      <Textarea rows={3} maxLength={140} value={text} onChange={(e) => setText(e.target.value)} />
      <span className="text-right text-xs text-glaze-n600">{text.length} / 140</span>
    </div>
  )
}`,
      },
      {
        id: 'disabled-readonly',
        title: '禁用与只读',
        minHeight: 170,
        render: () => (
          <div className="grid w-full max-w-lg grid-cols-1 gap-3 sm:grid-cols-2">
            <Textarea rows={3} disabled defaultValue="该记录已归档。" />
            <Textarea rows={3} readOnly defaultValue="cn-sh-edge-01 / 4C8G / TLS 1.3" />
          </div>
        ),
        code: `import { Textarea } from '@/components/ui/textarea'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Textarea rows={3} disabled defaultValue="该记录已归档。" />
      <Textarea rows={3} readOnly defaultValue="cn-sh-edge-01 / 4C8G / TLS 1.3" />
    </div>
  )
}`,
      },
    ],
  },

  'segmented-control': {
    hero: {
      render: () => <SegmentedBasicDemo />,
      code: `import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'

export function Example() {
  const [range, setRange] = React.useState<'day' | 'week' | 'month'>('week')
  return (
    <SegmentedControl
      value={range}
      onValueChange={setRange}
      options={[
        { value: 'day', label: '今日' },
        { value: 'week', label: '近 7 天' },
        { value: 'month', label: '本月' },
      ]}
    />
  )
}`,
    },
    examples: [
      {
        id: 'icons-and-badges',
        title: '图标与角标',
        minHeight: 160,
        render: () => <SegmentedIconsDemo />,
        code: `import * as React from 'react'
import { ChartBar, ListBullets, SquaresFour } from '@phosphor-icons/react'
import { SegmentedControl } from '@/components/ui/segmented-control'

export function Example() {
  const [view, setView] = React.useState<'bento' | 'list' | 'chart'>('bento')
  return (
    <SegmentedControl
      value={view}
      onValueChange={setView}
      options={[
        { value: 'bento', label: '网格', icon: <SquaresFour size={15} weight="bold" /> },
        { value: 'list', label: '列表', icon: <ListBullets size={15} weight="bold" />, badge: 12 },
        { value: 'chart', label: '趋势', icon: <ChartBar size={15} weight="bold" />, badge: '新' },
      ]}
    />
  )
}`,
      },
      {
        id: 'sizes',
        title: '尺寸',
        minHeight: 170,
        render: () => <SegmentedSizesDemo />,
        code: `import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'

export function Example() {
  const [v, setV] = React.useState('all')
  const options = [
    { value: 'all', label: '全部节点' },
    { value: 'online', label: '在线' },
    { value: 'alert', label: '告警' },
  ]
  return (
    <div className="flex flex-col gap-3">
      <SegmentedControl size="sm" value={v} onValueChange={setV} options={options} />
      <SegmentedControl size="md" value={v} onValueChange={setV} options={options} />
    </div>
  )
}`,
      },
      {
        id: 'dark-mode',
        title: '深色背景',
        surface: 'dark',
        minHeight: 150,
        render: () => <SegmentedDarkDemo />,
        code: `import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'

export function Example() {
  const [tab, setTab] = React.useState<'realtime' | 'history' | 'forecast'>('realtime')
  return (
    <SegmentedControl
      dark
      value={tab}
      onValueChange={setTab}
      options={[
        { value: 'realtime', label: '实时流量' },
        { value: 'history', label: '历史回放' },
        { value: 'forecast', label: '容量预测', badge: 'AI' },
      ]}
    />
  )
}`,
      },
      {
        id: 'composition',
        title: '组合写法',
        description: '把 SegmentedControlItem 写成 children；className 加在胶囊轨道上，子项用 data-slot 定位。',
        minHeight: 150,
        render: () => <SegmentedCompositionDemo />,
        code: `import * as React from 'react'
import {
  SegmentedControl,
  SegmentedControlBadge,
  SegmentedControlItem,
} from '@/components/ui/segmented-control'

export function Example() {
  const [status, setStatus] = React.useState('open')
  return (
    <SegmentedControl
      value={status}
      onValueChange={setStatus}
      aria-label="工单状态"
      className="w-full max-w-96 [&_[data-slot=segmented-control-item]]:flex-1"
    >
      <SegmentedControlItem value="open">
        待处理
        <SegmentedControlBadge>8</SegmentedControlBadge>
      </SegmentedControlItem>
      <SegmentedControlItem value="pending">等待回复</SegmentedControlItem>
      <SegmentedControlItem value="closed">已关闭</SegmentedControlItem>
    </SegmentedControl>
  )
}`,
      },
      {
        id: 'uncontrolled-disabled',
        title: '非受控与禁用项',
        description: '用 defaultValue 非受控使用，组合写法里给 SegmentedControlItem 设 disabled 禁用单项。',
        minHeight: 150,
        render: () => (
          <SegmentedControl defaultValue="standard" aria-label="计费方案">
            <SegmentedControlItem value="standard">标准版</SegmentedControlItem>
            <SegmentedControlItem value="pro">专业版</SegmentedControlItem>
            <SegmentedControlItem value="dedicated" disabled>独享版</SegmentedControlItem>
          </SegmentedControl>
        ),
        code: `import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control'

export function Example() {
  return (
    <SegmentedControl defaultValue="standard" aria-label="计费方案">
      <SegmentedControlItem value="standard">标准版</SegmentedControlItem>
      <SegmentedControlItem value="pro">专业版</SegmentedControlItem>
      <SegmentedControlItem value="dedicated" disabled>独享版</SegmentedControlItem>
    </SegmentedControl>
  )
}`,
      },
    ],
  },

  'feature-icon': {
    hero: {
      minHeight: 190,
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <FeatureIcon hue="peach" size="xl"><WalletIcon /></FeatureIcon>
          <FeatureIcon hue="sky" size="xl"><ClockIcon /></FeatureIcon>
          <FeatureIcon hue="aqua" size="xl"><ChartPieIcon /></FeatureIcon>
          <FeatureIcon hue="rose" size="xl"><CalendarIcon /></FeatureIcon>
          <FeatureIcon hue="coral" size="xl"><DatabaseIcon /></FeatureIcon>
          <FeatureIcon hue="accent" size="xl"><GamepadIcon /></FeatureIcon>
          <FeatureIcon hue="lemon" size="xl"><BellIcon /></FeatureIcon>
          <FeatureIcon hue="mint" size="xl"><FolderIcon /></FeatureIcon>
          <FeatureIcon hue="lilac" size="xl"><SparklesIcon /></FeatureIcon>
          <FeatureIcon hue="neutral" size="xl"><SettingsIcon /></FeatureIcon>
        </div>
      ),
      code: `import WalletIcon from 'kubai-icons-react/icons/wallet'
import ClockIcon from 'kubai-icons-react/icons/clock'
import ChartPieIcon from 'kubai-icons-react/icons/chart-pie'
import CalendarIcon from 'kubai-icons-react/icons/calendar'
import DatabaseIcon from 'kubai-icons-react/icons/database'
import GamepadIcon from 'kubai-icons-react/icons/gamepad'
import SettingsIcon from 'kubai-icons-react/icons/settings'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <FeatureIcon hue="peach" size="xl"><WalletIcon /></FeatureIcon>
      <FeatureIcon hue="sky" size="xl"><ClockIcon /></FeatureIcon>
      <FeatureIcon hue="aqua" size="xl"><ChartPieIcon /></FeatureIcon>
      <FeatureIcon hue="rose" size="xl"><CalendarIcon /></FeatureIcon>
      <FeatureIcon hue="coral" size="xl"><DatabaseIcon /></FeatureIcon>
      <FeatureIcon hue="accent" size="xl"><GamepadIcon /></FeatureIcon>
      <FeatureIcon hue="neutral" size="xl"><SettingsIcon /></FeatureIcon>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'styles',
        title: '三种样式',
        description: '导入路径决定样式，用法相同。',
        minHeight: 260,
        render: () => (
          <div className="grid grid-cols-[repeat(3,auto)] items-center gap-x-10 gap-y-4 sm:gap-x-16">
            {(
              [
                ['立体', WalletIcon, RocketIcon],
                ['双色', WalletDuotone, RocketDuotone],
                ['线性', WalletLine, RocketLine],
              ] as const
            ).map(([label, Wallet, Rocket]) => (
              <div key={label} className="flex flex-col items-center gap-3">
                <FeatureIcon hue="peach" surface="tinted" size="xl"><Wallet /></FeatureIcon>
                <FeatureIcon hue="accent" surface="solid" size="xl"><Rocket /></FeatureIcon>
                <span className="text-xs text-glaze-n600">{label}</span>
              </div>
            ))}
          </div>
        ),
        code: `import WalletDuotone from 'kubai-icons-react/duotone/icons/wallet'
import WalletIcon from 'kubai-icons-react/icons/wallet'
import WalletLine from 'kubai-icons-react/line/icons/wallet'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <FeatureIcon hue="peach" surface="tinted" size="xl"><WalletIcon /></FeatureIcon>
      <FeatureIcon hue="peach" surface="tinted" size="xl"><WalletDuotone /></FeatureIcon>
      <FeatureIcon hue="peach" surface="tinted" size="xl"><WalletLine /></FeatureIcon>
    </div>
  )
}`,
      },
      {
        id: 'variants',
        title: '画法与线条粗细',
        minHeight: 170,
        render: () => (
          <div className="flex flex-wrap items-center justify-center gap-5">
            {(['outline', 'line-duo', 'fill', 'solid-tint'] as const).map((variant) => (
              <div key={variant} className="flex flex-col items-center gap-1.5">
                <FeatureIcon size="xl"><WalletLine variant={variant} /></FeatureIcon>
                <span className="text-2xs text-glaze-n600">{variant}</span>
              </div>
            ))}
            <div className="flex flex-col items-center gap-1.5">
              <FeatureIcon size="xl"><WalletLine strokeWidth={1.5} /></FeatureIcon>
              <span className="text-2xs text-glaze-n600">1.5</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <FeatureIcon size="xl"><WalletIcon variant="soft" /></FeatureIcon>
              <span className="text-2xs text-glaze-n600">soft</span>
            </div>
          </div>
        ),
        code: `import WalletIcon from 'kubai-icons-react/icons/wallet'
import WalletLine from 'kubai-icons-react/line/icons/wallet'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <FeatureIcon size="xl"><WalletLine /></FeatureIcon>
      <FeatureIcon size="xl"><WalletLine variant="line-duo" /></FeatureIcon>
      <FeatureIcon size="xl"><WalletLine variant="fill" /></FeatureIcon>
      <FeatureIcon size="xl"><WalletLine variant="solid-tint" /></FeatureIcon>
      <FeatureIcon size="xl"><WalletLine strokeWidth={1.5} /></FeatureIcon>
      <FeatureIcon size="xl"><WalletIcon variant="soft" /></FeatureIcon>
    </div>
  )
}`,
      },
      {
        id: 'surfaces',
        title: '背景样式',
        minHeight: 170,
        render: () => (
          <div className="flex flex-wrap items-center justify-center gap-5">
            {(['soft', 'tinted', 'solid', 'none'] as const).map((surface) => (
              <div key={surface} className="flex flex-col items-center gap-1.5">
                <FeatureIcon hue="accent" surface={surface} size={surface === 'none' ? 'md' : 'xl'}><RocketIcon /></FeatureIcon>
                <span className="text-2xs text-glaze-n600">{surface}</span>
              </div>
            ))}
          </div>
        ),
        code: `import RocketIcon from 'kubai-icons-react/icons/rocket'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <FeatureIcon hue="accent" surface="soft" size="xl"><RocketIcon /></FeatureIcon>
      <FeatureIcon hue="accent" surface="tinted" size="xl"><RocketIcon /></FeatureIcon>
      <FeatureIcon hue="accent" surface="solid" size="xl"><RocketIcon /></FeatureIcon>
      <FeatureIcon hue="accent" surface="none" size="md"><RocketIcon /></FeatureIcon>
    </div>
  )
}`,
      },
      {
        id: 'sizes-and-count',
        title: '尺寸与未读数',
        minHeight: 170,
        render: () => (
          <div className="flex flex-wrap items-end justify-center gap-5">
            <FeatureIcon hue="accent" surface="tinted" count={3}><BellIcon /></FeatureIcon>
            <FeatureIcon hue="accent" surface="tinted" size="xl" count={12}><BellIcon /></FeatureIcon>
            <FeatureIcon hue="accent" surface="tinted" size="2xl" count={128}><BellIcon /></FeatureIcon>
          </div>
        ),
        code: `import BellIcon from 'kubai-icons-react/icons/bell'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex items-end gap-4">
      <FeatureIcon hue="accent" surface="tinted" count={3}><BellIcon /></FeatureIcon>
      <FeatureIcon hue="accent" surface="tinted" size="xl" count={12}><BellIcon /></FeatureIcon>
      <FeatureIcon hue="accent" surface="tinted" size="2xl" count={128}><BellIcon /></FeatureIcon>
    </div>
  )
}`,
      },
      {
        id: 'dark-tile-adaptation',
        title: '深色卡片内',
        minHeight: 180,
        render: () => (
          <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            <Tile tone="ink" className="p-5 min-h-0 flex-row items-center gap-3">
              <FeatureIcon hue="accent" surface="soft"><SparklesIcon /></FeatureIcon>
              <div>
                <div className="text-sm font-semibold">智能摘要</div>
                <div className="text-xs opacity-70">3 条新建议</div>
              </div>
            </Tile>
            <Tile tone="ink" className="p-5 min-h-0 flex-row items-center gap-3">
              <FeatureIcon hue="accent" surface="none" size="sm"><ClockIcon /></FeatureIcon>
              <div>
                <div className="text-sm font-semibold">专注时长</div>
                <div className="text-xs opacity-70">今天 2 小时 40 分</div>
              </div>
            </Tile>
          </div>
        ),
        code: `import ClockIcon from 'kubai-icons-react/icons/clock'
import SparklesIcon from 'kubai-icons-react/icons/sparkles'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Tile tone="ink" className="p-5">
        <FeatureIcon hue="accent" surface="soft"><SparklesIcon /></FeatureIcon>
      </Tile>
      <Tile tone="ink" className="p-5">
        <FeatureIcon hue="accent" surface="none" size="sm"><ClockIcon /></FeatureIcon>
      </Tile>
    </div>
  )
}`,
      },
      {
        id: 'other-libraries',
        title: '单色图标与文字',
        description: '颜色和尺寸由 FeatureIcon 决定。',
        minHeight: 150,
        render: () => (
          <div className="flex flex-wrap items-center justify-center gap-4">
            <FeatureIcon surface="tinted" size="xl"><CloudCheck weight="duotone" /></FeatureIcon>
            <FeatureIcon surface="tinted" size="xl"><CloudUpload strokeWidth={1.75} /></FeatureIcon>
            <FeatureIcon hue="mint" surface="tinted" size="xl"><RiWechatFill /></FeatureIcon>
            <FeatureIcon hue="rose" surface="tinted" size="xl">林</FeatureIcon>
          </div>
        ),
        code: `import { CloudCheck } from '@phosphor-icons/react'
import { RiWechatFill } from '@remixicon/react'
import { CloudUpload } from 'lucide-react'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <FeatureIcon surface="tinted" size="xl"><CloudCheck weight="duotone" /></FeatureIcon>
      <FeatureIcon surface="tinted" size="xl"><CloudUpload strokeWidth={1.75} /></FeatureIcon>
      <FeatureIcon hue="mint" surface="tinted" size="xl"><RiWechatFill /></FeatureIcon>
      <FeatureIcon hue="rose" surface="tinted" size="xl">林</FeatureIcon>
    </div>
  )
}`,
      },
      {
        id: 'motion-and-hover',
        title: '悬停动效触发与联动',
        description: '默认悬停底板时播放。写在图标上的 trigger="parent" 改由外层 data-kubai-trigger 触发，hover 由状态控制。',
        minHeight: 170,
        render: () => <FeatureIconMotionDemo />,
        code: `import * as React from 'react'
import BellIcon from 'kubai-icons-react/icons/bell'
import RocketIcon from 'kubai-icons-react/icons/rocket'
import WalletIcon from 'kubai-icons-react/icons/wallet'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="flex cursor-pointer items-center gap-3 rounded-inner bg-glaze-n25 px-4 py-3"
      >
        <FeatureIcon hue="accent" surface="tinted"><RocketIcon hover={hovered} /></FeatureIcon>
        <span>受控联动</span>
      </div>
      <div data-kubai-trigger="" className="flex items-center gap-3 rounded-inner bg-glaze-n25 px-4 py-3">
        <FeatureIcon hue="accent" surface="tinted"><BellIcon trigger="parent" /></FeatureIcon>
        <span>悬停整行触发</span>
      </div>
      <FeatureIcon hue="accent" surface="tinted"><WalletIcon trigger="none" /></FeatureIcon>
    </div>
  )
}`,
      },
    ],
  },

  skeleton: {
    hero: {
      render: () => (
        <div className="flex w-full max-w-sm items-center gap-3.5">
          <Skeleton shape="circle" className="h-10 w-10 shrink-0" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-3.5 w-full" />
          </div>
        </div>
      ),
      code: `import { Skeleton } from '@/components/ui/skeleton'

export function Example() {
  return (
    <div className="flex items-center gap-3.5">
      <Skeleton shape="circle" className="h-10 w-10 shrink-0" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3.5 w-full" />
      </div>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'shapes-and-text',
        title: '形状与多行文本',
        description: 'shape 支持 pill、box、circle、tile；SkeletonText 自动缩短最后一行。',
        render: () => (
          <div className="flex w-full max-w-md flex-col gap-5">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex flex-col items-center gap-1.5">
                <Skeleton shape="pill" className="h-6 w-20" />
                <span className="text-2xs text-glaze-n600">pill</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Skeleton shape="box" className="h-12 w-24" />
                <span className="text-2xs text-glaze-n600">box</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Skeleton shape="circle" className="h-12 w-12" />
                <span className="text-2xs text-glaze-n600">circle</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Skeleton shape="tile" className="h-14 w-28" />
                <span className="text-2xs text-glaze-n600">tile</span>
              </div>
            </div>
            <SkeletonText lines={3} />
          </div>
        ),
        code: `import { Skeleton, SkeletonText } from '@/components/ui/skeleton'

export function Example() {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <Skeleton shape="pill" className="h-6 w-20" />
        <Skeleton shape="box" className="h-12 w-24" />
        <Skeleton shape="circle" className="h-12 w-12" />
        <Skeleton shape="tile" className="h-14 w-28" />
      </div>
      <SkeletonText lines={3} />
    </div>
  )
}`,
      },
      {
        id: 'shimmer-and-tiles',
        title: '扫光与卡片适配',
        description: 'variant="shimmer" 开启扫光；放在柔彩或深色 Tile 内自动跟随卡片配色。',
        surface: 'canvas',
        render: () => (
          <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            <Tile size="s" tone="accent" className="justify-between gap-3">
              <Skeleton variant="shimmer" className="h-4 w-20" />
              <SkeletonText variant="shimmer" lines={2} />
            </Tile>
            <Tile size="s" tone="ink" className="justify-between gap-3">
              <Skeleton variant="shimmer" className="h-4 w-20" />
              <SkeletonText variant="shimmer" lines={2} />
            </Tile>
          </div>
        ),
        code: `import { Skeleton, SkeletonText } from '@/components/ui/skeleton'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile size="s" tone="accent" className="gap-3">
      <Skeleton variant="shimmer" className="h-4 w-20" />
      <SkeletonText variant="shimmer" lines={2} />
    </Tile>
  )
}`,
      },
    ],
  },

  'empty-state': {
    hero: {
      render: () => (
        <EmptyState>
          <EmptyStateIcon><FolderIcon /></EmptyStateIcon>
          <EmptyStateTitle>还没有文件</EmptyStateTitle>
          <EmptyStateDescription>上传设计稿或新建文件夹开始整理</EmptyStateDescription>
          <EmptyStateActions>
            <Button size="sm">上传文件</Button>
            <Button size="sm" variant="secondary">新建文件夹</Button>
          </EmptyStateActions>
        </EmptyState>
      ),
      code: `import FolderIcon from 'kubai-icons-react/icons/folder'
import { Button } from '@/components/ui/button'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'

export function Example() {
  return (
    <EmptyState>
      <EmptyStateIcon><FolderIcon /></EmptyStateIcon>
      <EmptyStateTitle>还没有文件</EmptyStateTitle>
      <EmptyStateDescription>上传设计稿或新建文件夹开始整理</EmptyStateDescription>
      <EmptyStateActions>
        <Button size="sm">上传文件</Button>
        <Button size="sm" variant="secondary">新建文件夹</Button>
      </EmptyStateActions>
    </EmptyState>
  )
}`,
    },
    examples: [
      {
        id: 'compact-soft',
        title: '紧凑与浅底',
        description: 'size="sm" 适合卡片或表格内；surface="soft" 带柔灰底面。',
        render: () => (
          <EmptyState size="sm" surface="soft" className="max-w-sm">
            <EmptyStateIcon><SparklesIcon /></EmptyStateIcon>
            <EmptyStateTitle>没有匹配的结果</EmptyStateTitle>
            <EmptyStateDescription>换个关键词试试</EmptyStateDescription>
          </EmptyState>
        ),
        code: `import SparklesIcon from 'kubai-icons-react/icons/sparkles'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'

export function Example() {
  return (
    <EmptyState size="sm" surface="soft">
      <EmptyStateIcon><SparklesIcon /></EmptyStateIcon>
      <EmptyStateTitle>没有匹配的结果</EmptyStateTitle>
      <EmptyStateDescription>换个关键词试试</EmptyStateDescription>
    </EmptyState>
  )
}`,
      },
      {
        id: 'large-and-default-icon',
        title: '整页尺寸与自定义图标',
        description: 'size="lg" 用于整页空状态；EmptyStateIcon 留空时显示收件箱图标。',
        render: () => (
          <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
            <EmptyState size="lg" surface="soft">
              <EmptyStateIcon hue="mint" className="rounded-full" />
              <EmptyStateTitle>收件箱已清空</EmptyStateTitle>
              <EmptyStateDescription>所有待审批工单均已处理完成</EmptyStateDescription>
            </EmptyState>
            <EmptyState size="md" surface="soft">
              <EmptyStateIcon>
                <Bell weight="duotone" />
              </EmptyStateIcon>
              <EmptyStateTitle>暂无告警记录</EmptyStateTitle>
              <EmptyStateDescription>过去 24 小时内各节点运行平稳</EmptyStateDescription>
            </EmptyState>
          </div>
        ),
        code: `import { Bell } from '@phosphor-icons/react'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <EmptyState size="lg" surface="soft">
        <EmptyStateIcon hue="mint" className="rounded-full" />
        <EmptyStateTitle>收件箱已清空</EmptyStateTitle>
        <EmptyStateDescription>所有待审批工单均已处理完成</EmptyStateDescription>
      </EmptyState>
      <EmptyState size="md" surface="soft">
        <EmptyStateIcon>
          <Bell weight="duotone" />
        </EmptyStateIcon>
        <EmptyStateTitle>暂无告警记录</EmptyStateTitle>
        <EmptyStateDescription>过去 24 小时内各节点运行平稳</EmptyStateDescription>
      </EmptyState>
    </div>
  )
}`,
      },
      {
        id: 'in-tile',
        title: '深色卡片适配',
        surface: 'canvas',
        render: () => (
          <Tile tone="ink" className="w-full max-w-sm">
            <EmptyState size="sm">
              <EmptyStateIcon surface="soft"><DatabaseIcon /></EmptyStateIcon>
              <EmptyStateTitle>尚未接入数据源</EmptyStateTitle>
              <EmptyStateDescription>连接集群后将在此展示实时指标</EmptyStateDescription>
            </EmptyState>
          </Tile>
        ),
        code: `import DatabaseIcon from 'kubai-icons-react/icons/database'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="ink" className="max-w-sm">
      <EmptyState size="sm">
        <EmptyStateIcon surface="soft"><DatabaseIcon /></EmptyStateIcon>
        <EmptyStateTitle>尚未接入数据源</EmptyStateTitle>
        <EmptyStateDescription>连接集群后将在此展示实时指标</EmptyStateDescription>
      </EmptyState>
    </Tile>
  )
}`,
      },
    ],
  },

  kbd: {
    hero: {
      render: () => (
        <div className="flex flex-wrap items-center gap-4">
          <KbdGroup>
            <Kbd>⌘</Kbd>
            <Kbd>K</Kbd>
          </KbdGroup>
          <KbdGroup>
            <Kbd variant="raised">Shift</Kbd>
            <Kbd variant="raised">P</Kbd>
          </KbdGroup>
          <Kbd size="md">Esc</Kbd>
        </div>
      ),
      code: `import { Kbd, KbdGroup } from '@/components/ui/kbd'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd variant="raised">Shift</Kbd>
        <Kbd variant="raised">P</Kbd>
      </KbdGroup>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'variants-and-sizes',
        title: '外观与尺寸',
        description: 'variant 支持 soft、raised、ghost；size 支持 sm 和 md。',
        minHeight: 160,
        render: () => (
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2">
                <Kbd variant="soft">⌘</Kbd>
                <Kbd variant="soft">S</Kbd>
                <span className="text-xs text-glaze-n600">soft</span>
              </div>
              <div className="flex items-center gap-2">
                <Kbd variant="raised">⌘</Kbd>
                <Kbd variant="raised">Enter</Kbd>
                <span className="text-xs text-glaze-n600">raised</span>
              </div>
              <div className="flex items-center gap-2">
                <Kbd variant="ghost">Esc</Kbd>
                <span className="text-xs text-glaze-n600">ghost</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <KbdGroup>
                <Kbd size="sm">⌥</Kbd>
                <Kbd size="sm">Tab</Kbd>
              </KbdGroup>
              <KbdGroup>
                <Kbd size="md">⌥</Kbd>
                <Kbd size="md">Tab</Kbd>
              </KbdGroup>
            </div>
          </div>
        ),
        code: `import { Kbd, KbdGroup } from '@/components/ui/kbd'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <KbdGroup>
        <Kbd variant="soft" size="sm">⌘</Kbd>
        <Kbd variant="soft" size="sm">S</Kbd>
      </KbdGroup>
      <KbdGroup>
        <Kbd variant="raised" size="md">⌘</Kbd>
        <Kbd variant="raised" size="md">Enter</Kbd>
      </KbdGroup>
      <Kbd variant="ghost">Esc</Kbd>
    </div>
  )
}`,
      },
      {
        id: 'in-tile',
        title: '卡片内自动适配',
        surface: 'canvas',
        render: () => (
          <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            <Tile tone="accent" className="min-h-0 flex-row items-center justify-between py-4">
              <span className="text-sm font-semibold">切换视图</span>
              <KbdGroup>
                <Kbd size="md">G</Kbd>
                <Kbd size="md">L</Kbd>
              </KbdGroup>
            </Tile>
            <Tile tone="ink" className="min-h-0 flex-row items-center justify-between py-4">
              <span className="text-sm font-semibold">命令面板</span>
              <KbdGroup>
                <Kbd size="md">⌘</Kbd>
                <Kbd size="md">K</Kbd>
              </KbdGroup>
            </Tile>
          </div>
        ),
        code: `import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="ink" className="min-h-0 flex-row items-center justify-between py-4">
      <span>命令面板</span>
      <KbdGroup>
        <Kbd size="md">⌘</Kbd>
        <Kbd size="md">K</Kbd>
      </KbdGroup>
    </Tile>
  )
}`,
      },
    ],
  },

  'rolling-number': {
    hero: {
      render: () => <RollingNumberInteractiveDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { RollingNumber } from '@/components/ui/rolling-number'

export function Example() {
  const [amount, setAmount] = React.useState(12840)
  return (
    <div className="flex flex-col items-center gap-4">
      <RollingNumber value={amount} prefix="¥" className="font-glaze-display text-4xl font-bold" />
      <Button size="sm" variant="secondary" onClick={() => setAmount((v) => v + 2400)}>
        +2,400
      </Button>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'decimal-and-trend',
        title: '小数格式与涨跌色',
        description: '传 format 控制小数位，colorByTrend 按增减自动切换涨跌色。',
        render: () => {
          const [rate, setRate] = React.useState(99.82)
          return (
            <div className="flex flex-wrap items-center gap-4">
              <RollingNumber
                value={rate}
                suffix="%"
                colorByTrend
                format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
                className="font-glaze-display text-3xl font-bold"
              />
              <Button size="sm" variant="secondary" onClick={() => setRate((v) => Number((v + 0.12).toFixed(2)))}>
                +0.12%
              </Button>
              <Button size="sm" variant="secondary" onClick={() => setRate((v) => Number((v - 0.18).toFixed(2)))}>
                -0.18%
              </Button>
            </div>
          )
        },
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { RollingNumber } from '@/components/ui/rolling-number'

export function Example() {
  const [rate, setRate] = React.useState(99.82)
  return (
    <div className="flex items-center gap-4">
      <RollingNumber
        value={rate}
        suffix="%"
        colorByTrend
        format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
        className="font-glaze-display text-3xl font-bold"
      />
      <Button size="sm" variant="secondary" onClick={() => setRate((v) => Number((v + 0.12).toFixed(2)))}>
        +0.12%
      </Button>
      <Button size="sm" variant="secondary" onClick={() => setRate((v) => Number((v - 0.18).toFixed(2)))}>
        -0.18%
      </Button>
    </div>
  )
}`,
      },
      {
        id: 'mount-and-locale',
        title: '挂载动画与地区格式',
        description: 'animateOnMount 首次挂载时从 0 滚动到目标值，locale 指定千分位与货币格式。',
        render: () => <RollingNumberMountLocaleDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { RollingNumber } from '@/components/ui/rolling-number'

export function Example() {
  const [runKey, setRunKey] = React.useState(0)
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-baseline gap-8">
        <RollingNumber key={\`cn-\${runKey}\`} value={48290} animateOnMount prefix="¥" />
        <RollingNumber
          key={\`us-\${runKey}\`}
          value={1248500}
          animateOnMount
          locale="en-US"
          format={{ style: 'currency', currency: 'USD', maximumFractionDigits: 0 }}
        />
        <RollingNumber
          key={\`de-\${runKey}\`}
          value={3640.5}
          animateOnMount
          locale="de-DE"
          format={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
          suffix=" €"
        />
      </div>
      <Button size="sm" variant="secondary" onClick={() => setRunKey((k) => k + 1)}>
        重播入场动画
      </Button>
    </div>
  )
}`,
      },
    ],
  },

  'key-value-list': {
    hero: {
      render: () => (
        <KeyValueList className="max-w-md">
          <KeyValueItem>
            <KeyValueLabel>集群区域</KeyValueLabel>
            <KeyValueValue>cn-shanghai-a</KeyValueValue>
          </KeyValueItem>
          <KeyValueItem>
            <KeyValueLabel>Webhook 地址</KeyValueLabel>
            <KeyValueValue mono copyValue="https://api.example.com/hooks/orders">
              https://api.example.com/hooks/orders
            </KeyValueValue>
          </KeyValueItem>
          <KeyValueItem>
            <KeyValueLabel>签名密钥</KeyValueLabel>
            <KeyValueSecret value="whsec_9f2a8c4e1b7d036a5c" />
          </KeyValueItem>
        </KeyValueList>
      ),
      code: `import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueSecret,
  KeyValueValue,
} from '@/components/ui/key-value-list'

export function Example() {
  return (
    <KeyValueList>
      <KeyValueItem>
        <KeyValueLabel>Webhook 地址</KeyValueLabel>
        <KeyValueValue mono copyValue="https://api.example.com/hooks/orders">
          https://api.example.com/hooks/orders
        </KeyValueValue>
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>签名密钥</KeyValueLabel>
        <KeyValueSecret value="whsec_9f2a8c4e1b7d036a5c" />
      </KeyValueItem>
    </KeyValueList>
  )
}`,
    },
    examples: [
      {
        id: 'grid-layout',
        title: '双列网格布局',
        description: 'layout="grid" 在桌面端排成两列，适合紧凑的参数概览。',
        render: () => (
          <KeyValueList layout="grid" className="max-w-xl">
            <KeyValueItem>
              <KeyValueLabel>实例规格</KeyValueLabel>
              <KeyValueValue>8C · 32 GB</KeyValueValue>
            </KeyValueItem>
            <KeyValueItem>
              <KeyValueLabel>内网地址</KeyValueLabel>
              <KeyValueValue mono copyValue="10.24.0.18">10.24.0.18</KeyValueValue>
            </KeyValueItem>
            <KeyValueItem>
              <KeyValueLabel>运行状态</KeyValueLabel>
              <KeyValueValue><StatusPill size="sm" status="normal">运行中</StatusPill></KeyValueValue>
            </KeyValueItem>
            <KeyValueItem>
              <KeyValueLabel>到期时间</KeyValueLabel>
              <KeyValueValue>2027-06-30</KeyValueValue>
            </KeyValueItem>
          </KeyValueList>
        ),
        code: `import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueValue,
} from '@/components/ui/key-value-list'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <KeyValueList layout="grid">
      <KeyValueItem>
        <KeyValueLabel>实例规格</KeyValueLabel>
        <KeyValueValue>8C · 32 GB</KeyValueValue>
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>内网地址</KeyValueLabel>
        <KeyValueValue mono copyValue="10.24.0.18">10.24.0.18</KeyValueValue>
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>运行状态</KeyValueLabel>
        <KeyValueValue><StatusPill size="sm" status="normal">运行中</StatusPill></KeyValueValue>
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>到期时间</KeyValueLabel>
        <KeyValueValue>2027-06-30</KeyValueValue>
      </KeyValueItem>
    </KeyValueList>
  )
}`,
      },
      {
        id: 'secret-options',
        title: '密钥前缀与只读脱敏',
        description: 'visiblePrefix 调整明文保留位数；copyable={false} 隐藏复制按钮。',
        render: () => (
          <KeyValueList className="max-w-md">
            <KeyValueItem>
              <KeyValueLabel>Access Token</KeyValueLabel>
              <KeyValueSecret value="sk_live_4e8f9a1c2d7b6031aa9f" visiblePrefix={12} />
            </KeyValueItem>
            <KeyValueItem>
              <KeyValueLabel>恢复码（禁复制）</KeyValueLabel>
              <KeyValueSecret value="RCV-9284-7710-3351" visiblePrefix={4} copyable={false} />
            </KeyValueItem>
          </KeyValueList>
        ),
        code: `import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueSecret,
} from '@/components/ui/key-value-list'

export function Example() {
  return (
    <KeyValueList>
      <KeyValueItem>
        <KeyValueLabel>Access Token</KeyValueLabel>
        <KeyValueSecret value="sk_live_4e8f9a1c2d7b6031aa9f" visiblePrefix={12} />
      </KeyValueItem>
      <KeyValueItem>
        <KeyValueLabel>恢复码</KeyValueLabel>
        <KeyValueSecret value="RCV-9284-7710-3351" visiblePrefix={4} copyable={false} />
      </KeyValueItem>
    </KeyValueList>
  )
}`,
      },
      {
        id: 'async-secret',
        title: '点开时再取明文',
        description: '只传 maskedValue 与 loadValue：首次显示或复制时才请求明文，失败后可重试。',
        render: () => (
          <KeyValueList className="max-w-md">
            <KeyValueItem>
              <KeyValueLabel>API 密钥</KeyValueLabel>
              <KeyValueSecret
                maskedValue="sk_live_4e8f••••••••"
                loadValue={async () => {
                  await new Promise((resolve) => setTimeout(resolve, 800))
                  return 'sk_live_4e8f9a1c2d7b6031aa9f'
                }}
              />
            </KeyValueItem>
            <KeyValueItem>
              <KeyValueLabel>数据库密码</KeyValueLabel>
              <KeyValueSecret
                maskedValue="••••••••••••"
                loadValue={async () => {
                  await new Promise((resolve) => setTimeout(resolve, 800))
                  throw new Error('没有查看权限')
                }}
              />
            </KeyValueItem>
          </KeyValueList>
        ),
        code: `import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueSecret,
} from '@/components/ui/key-value-list'

export function Example({ keyId, prefix }: { keyId: string; prefix: string }) {
  return (
    <KeyValueList>
      <KeyValueItem>
        <KeyValueLabel>API 密钥</KeyValueLabel>
        <KeyValueSecret
          maskedValue={\`\${prefix}••••••••\`}
          loadValue={async () => {
            const res = await fetch(\`/api/keys/\${keyId}/secret\`)
            if (!res.ok) throw new Error('没有查看权限')
            return (await res.json()).secret
          }}
        />
      </KeyValueItem>
    </KeyValueList>
  )
}`,
      },
      {
        id: 'in-tile',
        title: '卡片内自动适配',
        surface: 'canvas',
        render: () => (
          <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            <Tile tone="accent" className="min-h-0 p-5">
              <KeyValueList>
                <KeyValueItem>
                  <KeyValueLabel>可用区</KeyValueLabel>
                  <KeyValueValue>华东 2（上海）</KeyValueValue>
                </KeyValueItem>
                <KeyValueItem>
                  <KeyValueLabel>副本数</KeyValueLabel>
                  <KeyValueValue>3 / 3</KeyValueValue>
                </KeyValueItem>
              </KeyValueList>
            </Tile>
            <Tile tone="ink" className="min-h-0 p-5">
              <KeyValueList>
                <KeyValueItem>
                  <KeyValueLabel>构建版本</KeyValueLabel>
                  <KeyValueValue mono>v2.14.3</KeyValueValue>
                </KeyValueItem>
                <KeyValueItem>
                  <KeyValueLabel>镜像摘要</KeyValueLabel>
                  <KeyValueValue mono>sha256:9f2a…c1</KeyValueValue>
                </KeyValueItem>
              </KeyValueList>
            </Tile>
          </div>
        ),
        code: `import {
  KeyValueItem,
  KeyValueLabel,
  KeyValueList,
  KeyValueValue,
} from '@/components/ui/key-value-list'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="ink" className="p-5">
      <KeyValueList>
        <KeyValueItem>
          <KeyValueLabel>构建版本</KeyValueLabel>
          <KeyValueValue mono>v2.14.3</KeyValueValue>
        </KeyValueItem>
        <KeyValueItem>
          <KeyValueLabel>镜像摘要</KeyValueLabel>
          <KeyValueValue mono>sha256:9f2a…c1</KeyValueValue>
        </KeyValueItem>
      </KeyValueList>
    </Tile>
  )
}`,
      },
    ],
  },

  'json-viewer': {
    hero: {
      render: () => (
        <JsonViewer
          className="max-w-lg"
          data={{
            service: 'order-api',
            healthy: true,
            latencyMs: { p50: 14, p95: 42, p99: 118 },
            nodes: ['edge-sh-01', 'edge-sh-02'],
            error: null,
          }}
        />
      ),
      code: `import { JsonViewer } from '@/components/ui/json-viewer'

export function Example() {
  return (
    <JsonViewer
      data={{
        service: 'order-api',
        healthy: true,
        latencyMs: { p50: 14, p95: 42, p99: 118 },
      }}
    />
  )
}`,
    },
    examples: [
      {
        id: 'expand-depth-and-root',
        title: '展开深度与根节点名',
        description: 'defaultExpandDepth 控制初始展开层级，rootName 显示最外层键名；悬停任意节点可复制 JSONPath。',
        render: () => (
          <div className="flex w-full max-w-lg flex-col gap-3">
            <JsonViewer
              rootName="payload"
              defaultExpandDepth={1}
              data={{
                requestId: 'req_01J9X4K2',
                status: 200,
                pagination: { page: 1, pageSize: 20, total: 148 },
                items: [
                  { id: 'ord_101', amount: 299, paid: true },
                  { id: 'ord_102', amount: 520, paid: false },
                ],
              }}
            />
          </div>
        ),
        code: `import { JsonViewer } from '@/components/ui/json-viewer'

export function Example() {
  return (
    <JsonViewer
      rootName="payload"
      defaultExpandDepth={1}
      data={{
        requestId: 'req_01J9X4K2',
        status: 200,
        pagination: { page: 1, pageSize: 20, total: 148 },
        items: [
          { id: 'ord_101', amount: 299, paid: true },
          { id: 'ord_102', amount: 520, paid: false },
        ],
      }}
    />
  )
}`,
      },
      {
        id: 'white-surface',
        title: '白色底面与全折叠',
        description: '放在页面背景或彩色卡片上用 surface="white"；defaultExpandDepth={0} 默认收起全部层级。',
        surface: 'canvas',
        render: () => (
          <JsonViewer
            className="max-w-lg"
            surface="white"
            rootName="config"
            defaultExpandDepth={0}
            data={{
              region: 'cn-shanghai',
              retries: 3,
              tls: true,
              fallback: null,
              endpoints: ['https://a.example.com', 'https://b.example.com'],
            }}
          />
        ),
        code: `import { JsonViewer } from '@/components/ui/json-viewer'

export function Example() {
  return (
    <JsonViewer
      surface="white"
      rootName="config"
      defaultExpandDepth={0}
      data={{
        region: 'cn-shanghai',
        retries: 3,
        tls: true,
        fallback: null,
        endpoints: ['https://a.example.com', 'https://b.example.com'],
      }}
    />
  )
}`,
      },
    ],
  },

}
