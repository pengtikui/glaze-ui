import * as React from 'react'
import { CaretRightIcon, CheckIcon, CopyIcon, WarningCircleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useCopyToClipboard } from '@/components/ui/copy-button'

export interface JsonViewerProps extends Omit<React.ComponentProps<'div'>, 'children'> {
  /** Any JSON data to display */
  data: unknown
  /** Default expanded depth */
  defaultExpandDepth?: number
  /** Root node name (no key shown when omitted) */
  rootName?: string
  /** Surface: soft light gray block, white plain white block */
  surface?: 'soft' | 'white'
}

function isObjectLike(v: unknown): v is Record<string, unknown> | unknown[] {
  return typeof v === 'object' && v !== null
}

function JsonNode({
  name,
  value,
  path,
  depth,
  defaultExpandDepth,
}: {
  name?: string
  value: unknown
  path: string
  depth: number
  defaultExpandDepth: number
}) {
  const [open, setOpen] = React.useState(depth < defaultExpandDepth)
  const { copied, failed, copy } = useCopyToClipboard({ timeout: 1200 })

  const copyPath = () => {
    void copy(path)
  }

  if (!isObjectLike(value)) {
    let rendered: React.ReactNode
    if (typeof value === 'string') {
      rendered = <span className="text-glaze-mint-700">&quot;{value}&quot;</span>
    } else if (typeof value === 'number') {
      rendered = <span className="text-glaze-accent-700">{value}</span>
    } else if (typeof value === 'boolean') {
      rendered = <span className="text-glaze-peach-700">{String(value)}</span>
    } else if (value === null) {
      rendered = <span className="text-glaze-coral-700">null</span>
    } else {
      rendered = <span className="text-glaze-n500">{String(value)}</span>
    }

    return (
      <div
        className="group flex items-start gap-1.5 rounded-thumb px-1.5 py-0.5 hover:bg-glaze-n50/80"
        style={{ paddingInlineStart: 6 + depth * 14 }}
      >
        <span className="w-3 shrink-0" />
        {name !== undefined && (
          <span className="shrink-0 text-glaze-sky-900">
            {name}
            <span className="text-glaze-n500">:</span>
          </span>
        )}
        <span className="min-w-0 break-all">{rendered}</span>
        <button
          type="button"
          title={`复制路径 ${path}`}
          aria-label={`复制路径 ${path}`}
          onClick={copyPath}
          className="glaze-hit-area [--glaze-hit-size:32px] ml-auto inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 opacity-0 transition-opacity hover:bg-glaze-n100 hover:text-glaze-n900 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
        >
          {copied ? (
            <CheckIcon size={11} weight="bold" />
          ) : failed ? (
            <WarningCircleIcon size={11} weight="bold" />
          ) : (
            <CopyIcon size={11} />
          )}
        </button>
      </div>
    )
  }

  const isArr = Array.isArray(value)
  const entries = isArr
    ? value.map((item, i) => [String(i), item] as const)
    : Object.entries(value)
  const openBracket = isArr ? '[' : '{'
  const closeBracket = isArr ? ']' : '}'

  return (
    <div className="flex flex-col">
      <div
        className="group flex items-center gap-1.5 rounded-thumb px-1.5 py-0.5 hover:bg-glaze-n50/80"
        style={{ paddingInlineStart: 6 + depth * 14 }}
      >
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="glaze-focus flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 rounded-thumb text-start select-none"
        >
          <span className="sr-only">{path}</span>
          <CaretRightIcon
            size={12}
            weight="bold"
            className={cn(
              'w-3 shrink-0 text-glaze-n500 transition-transform duration-150',
              open && 'rotate-90',
            )}
          />
          {name !== undefined && (
            <span className="text-glaze-sky-900">
              {name}
              <span className="text-glaze-n500">:</span>
            </span>
          )}
          <span className="text-glaze-n600">{openBracket}</span>
          {!open && (
            <span className="rounded-full bg-glaze-n100 px-1.5 text-2xs text-glaze-n700">
              {entries.length} {isArr ? '项' : '键'}
            </span>
          )}
          {!open && <span className="text-glaze-n600">{closeBracket}</span>}
        </button>
        <button
          type="button"
          title={`复制路径 ${path}`}
          aria-label={`复制路径 ${path}`}
          onClick={copyPath}
          className="glaze-hit-area [--glaze-hit-size:32px] ml-auto inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full text-glaze-n500 opacity-0 transition-opacity hover:bg-glaze-n100 hover:text-glaze-n900 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
        >
          {copied ? (
            <CheckIcon size={11} weight="bold" />
          ) : failed ? (
            <WarningCircleIcon size={11} weight="bold" />
          ) : (
            <CopyIcon size={11} />
          )}
        </button>
      </div>

      {open && (
        <>
          {entries.map(([k, v]) => (
            <JsonNode
              key={k}
              name={isArr ? undefined : k}
              value={v}
              path={isArr ? `${path}[${k}]` : `${path}.${k}`}
              depth={depth + 1}
              defaultExpandDepth={defaultExpandDepth}
            />
          ))}
          <div className="px-1.5 py-0.5 text-glaze-n600" style={{ paddingInlineStart: 20 + depth * 14 }}>
            {closeBracket}
          </div>
        </>
      )}
    </div>
  )
}

export function JsonViewer({
  data,
  defaultExpandDepth = 2,
  rootName,
  surface = 'soft',
  className,
  ...props
}: JsonViewerProps) {
  return (
    <div
      data-slot="json-viewer"
      dir="ltr"
      data-surface={surface}
      className={cn(
        'w-full overflow-x-auto rounded-item p-3 font-glaze-mono text-xs leading-relaxed',
        surface === 'white' ? 'bg-glaze-n0' : 'bg-glaze-n25',
        className,
      )}
      {...props}
    >
      <JsonNode
        name={rootName}
        value={data}
        path="$"
        depth={0}
        defaultExpandDepth={defaultExpandDepth}
      />
    </div>
  )
}
