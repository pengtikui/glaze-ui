import * as React from 'react'
import { FileCodeIcon, SparkleIcon } from '@phosphor-icons/react'
import {
  AiArtifact,
  AiArtifactActions,
  AiArtifactContent,
  AiArtifactDescription,
  AiArtifactHeader,
  AiArtifactHeading,
  AiArtifactTitle,
  AiArtifactViewToggle,
  AiCheckpoint,
  AiCheckpointLabel,
  AiCheckpointRestore,
  AiCheckpointTime,
} from '@/components/ui/ai-artifact'
import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
} from '@/components/ui/ai-code-block'
import { CopyButton } from '@/components/ui/copy-button'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile } from '@/components/ui/tile'
import {
  TreeView,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function FileTreeDemo() {
  const [selected, setSelected] = React.useState('src/services/auth/token.ts')
  return (
    <div className="w-full max-w-sm">
      <TreeView
        value={selected}
        onValueChange={setSelected}
        defaultExpanded={['src']}
      >
        <TreeViewItem value="src" branch>
          <TreeViewItemTrigger className="text-xs">
            <span className="truncate font-glaze-mono">src/services/auth</span>
          </TreeViewItemTrigger>
          <TreeViewItemContent>
            <TreeViewItem value="src/services/auth/session.ts">
              <TreeViewItemTrigger
                icon={<FileCodeIcon size={14} weight="duotone" className="shrink-0 text-glaze-accent-500" />}
                className="text-xs"
              >
                <span className="truncate font-glaze-mono">session.ts</span>
                <HueTag hue="mint" size="xs" className="ml-auto">A</HueTag>
              </TreeViewItemTrigger>
            </TreeViewItem>
            <TreeViewItem value="src/services/auth/token.ts">
              <TreeViewItemTrigger
                icon={<FileCodeIcon size={14} weight="duotone" className="shrink-0 text-glaze-accent-500" />}
                className="text-xs"
              >
                <span className="truncate font-glaze-mono">token.ts</span>
                <HueTag hue="mint" size="xs" className="ml-auto">A</HueTag>
              </TreeViewItemTrigger>
            </TreeViewItem>
            <TreeViewItem value="src/services/auth/index.ts">
              <TreeViewItemTrigger
                icon={<FileCodeIcon size={14} weight="duotone" className="shrink-0 text-glaze-accent-500" />}
                className="text-xs"
              >
                <span className="truncate font-glaze-mono">index.ts</span>
                <HueTag hue="peach" size="xs" className="ml-auto">M</HueTag>
              </TreeViewItemTrigger>
            </TreeViewItem>
          </TreeViewItemContent>
        </TreeViewItem>
      </TreeView>
    </div>
  )
}

function ArtifactControlledDemo() {
  const [view, setView] = React.useState<'preview' | 'code'>('preview')
  const [version, setVersion] = React.useState<'v1' | 'v2'>('v2')

  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <AiArtifact view={view} onViewChange={setView}>
        <AiArtifactHeader>
          <AiArtifactHeading icon={<FileCodeIcon size={16} weight="duotone" />}>
            <AiArtifactTitle badge={version.toUpperCase()}>订单超时监控卡片</AiArtifactTitle>
            <AiArtifactDescription>当前视图：{view}</AiArtifactDescription>
          </AiArtifactHeading>
          <AiArtifactActions>
            <AiArtifactViewToggle />
          </AiArtifactActions>
        </AiArtifactHeader>
        <AiArtifactContent view="preview">
          <div className="rounded-inner bg-glaze-n25 p-4 text-sm font-medium text-glaze-n900">
            {version === 'v2' ? 'v2：已接入 P99 同比趋势与告警阈值' : 'v1：基础延迟指标卡片'}
          </div>
        </AiArtifactContent>
        <AiArtifactContent view="code">
          <AiCodeBlock
            language="tsx"
            showLineNumbers={false}
            code={
              version === 'v2'
                ? `<MetricCard title="P99 延迟" value="42ms" delta="-18%" />`
                : `<MetricCard title="P99 延迟" value="42ms" />`
            }
          >
            <AiCodeBlockContent />
          </AiCodeBlock>
        </AiArtifactContent>
      </AiArtifact>
      <AiCheckpoint>
        <AiCheckpointLabel>检查点 #1 · 初始版本</AiCheckpointLabel>
        <AiCheckpointTime>11:20</AiCheckpointTime>
        <AiCheckpointRestore onClick={() => setVersion('v1')}>切回 v1</AiCheckpointRestore>
      </AiCheckpoint>
      <AiCheckpoint>
        <AiCheckpointLabel>检查点 #2 · 当前版本（只读）</AiCheckpointLabel>
        <AiCheckpointTime>11:32</AiCheckpointTime>
      </AiCheckpoint>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    surface: 'canvas',
    render: () => (
      <div className="flex w-full max-w-2xl flex-col gap-4">
        <AiArtifact>
          <AiArtifactHeader>
            <AiArtifactHeading>
              <AiArtifactTitle badge="TSX">吞吐量卡片</AiArtifactTitle>
              <AiArtifactDescription>2 分钟前生成</AiArtifactDescription>
            </AiArtifactHeading>
            <AiArtifactActions>
              <AiArtifactViewToggle />
              <CopyButton value={`<Tile tone="accent">48.2k tokens</Tile>`} />
            </AiArtifactActions>
          </AiArtifactHeader>
          <AiArtifactContent view="preview">
            <Tile tone="accent" className="p-5 min-h-28">
              <div className="flex items-center gap-1.5 text-xs font-medium">
                <SparkleIcon size={14} weight="duotone" />
                <span>实时推理吞吐</span>
              </div>
              <span className="mt-2 font-glaze-display text-3xl font-bold">118 tok/s</span>
            </Tile>
          </AiArtifactContent>
          <AiArtifactContent view="code">
            <AiCodeBlock
              language="tsx"
              code={`<Tile tone="accent" className="p-5">\n  <span>实时推理吞吐</span>\n  <strong>118 tok/s</strong>\n</Tile>`}
            >
              <AiCodeBlockHeader>
                <AiCodeBlockTitle />
                <AiCodeBlockActions>
                  <AiCodeBlockCopyButton />
                </AiCodeBlockActions>
              </AiCodeBlockHeader>
              <AiCodeBlockContent />
            </AiCodeBlock>
          </AiArtifactContent>
        </AiArtifact>
        <AiCheckpoint>
          <AiCheckpointLabel>检查点 #2 · 已生成卡片</AiCheckpointLabel>
          <AiCheckpointTime>11:32</AiCheckpointTime>
          <AiCheckpointRestore />
        </AiCheckpoint>
      </div>
    ),
    code: `import { SparkleIcon } from '@phosphor-icons/react'
import {
  AiArtifact,
  AiArtifactActions,
  AiArtifactContent,
  AiArtifactDescription,
  AiArtifactHeader,
  AiArtifactHeading,
  AiArtifactTitle,
  AiArtifactViewToggle,
  AiCheckpoint,
  AiCheckpointLabel,
  AiCheckpointRestore,
  AiCheckpointTime,
} from '@/components/ui/ai-artifact'
import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
} from '@/components/ui/ai-code-block'
import { CopyButton } from '@/components/ui/copy-button'
import { Tile } from '@/components/ui/tile'

const source = \`<Tile tone="accent" className="p-5">
  <span>实时推理吞吐</span>
  <strong>118 tok/s</strong>
</Tile>\`

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <AiArtifact defaultView="preview">
        <AiArtifactHeader>
          <AiArtifactHeading>
            <AiArtifactTitle badge="TSX">吞吐量卡片</AiArtifactTitle>
            <AiArtifactDescription>2 分钟前生成</AiArtifactDescription>
          </AiArtifactHeading>
          <AiArtifactActions>
            <AiArtifactViewToggle />
            <CopyButton value={source} />
          </AiArtifactActions>
        </AiArtifactHeader>
        <AiArtifactContent view="preview">
          <Tile tone="accent" className="min-h-28 p-5">
            <div className="flex items-center gap-1.5 text-xs font-medium">
              <SparkleIcon size={14} weight="duotone" />
              <span>实时推理吞吐</span>
            </div>
            <span className="mt-2 font-glaze-display text-3xl font-bold">118 tok/s</span>
          </Tile>
        </AiArtifactContent>
        <AiArtifactContent view="code">
          <AiCodeBlock language="tsx" code={source}>
            <AiCodeBlockHeader>
              <AiCodeBlockTitle />
              <AiCodeBlockActions>
                <AiCodeBlockCopyButton />
              </AiCodeBlockActions>
            </AiCodeBlockHeader>
            <AiCodeBlockContent />
          </AiCodeBlock>
        </AiArtifactContent>
      </AiArtifact>
      <AiCheckpoint>
        <AiCheckpointLabel>检查点 #2 · 已生成卡片</AiCheckpointLabel>
        <AiCheckpointTime>11:32</AiCheckpointTime>
        <AiCheckpointRestore />
      </AiCheckpoint>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'file-tree',
      title: '搭配文件树',
      description: '直接组合 TreeView 展示产物涉及的变更文件。',
      render: () => <FileTreeDemo />,
      code: `import * as React from 'react'
import { FileCodeIcon } from '@phosphor-icons/react'
import { HueTag } from '@/components/ui/hue-tag'
import {
  TreeView,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'

export function Example() {
  const [selected, setSelected] = React.useState('src/services/auth/token.ts')
  return (
    <TreeView value={selected} onValueChange={setSelected} defaultExpanded={['src']}>
      <TreeViewItem value="src" branch>
        <TreeViewItemTrigger>src/services/auth</TreeViewItemTrigger>
        <TreeViewItemContent>
          <TreeViewItem value="src/services/auth/token.ts">
            <TreeViewItemTrigger icon={<FileCodeIcon size={14} weight="duotone" />}>
              <span className="font-glaze-mono">token.ts</span>
              <HueTag hue="mint" size="xs" className="ml-auto">A</HueTag>
            </TreeViewItemTrigger>
          </TreeViewItem>
        </TreeViewItemContent>
      </TreeViewItem>
    </TreeView>
  )
}`,
    },
    {
      id: 'controlled-and-checkpoints',
      title: '受控视图切换、自定义配色与检查点恢复',
      description: '通过 view / onViewChange 受控切换预览与代码；AiCheckpoint 里不放 AiCheckpointRestore 就是只读的。',
      surface: 'canvas',
      render: () => <ArtifactControlledDemo />,
      code: `import * as React from 'react'
import { FileCodeIcon } from '@phosphor-icons/react'
import {
  AiArtifact,
  AiArtifactActions,
  AiArtifactContent,
  AiArtifactDescription,
  AiArtifactHeader,
  AiArtifactHeading,
  AiArtifactTitle,
  AiArtifactViewToggle,
  AiCheckpoint,
  AiCheckpointLabel,
  AiCheckpointRestore,
  AiCheckpointTime,
} from '@/components/ui/ai-artifact'

export function Example() {
  const [view, setView] = React.useState<'preview' | 'code'>('preview')
  const [version, setVersion] = React.useState<'v1' | 'v2'>('v2')

  return (
    <div className="flex flex-col gap-3">
      <AiArtifact view={view} onViewChange={setView}>
        <AiArtifactHeader>
          <AiArtifactHeading icon={<FileCodeIcon size={16} />}>
            <AiArtifactTitle badge={version.toUpperCase()}>订单超时监控卡片</AiArtifactTitle>
            <AiArtifactDescription>当前视图：{view}</AiArtifactDescription>
          </AiArtifactHeading>
          <AiArtifactActions>
            <AiArtifactViewToggle />
          </AiArtifactActions>
        </AiArtifactHeader>
        <AiArtifactContent view="preview">预览内容（{version}）</AiArtifactContent>
        <AiArtifactContent view="code">代码内容（{version}）</AiArtifactContent>
      </AiArtifact>
      <AiCheckpoint>
        <AiCheckpointLabel>检查点 #1 · 初始版本</AiCheckpointLabel>
        <AiCheckpointTime>11:20</AiCheckpointTime>
        <AiCheckpointRestore onClick={() => setVersion('v1')}>切回 v1</AiCheckpointRestore>
      </AiCheckpoint>
      <AiCheckpoint>
        <AiCheckpointLabel>检查点 #2 · 当前版本（只读）</AiCheckpointLabel>
        <AiCheckpointTime>11:32</AiCheckpointTime>
      </AiCheckpoint>
    </div>
  )
}`,
    },
  ],
}

export default demo
