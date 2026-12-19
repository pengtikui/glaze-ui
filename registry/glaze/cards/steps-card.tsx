import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
} from '@/components/ui/stepper'
import { Tile } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface StepsCardProps {
  title: string
  steps: string[]
  /** 0-based index of the current active step */
  currentStep: number
  tone?: TileTone
}

export function StepsCard({
  title,
  steps,
  currentStep,
  tone = 'aqua',
}: StepsCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile size="w" tone={tone}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[17px] font-bold">{title}</span>
        <span className="text-[14px]" style={{ color: theme.soft }}>
          第 {currentStep + 1} 步 / 共 {steps.length} 步
        </span>
      </div>
      <Stepper activeStep={currentStep}>
        {steps.map((name, i) => (
          <StepperItem key={i} step={i}>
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
