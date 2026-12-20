import { cn } from 'cn'
import {
  AiClarifyingQuestion,
  AiClarifyingQuestionHeader,
  AiClarifyingQuestionInput,
  AiClarifyingQuestionOption,
  AiClarifyingQuestionOptions,
} from '@/components/ui/ai-clarifying-question'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface AiClarifyCardProps extends CardTileProps {
  /** 澄清问题标题 */
  title: string
  /** 问题补充说明 */
  description?: string
  /** 候选回答列表 */
  options: AiClarifyOption[]
  /** 是否显示自定义回答输入框 */
  allowCustomInput?: boolean
  /** 自定义输入框占位文案 */
  placeholder?: string
  /** 当前选中的回答（受控） */
  value?: string
  /** 默认回答（非受控） */
  defaultValue?: string
  /** 选择或提交回答后的回调 */
  onValueChange?: (value: string) => void
}

export interface AiClarifyOption {
  /** 选项值（提交时作为回答内容） */
  value: string
  /** 选项补充说明 */
  description?: string
  /** 快捷数字键（如 1、2、3） */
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
        <AiClarifyingQuestionHeader title={title} description={description} />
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
        {allowCustomInput && <AiClarifyingQuestionInput placeholder={placeholder} />}
      </AiClarifyingQuestion>
    </Tile>
  )
}
