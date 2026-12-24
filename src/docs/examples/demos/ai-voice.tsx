import * as React from 'react'
import {
  AiVoiceBar,
  AiVoiceBarDuration,
  AiVoiceBarLabel,
  AiVoiceBarStop,
  AiVoiceBarWaveform,
  AiVoiceCaption,
  AiVoiceOrb,
  type AiVoiceState,
} from '@/components/ui/ai-voice'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function AiVoiceDemo() {
  const [state, setState] = React.useState<AiVoiceState>('listening')
  const states: AiVoiceState[] = ['idle', 'connecting', 'listening', 'thinking', 'speaking']
  const cycle = () => {
    const idx = states.indexOf(state)
    setState(states[(idx + 1) % states.length]!)
  }
  return (
    <div className="flex flex-col items-center gap-4">
      <AiVoiceOrb state={state} level={state === 'listening' ? 0.65 : state === 'speaking' ? 0.8 : 0} onClick={cycle} />
      <AiVoiceCaption>
        {state === 'idle' ? '点击球体切换语音状态' : '正在分析今天华东集群的延迟曲线…'}
      </AiVoiceCaption>
      <AiVoiceBar state={state}>
        <AiVoiceBarLabel />
        <AiVoiceBarWaveform />
        <AiVoiceBarDuration>00:12</AiVoiceBarDuration>
        <AiVoiceBarStop onClick={() => setState('idle')} />
      </AiVoiceBar>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <AiVoiceDemo />,
    code: `import {
  AiVoiceBar,
  AiVoiceBarDuration,
  AiVoiceBarLabel,
  AiVoiceBarStop,
  AiVoiceBarWaveform,
  AiVoiceCaption,
  AiVoiceOrb,
} from '@/components/ui/ai-voice'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <AiVoiceOrb state="listening" level={0.65} />
      <AiVoiceCaption>正在分析今天华东集群的延迟曲线…</AiVoiceCaption>
      <AiVoiceBar state="listening">
        <AiVoiceBarLabel />
        <AiVoiceBarWaveform />
        <AiVoiceBarDuration>00:12</AiVoiceBarDuration>
        <AiVoiceBarStop onClick={stop} />
      </AiVoiceBar>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'states-hues-and-bars',
      title: '五种状态、尺寸色系与自定义波形',
      description: 'AiVoiceOrb 支持 size、hue 与 5 种语音状态；AiVoiceBarWaveform 用 bars 传音量。',
      render: () => (
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-6">
            {(
              [
                ['idle', 'sky', '待机'],
                ['connecting', 'lilac', '连接中'],
                ['listening', 'accent', '聆听中'],
                ['thinking', 'peach', '思考中'],
                ['speaking', 'mint', '播报中'],
              ] as const
            ).map(([st, hue, label]) => (
              <div key={st} className="flex flex-col items-center gap-2">
                <AiVoiceOrb state={st} hue={hue} size={64} level={st === 'listening' || st === 'speaking' ? 0.7 : 0} />
                <span className="text-xs font-medium text-glaze-n600">{label}</span>
              </div>
            ))}
          </div>
          <AiVoiceBar state="speaking" hue="mint">
            <AiVoiceBarLabel />
            <AiVoiceBarWaveform bars={[0.3, 0.7, 0.95, 0.6, 0.85, 0.45, 0.75, 0.35]} />
          </AiVoiceBar>
        </div>
      ),
      code: `import {
  AiVoiceBar,
  AiVoiceBarLabel,
  AiVoiceBarWaveform,
  AiVoiceOrb,
} from '@/components/ui/ai-voice'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-6">
        <AiVoiceOrb state="idle" hue="sky" size={64} />
        <AiVoiceOrb state="connecting" hue="lilac" size={64} />
        <AiVoiceOrb state="listening" hue="accent" size={64} level={0.7} />
        <AiVoiceOrb state="thinking" hue="peach" size={64} />
        <AiVoiceOrb state="speaking" hue="mint" size={64} level={0.7} />
      </div>
      <AiVoiceBar state="speaking" hue="mint">
        <AiVoiceBarLabel />
        <AiVoiceBarWaveform bars={[0.3, 0.7, 0.95, 0.6, 0.85, 0.45]} />
      </AiVoiceBar>
    </div>
  )
}`,
    },
  ],
}

export default demo
