import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { Tile, useTileTheme } from '@/components/ui/tile'
import { ALL_HUES } from './shared-primitives'
import type { ComponentDemoGroup } from '@/docs/examples/types'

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

const demo: ComponentDemoGroup = {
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
              <ArrowUpRightIcon size={16} weight="bold" />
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
      code: `import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { Tile, useTileTheme } from '@/components/ui/tile'

function ThemeBadge() {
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

export function Example() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <Tile tone="white" interactive render={<a href="#details" />} className="min-h-32">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold">链接卡片</span>
          <ArrowUpRightIcon size={16} weight="bold" />
        </div>
        <ThemeBadge />
      </Tile>
      <Tile tone="accent" className="min-h-32 p-5">
        <span className="text-sm font-semibold">className=&quot;p-5&quot;</span>
        <ThemeBadge />
      </Tile>
      <Tile tone="ink" className="min-h-32 p-5">
        <span className="text-sm font-semibold">深色卡片</span>
        <ThemeBadge />
      </Tile>
    </div>
  )
}`,
    },
  ],
}

export default demo
