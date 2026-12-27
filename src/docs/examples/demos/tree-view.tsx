import * as React from 'react'
import { FolderSimpleIcon, PulseIcon, ShieldCheckIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import {
  TreeView,
  TreeViewCheckbox,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function TreeViewCheckboxesDemo() {
  const [checked, setChecked] = React.useState<Record<string, boolean>>({
    'perm/read': true,
    'perm/write': true,
    'perm/deploy': false,
  })
  const toggle = (key: string) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }))
  const count = Object.values(checked).filter(Boolean).length

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <TreeView defaultExpanded={['perm']}>
        <TreeViewItem value="perm" branch>
          <TreeViewItemTrigger>项目权限</TreeViewItemTrigger>
          <TreeViewItemContent>
            {[
              { id: 'perm/read', label: '只读查看' },
              { id: 'perm/write', label: '修改配置' },
              { id: 'perm/deploy', label: '发布到生产' },
            ].map((item) => (
              <TreeViewItem key={item.id} value={item.id}>
                <div className="flex items-center gap-2 ps-4">
                  <TreeViewCheckbox aria-label={item.label}
                    checked={Boolean(checked[item.id])}
                    onCheckedChange={() => toggle(item.id)}
                  />
                  <TreeViewItemTrigger hideIcon>{item.label}</TreeViewItemTrigger>
                </div>
              </TreeViewItem>
            ))}
          </TreeViewItemContent>
        </TreeViewItem>
      </TreeView>
      <span className="text-xs text-glaze-n600">已勾选 {count} 项权限</span>
    </div>
  )
}

function TreeViewControlledDemo() {
  const [selectedId, setSelectedId] = React.useState('svc/gateway')
  const [expandedIds, setExpandedIds] = React.useState<string[]>(['svc', 'svc/edge'])

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setExpandedIds(['svc', 'svc/edge'])}>
          全部展开
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setExpandedIds([])}>
          全部收起
        </Button>
      </div>
      <TreeView
        value={selectedId}
        onValueChange={setSelectedId}
        expanded={expandedIds}
        onExpandedChange={setExpandedIds}
      >
        <TreeViewItem value="svc" branch>
          <TreeViewItemTrigger icon={<FolderSimpleIcon size={15} weight="duotone" className="text-glaze-n600" />}>
            集群服务
          </TreeViewItemTrigger>
          <TreeViewItemContent>
            <TreeViewItem value="svc/edge" branch>
              <TreeViewItemTrigger icon={<PulseIcon size={15} weight="duotone" className="text-glaze-accent-700" />}>
                边缘接入层
              </TreeViewItemTrigger>
              <TreeViewItemContent>
                <TreeViewItem value="svc/gateway">
                  <TreeViewItemTrigger icon={<ShieldCheckIcon size={15} weight="duotone" className="text-glaze-mint-700" />}>
                    <span>api-gateway</span>
                    <HueTag hue="mint" size="xs" className="ms-auto">健康</HueTag>
                  </TreeViewItemTrigger>
                </TreeViewItem>
              </TreeViewItemContent>
            </TreeViewItem>
          </TreeViewItemContent>
        </TreeViewItem>
      </TreeView>
      <span className="font-glaze-mono text-xs text-glaze-n600">选中节点：{selectedId}</span>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <TreeView
        defaultValue="src/button.tsx"
        defaultExpanded={['src', 'src/ui']}
        className="max-w-xs"
      >
        <TreeViewItem value="src" branch>
          <TreeViewItemTrigger>src</TreeViewItemTrigger>
          <TreeViewItemContent>
            <TreeViewItem value="src/ui" branch>
              <TreeViewItemTrigger>ui</TreeViewItemTrigger>
              <TreeViewItemContent>
                <TreeViewItem value="src/button.tsx">
                  <TreeViewItemTrigger>button.tsx</TreeViewItemTrigger>
                </TreeViewItem>
                <TreeViewItem value="src/tree-view.tsx">
                  <TreeViewItemTrigger>tree-view.tsx</TreeViewItemTrigger>
                </TreeViewItem>
              </TreeViewItemContent>
            </TreeViewItem>
            <TreeViewItem value="src/index.ts">
              <TreeViewItemTrigger>index.ts</TreeViewItemTrigger>
            </TreeViewItem>
          </TreeViewItemContent>
        </TreeViewItem>
      </TreeView>
    ),
    code: `import {
  TreeView,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'

export function Example() {
  return (
    <TreeView defaultValue="src/button.tsx" defaultExpanded={['src']}>
      <TreeViewItem value="src" branch>
        <TreeViewItemTrigger>src</TreeViewItemTrigger>
        <TreeViewItemContent>
          <TreeViewItem value="src/button.tsx">
            <TreeViewItemTrigger>button.tsx</TreeViewItemTrigger>
          </TreeViewItem>
        </TreeViewItemContent>
      </TreeViewItem>
    </TreeView>
  )
}`,
  },
  examples: [
    {
      id: 'with-checkboxes',
      title: '复选框多选',
      description: 'TreeViewCheckbox 与 TreeViewItemTrigger 并列，勾选时不会切换节点。',
      render: () => <TreeViewCheckboxesDemo />,
      code: `import * as React from 'react'
import {
  TreeView,
  TreeViewCheckbox,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'

export function Example() {
  const [checked, setChecked] = React.useState<Record<string, boolean>>({
    'perm/read': true,
    'perm/write': true,
  })
  return (
    <TreeView defaultExpanded={['perm']}>
      <TreeViewItem value="perm" branch>
        <TreeViewItemTrigger>项目权限</TreeViewItemTrigger>
        <TreeViewItemContent>
          <TreeViewItem value="perm/read">
            <div className="flex items-center gap-2 ps-4">
              <TreeViewCheckbox aria-label="只读查看"
                checked={Boolean(checked['perm/read'])}
                onCheckedChange={(v) => setChecked((p) => ({ ...p, 'perm/read': Boolean(v) }))}
              />
              <TreeViewItemTrigger hideIcon>只读查看</TreeViewItemTrigger>
            </div>
          </TreeViewItem>
          <TreeViewItem value="perm/write">
            <div className="flex items-center gap-2 ps-4">
              <TreeViewCheckbox aria-label="修改配置"
                checked={Boolean(checked['perm/write'])}
                onCheckedChange={(v) => setChecked((p) => ({ ...p, 'perm/write': Boolean(v) }))}
              />
              <TreeViewItemTrigger hideIcon>修改配置</TreeViewItemTrigger>
            </div>
          </TreeViewItem>
        </TreeViewItemContent>
      </TreeViewItem>
    </TreeView>
  )
}`,
    },
    {
      id: 'controlled-and-custom-icons',
      title: '受控展开与自定义图标',
      description: '通过 value / expanded 受控管理选中与展开状态；icon 替换默认目录/文件图标。',
      render: () => <TreeViewControlledDemo />,
      code: `import * as React from 'react'
import { FolderSimpleIcon, PulseIcon, ShieldCheckIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import {
  TreeView,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'

export function Example() {
  const [selectedId, setSelectedId] = React.useState('svc/gateway')
  const [expandedIds, setExpandedIds] = React.useState(['svc', 'svc/edge'])

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onClick={() => setExpandedIds(['svc', 'svc/edge'])}>全部展开</Button>
        <Button size="sm" variant="ghost" onClick={() => setExpandedIds([])}>全部收起</Button>
      </div>
      <TreeView
        value={selectedId}
        onValueChange={setSelectedId}
        expanded={expandedIds}
        onExpandedChange={setExpandedIds}
      >
        <TreeViewItem value="svc" branch>
          <TreeViewItemTrigger icon={<FolderSimpleIcon size={15} />}>集群服务</TreeViewItemTrigger>
          <TreeViewItemContent>
            <TreeViewItem value="svc/edge" branch>
              <TreeViewItemTrigger icon={<PulseIcon size={15} />}>边缘接入层</TreeViewItemTrigger>
              <TreeViewItemContent>
                <TreeViewItem value="svc/gateway">
                  <TreeViewItemTrigger icon={<ShieldCheckIcon size={15} />}>
                    <span>api-gateway</span>
                    <HueTag hue="mint" size="xs" className="ms-auto">健康</HueTag>
                  </TreeViewItemTrigger>
                </TreeViewItem>
              </TreeViewItemContent>
            </TreeViewItem>
          </TreeViewItemContent>
        </TreeViewItem>
      </TreeView>
    </div>
  )
}`,
    },
  ],
}

export default demo
