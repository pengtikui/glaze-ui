import * as React from 'react'
import {
  CopyIcon,
  DownloadSimpleIcon,
  EyeIcon,
  FolderPlusIcon,
  GearIcon,
  PencilSimpleIcon,
  ShareNetworkIcon,
  SparkleIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuEmpty,
  MenuFilterProvider,
  MenuGroup,
  MenuInput,
  MenuItem,
  MenuLabel,
  MenuLinkItem,
  MenuList,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@/components/ui/menu'
import { useToast } from '@/components/ui/toast'
import { FOLDERS } from './shared-selection'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function MenuToastDemo() {
  const toast = useToast()
  return (
    <Menu>
      <MenuTrigger render={<Button variant="primary">部署操作</Button>} />
      <MenuContent align="end">
        <MenuItem onClick={() => toast({ title: '已打开环境变量面板', status: 'info' })}>
          <PencilSimpleIcon size={15} />
          编辑环境变量
          <MenuShortcut>⌘E</MenuShortcut>
        </MenuItem>
        <MenuItem onClick={() => toast({ title: '已复制地址', status: 'normal' })}>
          <CopyIcon size={15} />
          复制访问地址
          <MenuShortcut>⌘C</MenuShortcut>
        </MenuItem>
        <MenuItem disabled>
          <SparkleIcon size={15} />
          回滚到上一版本
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger" onClick={() => toast({ title: '实例已销毁', status: 'error' })}>
          <TrashIcon size={15} />
          销毁实例
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}

type RefreshInterval = '10s' | '30s' | '5m'

function MenuCheckboxRadioDemo() {
  const [showMetric, setShowMetric] = React.useState(true)
  const [autoRefresh, setAutoRefresh] = React.useState(false)
  const [interval, setInterval] = React.useState<RefreshInterval>('30s')

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Menu>
        <MenuTrigger render={<Button variant="secondary">看板选项</Button>} />
        <MenuContent align="start">
          <MenuGroup>
            <MenuLabel>显示内容</MenuLabel>
            <MenuCheckboxItem checked={showMetric} onCheckedChange={setShowMetric}>
              显示同比趋势
            </MenuCheckboxItem>
            <MenuCheckboxItem checked={autoRefresh} onCheckedChange={setAutoRefresh}>
              自动刷新数据
            </MenuCheckboxItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuGroup>
            <MenuLabel>刷新频率</MenuLabel>
            <MenuRadioGroup value={interval} onValueChange={setInterval}>
              <MenuRadioItem value="10s">每 10 秒</MenuRadioItem>
              <MenuRadioItem value="30s">每 30 秒</MenuRadioItem>
              <MenuRadioItem value="5m">每 5 分钟</MenuRadioItem>
            </MenuRadioGroup>
          </MenuGroup>
        </MenuContent>
      </Menu>
      <HueTag size="sm">频率：{interval}</HueTag>
    </div>
  )
}

function MenuSubmenuLinkDemo() {
  const toast = useToast()
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">工作区菜单</Button>} />
      <MenuContent align="start">
        <MenuItem onClick={() => toast({ title: '已新建项目', status: 'normal' })}>
          <FolderPlusIcon size={15} />
          新建项目
        </MenuItem>
        <MenuSub>
          <MenuSubTrigger>
            <ShareNetworkIcon size={15} />
            导出格式
          </MenuSubTrigger>
          <MenuSubContent>
            <MenuItem onClick={() => toast({ title: '正在导出 CSV', status: 'info' })}>导出为 CSV</MenuItem>
            <MenuItem onClick={() => toast({ title: '正在导出 JSON', status: 'info' })}>导出为 JSON</MenuItem>
            <MenuItem onClick={() => toast({ title: '正在导出 PDF', status: 'info' })}>导出为 PDF</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuLinkItem href="#examples">
          <EyeIcon size={15} />
          查看完整示例
        </MenuLinkItem>
      </MenuContent>
    </Menu>
  )
}

function MenuSearchDemo() {
  const toast = useToast()
  const run = (title: string) => toast({ title, status: 'normal' })
  return (
    <MenuFilterProvider autoHighlight>
      <Menu>
        <MenuTrigger render={<Button variant="secondary">实例操作</Button>} />
        <MenuContent align="start" className="min-w-60">
          <MenuInput aria-label="搜索操作" placeholder="搜索操作" />
          <MenuEmpty>没有这个操作</MenuEmpty>
          <MenuList>
            <MenuGroup>
              <MenuLabel>运行</MenuLabel>
              <MenuItem onClick={() => run('重启实例')}>重启实例</MenuItem>
              <MenuItem onClick={() => run('查看监控')}>查看监控</MenuItem>
              <MenuItem onClick={() => run('打开终端')}>打开终端</MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>配置</MenuLabel>
              <MenuItem label="调整规格 扩容 升级" onClick={() => run('调整规格')}>调整规格</MenuItem>
              <MenuItem onClick={() => run('更换系统盘')}>更换系统盘</MenuItem>
              <MenuItem onClick={() => run('创建备份')}>创建备份</MenuItem>
              <MenuItem onClick={() => run('绑定域名')}>绑定域名</MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>计费</MenuLabel>
              <MenuItem onClick={() => run('续费')}>续费</MenuItem>
              <MenuItem variant="danger" onClick={() => run('释放实例')}>释放实例</MenuItem>
            </MenuGroup>
          </MenuList>
        </MenuContent>
      </Menu>
    </MenuFilterProvider>
  )
}

function MenuSearchSubmenuDemo() {
  const toast = useToast()
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">文件操作</Button>} />
      <MenuContent align="start">
        <MenuItem>重命名</MenuItem>
        <MenuItem>创建副本</MenuItem>
        <MenuFilterProvider autoHighlight>
          <MenuSub>
            <MenuSubTrigger>移动到文件夹</MenuSubTrigger>
            <MenuSubContent>
              <MenuInput aria-label="搜索文件夹" placeholder="搜索文件夹" />
              <MenuEmpty>没有这个文件夹</MenuEmpty>
              <MenuList>
                {FOLDERS.map((folder) => (
                  <MenuItem key={folder} onClick={() => toast({ title: `已移至「${folder}」`, status: 'normal' })}>
                    {folder}
                  </MenuItem>
                ))}
              </MenuList>
            </MenuSubContent>
          </MenuSub>
        </MenuFilterProvider>
        <MenuSeparator />
        <MenuItem variant="danger">移到回收站</MenuItem>
      </MenuContent>
    </Menu>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <Menu>
        <MenuTrigger render={<Button variant="secondary">更多操作</Button>} />
        <MenuContent align="end">
          <MenuItem>
            <CopyIcon size={15} />
            复制配置
            <MenuShortcut>⌘C</MenuShortcut>
          </MenuItem>
          <MenuItem>
            <DownloadSimpleIcon size={15} />
            导出 JSON
            <MenuShortcut>⌘E</MenuShortcut>
          </MenuItem>
          <MenuSeparator />
          <MenuItem variant="danger">
            <TrashIcon size={15} />
            销毁实例
          </MenuItem>
        </MenuContent>
      </Menu>
    ),
    code: `import { CopyIcon, DownloadSimpleIcon, TrashIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from '@/components/ui/menu'

export function Example() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">更多操作</Button>} />
      <MenuContent align="end">
        <MenuItem>
          <CopyIcon size={15} />
          复制配置
          <MenuShortcut>⌘C</MenuShortcut>
        </MenuItem>
        <MenuItem>
          <DownloadSimpleIcon size={15} />
          导出 JSON
          <MenuShortcut>⌘E</MenuShortcut>
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger">
          <TrashIcon size={15} />
          销毁实例
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}`,
  },
  examples: [
    {
      id: 'interactive-disabled',
      title: '回调与禁用',
      minHeight: 160,
      render: () => <MenuToastDemo />,
      code: `import { CopyIcon, SparkleIcon, TrashIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@/components/ui/menu'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <Menu>
      <MenuTrigger render={<Button>部署操作</Button>} />
      <MenuContent align="end">
        <MenuItem onClick={() => toast({ title: '已复制地址', status: 'normal' })}>
          <CopyIcon size={15} />
          复制访问地址
        </MenuItem>
        <MenuItem disabled>
          <SparkleIcon size={15} />
          回滚到上一版本
        </MenuItem>
        <MenuSeparator />
        <MenuItem variant="danger" onClick={() => toast({ title: '实例已销毁', status: 'error' })}>
          <TrashIcon size={15} />
          销毁实例
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}`,
    },
    {
      id: 'placement',
      title: '弹出位置',
      description: '在 MenuContent 上设置 side 和 align。',
      minHeight: 160,
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <Menu>
            <MenuTrigger render={<Button variant="secondary" size="sm">下方左对齐</Button>} />
            <MenuContent side="bottom" align="start">
              <MenuItem>
                <FolderPlusIcon size={15} />
                新建目录
              </MenuItem>
              <MenuItem>
                <PencilSimpleIcon size={15} />
                重命名
              </MenuItem>
            </MenuContent>
          </Menu>
          <Menu>
            <MenuTrigger render={<Button variant="secondary" size="sm">上方居中</Button>} />
            <MenuContent side="top" align="center">
              <MenuItem>
                <CopyIcon size={15} />
                复制配置
              </MenuItem>
              <MenuItem>
                <ShareNetworkIcon size={15} />
                分享链接
              </MenuItem>
            </MenuContent>
          </Menu>
          <Menu>
            <MenuTrigger render={<Button variant="secondary" size="sm">右侧展开</Button>} />
            <MenuContent side="right" align="start">
              <MenuItem>
                <EyeIcon size={15} />
                查看详情
              </MenuItem>
              <MenuItem>
                <GearIcon size={15} />
                系统设置
              </MenuItem>
            </MenuContent>
          </Menu>
        </div>
      ),
      code: `import { Button } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'

export function Example() {
  return (
    <div className="flex gap-3">
      <Menu>
        <MenuTrigger render={<Button size="sm">下方左对齐</Button>} />
        <MenuContent side="bottom" align="start">
          <MenuItem>新建目录</MenuItem>
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger render={<Button size="sm">上方居中</Button>} />
        <MenuContent side="top" align="center">
          <MenuItem>复制配置</MenuItem>
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger render={<Button size="sm">右侧展开</Button>} />
        <MenuContent side="right" align="start">
          <MenuItem>查看详情</MenuItem>
        </MenuContent>
      </Menu>
    </div>
  )
}`,
    },
    {
      id: 'checkbox-and-radio',
      title: '分组、勾选与单选',
      description: '使用 MenuGroup、MenuLabel、MenuCheckboxItem、MenuRadioGroup 与 MenuRadioItem 组织选项；onValueChange 收到的值与 value 同类型。',
      minHeight: 160,
      render: () => <MenuCheckboxRadioDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from '@/components/ui/menu'

type RefreshInterval = '10s' | '30s' | '5m'

export function Example() {
  const [showMetric, setShowMetric] = React.useState(true)
  const [interval, setInterval] = React.useState<RefreshInterval>('30s')

  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">看板选项</Button>} />
      <MenuContent align="start">
        <MenuGroup>
          <MenuLabel>显示内容</MenuLabel>
          <MenuCheckboxItem checked={showMetric} onCheckedChange={setShowMetric}>
            显示同比趋势
          </MenuCheckboxItem>
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup>
          <MenuLabel>刷新频率</MenuLabel>
          <MenuRadioGroup value={interval} onValueChange={setInterval}>
            <MenuRadioItem value="10s">每 10 秒</MenuRadioItem>
            <MenuRadioItem value="30s">每 30 秒</MenuRadioItem>
            <MenuRadioItem value="5m">每 5 分钟</MenuRadioItem>
          </MenuRadioGroup>
        </MenuGroup>
      </MenuContent>
    </Menu>
  )
}`,
    },
    {
      id: 'submenu-and-link',
      title: '多级子菜单与链接项',
      description: 'MenuSub / MenuSubTrigger / MenuSubContent 构建嵌套菜单；MenuLinkItem 渲染链接导航项。',
      minHeight: 160,
      render: () => <MenuSubmenuLinkDemo />,
      code: `import { EyeIcon, FolderPlusIcon, ShareNetworkIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuLinkItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@/components/ui/menu'

export function Example() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">工作区菜单</Button>} />
      <MenuContent align="start">
        <MenuItem><FolderPlusIcon size={15} />新建项目</MenuItem>
        <MenuSub>
          <MenuSubTrigger><ShareNetworkIcon size={15} />导出格式</MenuSubTrigger>
          <MenuSubContent>
            <MenuItem>导出为 CSV</MenuItem>
            <MenuItem>导出为 JSON</MenuItem>
            <MenuItem>导出为 PDF</MenuItem>
          </MenuSubContent>
        </MenuSub>
        <MenuSeparator />
        <MenuLinkItem href="#examples"><EyeIcon size={15} />查看完整示例</MenuLinkItem>
      </MenuContent>
    </Menu>
  )
}`,
    },
    {
      id: 'searchable',
      title: '搜索菜单项',
      description: '外面套 MenuFilterProvider，菜单项放进 MenuList；MenuItem 的 label 用来补充可搜索的文字，比如同义词。',
      minHeight: 160,
      render: () => <MenuSearchDemo />,
      code: `import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuContent,
  MenuEmpty,
  MenuFilterProvider,
  MenuGroup,
  MenuInput,
  MenuItem,
  MenuLabel,
  MenuList,
  MenuSeparator,
  MenuTrigger,
} from '@/components/ui/menu'

export function Example() {
  return (
    <MenuFilterProvider autoHighlight>
      <Menu>
        <MenuTrigger render={<Button variant="secondary">实例操作</Button>} />
        <MenuContent align="start" className="min-w-60">
          <MenuInput aria-label="搜索操作" placeholder="搜索操作" />
          <MenuEmpty>没有这个操作</MenuEmpty>
          <MenuList>
            <MenuGroup>
              <MenuLabel>运行</MenuLabel>
              <MenuItem>重启实例</MenuItem>
              <MenuItem>查看监控</MenuItem>
              <MenuItem>打开终端</MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>配置</MenuLabel>
              <MenuItem label="调整规格 扩容 升级">调整规格</MenuItem>
              <MenuItem>更换系统盘</MenuItem>
              <MenuItem>创建备份</MenuItem>
              <MenuItem>绑定域名</MenuItem>
            </MenuGroup>
            <MenuSeparator />
            <MenuGroup>
              <MenuLabel>计费</MenuLabel>
              <MenuItem>续费</MenuItem>
              <MenuItem variant="danger">释放实例</MenuItem>
            </MenuGroup>
          </MenuList>
        </MenuContent>
      </Menu>
    </MenuFilterProvider>
  )
}`,
    },
    {
      id: 'searchable-submenu',
      title: '只搜索子菜单',
      description: '把 MenuFilterProvider 套在 MenuSub 外面，外层菜单不受影响。',
      minHeight: 160,
      render: () => <MenuSearchSubmenuDemo />,
      code: `import { Button } from '@/components/ui/button'
import {
  Menu,
  MenuContent,
  MenuEmpty,
  MenuFilterProvider,
  MenuInput,
  MenuItem,
  MenuList,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from '@/components/ui/menu'

const FOLDERS = ['产品文档', '合同', '财务报表', '招聘', '市场素材', '设计稿', '客户资料', '归档']

export function Example() {
  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary">文件操作</Button>} />
      <MenuContent align="start">
        <MenuItem>重命名</MenuItem>
        <MenuItem>创建副本</MenuItem>
        <MenuFilterProvider autoHighlight>
          <MenuSub>
            <MenuSubTrigger>移动到文件夹</MenuSubTrigger>
            <MenuSubContent>
              <MenuInput aria-label="搜索文件夹" placeholder="搜索文件夹" />
              <MenuEmpty>没有这个文件夹</MenuEmpty>
              <MenuList>
                {FOLDERS.map((folder) => (
                  <MenuItem key={folder}>{folder}</MenuItem>
                ))}
              </MenuList>
            </MenuSubContent>
          </MenuSub>
        </MenuFilterProvider>
        <MenuSeparator />
        <MenuItem variant="danger">移到回收站</MenuItem>
      </MenuContent>
    </Menu>
  )
}`,
    },
  ],
}

export default demo
