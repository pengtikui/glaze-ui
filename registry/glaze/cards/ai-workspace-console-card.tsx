import * as React from 'react'
import { cn } from 'cn'
import { FileCodeIcon } from '@phosphor-icons/react'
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

export interface AiWorkspaceConsoleCardProps extends CardTileProps<'f'> {
  /** Heading of the card */
  title?: string
  /** Line under the heading; omit to hide it */
  subtitle?: string
  /** Root nodes of the file tree */
  tree: AiWorkspaceTreeNode[]
  /** File contents keyed by the `path` of their tree node */
  files: Record<string, AiWorkspaceFileEntry>
  /** Key in `files` of the file opened at first */
  defaultPath: string
  /** Command shown in the terminal block; omit to hide the terminal and the tests-passed pill */
  terminalCommand?: string
  /** Output shown under the command, lines separated by `\n` */
  terminalOutput?: string
  /** Card background */
  tone?: TileTone
}

/** Number of files with the given status anywhere in the tree. */
function countByStatus(nodes: AiWorkspaceTreeNode[], status: AiWorkspaceTreeNode['status']): number {
  return nodes.reduce(
    (sum, node) => sum + (node.status === status ? 1 : 0) + countByStatus(node.children ?? [], status),
    0,
  )
}

/** Paths of the folders that lead to `path`, outermost first; `null` when the tree does not hold it. */
function foldersTo(nodes: AiWorkspaceTreeNode[], path: string): string[] | null {
  for (const node of nodes) {
    if (node.path === path) return []
    const rest = node.children ? foldersTo(node.children, path) : null
    if (rest) return [node.path, ...rest]
  }
  return null
}

export function AiWorkspaceConsoleCard({
  title = '代码变更',
  subtitle,
  tree,
  files,
  defaultPath,
  terminalCommand,
  terminalOutput,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: AiWorkspaceConsoleCardProps) {
  const [selectedPath, setSelectedPath] = React.useState(defaultPath)
  const activeFile = files[selectedPath] ?? Object.values(files)[0]
  const added = countByStatus(tree, 'added')
  const modified = countByStatus(tree, 'modified')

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
      <TreeViewItem key={node.path} value={node.path} branch={isFolder}>
        <TreeViewItemTrigger
          icon={
            isFolder ? undefined : (
              <FileCodeIcon size={14} weight="duotone" className="shrink-0 text-glaze-periwinkle-500" />
            )
          }
          className="text-xs"
        >
          <span className="truncate font-glaze-mono">{node.name}</span>
          {badge && (
            <span
              className="ms-auto shrink-0 rounded-full px-1.5 py-0.5 font-glaze-mono text-xs font-medium"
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
    <Tile size={size} tone={tone} className={cn('@container gap-4', className)} data-slot="ai-workspace-console-card" {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-glaze-display text-xl font-semibold">{title}</span>
          {subtitle && <p className="m-0 mt-0.5 text-sm text-(--tile-soft)">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          {added > 0 && (
            <HueTag hue="mint" size="sm">
              +{added} 新增
            </HueTag>
          )}
          {modified > 0 && (
            <HueTag hue="peach" size="sm">
              {modified} 修改
            </HueTag>
          )}
          {terminalCommand && <StatusPill status="normal" size="sm">测试通过</StatusPill>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 @3xl:grid-cols-12">
        <div className="flex flex-col gap-3 @3xl:col-span-4">
          <TreeView
            value={selectedPath}
            onValueChange={(p) => {
              if (files[p]) setSelectedPath(p)
            }}
            defaultExpanded={foldersTo(tree, defaultPath) ?? []}
          >
            {tree.map(renderTreeNode)}
          </TreeView>
          {terminalCommand && (
            <AiTerminal
              command={terminalCommand}
              output={terminalOutput ?? ''}
              status="success"
              exitCode={0}
              className="max-h-[201px]"
            />
          )}
        </div>

        <div className="@3xl:col-span-8">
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
