import * as React from 'react'
import {
  AiContextMeter,
  AiContextMeterBreakdown,
  AiContextMeterContent,
  AiContextMeterDetails,
  AiContextMeterHeader,
  AiContextMeterTrigger,
  AiModelSelector,
  AiModelSelectorContent,
  AiModelSelectorGroup,
  AiModelSelectorItem,
  AiModelSelectorLabel,
  AiModelSelectorTrigger,
  type AiModelOption,
} from '@/components/ui/ai-context-meter'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const DEMO_MODELS: AiModelOption[] = [
  { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', contextWindow: '1M', tag: '推理' },
  { id: 'claude-4-sonnet', name: 'Claude 4 Sonnet', provider: 'Anthropic', contextWindow: '200k', tag: '编程' },
  { id: 'gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', contextWindow: '128k', tag: '极速' },
]

function ContextAndModelDemo() {
  const [model, setModel] = React.useState('gemini-3-pro')
  const current = DEMO_MODELS.find((m) => m.id === model)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <AiModelSelector value={model} onValueChange={setModel}>
        <AiModelSelectorTrigger aria-label="选择模型" hue={current?.hue}>{current?.name}</AiModelSelectorTrigger>
        <AiModelSelectorContent side="bottom">
          <AiModelSelectorGroup>
            <AiModelSelectorLabel>选择模型</AiModelSelectorLabel>
            {DEMO_MODELS.map((m) => (
              <AiModelSelectorItem key={m.id} model={m} />
            ))}
          </AiModelSelectorGroup>
        </AiModelSelectorContent>
      </AiModelSelector>
      <AiContextMeter
        usage={{
          usedTokens: 64_200,
          maxTokens: 200_000,
          inputTokens: 24_800,
          cachedTokens: 28_400,
          reasoningTokens: 6_800,
          outputTokens: 4_200,
          estimatedCost: '$0.19',
        }}
      >
        <AiContextMeterTrigger />
        <AiContextMeterContent>
          <AiContextMeterHeader />
          <AiContextMeterBreakdown />
          <AiContextMeterDetails />
        </AiContextMeterContent>
      </AiContextMeter>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <ContextAndModelDemo />,
    code: `import * as React from 'react'
import {
  AiContextMeter,
  AiContextMeterBreakdown,
  AiContextMeterContent,
  AiContextMeterDetails,
  AiContextMeterHeader,
  AiContextMeterTrigger,
  AiModelSelector,
  AiModelSelectorContent,
  AiModelSelectorGroup,
  AiModelSelectorItem,
  AiModelSelectorLabel,
  AiModelSelectorTrigger,
  type AiModelOption,
} from '@/components/ui/ai-context-meter'

const MODELS: AiModelOption[] = [
  { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', contextWindow: '1M', tag: '推理' },
  { id: 'gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', contextWindow: '128k', tag: '极速' },
]

export function Example() {
  const [model, setModel] = React.useState('gemini-3-pro')
  const current = MODELS.find((m) => m.id === model)
  return (
    <>
      <AiModelSelector value={model} onValueChange={setModel}>
        <AiModelSelectorTrigger aria-label="选择模型" hue={current?.hue}>{current?.name}</AiModelSelectorTrigger>
        <AiModelSelectorContent side="bottom">
          <AiModelSelectorGroup>
            <AiModelSelectorLabel>选择模型</AiModelSelectorLabel>
            {MODELS.map((m) => (
              <AiModelSelectorItem key={m.id} model={m} />
            ))}
          </AiModelSelectorGroup>
        </AiModelSelectorContent>
      </AiModelSelector>
      <AiContextMeter usage={{ usedTokens: 64_200, maxTokens: 200_000, inputTokens: 24_800, outputTokens: 4_200 }}>
        <AiContextMeterTrigger />
        <AiContextMeterContent>
          <AiContextMeterHeader />
          <AiContextMeterBreakdown />
          <AiContextMeterDetails />
        </AiContextMeterContent>
      </AiContextMeter>
    </>
  )
}`,
  },
  examples: [
    {
      id: 'thresholds-and-white-surface',
      title: '水位阈值色、白色底面与模型分组',
      description: '用量达 65% 与 85% 自动切警示色；在灰色页面背景上给 Trigger 传 surface="white"。',
      surface: 'canvas',
      render: () => (
        <div className="flex flex-wrap items-center gap-4">
          <AiContextMeter usage={{ usedTokens: 64_000, maxTokens: 200_000, inputTokens: 48_000, outputTokens: 16_000 }}>
            <AiContextMeterTrigger surface="white" />
            <AiContextMeterContent side="bottom">
              <AiContextMeterHeader />
              <AiContextMeterBreakdown />
              <AiContextMeterDetails />
            </AiContextMeterContent>
          </AiContextMeter>
          <AiContextMeter usage={{ usedTokens: 146_000, maxTokens: 200_000, inputTokens: 120_000, outputTokens: 26_000, estimatedCost: '$0.18' }}>
            <AiContextMeterTrigger surface="white" />
            <AiContextMeterContent side="bottom">
              <AiContextMeterHeader />
              <AiContextMeterBreakdown />
              <AiContextMeterDetails />
            </AiContextMeterContent>
          </AiContextMeter>
          <AiContextMeter usage={{ usedTokens: 184_000, maxTokens: 200_000, inputTokens: 158_000, outputTokens: 26_000, cachedTokens: 42_000, estimatedCost: '$0.26' }}>
            <AiContextMeterTrigger surface="white" />
            <AiContextMeterContent side="bottom">
              <AiContextMeterHeader />
              <AiContextMeterBreakdown />
              <AiContextMeterDetails />
            </AiContextMeterContent>
          </AiContextMeter>
        </div>
      ),
      code: `import {
  AiContextMeter,
  AiContextMeterBreakdown,
  AiContextMeterContent,
  AiContextMeterDetails,
  AiContextMeterHeader,
  AiContextMeterTrigger,
} from '@/components/ui/ai-context-meter'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <AiContextMeter usage={{ usedTokens: 64_000, maxTokens: 200_000 }}>
        <AiContextMeterTrigger surface="white" />
        <AiContextMeterContent side="bottom">
          <AiContextMeterHeader />
          <AiContextMeterBreakdown />
          <AiContextMeterDetails />
        </AiContextMeterContent>
      </AiContextMeter>
      <AiContextMeter usage={{ usedTokens: 146_000, maxTokens: 200_000 }}>
        <AiContextMeterTrigger surface="white" />
        <AiContextMeterContent side="bottom">
          <AiContextMeterHeader />
          <AiContextMeterBreakdown />
        </AiContextMeterContent>
      </AiContextMeter>
      <AiContextMeter usage={{ usedTokens: 184_000, maxTokens: 200_000, cachedTokens: 42_000 }}>
        <AiContextMeterTrigger surface="white" />
        <AiContextMeterContent side="bottom">
          <AiContextMeterHeader />
          <AiContextMeterBreakdown />
        </AiContextMeterContent>
      </AiContextMeter>
    </div>
  )
}`,
    },
  ],
}

export default demo
