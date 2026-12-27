import * as React from 'react'
import { cn } from 'cn'
import { Alert, AlertContent, AlertDescription, AlertIcon, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { FileUpload, FileUploadDropzone, FileUploadTrigger } from '@/components/ui/file-upload'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import {
  Stepper,
  StepperContent,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperSeparator,
  StepperTitle,
} from '@/components/ui/stepper'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export type CsvImportBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface CsvSourceColumn {
  /** Source header column name */
  source: string
  /** Sample values for the column */
  sample: string
  /** Target field value mapped by default */
  defaultTarget: string
}

export interface CsvTargetField {
  /** Target field value */
  value: string
  /** Target field display name */
  label: string
}

export interface CsvPreviewRow {
  /** Row number in the source file */
  row: number
  /** Name sample */
  name: string
  /** Email sample */
  email: string
  /** Department sample */
  dept: string
  /** Whether validation passed */
  ok: boolean
  /** Validation result message */
  note: string
}

export interface CsvImportResult {
  /** Imported file name */
  fileName: string
  /** Mapping from source columns to target fields */
  mapping: Record<string, string>
  /** Number of rows imported */
  importedCount: number
  /** Number of invalid rows skipped */
  skippedCount: number
}

export interface CsvImportBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle; defaults to the file name and sample row count */
  subtitle?: string
  /** File name shown by default */
  defaultFileName?: string
  /** Initial step index (0 upload / 1 map / 2 validate) */
  defaultStep?: 0 | 1 | 2
  /** Source header column definitions */
  sourceColumns?: CsvSourceColumn[]
  /** Available target fields */
  targetFields?: CsvTargetField[]
  /** Validation preview rows */
  previewRows?: CsvPreviewRow[]
  /** Target field per source column; pass it together with onMappingChange to control the mapping */
  mapping?: Record<string, string>
  /** Mapping the block starts with; without it each column uses its defaultTarget */
  defaultMapping?: Record<string, string>
  /** Called with the next mapping when a column is pointed at another target field */
  onMappingChange?: (mapping: Record<string, string>, eventDetails: CsvImportBlockChangeEventDetails) => void
  /** Called when a new CSV file is selected */
  onFileSelect?: (file: File) => void
  /** Called when the confirm import button is clicked */
  onImport?: (result: CsvImportResult) => void
}

const DEFAULT_SOURCE_COLUMNS: CsvSourceColumn[] = [
  { source: 'user_name', sample: '林知微', defaultTarget: 'name' },
  { source: 'work_email', sample: 'lin@acme.dev', defaultTarget: 'email' },
  { source: 'dept_code', sample: '平台架构', defaultTarget: 'department' },
]

const DEFAULT_TARGET_FIELDS: CsvTargetField[] = [
  { value: 'name', label: '姓名' },
  { value: 'email', label: '工作邮箱' },
  { value: 'department', label: '所属部门' },
  { value: 'ignore', label: '忽略此列' },
]

const DEFAULT_PREVIEW_ROWS: CsvPreviewRow[] = [
  { row: 2, name: '林知微', email: 'lin@acme.dev', dept: '平台架构', ok: true, note: '校验通过' },
  { row: 3, name: '陈序', email: 'chen@acme.dev', dept: 'SRE 团队', ok: true, note: '校验通过' },
  { row: 4, name: '周砚', email: 'invalid-email', dept: '数据工程', ok: false, note: '邮箱格式无效，将跳过' },
]

export function CsvImportBlock({
  title = '批量 CSV 导入',
  subtitle,
  defaultFileName = 'team-members-2026.csv',
  defaultStep = 1,
  sourceColumns = DEFAULT_SOURCE_COLUMNS,
  targetFields = DEFAULT_TARGET_FIELDS,
  previewRows = DEFAULT_PREVIEW_ROWS,
  mapping: mappingProp,
  defaultMapping,
  onMappingChange,
  onFileSelect,
  onImport,
  className,
  ...props
}: CsvImportBlockProps) {
  const toast = useToast()
  const [step, setStep] = React.useState<number>(defaultStep)
  const [fileName, setFileName] = React.useState(defaultFileName)
  const [mapping, setMapping] = useControllableState<Record<string, string>, CsvImportBlockChangeEventDetails>(
    mappingProp,
    defaultMapping ?? Object.fromEntries(sourceColumns.map((col) => [col.source, col.defaultTarget])),
    onMappingChange,
  )

  const validCount = previewRows.filter((r) => r.ok).length
  const invalidCount = previewRows.length - validCount

  return (
    <section
      data-slot="csv-import-block"
      className={cn('w-full', className)}
      {...props}
    >
      <Tile size="f" tone="white" className="justify-start gap-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="m-0 font-glaze-display text-xl font-semibold">{title}</h2>
            <p className="m-0 text-xs text-glaze-n600">
              {subtitle ?? `${fileName} · ${previewRows.length} 行样本`}
            </p>
          </div>
          <StatusPill status="info" size="sm">第 {step + 1} / 3 步</StatusPill>
        </div>

        <Stepper value={step}>
          <StepperItem value={0}>
            <StepperIndicator />
            <StepperSeparator />
            <StepperContent>
              <StepperTitle>上传文件</StepperTitle>
              <StepperDescription>选择 CSV 表格</StepperDescription>
            </StepperContent>
          </StepperItem>
          <StepperItem value={1}>
            <StepperIndicator />
            <StepperSeparator />
            <StepperContent>
              <StepperTitle>字段映射</StepperTitle>
              <StepperDescription>对齐表头列</StepperDescription>
            </StepperContent>
          </StepperItem>
          <StepperItem value={2}>
            <StepperIndicator />
            <StepperSeparator />
            <StepperContent>
              <StepperTitle>校验并导入</StepperTitle>
              <StepperDescription>核对异常行</StepperDescription>
            </StepperContent>
          </StepperItem>
        </Stepper>

        {step === 0 && (
          <FileUpload
            accept=".csv,text/csv"
            onValueChange={(files) => {
              if (files[0]) {
                setFileName(files[0].name)
                onFileSelect?.(files[0])
                setStep(1)
              }
            }}
          >
            <FileUploadDropzone>
              <FileUploadTrigger>选择 CSV 文件</FileUploadTrigger>
            </FileUploadDropzone>
          </FileUpload>
        )}

        {step === 1 && (
          <div className="flex flex-col gap-2.5 rounded-inner bg-glaze-n25 p-4">
            {sourceColumns.map((col) => (
              <div
                key={col.source}
                className="grid grid-cols-1 items-center gap-3 rounded-control bg-glaze-n0 px-3.5 py-2.5 sm:grid-cols-3"
              >
                <span className="font-glaze-mono text-sm font-semibold text-glaze-n900">
                  {col.source}
                </span>
                <span className="truncate text-xs text-glaze-n600">示例：{col.sample}</span>
                <Select
                  items={targetFields}
                  value={mapping[col.source] ?? col.defaultTarget}
                  onValueChange={(v, eventDetails) =>
                    setMapping(
                      { ...mapping, [col.source]: v ?? 'ignore' },
                      createChangeEventDetails('item-press', eventDetails.event),
                    )
                  }
                >
                  <SelectTrigger aria-label={col.source} size="sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {targetFields.map((f) => (
                      <SelectItem key={f.value} value={f.value}>
                        {f.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-3">
            {invalidCount > 0 ? (
              <Alert status="warning">
                <AlertIcon />
                <AlertContent>
                  <AlertTitle>发现 {invalidCount} 行格式异常</AlertTitle>
                  <AlertDescription>{validCount} 行将正常导入，异常行默认自动跳过。</AlertDescription>
                </AlertContent>
              </Alert>
            ) : (
              <Alert status="normal">
                <AlertIcon />
                <AlertContent>
                  <AlertTitle>全部 {validCount} 行校验通过</AlertTitle>
                  <AlertDescription>可以直接确认导入。</AlertDescription>
                </AlertContent>
              </Alert>
            )}
            <div className="flex flex-col gap-2">
              {previewRows.map((r) => (
                <div
                  key={r.row}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-control bg-glaze-n25 px-3.5 py-2.5 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-glaze-mono text-xs text-glaze-n600">#{r.row}</span>
                    <span className="font-semibold text-glaze-n900">{r.name}</span>
                    <span className="font-glaze-mono text-xs text-glaze-n600">{r.email}</span>
                  </div>
                  <StatusPill status={r.ok ? 'normal' : 'error'} size="sm">
                    {r.note}
                  </StatusPill>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-1">
          <Button size="sm" variant="secondary" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
            上一步
          </Button>
          {step < 2 ? (
            <Button size="sm" variant="primary" onClick={() => setStep((s) => Math.min(2, s + 1))}>
              下一步
            </Button>
          ) : (
            <Button
              size="sm"
              variant="primary"
              onClick={() => {
                onImport?.({
                  fileName,
                  mapping,
                  importedCount: validCount,
                  skippedCount: invalidCount,
                })
                toast({
                  title:
                    invalidCount > 0
                      ? `已导入 ${validCount} 条记录，跳过 ${invalidCount} 条异常行`
                      : `已导入 ${validCount} 条记录`,
                  status: 'normal',
                })
                setStep(0)
              }}
            >
              确认导入
            </Button>
          )}
        </div>
      </Tile>
    </section>
  )
}
