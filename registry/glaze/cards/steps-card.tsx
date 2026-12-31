import { cn } from 'cn'
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
} from '@/components/ui/stepper'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface StepsCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Heading of the card */
  title: string
  /** Step names in order */
  steps: string[]
  /** 0-based index of the current active step */
  currentStep: number
  /** Card background */
  tone?: TileTone
}

export function StepsCard({
  title,
  steps,
  currentStep,
  tone = 'aqua',
  size = 'w',
  className,
  ...props
}: StepsCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile size={size} tone={tone} data-slot="steps-card" className={cn('gap-5', className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-base font-semibold">{title}</span>
        <span className="text-sm" style={{ color: theme.soft }}>
          第 {currentStep + 1} 步 / 共 {steps.length} 步
        </span>
      </div>
      <Stepper value={currentStep} orientation={size === 't' ? 'vertical' : 'horizontal'} className={size === 't' ? 'flex-1' : undefined}>
        {steps.map((name, i) => (
          <StepperItem key={i} value={i} className={size === 't' ? 'flex-1 last:flex-none' : undefined}>
            <StepperSeparator />
            <StepperIndicator />
            <StepperContent>
              <StepperTitle>{name}</StepperTitle>
            </StepperContent>
          </StepperItem>
        ))}
      </Stepper>
    </Tile>
  )
}
