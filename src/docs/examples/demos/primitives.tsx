import * as React from 'react'
import {
  ArrowUpRight,
  Bell,
  CalendarBlank,
  ChartBar,
  CloudCheck,
  Cpu,
  Gear,
  House,
  Lightning,
  ListBullets,
  ShieldCheck,
  Sparkle,
  SquaresFour,
  TerminalWindow,
} from '@phosphor-icons/react'
import {
  Bell as KubaiBell,
  Calendar as KubaiCalendar,
  ChartPie as KubaiChartPie,
  Clock as KubaiClock,
  Database as KubaiDatabase,
  Folder as KubaiFolder,
  Gamepad as KubaiGamepad,
  Rocket as KubaiRocket,
  Sparkles as KubaiSparkles,
  Wallet as KubaiWallet,
} from 'kubai-icons-react/duotone'
import { Button } from '@/components/ui/button'
import { CountBadge } from '@/components/ui/count-badge'
import { GlazeIcon } from '@/components/ui/glaze-icon'
import { Grid } from '@/components/ui/grid'
import { HueTag } from '@/components/ui/hue-tag'
import { IconTile } from '@/components/ui/icon-tile'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile, useTileTheme } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const ALL_HUES = [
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

function TileThemeReader() {
  const theme = useTileTheme()
  return (
    <div className="mt-2 flex items-center justify-between text-[12px]" style={{ color: theme.soft }}>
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
      <div className="flex items-center gap-2 rounded-full bg-glaze-n25 px-4 py-2">
        <Bell size={16} weight="bold" className="text-glaze-n900" />
        <span className="text-[13px] font-semibold">未读消息</span>
        <CountBadge count={display} hue="coral" />
      </div>
      <div className="flex items-center gap-1.5">
        <Button size="sm" variant="secondary" onClick={() => setCount((c) => Math.max(0, c - 1))}>
          -1
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setCount((c) => c + 1)}>
          +1
        </Button>
        <Button size="sm" variant="soft" hue="periwinkle" onClick={() => setCount(120)}>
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
      <div className="flex items-center justify-end text-[12px]">
        <span className={remaining < 20 ? 'font-bold text-glaze-coral-700' : 'font-medium text-glaze-n600'}>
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
      ariaLabel="时间范围"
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
        ariaLabel="视图切换"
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

export const PRIMITIVES_DEMOS: Record<string, ComponentDemoGroup> = {
  grid: {
    hero: {
      align: 'start',
      surface: 'canvas',
      render: () => (
        <Grid>
          <Tile size="s" tone="sky">
            <span className="text-[13px] font-bold">在线设备</span>
            <span className="font-glaze-display text-[32px] font-extrabold">24</span>
          </Tile>
          <Tile size="s" tone="mint">
            <span className="text-[13px] font-bold">可用率</span>
            <span className="font-glaze-display text-[32px] font-extrabold">99.9%</span>
          </Tile>
          <Tile size="w" tone="white">
            <span className="text-[13px] font-bold">本周订单</span>
            <span className="text-[13px] text-glaze-n700">1,284 笔，比上周多 12%</span>
          </Tile>
        </Grid>
      ),
      code: `import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Grid>
      <Tile size="s" tone="sky">在线设备</Tile>
      <Tile size="s" tone="mint">可用率</Tile>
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
            <Tile size="l" tone="sky-dark">
              <span className="text-[12px] font-semibold opacity-75">size=&quot;l&quot; · 2×2</span>
              <span className="mt-auto font-glaze-display text-[38px] font-extrabold">42.8k</span>
              <span className="text-[13px] opacity-80">当前在线连接</span>
            </Tile>
            <Tile size="t" tone="white">
              <span className="text-[12px] font-semibold text-glaze-n600">size=&quot;t&quot; · 1×2</span>
              <span className="mt-auto text-[13px] text-glaze-n700">待办 6 项</span>
            </Tile>
            <Tile size="s" tone="mint">
              <span className="text-[12px] font-semibold">size=&quot;s&quot; · 1×1</span>
              <span className="mt-auto font-glaze-display text-[28px] font-extrabold">14/14</span>
            </Tile>
            <Tile size="s" tone="peach">
              <span className="text-[12px] font-semibold">size=&quot;s&quot; · 1×1</span>
              <span className="mt-auto font-glaze-display text-[28px] font-extrabold">18ms</span>
            </Tile>
            <Tile size="f" tone="white" padding="compact">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold">size=&quot;f&quot; · 整行</span>
                <HueTag hue="periwinkle" size="sm">128 条记录</HueTag>
              </div>
            </Tile>
          </Grid>
        ),
        code: `import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Grid>
      <Tile size="l" tone="sky-dark">2×2</Tile>
      <Tile size="t" tone="white">1×2</Tile>
      <Tile size="s" tone="mint">1×1</Tile>
      <Tile size="s" tone="peach">1×1</Tile>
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
          <Grid forceCols={2}>
            <Tile tone="white" padding="compact" className="min-h-24">
              <span className="text-[12px] text-glaze-n600">已用</span>
              <span className="font-glaze-display text-[22px] font-extrabold">68%</span>
            </Tile>
            <Tile tone="lilac" padding="compact" className="min-h-24">
              <span className="text-[12px] opacity-75">剩余</span>
              <span className="font-glaze-display text-[22px] font-extrabold">32%</span>
            </Tile>
          </Grid>
        ),
        code: `import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Grid forceCols={2}>
      <Tile tone="white" padding="compact">已用 68%</Tile>
      <Tile tone="lilac" padding="compact">剩余 32%</Tile>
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
          {(['white', 'sky', 'mint', 'sky-dark'] as const).map((tone) => (
            <Tile key={tone} tone={tone} interactive className="min-h-32">
              <span className="text-[12px] font-semibold opacity-75">tone=&quot;{tone}&quot;</span>
              <span className="mt-auto font-glaze-display text-[20px] font-extrabold">卡片</span>
            </Tile>
          ))}
        </div>
      ),
      code: `import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="sky" size="s" interactive>
      <span>活跃节点</span>
      <strong className="font-glaze-display text-[44px] font-extrabold">14</strong>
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
          <div className="grid w-full grid-cols-3 gap-3">
            {ALL_HUES.map((hue) => (
              <Tile key={hue} tone={hue} padding="compact" className="min-h-24">
                <span className="font-glaze-mono text-[11px] font-bold opacity-75">{hue}</span>
              </Tile>
            ))}
          </div>
        ),
        code: `import { Tile } from '@/components/ui/tile'

const HUES = ['sky', 'mint', 'peach', 'lilac', 'rose', 'lemon', 'aqua', 'periwinkle', 'coral'] as const

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-3">
      {HUES.map((hue) => (
        <Tile key={hue} tone={hue} padding="compact">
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
              <Tile key={tone} tone={tone} padding="compact" className="min-h-28">
                <span className="font-glaze-mono text-[11px] opacity-75">{tone}</span>
                <span className="mt-auto font-glaze-display text-[22px] font-extrabold">深色卡</span>
              </Tile>
            ))}
          </div>
        ),
        code: `import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Tile tone="sky-dark" padding="compact">sky-dark</Tile>
      <Tile tone="lilac-dark" padding="compact">lilac-dark</Tile>
      <Tile tone="aqua-dark" padding="compact">aqua-dark</Tile>
      <Tile tone="ink" padding="compact">ink</Tile>
    </div>
  )
}`,
      },
      {
        id: 'interactive-and-context',
        title: '链接与配色',
        description: '传 href 后点击卡片会在新标签页打开；子组件用 useTileTheme() 读取卡片配色。',
        align: 'start',
        surface: 'canvas',
        render: () => (
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            <Tile
              tone="white"
              interactive
              href="#example-interactive-and-context"
              padding="default"
              className="min-h-32"
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold">链接卡片</span>
                <ArrowUpRight size={16} weight="bold" />
              </div>
              <TileThemeReader />
            </Tile>
            <Tile tone="periwinkle" padding="compact" className="min-h-32">
              <span className="text-[13px] font-bold">padding=&quot;compact&quot;</span>
              <TileThemeReader />
            </Tile>
            <Tile tone="aqua-dark" padding="compact" className="min-h-32">
              <span className="text-[13px] font-bold">深色卡片</span>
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
    <Tile tone="aqua-dark" interactive href="#details">
      <span className="font-bold">深色卡片</span>
      <ThemeBadge />
    </Tile>
  )
}`,
      },
    ],
  },

  'status-pill': {
    hero: {
      render: () => (
        <div className="flex flex-wrap items-center gap-2.5">
          <StatusPill status="normal" label="运行正常" />
          <StatusPill status="warning" label="容量偏高" />
          <StatusPill status="error" label="节点离线" />
          <StatusPill status="info" label="构建部署中" />
          <StatusPill status="disabled" label="已停用" />
        </div>
      ),
      code: `import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusPill status="normal" label="运行正常" />
      <StatusPill status="warning" label="容量偏高" />
      <StatusPill status="error" label="节点离线" />
      <StatusPill status="info" label="构建部署中" />
      <StatusPill status="disabled" label="已停用" />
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
              <StatusPill size="sm" status="normal" label="在线" />
              <StatusPill size="sm" status="warning" label="排队中" />
              <StatusPill size="sm" status="error" label="失败" />
              <StatusPill size="sm" status="info" label="同步中" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill size="md" status="normal" label="在线" />
              <StatusPill size="md" status="warning" label="排队中" />
              <StatusPill size="md" status="error" label="失败" />
              <StatusPill size="md" status="info" label="同步中" />
            </div>
          </div>
        ),
        code: `import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <StatusPill size="sm" status="normal" label="在线" />
      <StatusPill size="md" status="normal" label="在线" />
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
            <StatusPill status="normal" showDot={false} label="SLA 99.99%" />
            <StatusPill status="info" showDot={false} label="v2.4.0-rc1" />
            <StatusPill status="warning" showDot={false} label="仅剩 3 天" />
            <StatusPill status="normal" />
            <StatusPill status="error" />
          </div>
        ),
        code: `import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <StatusPill status="normal" showDot={false} label="SLA 99.99%" />
      <StatusPill status="info" showDot={false} label="v2.4.0-rc1" />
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
      <HueTag hue="periwinkle">新功能</HueTag>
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
              <HueTag hue="sky" tone="solid">新功能</HueTag>
              <HueTag hue="periwinkle" tone="solid">推荐</HueTag>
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
      <HueTag hue="periwinkle" tone="solid">推荐</HueTag>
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
            <HueTag hue="lilac" size="xs">XS</HueTag>
            <HueTag hue="lilac" size="sm">SM</HueTag>
            <HueTag hue="lilac" size="md">MD</HueTag>
          </div>
        ),
        code: `import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <div className="flex items-center gap-2">
      <HueTag hue="lilac" size="xs">XS</HueTag>
      <HueTag hue="lilac" size="sm">SM</HueTag>
      <HueTag hue="lilac" size="md">MD</HueTag>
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
              <StatusDot status={s} animated size="lg" />
              <span className="text-[13px] font-medium text-glaze-n700">{s}</span>
            </div>
          ))}
        </div>
      ),
      code: `import { StatusDot } from '@/components/ui/status-dot'

export function Example() {
  return <StatusDot status="normal" animated size="lg" />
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
              <span className="text-[13px] font-semibold">static</span>
            </div>
            <div className="flex items-center gap-2.5">
              <StatusDot status="normal" mode="ripple" size="lg" />
              <span className="text-[13px] font-semibold">ripple</span>
            </div>
            <div className="flex items-center gap-2.5">
              <StatusDot status="error" mode="blink" size="lg" />
              <span className="text-[13px] font-semibold">blink</span>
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
        description: 'size 也接受像素值；color 覆盖状态色。',
        minHeight: 150,
        render: () => (
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <StatusDot status="info" size="sm" />
              <span className="text-[12px] text-glaze-n600">sm</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusDot status="info" size="md" />
              <span className="text-[12px] text-glaze-n600">md</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusDot status="info" size="lg" />
              <span className="text-[12px] text-glaze-n600">lg</span>
            </div>
            <div className="flex items-center gap-2">
              <StatusDot color="var(--glaze-periwinkle-500)" mode="ripple" size={14} />
              <span className="text-[12px] text-glaze-n600">14px 自定义色</span>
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
      <StatusDot color="var(--glaze-periwinkle-500)" mode="ripple" size={14} />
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
          <CountBadge count={18} hue="periwinkle" />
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
              { label: '待审批工单', count: 16, hue: 'periwinkle' as const },
              { label: '已归档快照', count: '99+', hue: 'neutral' as const },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-[14px] bg-glaze-n25 px-4 py-2.5 text-[13px] font-semibold"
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
    <div className="flex items-center justify-between rounded-[14px] bg-glaze-n25 px-4 py-2.5">
      <span className="text-[13px] font-semibold">待审批工单</span>
      <CountBadge count={16} hue="periwinkle" />
    </div>
  )
}`,
      },
    ],
  },

  'icon-tile': {
    hero: {
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <IconTile hue="sky" size="md"><House size={20} weight="duotone" /></IconTile>
          <IconTile hue="mint" size="md"><Sparkle size={20} weight="duotone" /></IconTile>
          <IconTile hue="peach" size="md"><Bell size={20} weight="duotone" /></IconTile>
          <IconTile hue="periwinkle" size="lg"><Gear size={24} weight="duotone" /></IconTile>
          <IconTile hue="coral-solid" size="lg"><Lightning size={24} weight="fill" /></IconTile>
        </div>
      ),
      code: `import { House } from '@phosphor-icons/react'
import { IconTile } from '@/components/ui/icon-tile'

export function Example() {
  return <IconTile hue="sky" size="md"><House size={20} weight="duotone" /></IconTile>
}`,
    },
    examples: [
      {
        id: 'sizes-and-radius',
        title: '尺寸与圆角',
        description: 'size 取 sm / md / lg / xl，radius 取 icon / app / full。',
        minHeight: 170,
        render: () => (
          <div className="flex flex-col items-center gap-5">
            <div className="flex items-end gap-3">
              <IconTile hue="sky" size="sm"><Cpu size={15} weight="duotone" /></IconTile>
              <IconTile hue="sky" size="md"><Cpu size={20} weight="duotone" /></IconTile>
              <IconTile hue="sky" size="lg"><Cpu size={24} weight="duotone" /></IconTile>
              <IconTile hue="sky" size="xl"><Cpu size={28} weight="duotone" /></IconTile>
            </div>
            <div className="flex items-center gap-3">
              <IconTile hue="periwinkle" radius="icon"><TerminalWindow size={20} weight="duotone" /></IconTile>
              <IconTile hue="periwinkle" radius="app"><TerminalWindow size={20} weight="duotone" /></IconTile>
              <IconTile hue="periwinkle" radius="full"><TerminalWindow size={20} weight="duotone" /></IconTile>
            </div>
          </div>
        ),
        code: `import { Cpu } from '@phosphor-icons/react'
import { IconTile } from '@/components/ui/icon-tile'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <IconTile hue="sky" size="sm" radius="icon"><Cpu size={15} /></IconTile>
      <IconTile hue="sky" size="md" radius="app"><Cpu size={20} /></IconTile>
      <IconTile hue="sky" size="lg" radius="full"><Cpu size={24} /></IconTile>
    </div>
  )
}`,
      },
      {
        id: 'badges-and-dark',
        title: '角标与深色',
        surface: 'dark',
        minHeight: 160,
        render: () => (
          <div className="flex flex-wrap items-center gap-4">
            <IconTile hue="dark-glass" size="lg" badge={3} badgeRingColor="var(--glaze-sky-900)">
              <Bell size={22} weight="duotone" />
            </IconTile>
            <IconTile hue="dark" size="lg" badge={12} badgeRingColor="var(--glaze-sky-900)">
              <ShieldCheck size={22} weight="duotone" />
            </IconTile>
            <IconTile hue="coral-solid" size="lg" radius="full">
              <CloudCheck size={22} weight="fill" />
            </IconTile>
            <IconTile hue="neutral" size="lg">
              <CalendarBlank size={22} weight="duotone" />
            </IconTile>
          </div>
        ),
        code: `import { Bell, ShieldCheck } from '@phosphor-icons/react'
import { IconTile } from '@/components/ui/icon-tile'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <IconTile hue="dark-glass" size="lg" badge={3} badgeRingColor="var(--glaze-sky-900)">
        <Bell size={22} />
      </IconTile>
      <IconTile hue="dark" size="lg" badge={12} badgeRingColor="var(--glaze-sky-900)">
        <ShieldCheck size={22} />
      </IconTile>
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
      <span className="text-right text-[12px] text-glaze-n600">{text.length} / 140</span>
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
    ],
  },

  'glaze-icon': {
    hero: {
      minHeight: 190,
      render: () => (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <GlazeIcon icon={KubaiWallet} hue="peach" size="lg" />
          <GlazeIcon icon={KubaiClock} hue="sky" size="lg" />
          <GlazeIcon icon={KubaiChartPie} hue="aqua" size="lg" />
          <GlazeIcon icon={KubaiCalendar} hue="rose" size="lg" />
          <GlazeIcon icon={KubaiDatabase} hue="coral" size="lg" />
          <GlazeIcon icon={KubaiGamepad} hue="periwinkle" size="lg" />
          <GlazeIcon icon={KubaiBell} hue="lemon" size="lg" />
          <GlazeIcon icon={KubaiFolder} hue="mint" size="lg" />
          <GlazeIcon icon={KubaiSparkles} hue="lilac" size="lg" />
        </div>
      ),
      code: `import { Wallet, Clock, ChartPie, Calendar, Database, Gamepad } from 'kubai-icons-react/duotone'
import { GlazeIcon } from '@/components/ui/glaze-icon'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <GlazeIcon icon={Wallet} hue="peach" size="lg" />
      <GlazeIcon icon={Clock} hue="sky" size="lg" />
      <GlazeIcon icon={ChartPie} hue="aqua" size="lg" />
      <GlazeIcon icon={Calendar} hue="rose" size="lg" />
      <GlazeIcon icon={Database} hue="coral" size="lg" />
      <GlazeIcon icon={Gamepad} hue="periwinkle" size="lg" />
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'surfaces-and-sizes',
        title: '背景样式',
        minHeight: 170,
        render: () => (
          <div className="flex flex-wrap items-center justify-center gap-5">
            <div className="flex flex-col items-center gap-1.5">
              <GlazeIcon icon={KubaiRocket} hue="coral" surface="soft" size="lg" />
              <span className="text-[11px] text-glaze-n600">soft</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <GlazeIcon icon={KubaiRocket} hue="coral" surface="tinted" size="lg" />
              <span className="text-[11px] text-glaze-n600">tinted</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <GlazeIcon icon={KubaiRocket} hue="coral" surface="circle" size="lg" />
              <span className="text-[11px] text-glaze-n600">circle</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <GlazeIcon icon={KubaiRocket} hue="coral" surface="none" size="lg" />
              <span className="text-[11px] text-glaze-n600">none</span>
            </div>
          </div>
        ),
        code: `import { Rocket } from 'kubai-icons-react/duotone'
import { GlazeIcon } from '@/components/ui/glaze-icon'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <GlazeIcon icon={Rocket} hue="coral" surface="soft" size="lg" />
      <GlazeIcon icon={Rocket} hue="coral" surface="tinted" size="lg" />
      <GlazeIcon icon={Rocket} hue="coral" surface="circle" size="lg" />
      <GlazeIcon icon={Rocket} hue="coral" surface="none" size="lg" />
    </div>
  )
}`,
      },
      {
        id: 'dark-tile-adaptation',
        title: '深色卡片内',
        description: '放进深色 Tile 后自动换成高对比配色，不用传参。',
        minHeight: 180,
        render: () => (
          <div className="grid w-full max-w-xl grid-cols-1 gap-3 sm:grid-cols-2">
            <Tile tone="ink" padding="compact" className="min-h-0 flex-row items-center gap-3">
              <GlazeIcon icon={KubaiSparkles} hue="periwinkle" surface="soft" size="md" />
              <div>
                <div className="text-[14px] font-bold">智能摘要</div>
                <div className="text-[12px] opacity-70">3 条新建议</div>
              </div>
            </Tile>
            <Tile tone="sky-dark" padding="compact" className="min-h-0 flex-row items-center gap-3">
              <GlazeIcon icon={KubaiClock} hue="sky" surface="none" size="lg" />
              <div>
                <div className="text-[14px] font-bold">专注时长</div>
                <div className="text-[12px] opacity-70">今天 2 小时 40 分</div>
              </div>
            </Tile>
          </div>
        ),
        code: `import { Clock, Sparkles } from 'kubai-icons-react/duotone'
import { GlazeIcon } from '@/components/ui/glaze-icon'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Tile tone="ink" padding="compact">
        <GlazeIcon icon={Sparkles} hue="periwinkle" surface="soft" />
      </Tile>
      <Tile tone="sky-dark" padding="compact">
        <GlazeIcon icon={Clock} hue="sky" surface="none" size="lg" />
      </Tile>
    </div>
  )
}`,
      },
    ],
  },
}
