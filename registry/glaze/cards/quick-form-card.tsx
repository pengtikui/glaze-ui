import * as React from 'react'
import { cn } from 'cn'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormReset,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface QuickFormValues {
  title: string
  category: string
  notes: string
}

export interface QuickFormCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Heading of the form */
  title?: string
  /** Line under the heading, omit to hide */
  subtitle?: string
  /** Choices of the category select; the first one is selected at first */
  categories: QuickFormCategory[]
  /** Text of the submit button */
  submitLabel?: string
  /** Card background */
  tone?: TileTone
  /** Called with the title, category and notes when a valid form is submitted */
  onSubmitValues?: (values: QuickFormValues) => void
}

export interface QuickFormCategory {
  /** Value submitted with the form */
  value: string
  /** Text shown in the select */
  label: string
}

export function QuickFormCard({
  title = '提交工单',
  subtitle,
  categories,
  submitLabel = '提交',
  tone = 'white',
  onSubmitValues,
  size = 'l',
  className,
  ...props
}: QuickFormCardProps) {
  const theme = TILE_THEMES[tone]
  const [submittedTitle, setSubmittedTitle] = React.useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      title: '',
      category: categories[0]?.value ?? '',
      notes: '',
    },
    onSubmit: async ({ value }) => {
      setSubmittedTitle(value.title)
      onSubmitValues?.(value)
      form.reset()
    },
  })

  return (
    <Tile size={size} tone={tone} className={cn('@container gap-3', className)} data-slot="quick-form-card" {...props}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-glaze-display text-xl font-semibold">{title}</div>
          {subtitle && (
            <div className="mt-0.5 text-xs" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          )}
        </div>
        {submittedTitle && <StatusPill status="normal" size="sm">已提交</StatusPill>}
      </div>

      <Form form={form} className="flex flex-1 flex-col justify-between gap-3">
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 @sm:grid-cols-2">
            <form.Field
              name="title"
              validators={{
                onChange: ({ value }) =>
                  !value.trim() ? '请填写标题' : value.trim().length < 3 ? '至少输入 3 个字符' : undefined,
              }}
            >
              {(field) => (
                <FormItem field={field}>
                  <FormLabel required>标题</FormLabel>
                  <FormControl>
                    <Input
                      size="sm"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="例如：华东网关证书续期"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            </form.Field>

            <form.Field name="category">
              {(field) => (
                <FormItem field={field}>
                  <FormLabel>分类</FormLabel>
                  <Select
                    items={categories}
                    value={field.state.value}
                    onValueChange={(v) => field.handleChange(v ?? categories[0]?.value ?? '')}
                  >
                    <FormControl>
                      <SelectTrigger size="sm">
                        <SelectValue placeholder="请选择" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {categories.map((o) => (
                        <SelectItem key={o.value} value={o.value}>
                          {o.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            </form.Field>
          </div>

          <form.Field name="notes">
            {(field) => (
              <FormItem field={field}>
                <FormLabel>补充说明</FormLabel>
                <FormControl>
                  <Textarea
                    rows={2}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    placeholder="影响范围、期望完成时间"
                  />
                </FormControl>
              </FormItem>
            )}
          </form.Field>
        </div>

        <div className="flex items-center justify-end gap-2 pt-1">
          <FormReset size="sm" variant="ghost">
            重置
          </FormReset>
          <FormSubmit size="sm" variant="primary">
            {submitLabel}
          </FormSubmit>
        </div>
      </Form>
    </Tile>
  )
}
