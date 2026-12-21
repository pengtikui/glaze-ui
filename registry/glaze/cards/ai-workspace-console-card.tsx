import * as React from 'react'
import { cn } from 'cn'
import { FileCode } from '@phosphor-icons/react'
import {
  AiArtifact,
  AiArtifactActions,
  AiArtifactContent,
  AiArtifactDescription,
  AiArtifactHeader,
  AiArtifactHeading,
  AiArtifactTitle,
} from '@/components/ui/ai-artifact'
import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
  AiCodeBlockWrapButton,
  AiTerminal,
} from '@/components/ui/ai-code-block'
import { CopyButton } from '@/components/ui/copy-button'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  TreeView,
  TreeViewItem,
  TreeViewItemContent,
  TreeViewItemTrigger,
} from '@/components/ui/tree-view'
import { SEMANTIC_TOKENS, type TileTone } from '@/lib/tokens'

export interface AiWorkspaceTreeNode {
  path: string
  name: string
  type: 'file' | 'folder'
  status?: 'added' | 'modified' | 'deleted'
  children?: AiWorkspaceTreeNode[]
}

export interface AiWorkspaceFileEntry {
  path: string
  language: string
  code: string
  diff?: boolean
}

export interface AiWorkspaceConsoleCardProps extends CardTileProps {
  title?: string
  subtitle?: string
  tree: AiWorkspaceTreeNode[]
  files: Record<string, AiWorkspaceFileEntry>
  defaultPath: string
  terminalCommand?: string
  terminalOutput?: string
  tone?: TileTone
}

export function AiWorkspaceConsoleCard({
  title = '代码变更',
  subtitle,
  tree,
  files,
  defaultPath,
  terminalCommand = 'pnpm run typecheck && pnpm test',
  terminalOutput = '✓ 0 TypeScript diagnostics\n✓ 42/42 assertions passed in 1.18s',
  tone = 'white',
  size = 'f',
  className,
  ...props
}: AiWorkspaceConsoleCardProps) {
  const [selectedPath, setSelectedPath] = React.useState(defaultPath)
  const activeFile = files[selectedPath] ?? Object.values(files)[0]

  const renderTreeNode = (node: AiWorkspaceTreeNode) => {
    const isFolder = node.type === 'folder'
    const badge =
      node.status === 'added'
        ? { label: 'A', color: SEMANTIC_TOKENS.normal.ink, bg: SEMANTIC_TOKENS.normal.pillBg }
        : node.status === 'modified'
          ? { label: 'M', color: SEMANTIC_TOKENS.warning.ink, bg: SEMANTIC_TOKENS.warning.pillBg }
          : node.status === 'deleted'
            ? { label: 'D', color: SEMANTIC_TOKENS.error.ink, bg: SEMANTIC_TOKENS.error.pillBg }
            : null

    return (
      <TreeViewItem key={node.path} id={node.path} branch={isFolder}>
        <TreeViewItemTrigger
          icon={
            isFolder ? undefined : (
              <FileCode size={14} weight="duotone" className="shrink-0 text-glaze-periwinkle-500" />
            )
          }
          className="text-[12px]"
        >
          <span className="truncate font-glaze-mono">{node.name}</span>
          {badge && (
            <span
              className="ml-auto shrink-0 rounded-full px-1.5 py-0.5 font-glaze-mono text-[12px] font-semibold"
              style={{ backgroundColor: badge.bg, color: badge.color }}
            >
              {badge.label}
            </span>
          )}
        </TreeViewItemTrigger>
        {isFolder && node.children && (
          <TreeViewItemContent>{node.children.map(renderTreeNode)}</TreeViewItemContent>
        )}
      </TreeViewItem>
    )
  }

  return (
    <Tile size={size} tone={tone} className={cn('gap-4', className)} data-slot="ai-workspace-console-card" {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-glaze-display text-[22px] font-semibold">{title}</span>
          {subtitle && <p className="m-0 mt-0.5 text-[14px] text-(--tile-soft)">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          <HueTag hue="mint" size="sm">
            +3 新增
          </HueTag>
          <HueTag hue="peach" size="sm">
            1 修改
          </HueTag>
          <StatusPill status="normal" size="sm">测试通过</StatusPill>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-4">
          <TreeView
            selectedId={selectedPath}
            onSelectedChange={(p) => {
              if (files[p]) setSelectedPath(p)
            }}
            defaultExpandedIds={['registry', 'registry/ai']}
          >
            {tree.map(renderTreeNode)}
          </TreeView>
          <AiTerminal
            command={terminalCommand}
            output={terminalOutput}
            status="success"
            exitCode={0}
            className="max-h-[201px]"
          />
        </div>

        <div className="lg:col-span-8">
          {activeFile && (
            <AiArtifact className="bg-glaze-n25/60">
              <AiArtifactHeader>
                <AiArtifactHeading>
                  <AiArtifactTitle badge={activeFile.language.toUpperCase()}>
                    {activeFile.path.split('/').pop() ?? activeFile.path}
                  </AiArtifactTitle>
                  <AiArtifactDescription>{activeFile.path}</AiArtifactDescription>
                </AiArtifactHeading>
                <AiArtifactActions>
                  <CopyButton value={activeFile.code} />
                </AiArtifactActions>
              </AiArtifactHeader>
              <AiArtifactContent>
                <AiCodeBlock
                  code={activeFile.code}
                  language={activeFile.language}
                  diff={activeFile.diff}
                >
                  <AiCodeBlockHeader>
                    <AiCodeBlockTitle>{activeFile.path}</AiCodeBlockTitle>
                    <AiCodeBlockActions>
                      <AiCodeBlockWrapButton />
                      <AiCodeBlockCopyButton />
                    </AiCodeBlockActions>
                  </AiCodeBlockHeader>
                  <AiCodeBlockContent className="max-h-75" />
                </AiCodeBlock>
              </AiArtifactContent>
            </AiArtifact>
          )}
        </div>
      </div>
    </Tile>
  )
}
