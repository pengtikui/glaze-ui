import * as React from 'react'
import { PauseIcon, PlayIcon, TrashIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { ScrubSlider, ScrubSliderInput, ScrubSliderLabel } from '@/components/ui/scrub-slider'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface StepSequencerCardProps extends Omit<CardTileProps<'f'>, 'tone'> {
  /** Name of the pattern, shown next to the play button */
  title: string
  /** Instrument rows of the sequencer; `name` must be unique */
  tracks: SequencerTrack[]
  /** Beats per minute at first */
  defaultTempo?: number
  /** Called when a step is switched on or off */
  onPatternChange?: (patterns: Record<string, number[]>) => void
}

export interface SequencerTrack {
  name: string
  hue: Hue
  /** Built-in sound */
  sound: 'kick' | 'snare' | 'hat' | 'bass'
  /** Steps that play at first, 0 to 15 */
  steps: number[]
}

const STEPS = 16

/** Four small synth voices, so the card needs no audio files */
function playSound(context: AudioContext, sound: SequencerTrack['sound']) {
  const now = context.currentTime
  const gain = context.createGain()
  gain.connect(context.destination)

  if (sound === 'kick' || sound === 'bass') {
    const tone = context.createOscillator()
    tone.type = sound === 'kick' ? 'sine' : 'triangle'
    tone.frequency.setValueAtTime(sound === 'kick' ? 150 : 82, now)
    if (sound === 'kick') tone.frequency.exponentialRampToValueAtTime(45, now + 0.12)
    gain.gain.setValueAtTime(sound === 'kick' ? 0.7 : 0.35, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28)
    tone.connect(gain)
    tone.start(now)
    tone.stop(now + 0.3)
    return
  }

  const length = sound === 'snare' ? 0.16 : 0.05
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * length), context.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
  const noise = context.createBufferSource()
  noise.buffer = buffer
  const filter = context.createBiquadFilter()
  filter.type = 'highpass'
  filter.frequency.value = sound === 'snare' ? 1400 : 7000
  gain.gain.setValueAtTime(sound === 'snare' ? 0.3 : 0.14, now)
  gain.gain.exponentialRampToValueAtTime(0.001, now + length)
  noise.connect(filter).connect(gain)
  noise.start(now)
}

export function StepSequencerCard({
  title,
  tracks,
  defaultTempo = 112,
  onPatternChange,
  size = 'f',
  className,
  ...props
}: StepSequencerCardProps) {
  const [patterns, setPatterns] = React.useState<Record<string, number[]>>(() =>
    Object.fromEntries(tracks.map((track) => [track.name, track.steps])),
  )
  const [tempo, setTempo] = React.useState(defaultTempo)
  const [step, setStep] = React.useState<number | null>(null)
  const playing = step !== null
  const audio = React.useRef<AudioContext | null>(null)
  const latest = React.useRef({ patterns, tracks })
  latest.current = { patterns, tracks }

  React.useEffect(() => {
    if (step === null || !audio.current) return
    for (const track of latest.current.tracks) {
      if (latest.current.patterns[track.name]?.includes(step)) playSound(audio.current, track.sound)
    }
    // Sixteenth notes: four steps per beat
    const timer = window.setTimeout(() => setStep((current) => (current === null ? null : (current + 1) % STEPS)), 15000 / tempo)
    return () => window.clearTimeout(timer)
  }, [step, tempo])

  React.useEffect(() => () => void audio.current?.close(), [])

  const change = (next: Record<string, number[]>) => {
    setPatterns(next)
    onPatternChange?.(next)
  }

  const toggle = (name: string, index: number) => {
    const steps = patterns[name] ?? []
    change({ ...patterns, [name]: steps.includes(index) ? steps.filter((item) => item !== index) : [...steps, index] })
  }

  return (
    <Tile size={size} tone="ink" data-slot="step-sequencer-card" className={cn('gap-6', className)} {...props}>
      <div className="flex flex-wrap items-center gap-3">
        <Button
          size="icon"
          aria-label={playing ? '停止' : '播放'}
          className="size-12 bg-glaze-n0 text-glaze-n900 hover:bg-glaze-n100"
          onClick={() => {
            audio.current ??= new AudioContext()
            setStep(playing ? null : 0)
          }}
        >
          {playing ? <PauseIcon size={20} weight="fill" /> : <PlayIcon size={20} weight="fill" />}
        </Button>
        <span className="me-auto text-xl font-semibold">{title}</span>
        <ScrubSlider min={60} max={180} value={tempo} onValueChange={setTempo} className="w-44">
          <ScrubSliderLabel>速度</ScrubSliderLabel>
          <ScrubSliderInput />
        </ScrubSlider>
        <Button size="icon" variant="dark-surface" aria-label="清空" onClick={() => change({})}>
          <TrashIcon size={18} />
        </Button>
      </div>
      <div className="-mx-6 overflow-x-auto px-6 pb-1">
        <div className="flex min-w-2xl flex-col gap-2">
          {tracks.map((track) => (
            <div key={track.name} role="group" aria-label={track.name} className="flex items-center gap-3">
              <span className="w-12 shrink-0 text-sm font-medium">{track.name}</span>
              <div className="grid flex-1 gap-1.5" style={{ gridTemplateColumns: `repeat(${STEPS}, minmax(0, 1fr))` }}>
                {Array.from({ length: STEPS }, (_, i) => {
                  const on = patterns[track.name]?.includes(i) ?? false
                  return (
                    <button
                      key={i}
                      type="button"
                      aria-label={`第 ${i + 1} 拍`}
                      aria-pressed={on}
                      onClick={() => toggle(track.name, i)}
                      className={cn(
                        'h-12 cursor-pointer rounded-item outline-none transition-[background-color,filter] duration-75 focus-visible:ring-2 focus-visible:ring-glaze-n0',
                        !on && (Math.floor(i / 4) % 2 ? 'bg-glaze-n0/8 hover:bg-glaze-n0/20' : 'bg-glaze-n0/14 hover:bg-glaze-n0/25'),
                        step === i && (on ? 'brightness-125' : 'bg-glaze-n0/35'),
                      )}
                      style={on ? { backgroundColor: HUE_PALETTES[track.hue][step === i ? 300 : 500] } : undefined}
                    />
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Tile>
  )
}
