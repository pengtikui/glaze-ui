import * as React from 'react'
import { PlusIcon, TrashIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { DatePicker, DatePickerCalendar, DatePickerContent, DatePickerTrigger } from '@/components/ui/date-picker'
import { Field, FieldLabel } from '@/components/ui/field'
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadList,
} from '@/components/ui/file-upload'
import { Input, InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Stepper, StepperIndicator, StepperItem, StepperSeparator, StepperTitle } from '@/components/ui/stepper'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export type FinanceExpenseClaimBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'input-change'>

export interface FinanceExpenseClaimBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Heading above the expense rows */
  title?: string
  /** Categories offered in each row, with an optional limit per row */
  categories?: ExpenseCategory[]
  /** Expense rows; pass it together with onLinesChange to control the list */
  lines?: ExpenseLine[]
  /** Rows shown at first */
  defaultLines?: ExpenseLine[]
  /** Called with the next rows when a row is added, edited or deleted */
  onLinesChange?: (lines: ExpenseLine[], eventDetails: FinanceExpenseClaimBlockChangeEventDetails) => void
  /** Approval steps after submitting */
  approvers?: string[]
  /** Currency symbol before every amount */
  currency?: string
  /** Called with the filled rows and the receipts */
  onClaimSubmit?: (claim: ExpenseClaim) => void
  /** Called when a submitted claim is withdrawn */
  onClaimWithdraw?: () => void
}

export interface ExpenseCategory {
  /** Value stored in a row's category */
  value: string
  /** Name shown in the select */
  label: string
  /** Highest amount allowed per row; a higher one is marked as over the limit */
  limit?: number
}

export interface ExpenseLine {
  /** Unique ID of the row */
  id: string
  /** Day of the expense; null until one is picked */
  date: Date | null
  /** Value of one of the categories */
  category: string
  /** What the expense was for */
  note: string
  /** Amount as typed, digits and a decimal point only */
  amount: string
}

export interface ExpenseClaim {
  /** Rows as filled in */
  lines: ExpenseLine[]
  /** Uploaded receipt files */
  receipts: File[]
  /** Sum of the row amounts */
  total: number
}

const DEFAULT_CATEGORIES: ExpenseCategory[] = [
  { value: 'transport', label: '交通' },
  { value: 'hotel', label: '住宿', limit: 600 },
  { value: 'meal', label: '餐饮', limit: 200 },
  { value: 'other', label: '其他' },
]

const DEFAULT_LINES: ExpenseLine[] = [
  { id: 'e1', date: new Date(2026, 9, 12), category: 'transport', note: '杭州—北京 G36', amount: '626' },
  { id: 'e2', date: new Date(2026, 9, 12), category: 'hotel', note: '望京一晚', amount: '688' },
  { id: 'e3', date: new Date(2026, 9, 13), category: 'meal', note: '客户午餐', amount: '184' },
]

export function FinanceExpenseClaimBlock({
  title = '差旅报销',
  categories = DEFAULT_CATEGORIES,
  lines: linesProp,
  defaultLines = DEFAULT_LINES,
  onLinesChange,
  approvers = ['直属主管', '财务', '打款'],
  currency = '¥',
  onClaimSubmit,
  onClaimWithdraw,
  className,
  ...props
}: FinanceExpenseClaimBlockProps) {
  const toast = useToast()
  const [lines, setLines] = useControllableState<ExpenseLine[], FinanceExpenseClaimBlockChangeEventDetails>(
    linesProp,
    defaultLines,
    onLinesChange,
  )
  const [receipts, setReceipts] = React.useState<File[]>([])
  const [submitted, setSubmitted] = React.useState(false)
  const nextId = React.useRef(0)

  const total = lines.reduce((sum, line) => sum + (Number(line.amount) || 0), 0)
  const complete = lines.length > 0 && lines.every((line) => line.date && Number(line.amount) > 0)

  const update = (
    id: string,
    patch: Partial<ExpenseLine>,
    eventDetails: FinanceExpenseClaimBlockChangeEventDetails,
  ) =>
    setLines(
      lines.map((line) => (line.id === id ? { ...line, ...patch } : line)),
      eventDetails,
    )

  const add = (event: React.MouseEvent) => {
    nextId.current += 1
    setLines(
      [
        ...lines,
        {
          id: `new-${nextId.current}`,
          date: lines.at(-1)?.date ?? null,
          category: categories[0]?.value ?? '',
          note: '',
          amount: '',
        },
      ],
      createChangeEventDetails('item-press', event),
    )
  }

  return (
    <section
      data-slot="finance-expense-claim-block"
      className={cn('grid grid-cols-1 items-start gap-4 lg:grid-cols-3', className)}
      {...props}
    >
      <Tile className="min-w-0 gap-4 p-6 lg:col-span-2">
        <h3 className="m-0 text-lg font-semibold">{title}</h3>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {lines.map((line, index) => {
            const limit = categories.find((category) => category.value === line.category)?.limit
            const over = limit !== undefined && Number(line.amount) > limit
            return (
              <li key={line.id} className="flex flex-col gap-1.5 border-b border-glaze-n50 pb-3 last:border-0 md:border-0 md:pb-0">
                <div className="grid grid-cols-2 gap-2 md:grid-cols-[8.5rem_7rem_1fr_8rem_auto]">
                  <DatePicker
                    format="MM/dd"
                    value={line.date}
                    onValueChange={(date, details) =>
                      update(line.id, { date }, createChangeEventDetails('item-press', details.event))
                    }
                    disabled={submitted}
                  >
                    <DatePickerTrigger surface="soft" className="w-full" aria-label={`第 ${index + 1} 笔日期`} />
                    <DatePickerContent>
                      <DatePickerCalendar />
                    </DatePickerContent>
                  </DatePicker>
                  <Select
                    items={categories}
                    value={line.category}
                    onValueChange={(value, details) =>
                      update(line.id, { category: value ?? '' }, createChangeEventDetails('item-press', details.event))
                    }
                    disabled={submitted}
                  >
                    <SelectTrigger aria-label={`第 ${index + 1} 笔类别`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.value} value={category.value}>
                          {category.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    className="col-span-2 md:col-span-1"
                    aria-label={`第 ${index + 1} 笔说明`}
                    placeholder="说明"
                    value={line.note}
                    onChange={(event) =>
                      update(line.id, { note: event.target.value }, createChangeEventDetails('input-change', event))
                    }
                    disabled={submitted}
                  />
                  <InputGroup>
                    <InputGroupAddon>{currency}</InputGroupAddon>
                    <InputGroupInput
                      inputMode="decimal"
                      className="tabular-nums"
                      aria-label={`第 ${index + 1} 笔金额`}
                      value={line.amount}
                      onChange={(event) =>
                        update(
                          line.id,
                          { amount: event.target.value.replace(/[^\d.]/g, '') },
                          createChangeEventDetails('input-change', event),
                        )
                      }
                      disabled={submitted}
                    />
                  </InputGroup>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="justify-self-end"
                    aria-label={`删除第 ${index + 1} 笔`}
                    disabled={submitted}
                    onClick={(event) =>
                      setLines(
                        lines.filter((item) => item.id !== line.id),
                        createChangeEventDetails('item-press', event),
                      )
                    }
                  >
                    <TrashIcon size={16} />
                  </Button>
                </div>
                {over && (
                  <span className="text-right text-sm text-glaze-coral-700 md:pr-12">
                    超出标准 {currency}
                    {Number(line.amount) - limit}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
        <Button variant="secondary" size="sm" className="self-start" onClick={add} disabled={submitted}>
          <PlusIcon size={14} />
          加一笔
        </Button>
      </Tile>

      <Tile className="min-w-0 gap-5 p-6">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-sm text-glaze-n600">{lines.length} 笔</span>
          <span className="font-glaze-display text-3xl font-semibold tracking-tight tabular-nums">
            {currency}
            {total.toLocaleString('en-US')}
          </span>
        </div>
        <Field>
          <FieldLabel>票据</FieldLabel>
          <FileUpload value={receipts} onValueChange={setReceipts} accept="image/*,.pdf" maxFiles={10} disabled={submitted}>
            <FileUploadDropzone />
            <FileUploadList>
              {receipts.map((file) => (
                <FileUploadItem key={`${file.name}-${file.lastModified}`} value={file}>
                  <FileUploadItemPreview />
                  <FileUploadItemMetadata />
                  <FileUploadItemDelete />
                </FileUploadItem>
              ))}
            </FileUploadList>
          </FileUpload>
        </Field>
        <Stepper value={submitted ? 1 : 0} hue="accent">
          {['提交', ...approvers].map((step, index, steps) => (
            <StepperItem key={step} value={index}>
              {index < steps.length - 1 && <StepperSeparator />}
              <StepperIndicator />
              <StepperTitle>{step}</StepperTitle>
            </StepperItem>
          ))}
        </Stepper>
        <Button
          variant={submitted ? 'secondary' : 'primary'}
          disabled={!complete}
          onClick={() => {
            if (submitted) {
              setSubmitted(false)
              onClaimWithdraw?.()
              return
            }
            setSubmitted(true)
            onClaimSubmit?.({ lines, receipts, total })
            if (!onClaimSubmit) toast({ title: '报销已提交', status: 'normal' })
          }}
        >
          {submitted ? '撤回' : '提交'}
        </Button>
      </Tile>
    </section>
  )
}
