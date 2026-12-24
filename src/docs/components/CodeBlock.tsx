import * as React from 'react'
import { cn } from 'cn'
import { SiteCopyButton } from '@/docs/components/SiteCopyButton'
import { getUi } from '@/docs/i18n/ui'
import { useLocale } from '@/docs/router'

export interface CodeBlockProps {
  /** Raw source for the copy button; falls back to the rendered text when omitted. */
  code?: string
  /**
   * Shiki HTML produced at build time (page frontmatter or `/source/*.json`).
   * While it is missing the block shows the plain code, or a placeholder if that is missing too.
   */
  highlightedHtml?: string
  language?: 'tsx' | 'ts' | 'bash' | 'json' | 'css' | 'markdown' | 'html' | 'text'
  filename?: string
  maxHeight?: number
  className?: string
}

export function CodeBlock({
  code,
  highlightedHtml,
  language = 'tsx',
  filename,
  maxHeight,
  className,
}: CodeBlockProps) {
  const locale = useLocale()
  const ui = getUi(locale)
  const bodyRef = React.useRef<HTMLDivElement | null>(null)
  const trimmed = code?.trim()

  return (
    <div
      className={cn(
        'glaze-on-dark overflow-hidden rounded-inner bg-(--docs-code-surface) text-glaze-n100',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-glaze-n0/10 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="font-glaze-mono text-xs font-medium text-glaze-n400">
            {filename || language}
          </span>
        </div>
        <SiteCopyButton
          value={() => trimmed ?? bodyRef.current?.textContent?.trim() ?? ''}
          disabled={!trimmed && !highlightedHtml}
          toastTitle={ui.common.copiedCodeToast}
          toastDescription={filename || language.toUpperCase()}
          variant="dark-surface"
          className="h-7"
        />
      </div>
      {highlightedHtml ? (
        <div
          ref={bodyRef}
          className="docs-codeblock-body docs-code-scroll overflow-auto"
          style={maxHeight ? { maxHeight } : undefined}
          dangerouslySetInnerHTML={{ __html: highlightedHtml }}
        />
      ) : trimmed ? (
        <pre
          className="docs-code-scroll m-0 overflow-auto p-4 font-glaze-mono text-sm leading-6 text-glaze-n100"
          style={maxHeight ? { maxHeight } : undefined}
        >
          <code>{trimmed}</code>
        </pre>
      ) : (
        <div
          role="status"
          className="flex items-center p-4 font-glaze-mono text-sm leading-6 text-glaze-n400"
          style={{ minHeight: maxHeight ? Math.min(maxHeight, 160) : 96 }}
        >
          {ui.common.loadingSource}
        </div>
      )}
    </div>
  )
}
