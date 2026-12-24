import {
  BellIcon,
  CalendarBlankIcon,
  CloudCheckIcon,
  CpuIcon,
  GearIcon,
  HouseIcon,
  ShieldCheckIcon,
  SparkleIcon,
  TerminalWindowIcon,
} from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex flex-wrap items-center gap-3">
        <ItemIcon hue="accent"><HouseIcon weight="duotone" /></ItemIcon>
        <ItemIcon hue="mint"><SparkleIcon weight="duotone" /></ItemIcon>
        <ItemIcon hue="peach"><BellIcon weight="duotone" /></ItemIcon>
        <ItemIcon hue="sky"><GearIcon weight="duotone" /></ItemIcon>
        <ItemIcon hue="rose" className="text-base font-semibold">林</ItemIcon>
      </div>
    ),
    code: `import { HouseIcon } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <ItemIcon hue="accent">
      <HouseIcon weight="duotone" />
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
            <ItemIcon hue="accent" size="sm"><CpuIcon weight="duotone" /></ItemIcon>
            <ItemIcon hue="accent" size="md"><CpuIcon weight="duotone" /></ItemIcon>
          </div>
          <div className="flex items-center gap-3">
            <ItemIcon hue="accent" className="rounded-icon"><TerminalWindowIcon weight="duotone" /></ItemIcon>
            <ItemIcon hue="accent"><TerminalWindowIcon weight="duotone" /></ItemIcon>
            <ItemIcon hue="accent" className="rounded-full"><TerminalWindowIcon weight="duotone" /></ItemIcon>
          </div>
        </div>
      ),
      code: `import { CpuIcon } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <ItemIcon hue="accent" size="sm" className="rounded-icon"><CpuIcon /></ItemIcon>
      <ItemIcon hue="accent" size="md"><CpuIcon /></ItemIcon>
      <ItemIcon hue="accent" size="md" className="rounded-full"><CpuIcon /></ItemIcon>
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
            { icon: <ShieldCheckIcon size={16} weight="duotone" />, hue: 'accent' as const, title: '防火墙规则', meta: '12 条 · 2 分钟前同步' },
            { icon: <CloudCheckIcon size={16} weight="duotone" />, hue: 'accent' as const, title: '异地备份', meta: '今天 03:00 完成' },
            { icon: <CalendarBlankIcon size={16} weight="duotone" />, hue: 'accent' as const, title: '证书续签', meta: '7 天后到期' },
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
      code: `import { ShieldCheckIcon } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <ItemIcon hue="accent" size="sm" className="rounded-icon">
        <ShieldCheckIcon weight="duotone" />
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
            <ItemIcon hue="neutral"><GearIcon weight="duotone" /></ItemIcon>
            <span className="text-sm font-medium">中性底托</span>
          </Tile>
          <Tile tone="accent" className="p-4 min-h-0 flex-row items-center gap-3">
            <ItemIcon hue="accent"><CloudCheckIcon weight="duotone" /></ItemIcon>
            <span className="text-sm font-medium">同色柔彩卡</span>
          </Tile>
          <Tile tone="ink" className="p-4 min-h-0 flex-row items-center gap-3">
            <ItemIcon hue="accent" onTone="ink"><SparkleIcon weight="duotone" /></ItemIcon>
            <span className="text-sm font-medium">深色卡</span>
          </Tile>
        </div>
      ),
      code: `import { CloudCheckIcon, GearIcon, SparkleIcon } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-3">
      <Tile tone="white" className="p-4 flex-row items-center gap-3">
        <ItemIcon hue="neutral"><GearIcon weight="duotone" /></ItemIcon>
        <span>中性底托</span>
      </Tile>
      <Tile tone="accent" className="p-4 flex-row items-center gap-3">
        <ItemIcon hue="accent"><CloudCheckIcon weight="duotone" /></ItemIcon>
        <span>同色柔彩卡</span>
      </Tile>
      <Tile tone="ink" className="p-4 flex-row items-center gap-3">
        <ItemIcon hue="accent" onTone="ink"><SparkleIcon weight="duotone" /></ItemIcon>
        <span>深色卡</span>
      </Tile>
    </div>
  )
}`,
    },
  ],
}

export default demo
