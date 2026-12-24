import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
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
}

export default demo
