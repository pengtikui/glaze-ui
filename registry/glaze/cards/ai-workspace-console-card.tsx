import * as React from 'react'
import {
  AiArtifact,
  AiArtifactActions,
  AiArtifactContent,
  AiArtifactDescription,
  AiArtifactHeader,
  AiArtifactHeading,
  AiArtifactTitle,
  AiFileTree,
  type AiFileTreeNode,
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
import { Tile } from '@/components/ui/tile'
import type { TileTone } from '@/lib/tokens'

export interface AiWorkspaceFileEntry {
  path: string
  language: string
  code: string
  diff?: boolean
}

export interface AiWorkspaceConsoleCardProps {
  title?: string
  subtitle?: string
  tree: AiFileTreeNode[]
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
}: AiWorkspaceConsoleCardProps) {
  const [selectedPath, setSelectedPath] = React.useState(defaultPath)
  const activeFile = files[selectedPath] ?? Object.values(files)[0]

  return (
    <Tile size="f" tone={tone} className="gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-glaze-display text-[22px] font-semibold">{title}</span>
          {subtitle && <p className="m-0 mt-0.5 text-[14px] text-glaze-n600">{subtitle}</p>}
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
          <AiFileTree
            nodes={tree}
            selectedPath={selectedPath}
            onSelectPath={(p) => {
              if (files[p]) setSelectedPath(p)
            }}
            defaultExpanded={['registry', 'registry/ai']}
          />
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
