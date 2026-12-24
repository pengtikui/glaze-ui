import * as React from 'react'
import { LockIcon } from '@phosphor-icons/react'
import { Switch, SwitchThumb } from '@/components/ui/switch'
import { ALL_HUES } from './shared-inputs'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function SwitchHeroDemo() {
  const [a, setA] = React.useState(true)
  const [b, setB] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-6">
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
        <Switch checked={a} onCheckedChange={setA} hue="mint" />
        <span>广告拦截</span>
      </label>
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
        <Switch checked={b} onCheckedChange={setB} hue="accent" />
        <span>专注模式</span>
      </label>
      <label className="flex items-center gap-2.5 text-sm text-glaze-n600">
        <Switch checked disabled />
        <span>系统锁定</span>
      </label>
    </div>
  )
}

function SwitchSettingsListDemo() {
  const [state, setState] = React.useState({
    autoBackup: true,
    edgeCache: true,
    maintenance: false,
  })
  return (
    <div className="flex w-full max-w-md flex-col gap-2.5">
      {[
        { key: 'autoBackup' as const, title: '每日快照备份', desc: '凌晨 03:00 自动上传对象存储', hue: 'accent' as const },
        { key: 'edgeCache' as const, title: '边缘智能缓存', desc: '静态资源自动分发至全球 CDN', hue: 'accent' as const },
        { key: 'maintenance' as const, title: '维护模式', desc: '开启后仅允许白名单 IP 访问', hue: 'coral' as const },
      ].map((item) => (
        <label
          key={item.key}
          className="flex cursor-pointer items-center justify-between gap-4 rounded-inner bg-glaze-n25 px-4 py-3"
        >
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-glaze-n900">{item.title}</span>
            <span className="text-xs text-glaze-n600">{item.desc}</span>
          </div>
          <Switch
            hue={item.hue}
            checked={state[item.key]}
            onCheckedChange={(checked) => setState((prev) => ({ ...prev, [item.key]: checked }))}
          />
        </label>
      ))}
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <SwitchHeroDemo />,
    code: `import * as React from 'react'
import { Switch } from '@/components/ui/switch'

export function Example() {
  const [enabled, setEnabled] = React.useState(true)
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
      <Switch checked={enabled} onCheckedChange={setEnabled} hue="mint" />
      <span>广告拦截</span>
    </label>
  )
}`,
  },
  examples: [
    {
      id: 'hues-and-sizes',
      title: '尺寸与颜色',
      minHeight: 160,
      render: () => (
        <div className="flex flex-col items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-3.5">
            {ALL_HUES.map((hue) => (
              <Switch key={hue} defaultChecked hue={hue} aria-label={hue} />
            ))}
            <Switch defaultChecked hue="ink" aria-label="ink" />
          </div>
          <div className="flex items-center gap-5 text-xs text-glaze-n600">
            <label className="flex cursor-pointer items-center gap-2">
              <Switch defaultChecked size="sm" hue="accent" />
              <span>sm</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <Switch defaultChecked size="md" hue="accent" />
              <span>md</span>
            </label>
          </div>
        </div>
      ),
      code: `import { Switch } from '@/components/ui/switch'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <Switch defaultChecked size="sm" hue="accent" />
      <Switch defaultChecked size="md" hue="mint" />
      <Switch defaultChecked size="md" hue="ink" />
    </div>
  )
}`,
    },
    {
      id: 'custom-thumb-and-disabled',
      title: '自定义滑块与禁用态',
      description: '传入 SwitchThumb 定制滑块内图标；支持开启/关闭两种禁用状态。',
      minHeight: 140,
      render: () => (
        <div className="flex flex-wrap items-center gap-5">
          <Switch defaultChecked hue="accent" aria-label="静音切换">
            <SwitchThumb className="flex items-center justify-center text-glaze-accent-700">
              <LockIcon size={11} weight="bold" />
            </SwitchThumb>
          </Switch>
          <Switch disabled aria-label="禁用关" />
          <Switch disabled defaultChecked hue="mint" aria-label="禁用开" />
        </div>
      ),
      code: `import { LockIcon } from '@phosphor-icons/react'
import { Switch, SwitchThumb } from '@/components/ui/switch'

export function Example() {
  return (
    <div className="flex items-center gap-5">
      <Switch defaultChecked hue="accent" aria-label="锁定">
        <SwitchThumb className="flex items-center justify-center text-glaze-accent-700">
          <LockIcon size={11} weight="bold" />
        </SwitchThumb>
      </Switch>
      <Switch disabled />
      <Switch disabled defaultChecked hue="mint" />
    </div>
  )
}`,
    },
    {
      id: 'settings-list',
      title: '设置列表',
      description: '用 label 包住整行，点哪里都能切换。',
      render: () => <SwitchSettingsListDemo />,
      code: `import * as React from 'react'
import { Switch } from '@/components/ui/switch'

export function Example() {
  const [backup, setBackup] = React.useState(true)
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-inner bg-glaze-n25 px-4 py-3">
      <div>
        <div className="text-sm font-semibold">每日快照备份</div>
        <div className="text-xs text-glaze-n600">凌晨 03:00 自动归档</div>
      </div>
      <Switch checked={backup} onCheckedChange={setBackup} hue="mint" />
    </label>
  )
}`,
    },
  ],
}

export default demo
