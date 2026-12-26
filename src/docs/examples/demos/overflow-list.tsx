import * as React from 'react'
import {
  ArchiveIcon,
  CaretRightIcon,
  CopyIcon,
  DownloadSimpleIcon,
  FolderSimpleIcon,
  ShareNetworkIcon,
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'
import { OverflowList, OverflowListCount } from '@/components/ui/overflow-list'
import { Slider } from '@/components/ui/slider'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const ORDER_TAGS = ['生鲜', '加急', '冷链运输', '华东仓', '货到付款', '需要发票', '老客户']

function OverflowListHeroDemo() {
  const [width, setWidth] = React.useState(300)
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <div style={{ width }} className="max-w-full">
        <OverflowList items={ORDER_TAGS}>{(tag) => <HueTag size="sm">{tag}</HueTag>}</OverflowList>
      </div>
      <Slider
        aria-label="宽度"
        min={80}
        max={448}
        value={width}
        onValueChange={(next) => setWidth(next as number)}
      />
    </div>
  )
}

const FOLDER_PATH = ['项目', '2026 年', '秋季新品', '包装设计', '第三版', '印刷文件']

const EDIT_ACTIONS = [
  { id: 'copy', label: '复制', icon: <CopyIcon size={16} /> },
  { id: 'move', label: '移动', icon: <FolderSimpleIcon size={16} /> },
  { id: 'share', label: '分享', icon: <ShareNetworkIcon size={16} /> },
  { id: 'download', label: '下载', icon: <DownloadSimpleIcon size={16} /> },
  { id: 'archive', label: '归档', icon: <ArchiveIcon size={16} /> },
]

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <OverflowListHeroDemo />,
    code: `import { HueTag } from '@/components/ui/hue-tag'
import { OverflowList } from '@/components/ui/overflow-list'

const TAGS = ['生鲜', '加急', '冷链运输', '华东仓', '货到付款', '需要发票', '老客户']

export function Example() {
  return (
    <div className="w-75">
      <OverflowList items={TAGS}>{(tag) => <HueTag size="sm">{tag}</HueTag>}</OverflowList>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'middle',
      title: '折叠路径中间',
      description: 'collapseFrom="middle" 先折叠第一项后面的内容，minVisible 设为 2 可保留首尾。',
      render: () => (
        <nav aria-label="文件位置" className="w-full max-w-72">
          <OverflowList items={FOLDER_PATH} collapseFrom="middle" minVisible={2} className="gap-1">
            {(name, index) => (
              <span className="inline-flex items-center gap-1 text-sm">
                {index > 0 && <CaretRightIcon size={14} className="shrink-0 text-glaze-n500 rtl:-scale-x-100" />}
                <a
                  href="#middle"
                  aria-current={index === FOLDER_PATH.length - 1 ? 'page' : undefined}
                  className="truncate rounded-full px-1 text-glaze-n600 no-underline outline-none hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 aria-[current=page]:font-medium aria-[current=page]:text-glaze-n900"
                >
                  {name}
                </a>
              </span>
            )}
          </OverflowList>
        </nav>
      ),
      code: `import { CaretRightIcon } from '@phosphor-icons/react'
import { OverflowList } from '@/components/ui/overflow-list'

const PATH = ['项目', '2026 年', '秋季新品', '包装设计', '第三版', '印刷文件']

export function Example() {
  return (
    <nav aria-label="文件位置" className="w-72">
      <OverflowList items={PATH} collapseFrom="middle" minVisible={2} className="gap-1">
        {(name, index) => (
          <span className="inline-flex items-center gap-1 text-sm">
            {index > 0 && <CaretRightIcon size={14} className="shrink-0 text-glaze-n500 rtl:-scale-x-100" />}
            <a href="/files" className="truncate px-1 text-glaze-n600">
              {name}
            </a>
          </span>
        )}
      </OverflowList>
    </nav>
  )
}`,
    },
    {
      id: 'menu',
      title: '收进菜单',
      description: 'renderOverflow 拿到被折叠的项，可以放进 Menu。',
      render: () => (
        <div className="w-full max-w-64">
          <OverflowList
            items={EDIT_ACTIONS}
            itemToKey={(action) => action.id}
            renderOverflow={(hidden) => (
              <Menu>
                <MenuTrigger
                  render={<OverflowListCount count={hidden.length} className="h-8 px-3" />}
                />
                <MenuContent align="end">
                  {hidden.map((action) => (
                    <MenuItem key={action.id}>
                      {action.icon}
                      {action.label}
                    </MenuItem>
                  ))}
                </MenuContent>
              </Menu>
            )}
          >
            {(action) => (
              <Button variant="secondary" size="sm">
                {action.icon}
                {action.label}
              </Button>
            )}
          </OverflowList>
        </div>
      ),
      code: `import { ArchiveIcon, CopyIcon, DownloadSimpleIcon, FolderSimpleIcon, ShareNetworkIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'
import { OverflowList, OverflowListCount } from '@/components/ui/overflow-list'

const ACTIONS = [
  { id: 'copy', label: '复制', icon: <CopyIcon size={16} /> },
  { id: 'move', label: '移动', icon: <FolderSimpleIcon size={16} /> },
  { id: 'share', label: '分享', icon: <ShareNetworkIcon size={16} /> },
  { id: 'download', label: '下载', icon: <DownloadSimpleIcon size={16} /> },
  { id: 'archive', label: '归档', icon: <ArchiveIcon size={16} /> },
]

export function Example() {
  return (
    <div className="w-64">
      <OverflowList
        items={ACTIONS}
        itemToKey={(action) => action.id}
        renderOverflow={(hidden) => (
          <Menu>
            <MenuTrigger
              render={<OverflowListCount count={hidden.length} className="h-8 px-3" />}
            />
            <MenuContent align="end">
              {hidden.map((action) => (
                <MenuItem key={action.id}>
                  {action.icon}
                  {action.label}
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
        )}
      >
        {(action) => (
          <Button variant="secondary" size="sm">
            {action.icon}
            {action.label}
          </Button>
        )}
      </OverflowList>
    </div>
  )
}`,
    },
    {
      id: 'narrow',
      title: '空间不够一项时',
      description: '保留的最后一项会缩短，minVisible={0} 则只显示 +N。',
      render: () => (
        <div className="flex w-full max-w-32 flex-col gap-3">
          <OverflowList items={['上海浦东国际机场货运区', '加急']}>
            {(tag) => <HueTag size="sm" className="block">{tag}</HueTag>}
          </OverflowList>
          <OverflowList items={['上海浦东国际机场货运区', '加急']} minVisible={0}>
            {(tag) => <HueTag size="sm">{tag}</HueTag>}
          </OverflowList>
        </div>
      ),
      code: `import { HueTag } from '@/components/ui/hue-tag'
import { OverflowList } from '@/components/ui/overflow-list'

const TAGS = ['上海浦东国际机场货运区', '加急']

export function Example() {
  return (
    <div className="flex w-32 flex-col gap-3">
      <OverflowList items={TAGS}>
        {(tag) => <HueTag size="sm" className="block">{tag}</HueTag>}
      </OverflowList>
      <OverflowList items={TAGS} minVisible={0}>
        {(tag) => <HueTag size="sm">{tag}</HueTag>}
      </OverflowList>
    </div>
  )
}`,
    },
  ],
}

export default demo
