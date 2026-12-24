import * as React from 'react'
import { cn } from 'cn'
import { CheckCircle, Lightning } from '@phosphor-icons/react'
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
  title?: string
  subtitle?: string
  rows: AiModelEvalRow[]
  defaultModelId?: string
  onSelectDefault?: (modelId: string) => void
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
          <span className="font-glaze-display text-[22px] font-semibold">{title}</span>
          {subtitle && <p className="m-0 mt-0.5 text-[14px] text-(--tile-soft)">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[12px] font-semibold text-(--tile-soft)">默认模型</span>
          <AiModelSelector value={activeId} onValueChange={handleSelect}>
            <AiModelSelectorTrigger hue={activeModel?.hue}>{activeModel?.name}</AiModelSelectorTrigger>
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
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-glaze-n150 text-[12px] font-semibold text-(--tile-soft)">
              <th className="py-2.5 pr-3">模型</th>
              <th className="px-3 py-2.5">上下文</th>
              <th className="px-3 py-2.5">首字延迟</th>
              <th className="px-3 py-2.5">吞吐</th>
              <th className="px-3 py-2.5">推理得分</th>
              <th className="px-3 py-2.5">编程得分</th>
              <th className="px-3 py-2.5">价格 / 1M</th>
              <th className="py-2.5 pl-3 text-right">状态</th>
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
                      ? 'cursor-pointer bg-glaze-periwinkle-50/75 transition-colors'
                      : 'cursor-pointer transition-colors hover:bg-glaze-n25'
                  }
                >
                  <td className="py-3 pr-3">
                    <div className="flex items-center gap-2">
                      {isDefault ? (
                        <CheckCircle size={15} weight="fill" className="shrink-0 text-glaze-periwinkle-700" />
                      ) : (
                        <Lightning size={14} weight="duotone" className="shrink-0 text-(--tile-soft)" />
                      )}
                      <span className="font-bold text-(--tile-ink)">{row.name}</span>
                      <HueTag hue={row.hue} size="xs">
                        {row.tag}
                      </HueTag>
                    </div>
                  </td>
                  <td className="px-3 py-3 font-glaze-mono text-[12px] text-(--tile-soft)">
                    {row.contextWindow}
                  </td>
                  <td className="px-3 py-3 font-glaze-mono font-semibold text-(--tile-ink)">
                    {row.ttft}
                  </td>
                  <td className="px-3 py-3 font-glaze-mono text-(--tile-soft)">{row.throughput}</td>
                  <td className="w-36 px-3 py-3">
                    <div className="flex items-center gap-2">
                      <Progress value={row.reasoningScore} hue={row.hue} size="sm" />
                      <span className="w-8 font-glaze-mono text-[12px] font-semibold">
                        {row.reasoningScore}
                      </span>
                    </div>
                  </td>
                  <td className="w-36 px-3 py-3">
                    <div className="flex items-center gap-2">
                      <Progress value={row.codingScore} hue="aqua" size="sm" />
                      <span className="w-8 font-glaze-mono text-[12px] font-semibold">
                        {row.codingScore}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-3 font-glaze-mono text-[12px] font-semibold text-(--tile-ink)">
                    {row.costPer1M}
                  </td>
                  <td className="py-3 pl-3 text-right">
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
