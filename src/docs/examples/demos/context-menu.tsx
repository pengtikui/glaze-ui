import * as React from 'react'
import { CopyIcon, EyeIcon, GearIcon, ShareNetworkIcon, TrashIcon } from '@phosphor-icons/react'
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import { HueTag } from '@/components/ui/hue-tag'
import { MenuEmpty, MenuFilterProvider, MenuInput, MenuList } from '@/components/ui/menu'
import { useToast } from '@/components/ui/toast'
import { FOLDERS } from './shared-selection'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ContextMenuHeroDemo() {
  const toast = useToast()
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="flex h-32 w-full max-w-sm cursor-context-menu items-center justify-center rounded-inner border border-dashed border-glaze-n300 bg-glaze-n25 text-sm font-medium text-glaze-n700 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        右键点击这里
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem onClick={() => toast({ title: '已复制链接', status: 'info' })}>
          <CopyIcon size={15} />
          复制链接
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem onClick={() => toast({ title: '已生成分享链接', status: 'normal' })}>
          <ShareNetworkIcon size={15} />
          分享
          <ContextMenuShortcut>⌘S</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger" onClick={() => toast({ title: '已移入回收站', status: 'warning' })}>
          <TrashIcon size={15} />
          删除
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

function ContextMenuCheckedDemo() {
  const [showGrid, setShowGrid] = React.useState(true)
  const [showLabels, setShowLabels] = React.useState(false)
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="flex h-36 w-full max-w-md cursor-context-menu flex-col items-center justify-center gap-2 rounded-inner border border-dashed border-glaze-n300 bg-glaze-n25 p-4 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        <span className="text-sm font-medium text-glaze-n900">右键点击这里</span>
        <div className="flex gap-2">
          <HueTag tone={showGrid ? 'soft' : 'neutral'} size="xs">
            参考网格：{showGrid ? '开' : '关'}
          </HueTag>
          <HueTag tone={showLabels ? 'soft' : 'neutral'} size="xs">
            延迟标签：{showLabels ? '开' : '关'}
          </HueTag>
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
          显示参考网格
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem checked={showLabels} onCheckedChange={setShowLabels}>
          显示延迟标签
        </ContextMenuCheckboxItem>
        <ContextMenuSeparator />
        <ContextMenuItem
          onClick={() => {
            setShowGrid(true)
            setShowLabels(false)
          }}
        >
          <GearIcon size={15} />
          恢复默认视图
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

function ContextMenuRichDemo() {
  const [sortBy, setSortBy] = React.useState('updated')
  const toast = useToast()
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="flex h-36 w-full max-w-md cursor-context-menu flex-col items-center justify-center gap-2 rounded-inner border border-dashed border-glaze-n300 bg-glaze-n25 p-4 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        <span className="text-sm font-medium text-glaze-n900">右键体验单选与多级子菜单</span>
        <HueTag size="xs">排序：{sortBy}</HueTag>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>排序方式</ContextMenuLabel>
          <ContextMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
            <ContextMenuRadioItem value="updated">按更新时间</ContextMenuRadioItem>
            <ContextMenuRadioItem value="name">按名称</ContextMenuRadioItem>
            <ContextMenuRadioItem value="size">按大小</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <MenuFilterProvider autoHighlight>
          <ContextMenuSub>
            <ContextMenuSubTrigger>移动到文件夹</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <MenuInput aria-label="搜索文件夹" placeholder="搜索文件夹" />
              <MenuEmpty>没有这个文件夹</MenuEmpty>
              <MenuList>
                {FOLDERS.map((folder) => (
                  <ContextMenuItem key={folder} onClick={() => toast({ title: `已移至「${folder}」`, status: 'normal' })}>
                    {folder}
                  </ContextMenuItem>
                ))}
              </MenuList>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </MenuFilterProvider>
        <ContextMenuItem disabled>恢复历史版本</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <ContextMenuHeroDemo />,
    code: `import { CopyIcon, ShareNetworkIcon, TrashIcon } from '@phosphor-icons/react'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="rounded-inner bg-glaze-n25 p-8 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        右键点击这里
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <CopyIcon size={15} />
          复制链接
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          <ShareNetworkIcon size={15} />
          分享
          <ContextMenuShortcut>⌘S</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">
          <TrashIcon size={15} />
          删除
        </ContextMenuItem>
      </ContextMenuContent>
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
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'

export function Example() {
  const [showGrid, setShowGrid] = React.useState(true)
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="rounded-inner bg-glaze-n25 p-8 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        右键点击这里
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>
          显示参考网格
        </ContextMenuCheckboxItem>
      </ContextMenuContent>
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
            <ContextMenu key={node.id}>
              <ContextMenuTrigger
                tabIndex={0}
                className="flex cursor-context-menu flex-col gap-1 rounded-tile bg-glaze-n0 p-4 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
              >
                <span className="text-sm font-semibold text-glaze-n900">{node.name}</span>
                <span className="text-xs text-glaze-n600">延迟 {node.latency}</span>
              </ContextMenuTrigger>
              <ContextMenuContent>
                <ContextMenuItem>
                  <EyeIcon size={15} />
                  查看 {node.id} 日志
                </ContextMenuItem>
                <ContextMenuItem>
                  <CopyIcon size={15} />
                  复制节点 ID
                  <ContextMenuShortcut>⌘C</ContextMenuShortcut>
                </ContextMenuItem>
                <ContextMenuSeparator />
                <ContextMenuItem variant="danger">
                  <TrashIcon size={15} />
                  重启节点
                </ContextMenuItem>
              </ContextMenuContent>
            </ContextMenu>
          ))}
        </div>
      ),
      code: `import { CopyIcon, EyeIcon, TrashIcon } from '@phosphor-icons/react'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'

export function Example() {
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="rounded-tile bg-glaze-n0 p-4 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        华东边缘 #1
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>
          <EyeIcon size={15} />
          查看节点日志
        </ContextMenuItem>
        <ContextMenuItem>
          <CopyIcon size={15} />
          复制节点 ID
          <ContextMenuShortcut>⌘C</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="danger">
          <TrashIcon size={15} />
          重启节点
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`,
    },
    {
      id: 'radio-and-submenu',
      title: '分组、单选与子菜单',
      description: 'ContextMenuGroup / ContextMenuLabel / ContextMenuRadioGroup 组合单选，ContextMenuSub 构建嵌套菜单，外面套 MenuFilterProvider 后可搜索。',
      render: () => <ContextMenuRichDemo />,
      code: `import * as React from 'react'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import {
  MenuEmpty,
  MenuFilterProvider,
  MenuInput,
  MenuList,
} from '@/components/ui/menu'

const FOLDERS = ['产品文档', '合同', '财务报表', '招聘', '市场素材', '设计稿', '客户资料', '归档']

export function Example() {
  const [sortBy, setSortBy] = React.useState('updated')
  return (
    <ContextMenu>
      <ContextMenuTrigger
        tabIndex={0}
        className="rounded-inner bg-glaze-n25 p-8 text-center focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
      >
        右键体验单选与多级子菜单
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuGroup>
          <ContextMenuLabel>排序方式</ContextMenuLabel>
          <ContextMenuRadioGroup value={sortBy} onValueChange={setSortBy}>
            <ContextMenuRadioItem value="updated">按更新时间</ContextMenuRadioItem>
            <ContextMenuRadioItem value="name">按名称</ContextMenuRadioItem>
            <ContextMenuRadioItem value="size">按大小</ContextMenuRadioItem>
          </ContextMenuRadioGroup>
        </ContextMenuGroup>
        <ContextMenuSeparator />
        <MenuFilterProvider autoHighlight>
          <ContextMenuSub>
            <ContextMenuSubTrigger>移动到文件夹</ContextMenuSubTrigger>
            <ContextMenuSubContent>
              <MenuInput aria-label="搜索文件夹" placeholder="搜索文件夹" />
              <MenuEmpty>没有这个文件夹</MenuEmpty>
              <MenuList>
                {FOLDERS.map((folder) => (
                  <ContextMenuItem key={folder}>{folder}</ContextMenuItem>
                ))}
              </MenuList>
            </ContextMenuSubContent>
          </ContextMenuSub>
        </MenuFilterProvider>
        <ContextMenuItem disabled>恢复历史版本</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`,
    },
  ],
}

export default demo
