import {
  AiChainOfThought,
  AiChainOfThoughtContent,
  AiChainOfThoughtHeader,
  AiChainOfThoughtSearchResult,
  AiChainOfThoughtSearchResults,
  AiChainOfThoughtStep,
  type AiChainStepStatus,
} from '@/components/ui/ai-chain-of-thought'
import { cn } from 'cn'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  AiToolCall,
  AiToolCallContent,
  AiToolCallHeader,
  AiToolCallInput,
  AiToolCallOutput,
  type AiToolCallState,
} from '@/components/ui/ai-tool-call'
import type { TileTone } from '@/lib/tokens'

export interface AiTraceStepItem {
  id: string
  label: string
  description?: string
  status: AiChainStepStatus
  duration?: string
  links?: { label: string; href: string }[]
}

export interface AiTraceToolItem {
  name: string
  title?: string
  state: AiToolCallState
  duration?: string
  input: unknown
  output?: unknown
  errorText?: string
}

export interface AiTraceInspectorCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Text of the collapsible header above the steps */
  summary: string
  /** Reasoning steps in order */
  steps: AiTraceStepItem[]
  /** Tool call shown collapsed below the steps; omit to hide it */
  toolCall?: AiTraceToolItem
  /** Card background */
  tone?: TileTone
}

export function AiTraceInspectorCard({
  title = '执行过程',
  summary,
  steps,
  toolCall,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: AiTraceInspectorCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-3', className)} data-slot="ai-trace-inspector-card" {...props}>
      <span className="font-glaze-display text-base font-semibold">{title}</span>

      <AiChainOfThought defaultOpen>
        <AiChainOfThoughtHeader
          badge={
            <HueTag hue="mint" size="xs">
              {steps.length} 步
            </HueTag>
          }
        >
          {summary}
        </AiChainOfThoughtHeader>
        <AiChainOfThoughtContent>
          {steps.map((step) => (
            <AiChainOfThoughtStep
              key={step.id}
              label={step.label}
              description={step.description}
              status={step.status}
              duration={step.duration}
            >
              {step.links && step.links.length > 0 && (
                <AiChainOfThoughtSearchResults>
                  {step.links.map((link) => (
                    <AiChainOfThoughtSearchResult key={link.label} href={link.href}>
                      {link.label}
                    </AiChainOfThoughtSearchResult>
                  ))}
                </AiChainOfThoughtSearchResults>
              )}
            </AiChainOfThoughtStep>
          ))}
        </AiChainOfThoughtContent>
      </AiChainOfThought>

      {toolCall && (
        <AiToolCall defaultOpen={false}>
          <AiToolCallHeader
            name={toolCall.name}
            title={toolCall.title}
            state={toolCall.state}
            duration={toolCall.duration}
          />
          <AiToolCallContent>
            <AiToolCallInput input={toolCall.input} />
            <AiToolCallOutput output={toolCall.output} errorText={toolCall.errorText} />
          </AiToolCallContent>
        </AiToolCall>
      )}
    </Tile>
  )
}
