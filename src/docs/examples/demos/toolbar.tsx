import * as React from 'react'
import {
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextAlignRightIcon,
  TextBIcon,
  TextItalicIcon,
  TextUnderlineIcon,
} from '@phosphor-icons/react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
} from '@/components/ui/toolbar'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const FONT_SIZES = [
  { value: '12', label: '12 px' },
  { value: '14', label: '14 px' },
  { value: '16', label: '16 px' },
  { value: '20', label: '20 px' },
]

function ToolbarRichDemo() {
  const [formats, setFormats] = React.useState<string[]>(['bold'])
  const [align, setAlign] = React.useState<string[]>(['left'])
  const [fontSize, setFontSize] = React.useState('14')

  return (
    <div className="flex flex-col items-center gap-3">
      <Toolbar className="flex-wrap">
        <ToggleGroup size="sm" multiple value={formats} onValueChange={setFormats} className="bg-transparent p-0">
          <ToggleGroupItem value="bold" aria-label="加粗">
            <TextBIcon size={15} weight="bold" />
          </ToggleGroupItem>
          <ToggleGroupItem value="italic" aria-label="斜体">
            <TextItalicIcon size={15} weight="bold" />
          </ToggleGroupItem>
          <ToggleGroupItem value="underline" aria-label="下划线">
            <TextUnderlineIcon size={15} weight="bold" />
          </ToggleGroupItem>
        </ToggleGroup>
        <ToolbarSeparator />
        <ToggleGroup size="sm" value={align} onValueChange={setAlign} className="bg-transparent p-0">
          <ToggleGroupItem value="left" aria-label="左对齐">
            <TextAlignLeftIcon size={15} />
          </ToggleGroupItem>
          <ToggleGroupItem value="center" aria-label="居中">
            <TextAlignCenterIcon size={15} />
          </ToggleGroupItem>
          <ToggleGroupItem value="right" aria-label="右对齐">
            <TextAlignRightIcon size={15} />
          </ToggleGroupItem>
        </ToggleGroup>
        <ToolbarSeparator />
        <div className="w-24">
          <Select items={FONT_SIZES} value={fontSize} onValueChange={(v) => v && setFontSize(v)}>
            <SelectTrigger aria-label="字号" size="sm" surface="white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {FONT_SIZES.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Toolbar>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <Toolbar>
        <ToolbarGroup>
          <ToolbarButton aria-label="加粗"><TextBIcon size={16} weight="bold" /></ToolbarButton>
          <ToolbarButton aria-label="斜体"><TextItalicIcon size={16} weight="bold" /></ToolbarButton>
          <ToolbarButton aria-label="下划线"><TextUnderlineIcon size={16} weight="bold" /></ToolbarButton>
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarLink href="#preview" onClick={(e) => e.preventDefault()}>帮助</ToolbarLink>
      </Toolbar>
    ),
    code: `import { TextBIcon, TextItalicIcon, TextUnderlineIcon } from '@phosphor-icons/react'
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarLink, ToolbarSeparator } from '@/components/ui/toolbar'

export function Example() {
  return (
    <Toolbar>
      <ToolbarGroup>
        <ToolbarButton aria-label="加粗"><TextBIcon size={16} weight="bold" /></ToolbarButton>
        <ToolbarButton aria-label="斜体"><TextItalicIcon size={16} weight="bold" /></ToolbarButton>
        <ToolbarButton aria-label="下划线"><TextUnderlineIcon size={16} weight="bold" /></ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarLink href="#docs">帮助</ToolbarLink>
    </Toolbar>
  )
}`,
  },
  examples: [
    {
      id: 'rich-editor',
      title: '编辑器工具栏',
      render: () => <ToolbarRichDemo />,
      code: `import * as React from 'react'
import { TextBIcon, TextItalicIcon } from '@phosphor-icons/react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Toolbar, ToolbarSeparator } from '@/components/ui/toolbar'

const FONT_SIZES = [
  { value: '14', label: '14 px' },
  { value: '16', label: '16 px' },
]

export function Example() {
  const [formats, setFormats] = React.useState(['bold'])
  const [fontSize, setFontSize] = React.useState('14')
  return (
    <Toolbar>
      <ToggleGroup size="sm" multiple value={formats} onValueChange={setFormats} className="bg-transparent p-0">
        <ToggleGroupItem value="bold" aria-label="加粗"><TextBIcon size={15} /></ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="斜体"><TextItalicIcon size={15} /></ToggleGroupItem>
      </ToggleGroup>
      <ToolbarSeparator />
      <Select items={FONT_SIZES} value={fontSize} onValueChange={(v) => v && setFontSize(v)}>
        <SelectTrigger aria-label="字号" size="sm" surface="white" className="w-24">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {FONT_SIZES.map((o) => (
            <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Toolbar>
  )
}`,
    },
    {
      id: 'disabled-items',
      title: '分组与禁用',
      minHeight: 150,
      render: () => (
        <Toolbar>
          <ToolbarGroup>
            <ToolbarButton>撤销</ToolbarButton>
            <ToolbarButton disabled>重做</ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarGroup>
            <ToolbarButton>格式化</ToolbarButton>
            <ToolbarButton>导出</ToolbarButton>
          </ToolbarGroup>
        </Toolbar>
      ),
      code: `import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from '@/components/ui/toolbar'

export function Example() {
  return (
    <Toolbar>
      <ToolbarGroup>
        <ToolbarButton>撤销</ToolbarButton>
        <ToolbarButton disabled>重做</ToolbarButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarGroup>
        <ToolbarButton>格式化</ToolbarButton>
      </ToolbarGroup>
    </Toolbar>
  )
}`,
    },
    {
      id: 'input-and-vertical',
      title: '内置输入框与纵向工具栏',
      description: 'ToolbarInput 在工具栏中嵌入搜索框；orientation="vertical" 改为纵向排布。',
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <Toolbar>
            <ToolbarInput placeholder="过滤日志…" className="w-40" />
            <ToolbarSeparator />
            <ToolbarButton>刷新</ToolbarButton>
          </Toolbar>
          <Toolbar orientation="vertical" className="flex-col rounded-inner">
            <ToolbarButton aria-label="加粗"><TextBIcon size={15} weight="bold" /></ToolbarButton>
            <ToolbarButton aria-label="斜体"><TextItalicIcon size={15} weight="bold" /></ToolbarButton>
            <ToolbarButton aria-label="下划线"><TextUnderlineIcon size={15} weight="bold" /></ToolbarButton>
          </Toolbar>
        </div>
      ),
      code: `import { TextBIcon, TextItalicIcon, TextUnderlineIcon } from '@phosphor-icons/react'
import { Toolbar, ToolbarButton, ToolbarInput, ToolbarSeparator } from '@/components/ui/toolbar'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <Toolbar>
        <ToolbarInput placeholder="过滤日志…" className="w-40" />
        <ToolbarSeparator />
        <ToolbarButton>刷新</ToolbarButton>
      </Toolbar>
      <Toolbar orientation="vertical" className="flex-col rounded-inner">
        <ToolbarButton aria-label="加粗"><TextBIcon size={15} /></ToolbarButton>
        <ToolbarButton aria-label="斜体"><TextItalicIcon size={15} /></ToolbarButton>
        <ToolbarButton aria-label="下划线"><TextUnderlineIcon size={15} /></ToolbarButton>
      </Toolbar>
    </div>
  )
}`,
    },
  ],
}

export default demo
