import * as React from 'react'
import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { useTheme } from '@/lib/theme'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ThemeHookDemo() {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()
  return (
    <div className="flex flex-col items-center gap-3">
      <StatusPill status="info">{`偏好 ${theme} · 当前 ${resolvedTheme}`}</StatusPill>
      <div className="flex items-center gap-2">
        <Button size="sm" onClick={toggleTheme}>
          切换明暗
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setTheme('system')}>
          跟随系统
        </Button>
      </div>
    </div>
  )
}

function ThemeToggleCallbackDemo() {
  const [lastPicked, setLastPicked] = React.useState<string | null>(null)
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center gap-4">
        <ThemeToggle size="sm" onThemeChange={(t) => setLastPicked(t)} />
        <ThemeToggle variant="segmented" size="sm" onThemeChange={(t) => setLastPicked(t)} />
      </div>
      {lastPicked && (
        <span className="text-xs text-glaze-n600">
          onThemeChange 触发：{lastPicked}
        </span>
      )}
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex flex-wrap items-center gap-5">
        <ThemeToggle />
        <ThemeToggle variant="segmented" />
      </div>
    ),
    code: `import { ThemeToggle } from '@/components/ui/theme-toggle'

export function Example() {
  return (
    <div className="flex items-center gap-5">
      <ThemeToggle />
      <ThemeToggle variant="segmented" />
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'segmented-labels',
      title: '分段样式',
      minHeight: 150,
      render: () => (
        <div className="flex flex-col items-center gap-4">
          <ThemeToggle variant="segmented" showLabels />
          <ThemeToggle variant="segmented" size="sm" showLabels />
        </div>
      ),
      code: `import { ThemeToggle } from '@/components/ui/theme-toggle'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ThemeToggle variant="segmented" showLabels />
      <ThemeToggle variant="segmented" size="sm" showLabels />
    </div>
  )
}`,
    },
    {
      id: 'use-theme',
      title: '自定义控件',
      description: 'useTheme() 读取和设置主题，与页面上其他开关保持同步。',
      minHeight: 170,
      render: () => <ThemeHookDemo />,
      code: `import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { useTheme } from '@/lib/theme'

export function Example() {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()
  return (
    <div className="flex flex-col items-center gap-3">
      <StatusPill status="info">{\`偏好 \${theme} · 当前 \${resolvedTheme}\`}</StatusPill>
      <div className="flex items-center gap-2">
        <Button size="sm" onClick={toggleTheme}>切换明暗</Button>
        <Button size="sm" variant="secondary" onClick={() => setTheme('system')}>
          跟随系统
        </Button>
      </div>
    </div>
  )
}`,
    },
    {
      id: 'scoped',
      title: '局部主题',
      description: '给容器加 .dark 或 .light 类名，固定这一块的主题。',
      minHeight: 220,
      render: () => (
        <div className="grid w-full max-w-xl grid-cols-2 gap-3">
          {(['light', 'dark'] as const).map((mode) => (
            <div
              key={mode}
              className={`${mode} flex flex-col gap-3 rounded-tile bg-glaze-canvas p-4 text-glaze-n900`}
            >
              <span className="text-xs font-medium text-glaze-n600">.{mode}</span>
              <div className="flex flex-col gap-2.5 rounded-inner bg-glaze-n0 p-3.5">
                <span className="text-sm font-semibold">本月账单</span>
                <div className="flex items-center gap-2">
                  <Button size="sm">支付</Button>
                  <Button size="sm" variant="soft">
                    查看
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ),
      code: `import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {(['light', 'dark'] as const).map((mode) => (
        <div key={mode} className={\`\${mode} rounded-tile bg-glaze-canvas p-4 text-glaze-n900\`}>
          <div className="rounded-inner bg-glaze-n0 p-3.5">
            <Button size="sm">支付</Button>
            <Button size="sm" variant="soft">查看</Button>
          </div>
        </div>
      ))}
    </div>
  )
}`,
    },
    {
      id: 'sizes-and-callback',
      title: '紧凑尺寸与切换回调',
      description: 'size="sm" 适配紧凑工具栏；onThemeChange 在用户主动切换主题时触发。',
      minHeight: 150,
      render: () => <ThemeToggleCallbackDemo />,
      code: `import * as React from 'react'
import { ThemeToggle } from '@/components/ui/theme-toggle'

export function Example() {
  const [lastPicked, setLastPicked] = React.useState<string | null>(null)
  return (
    <div className="flex items-center gap-4">
      <ThemeToggle size="sm" onThemeChange={setLastPicked} />
      <ThemeToggle variant="segmented" size="sm" onThemeChange={setLastPicked} />
      {lastPicked && <span className="text-xs text-glaze-n600">{lastPicked}</span>}
    </div>
  )
}`,
    },
  ],
}

export default demo
