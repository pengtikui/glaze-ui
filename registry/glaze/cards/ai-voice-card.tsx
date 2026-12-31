import * as React from 'react'
import { MicrophoneIcon, MicrophoneSlashIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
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
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { TILE_THEMES, alpha, glass, type Hue } from '@/lib/tokens'

export interface AiVoiceCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Card title */
  title?: string
  /** Model or session label (e.g. Realtime · 4o) */
  modelLabel?: string
  /** Live captions or current reply text */
  caption?: string
  /** Current voice state (controlled) */
  state?: AiVoiceState
  /** Default voice state (uncontrolled) */
  defaultState?: AiVoiceState
  /** Called when the voice state changes */
  onStateChange?: (state: AiVoiceState) => void
  /** Call timer text (e.g. 00:18) */
  duration?: string
  /** Hue of the voice orb and level bars */
  hue?: Hue
}

const STATE_CYCLE: Record<AiVoiceState, AiVoiceState> = {
  idle: 'listening',
  connecting: 'listening',
  listening: 'thinking',
  thinking: 'speaking',
  speaking: 'idle',
}

const DEFAULT_CAPTIONS: Record<AiVoiceState, string> = {
  idle: '点击声波球开始语音',
  connecting: '正在建立语音连接…',
  listening: '正在聆听…',
  thinking: '正在整理回答…',
  speaking: '正在播报回答…',
}

export function AiVoiceCard({
  title = '语音对话',
  modelLabel,
  caption,
  state: controlledState,
  defaultState = 'idle',
  onStateChange,
  duration,
  hue = 'accent',
  size = 'w',
  tone = 'white',
  className,
  ...props
}: AiVoiceCardProps) {
  const theme = TILE_THEMES[tone]
  const [uncontrolledState, setUncontrolledState] = React.useState<AiVoiceState>(defaultState)
  const currentState = controlledState !== undefined ? controlledState : uncontrolledState

  const setVoiceState = React.useCallback(
    (next: AiVoiceState) => {
      if (controlledState === undefined) setUncontrolledState(next)
      onStateChange?.(next)
    },
    [controlledState, onStateChange],
  )

  const handleOrbClick = () => {
    setVoiceState(STATE_CYCLE[currentState])
  }

  const handleMuteToggle = () => {
    setVoiceState(currentState === 'idle' ? 'listening' : 'idle')
  }

  const isMuted = currentState === 'idle'
  const level = currentState === 'listening' ? 0.65 : currentState === 'speaking' ? 0.8 : 0

  const pillBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? theme.track
      : glass(0.65)

  const tall = size === 't'

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="ai-voice-card"
      className={cn('justify-between gap-4', className)}
      {...props}
    >
      <div className={cn('flex justify-between gap-3', tall ? 'items-start' : 'items-center')}>
        <div className={cn('flex min-w-0', tall ? 'flex-col items-start gap-1' : 'items-center gap-2')}>
          <span className="truncate font-glaze-display text-base font-semibold">{title}</span>
          {modelLabel && (
            <span
              className="shrink-0 rounded-full px-2.5 py-0.5 font-glaze-mono text-xs font-medium"
              style={{ backgroundColor: pillBg, color: theme.soft }}
            >
              {modelLabel}
            </span>
          )}
        </div>

        <button
          type="button"
          aria-label={isMuted ? '开启麦克风' : '静音并暂停'}
          aria-pressed={isMuted}
          onClick={handleMuteToggle}
          className={cn(
            'glaze-hit-area inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none transition-colors focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
            PRESS_CLASS,
          )}
          style={{
            backgroundColor: isMuted ? pillBg : theme.ink,
            color: isMuted ? theme.soft : theme.dark ? theme.bg : theme.onInk,
          }}
        >
          {isMuted ? (
            <MicrophoneSlashIcon size={15} weight="duotone" />
          ) : (
            <MicrophoneIcon size={15} weight="fill" />
          )}
        </button>
      </div>

      <div className={cn('flex items-center', tall ? 'flex-1 flex-col justify-center gap-6' : 'gap-5')}>
        <AiVoiceOrb
          state={currentState}
          level={level}
          hue={hue}
          size={tall ? 132 : 84}
          onClick={handleOrbClick}
          className="shrink-0"
        />

        <div className={cn('flex min-w-0 flex-col gap-2.5', tall ? 'w-full items-center' : 'flex-1')}>
          <AiVoiceCaption
            className={cn('max-w-none', !tall && 'text-start')}
            style={{ color: caption ? theme.ink : theme.soft }}
          >
            {caption ?? DEFAULT_CAPTIONS[currentState]}
          </AiVoiceCaption>

          <AiVoiceBar
            state={currentState}
            hue={hue}
            className="w-fit max-w-full"
            style={
              !theme.dark && theme.id !== 'white' ? { backgroundColor: glass(0.65) } : undefined
            }
          >
            <AiVoiceBarLabel />
            {!tall && <AiVoiceBarWaveform />}
            {duration && <AiVoiceBarDuration>{duration}</AiVoiceBarDuration>}
            {!isMuted && <AiVoiceBarStop onClick={() => setVoiceState('idle')} />}
          </AiVoiceBar>
        </div>
      </div>
    </Tile>
  )
}
