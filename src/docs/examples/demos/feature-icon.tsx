import * as React from 'react'
import { CloudCheckIcon } from '@phosphor-icons/react'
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
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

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

const demo: ComponentDemoGroup = {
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
          <FeatureIcon surface="tinted" size="xl"><CloudCheckIcon weight="duotone" /></FeatureIcon>
          <FeatureIcon surface="tinted" size="xl"><CloudUpload strokeWidth={1.75} /></FeatureIcon>
          <FeatureIcon hue="mint" surface="tinted" size="xl"><RiWechatFill /></FeatureIcon>
          <FeatureIcon hue="rose" surface="tinted" size="xl">林</FeatureIcon>
        </div>
      ),
      code: `import { CloudCheckIcon } from '@phosphor-icons/react'
import { RiWechatFill } from '@remixicon/react'
import { CloudUpload } from 'lucide-react'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <FeatureIcon surface="tinted" size="xl"><CloudCheckIcon weight="duotone" /></FeatureIcon>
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
}

export default demo
