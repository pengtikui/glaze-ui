import * as React from 'react'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@/components/ui/menubar'
import { useToast } from '@/components/ui/toast'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function MenubarInteractiveDemo() {
  const toast = useToast()
  const [cols, setCols] = React.useState('桌面视图')
  return (
    <div className="flex flex-col items-center gap-3">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>文件</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => toast({ title: '已新建画板', status: 'normal' })}>
              新建画板
              <MenubarShortcut>⌘N</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onClick={() => toast({ title: '正在导出 PDF', status: 'info' })}>
              导出 PDF
              <MenubarShortcut>⌘E</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>编辑</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => toast({ title: '已撤销', status: 'info' })}>
              撤销
              <MenubarShortcut>⌘Z</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onClick={() => toast({ title: '已重做', status: 'info' })}>
              重做
              <MenubarShortcut>⇧⌘Z</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>视图</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => setCols('桌面视图')}>
              桌面视图
              <MenubarShortcut>⌘4</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onClick={() => setCols('平板视图')}>
              平板视图
              <MenubarShortcut>⌘2</MenubarShortcut>
            </MenubarItem>
            <MenubarItem onClick={() => setCols('手机视图')}>
              手机视图
              <MenubarShortcut>⌘1</MenubarShortcut>
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <span className="text-xs text-glaze-n600">当前视图：{cols}</span>
    </div>
  )
}

function MenubarRichDemo() {
  const [showRuler, setShowRuler] = React.useState(true)
  const [zoom, setZoom] = React.useState('100%')
  const toast = useToast()
  return (
    <div className="flex flex-col items-center gap-3">
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>文件</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => toast({ title: '已保存', status: 'normal' })}>
              保存<MenubarShortcut>⌘S</MenubarShortcut>
            </MenubarItem>
            <MenubarSub>
              <MenubarSubTrigger>导出</MenubarSubTrigger>
              <MenubarSubContent>
                <MenubarItem onClick={() => toast({ title: '导出 PNG', status: 'info' })}>PNG 图片</MenubarItem>
                <MenubarItem onClick={() => toast({ title: '导出 SVG', status: 'info' })}>SVG 矢量</MenubarItem>
              </MenubarSubContent>
            </MenubarSub>
            <MenubarSeparator />
            <MenubarItem disabled>回滚到快照</MenubarItem>
            <MenubarItem variant="danger" onClick={() => toast({ title: '已关闭文档', status: 'warning' })}>
              删除文档
            </MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>视图</MenubarTrigger>
          <MenubarContent>
            <MenubarGroup>
              <MenubarLabel>辅助线</MenubarLabel>
              <MenubarCheckboxItem checked={showRuler} onCheckedChange={setShowRuler}>
                显示标尺
              </MenubarCheckboxItem>
            </MenubarGroup>
            <MenubarSeparator />
            <MenubarGroup>
              <MenubarLabel>缩放比例</MenubarLabel>
              <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
                <MenubarRadioItem value="75%">75%</MenubarRadioItem>
                <MenubarRadioItem value="100%">100%</MenubarRadioItem>
                <MenubarRadioItem value="125%">125%</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarGroup>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <span className="text-xs text-glaze-n600">
        标尺：{showRuler ? '开' : '关'} · 缩放：{zoom}
      </span>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>文件</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>新建画板<MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
            <MenubarItem>导出 PDF<MenubarShortcut>⌘E</MenubarShortcut></MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>视图</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>桌面视图</MenubarItem>
            <MenubarItem>平板视图</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
    ),
    code: `import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'

export function Example() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>文件</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>新建画板<MenubarShortcut>⌘N</MenubarShortcut></MenubarItem>
          <MenubarItem>导出 PDF<MenubarShortcut>⌘E</MenubarShortcut></MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>视图</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>桌面视图</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`,
  },
  examples: [
    {
      id: 'shortcuts-and-actions',
      title: '快捷键标签与回调',
      render: () => <MenubarInteractiveDemo />,
      code: `import * as React from 'react'
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'

export function Example() {
  const [cols, setCols] = React.useState('桌面视图')
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>视图</MenubarTrigger>
        <MenubarContent>
          <MenubarItem onClick={() => setCols('桌面视图')}>桌面视图<MenubarShortcut>⌘4</MenubarShortcut></MenubarItem>
          <MenubarItem onClick={() => setCols('平板视图')}>平板视图<MenubarShortcut>⌘2</MenubarShortcut></MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`,
    },
    {
      id: 'workspace-header',
      title: '顶部工具栏',
      surface: 'canvas',
      minHeight: 150,
      render: () => (
        <div className="flex w-full max-w-lg flex-wrap items-center justify-between gap-3 rounded-tile bg-glaze-n0 px-4 py-2.5">
          <Menubar className="bg-transparent p-0">
            <MenubarMenu>
              <MenubarTrigger>项目</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>切换工作区<MenubarShortcut>⌘O</MenubarShortcut></MenubarItem>
                <MenubarItem>偏好设置<MenubarShortcut>⌘,</MenubarShortcut></MenubarItem>
              </MenubarContent>
            </MenubarMenu>
            <MenubarMenu>
              <MenubarTrigger>部署</MenubarTrigger>
              <MenubarContent>
                <MenubarItem>发布到预发<MenubarShortcut>⌘D</MenubarShortcut></MenubarItem>
                <MenubarItem>发布到生产<MenubarShortcut>⇧⌘D</MenubarShortcut></MenubarItem>
              </MenubarContent>
            </MenubarMenu>
          </Menubar>
          <div className="flex items-center gap-2">
            <HueTag hue="mint" size="xs">已同步</HueTag>
            <Button size="sm" variant="primary">发布</Button>
          </div>
        </div>
      ),
      code: `import { Button } from '@/components/ui/button'
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'

export function Example() {
  return (
    <div className="flex items-center justify-between rounded-tile bg-glaze-n0 px-4 py-2.5">
      <Menubar className="bg-transparent p-0">
        <MenubarMenu>
          <MenubarTrigger>项目</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>切换工作区<MenubarShortcut>⌘O</MenubarShortcut></MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <Button size="sm">发布</Button>
    </div>
  )
}`,
    },
    {
      id: 'checkbox-radio-submenu',
      title: '勾选、单选与多级子菜单',
      description: '覆盖 MenubarCheckboxItem、MenubarRadioGroup、MenubarGroup / MenubarLabel、MenubarSub、MenubarSeparator 与危险项。',
      render: () => <MenubarRichDemo />,
      code: `import * as React from 'react'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from '@/components/ui/menubar'

export function Example() {
  const [showRuler, setShowRuler] = React.useState(true)
  const [zoom, setZoom] = React.useState('100%')
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>文件</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>保存<MenubarShortcut>⌘S</MenubarShortcut></MenubarItem>
          <MenubarSub>
            <MenubarSubTrigger>导出</MenubarSubTrigger>
            <MenubarSubContent>
              <MenubarItem>PNG 图片</MenubarItem>
              <MenubarItem>SVG 矢量</MenubarItem>
            </MenubarSubContent>
          </MenubarSub>
          <MenubarSeparator />
          <MenubarItem disabled>回滚到快照</MenubarItem>
          <MenubarItem variant="danger">删除文档</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>视图</MenubarTrigger>
        <MenubarContent>
          <MenubarGroup>
            <MenubarLabel>辅助线</MenubarLabel>
            <MenubarCheckboxItem checked={showRuler} onCheckedChange={setShowRuler}>
              显示标尺
            </MenubarCheckboxItem>
          </MenubarGroup>
          <MenubarSeparator />
          <MenubarGroup>
            <MenubarLabel>缩放比例</MenubarLabel>
            <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
              <MenubarRadioItem value="75%">75%</MenubarRadioItem>
              <MenubarRadioItem value="100%">100%</MenubarRadioItem>
              <MenubarRadioItem value="125%">125%</MenubarRadioItem>
            </MenubarRadioGroup>
          </MenubarGroup>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  )
}`,
    },
  ],
}

export default demo
