import { Copy, Gear, Info, Trash } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex items-center gap-3">
        <Tooltip>
          <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="复制"><Copy size={16} /></Button>} />
          <TooltipContent>复制</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="设置"><Gear size={16} /></Button>} />
          <TooltipContent side="bottom">设置</TooltipContent>
        </Tooltip>
      </div>
    ),
    code: `import { Copy, Gear } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="复制"><Copy size={16} /></Button>} />
        <TooltipContent>复制</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button variant="secondary" size="icon" aria-label="设置"><Gear size={16} /></Button>} />
        <TooltipContent side="bottom">设置</TooltipContent>
      </Tooltip>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'sides-and-delay',
      title: '方向与延迟',
      minHeight: 160,
      render: () => (
        <div className="flex flex-wrap items-center gap-2.5">
          <Tooltip>
            <TooltipTrigger render={<Button size="sm" variant="secondary">上方</Button>} />
            <TooltipContent side="top">上方提示</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button size="sm" variant="secondary">右侧</Button>} />
            <TooltipContent side="right">右侧提示</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button size="sm" variant="secondary">下方</Button>} />
            <TooltipContent side="bottom">下方提示</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button size="sm" variant="secondary">左侧</Button>} />
            <TooltipContent side="left">左侧提示</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button size="sm" variant="soft">
                  <Info size={14} weight="bold" />
                  <span>无延迟</span>
                </Button>
              }
              delay={0}
            />
            <TooltipContent>数据每 5 分钟更新</TooltipContent>
          </Tooltip>
        </div>
      ),
      code: `import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export function Example() {
  return (
    <div className="flex gap-2">
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">上方</Button>} />
        <TooltipContent side="top">上方提示</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">右侧</Button>} />
        <TooltipContent side="right">右侧提示</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">下方</Button>} />
        <TooltipContent side="bottom">下方提示</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">左侧</Button>} />
        <TooltipContent side="left">左侧提示</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<Button size="sm">无延迟</Button>} delay={0} />
        <TooltipContent>数据每 5 分钟更新</TooltipContent>
      </Tooltip>
    </div>
  )
}`,
    },
    {
      id: 'rich-shortcut',
      title: '快捷键提示',
      description: '提示只显示按键，快捷键由应用绑定。',
      minHeight: 150,
      render: () => (
        <Tooltip>
          <TooltipTrigger render={<Button variant="primary">搜索</Button>} delay={0} />
          <TooltipContent>
            <span className="inline-flex items-center gap-2">
              <span>命令面板</span>
              <kbd className="rounded bg-glaze-on-inverse/20 px-1.5 py-0.5 font-glaze-mono text-2xs">⌘K</kbd>
            </span>
          </TooltipContent>
        </Tooltip>
      ),
      code: `import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

export function Example() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button>搜索</Button>} />
      <TooltipContent>
        <span className="inline-flex items-center gap-2">
          <span>命令面板</span>
          <kbd className="rounded bg-glaze-on-inverse/20 px-1.5 py-0.5 text-2xs">⌘K</kbd>
        </span>
      </TooltipContent>
    </Tooltip>
  )
}`,
    },
    {
      id: 'provider-group',
      title: 'TooltipProvider 分组协同',
      description: 'TooltipProvider 统一设置 delay；悬停首个按钮后，在相邻按钮间移动会无延迟切换。',
      minHeight: 150,
      render: () => (
        <TooltipProvider delay={300}>
          <div className="flex items-center gap-2">
            <Tooltip>
              <TooltipTrigger render={<Button size="icon" variant="secondary" aria-label="复制"><Copy size={16} /></Button>} />
              <TooltipContent align="start" sideOffset={10}>复制链接</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger render={<Button size="icon" variant="secondary" aria-label="设置"><Gear size={16} /></Button>} />
              <TooltipContent sideOffset={10}>偏好设置</TooltipContent>
            </Tooltip>
            <Tooltip>
              <TooltipTrigger render={<Button size="icon" variant="secondary" aria-label="删除"><Trash size={16} /></Button>} />
              <TooltipContent align="end" sideOffset={10}>删除记录</TooltipContent>
            </Tooltip>
          </div>
        </TooltipProvider>
      ),
      code: `import { Copy, Gear, Trash } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

export function Example() {
  return (
    <TooltipProvider delay={300}>
      <div className="flex items-center gap-2">
        <Tooltip>
          <TooltipTrigger render={<Button size="icon" variant="secondary"><Copy size={16} /></Button>} />
          <TooltipContent align="start" sideOffset={10}>复制链接</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button size="icon" variant="secondary"><Gear size={16} /></Button>} />
          <TooltipContent sideOffset={10}>偏好设置</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger render={<Button size="icon" variant="secondary"><Trash size={16} /></Button>} />
          <TooltipContent align="end" sideOffset={10}>删除记录</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}`,
    },
  ],
}

export default demo
