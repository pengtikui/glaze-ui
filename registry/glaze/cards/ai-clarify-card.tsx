import { cn } from 'cn'
import {
  AiClarifyingQuestion,
  AiClarifyingQuestionAnswer,
  AiClarifyingQuestionDescription,
  AiClarifyingQuestionEdit,
  AiClarifyingQuestionForm,
  AiClarifyingQuestionHeader,
  AiClarifyingQuestionInput,
  AiClarifyingQuestionOption,
  AiClarifyingQuestionOptions,
  AiClarifyingQuestionSubmit,
  AiClarifyingQuestionTitle,
} from '@/components/ui/ai-clarifying-question'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface AiClarifyCardProps extends CardTileProps<'w' | 't' | 'l' | 'f'> {
  /** Clarifying question title */
  title: string
  /** Extra context for the question */
  description?: string
  /** Candidate answers */
  options: AiClarifyOption[]
  /** Whether to show the custom answer input */
  allowCustomInput?: boolean
  /** Placeholder for the custom answer input */
  placeholder?: string
  /** Selected answer (controlled) */
  value?: string
  /** Default answer (uncontrolled) */
  defaultValue?: string
  /** Called when an answer is picked or submitted */
  onValueChange?: (value: string) => void
}

export interface AiClarifyOption {
  /** Option value (submitted as the answer) */
  value: string
  /** Extra description for the option */
  description?: string
  /** Shortcut number key (e.g. 1, 2, 3) */
  shortcut?: string
}

export function AiClarifyCard({
  title,
  description,
  options,
  allowCustomInput = true,
  placeholder,
  value,
  defaultValue,
  onValueChange,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: AiClarifyCardProps) {
  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="ai-clarify-card"
      className={cn('justify-between p-5', className)}
      {...props}
    >
      <AiClarifyingQuestion
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        className="flex-1"
      >
        <AiClarifyingQuestionHeader>
          <AiClarifyingQuestionTitle>{title}</AiClarifyingQuestionTitle>
          {description && (
            <AiClarifyingQuestionDescription>{description}</AiClarifyingQuestionDescription>
          )}
          <AiClarifyingQuestionAnswer />
          <AiClarifyingQuestionEdit />
        </AiClarifyingQuestionHeader>
        <AiClarifyingQuestionOptions>
          {options.map((opt) => (
            <AiClarifyingQuestionOption
              key={opt.value}
              value={opt.value}
              description={opt.description}
              shortcut={opt.shortcut}
            />
          ))}
        </AiClarifyingQuestionOptions>
        {allowCustomInput && (
          <AiClarifyingQuestionForm>
            <AiClarifyingQuestionInput placeholder={placeholder} />
            <AiClarifyingQuestionSubmit />
          </AiClarifyingQuestionForm>
        )}
      </AiClarifyingQuestion>
    </Tile>
  )
}
