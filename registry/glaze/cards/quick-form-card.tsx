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

export interface QuickFormCardProps extends CardTileProps {
  title?: string
  subtitle?: string
  submitLabel?: string
  tone?: TileTone
  onSubmitValues?: (values: QuickFormValues) => void
}

const CATEGORY_OPTIONS = [
  { value: 'incident', label: '线上告警' },
  { value: 'feature', label: '需求变更' },
  { value: 'access', label: '权限申请' },
]

export function QuickFormCard({
  title = '提交工单',
  subtitle,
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
      category: 'incident',
      notes: '',
    },
    onSubmit: async ({ value }) => {
      setSubmittedTitle(value.title)
      onSubmitValues?.(value)
      form.reset()
    },
  })

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="quick-form-card" {...props}>
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="font-glaze-display text-[22px] font-semibold">{title}</div>
          {subtitle && (
            <div className="mt-0.5 text-[12px]" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          )}
        </div>
        {submittedTitle && <StatusPill status="normal" size="sm">已提交</StatusPill>}
      </div>

      <Form form={form} className="flex flex-1 flex-col justify-between gap-3">
        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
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
                    items={CATEGORY_OPTIONS}
                    value={field.state.value}
                    onValueChange={(v) => field.handleChange(v ?? 'incident')}
                  >
                    <FormControl>
                      <SelectTrigger size="sm">
                        <SelectValue placeholder="请选择" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {CATEGORY_OPTIONS.map((o) => (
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
