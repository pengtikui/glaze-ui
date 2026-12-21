import * as React from 'react'
import { Check, Copy } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useToast } from '@/components/ui/toast'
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
  const toast = useToast()
  const locale = useLocale()
  const ui = getUi(locale)
  const [copied, setCopied] = React.useState(false)
  const bodyRef = React.useRef<HTMLDivElement | null>(null)
  const trimmed = code?.trim()

  const handleCopy = () => {
    const text = trimmed ?? bodyRef.current?.textContent?.trim()
    if (!text) return
    navigator.clipboard?.writeText(text).catch(() => {})
    setCopied(true)
    toast({ title: ui.common.copiedCodeToast, description: filename || language.toUpperCase(), status: 'normal' })
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div
      className={cn(
        'overflow-hidden rounded-[20px] bg-(--docs-code-surface) text-[#E6EAF2]',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-white/8 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="font-glaze-mono text-[12px] font-medium text-[#9CA3B5]">
            {filename || language}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-white/8 px-3 py-1 text-[12px] font-medium text-[#D5DAE5] transition-colors hover:bg-white/14 hover:text-white"
        >
          {copied ? <Check size={13} weight="bold" className="text-glaze-aqua-300" /> : <Copy size={13} />}
          <span>{copied ? ui.common.copied : ui.common.copy}</span>
        </button>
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
          className="docs-code-scroll m-0 overflow-auto p-4 font-glaze-mono text-[13px] leading-6 text-[#E6EAF2]"
          style={maxHeight ? { maxHeight } : undefined}
        >
          <code>{trimmed}</code>
        </pre>
      ) : (
        <div
          role="status"
          className="flex items-center p-4 font-glaze-mono text-[13px] leading-6 text-[#9CA3B5]"
          style={{ minHeight: maxHeight ? Math.min(maxHeight, 160) : 96 }}
        >
          {ui.common.loadingSource}
        </div>
      )}
    </div>
  )
}
