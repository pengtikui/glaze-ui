import * as React from 'react'
import { cn } from 'cn'
import { CheckCircleIcon, LightningIcon } from '@phosphor-icons/react'
import {
  AiModelSelector,
  AiModelSelectorContent,
  AiModelSelectorGroup,
  AiModelSelectorItem,
  AiModelSelectorLabel,
  AiModelSelectorTrigger,
  type AiModelOption,
} from '@/components/ui/ai-context-meter'
import { HueTag } from '@/components/ui/hue-tag'
import { Progress } from '@/components/ui/progress'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, TileTone } from '@/lib/tokens'

export interface AiModelEvalRow {
  id: string
  name: string
  provider: string
  contextWindow: string
  tag: string
  hue: Hue
  ttft: string
  throughput: string
  costPer1M: string
  reasoningScore: number
  codingScore: number
  status: 'normal' | 'info' | 'warning'
}

export interface AiModelEvalCardProps extends CardTileProps {
  /** Heading of the card */
  title?: string
  /** Line under the heading, omit to hide */
  subtitle?: string
  /** Models to compare, one table row each */
  rows: AiModelEvalRow[]
  /** Id of the default model at first, falls back to the first row */
  defaultModelId?: string
  /** Called with the model id when a row or a menu item is picked as default */
  onSelectDefault?: (modelId: string) => void
  /** Card background */
  tone?: TileTone
}

export function AiModelEvalCard({
  title = '模型评测',
  subtitle,
  rows,
  defaultModelId,
  onSelectDefault,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: AiModelEvalCardProps) {
  const [activeId, setActiveId] = React.useState(defaultModelId ?? rows[0]?.id ?? '')

  const modelOptions: AiModelOption[] = rows.map((r) => ({
    id: r.id,
    name: r.name,
    provider: r.provider,
    contextWindow: r.contextWindow,
    tag: r.tag,
    hue: r.hue,
  }))

  const activeModel = modelOptions.find((m) => m.id === activeId) ?? modelOptions[0]

  const handleSelect = (id: string) => {
    setActiveId(id)
    onSelectDefault?.(id)
  }

  return (
    <Tile size={size} tone={tone} className={cn('gap-4', className)} data-slot="ai-model-eval-card" {...props}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="font-glaze-display text-xl font-semibold">{title}</span>
          {subtitle && <p className="m-0 mt-0.5 text-sm text-(--tile-soft)">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-(--tile-soft)">默认模型</span>
          <AiModelSelector value={activeId} onValueChange={handleSelect}>
            <AiModelSelectorTrigger aria-label="选择模型" hue={activeModel?.hue}>{activeModel?.name}</AiModelSelectorTrigger>
            <AiModelSelectorContent side="bottom">
              <AiModelSelectorGroup>
                <AiModelSelectorLabel>选择模型</AiModelSelectorLabel>
                {modelOptions.map((m) => (
                  <AiModelSelectorItem key={m.id} model={m} />
                ))}
              </AiModelSelectorGroup>
            </AiModelSelectorContent>
          </AiModelSelector>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-start text-sm">
          <thead>
            <tr className="border-b border-glaze-n150 text-xs font-medium text-(--tile-soft)">
              <th className="py-2.5 pe-3 text-start">模型</th>
              <th className="px-3 py-2.5 text-start">上下文</th>
              <th className="px-3 py-2.5 text-start">首字延迟</th>
              <th className="px-3 py-2.5 text-start">吞吐</th>
              <th className="px-3 py-2.5 text-start">推理得分</th>
              <th className="px-3 py-2.5 text-start">编程得分</th>
              <th className="px-3 py-2.5 text-start">价格 / 1M</th>
              <th className="py-2.5 ps-3 text-end">状态</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-glaze-n50">
            {rows.map((row) => {
              const isDefault = row.id === activeId
              return (
                <tr
                  key={row.id}
                  onClick={() => handleSelect(row.id)}
                  className={
                    isDefault
                      ? 'cursor-pointer bg-glaze-accent-50/75 transition-colors'
                      : 'cursor-pointer transition-colors hover:bg-glaze-n25'
                  }
                >
                  <td className="py-3 pe-3">
                    <div className="flex items-center gap-2">
                      {isDefault ? (
                        <CheckCircleIcon size={15} weight="fill" className="shrink-0 text-glaze-accent-700" />
                      ) : (
                        <LightningIcon size={14} weight="duotone" className="shrink-0 text-(--tile-soft)" />
                      )}
                      <span className="font-bold text-(--tile-ink)">{row.name}</span>
                      <HueTag hue={row.hue} size="xs">
                        {row.tag}
                      </HueTag>
                    </div>
                  </td>
                  <td className="px-3 py-3 font-glaze-mono text-xs text-(--tile-soft)">
                    {row.contextWindow}
                  </td>
                  <td className="px-3 py-3 font-glaze-mono font-semibold text-(--tile-ink)">
                    {row.ttft}
                  </td>
                  <td className="px-3 py-3 font-glaze-mono text-(--tile-soft)">{row.throughput}</td>
                  <td className="w-36 px-3 py-3">
                    <div className="flex items-center gap-2">
                      <Progress aria-label={`${row.name} 推理得分`} value={row.reasoningScore} hue={row.hue} size="sm" />
                      <span className="w-8 font-glaze-mono text-xs font-medium">
                        {row.reasoningScore}
                      </span>
                    </div>
                  </td>
                  <td className="w-36 px-3 py-3">
                    <div className="flex items-center gap-2">
                      <Progress aria-label={`${row.name} 编程得分`} value={row.codingScore} hue="aqua" size="sm" />
                      <span className="w-8 font-glaze-mono text-xs font-medium">
                        {row.codingScore}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3 font-glaze-mono text-xs font-medium text-(--tile-ink)">
                    {row.costPer1M}
                  </td>
                  <td className="py-3 ps-3 text-end">
                    <StatusPill status={row.status} size="sm">{isDefault ? '默认' : '可用'}</StatusPill>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </Tile>
  )
}
