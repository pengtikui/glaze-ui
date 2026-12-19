import * as React from 'react'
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

const SOURCE_COLUMNS = [
  { source: 'user_name', sample: '林知微', defaultTarget: 'name' },
  { source: 'work_email', sample: 'lin@acme.dev', defaultTarget: 'email' },
  { source: 'dept_code', sample: '平台架构', defaultTarget: 'department' },
]

const TARGET_FIELDS = [
  { value: 'name', label: '姓名' },
  { value: 'email', label: '工作邮箱' },
  { value: 'department', label: '所属部门' },
  { value: 'ignore', label: '忽略此列' },
]

const PREVIEW_ROWS = [
  { row: 2, name: '林知微', email: 'lin@acme.dev', dept: '平台架构', ok: true, note: '校验通过' },
  { row: 3, name: '陈序', email: 'chen@acme.dev', dept: 'SRE 团队', ok: true, note: '校验通过' },
  { row: 4, name: '周砚', email: 'invalid-email', dept: '数据工程', ok: false, note: '邮箱格式无效，将跳过' },
]

export function CsvImportBlock() {
  const toast = useToast()
  const [step, setStep] = React.useState(1)
  const [fileName, setFileName] = React.useState('team-members-2026.csv')
  const [mapping, setMapping] = React.useState<Record<string, string>>({
    user_name: 'name',
    work_email: 'email',
    dept_code: 'department',
  })

  return (
    <Tile size="f" tone="white" className="justify-start gap-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="m-0 font-glaze-display text-[19px] font-semibold">批量 CSV 导入</h3>
          <p className="m-0 text-[12px] text-glaze-n600">{fileName} · 3 行样本</p>
        </div>
        <StatusPill status="info" size="sm">第 {step + 1} / 3 步</StatusPill>
      </div>

      <Stepper activeStep={step}>
        <StepperItem step={0}>
          <StepperIndicator />
          <StepperSeparator />
          <StepperContent>
            <StepperTitle>上传文件</StepperTitle>
            <StepperDescription>选择 CSV 表格</StepperDescription>
          </StepperContent>
        </StepperItem>
        <StepperItem step={1}>
          <StepperIndicator />
          <StepperSeparator />
          <StepperContent>
            <StepperTitle>字段映射</StepperTitle>
            <StepperDescription>对齐表头列</StepperDescription>
          </StepperContent>
        </StepperItem>
        <StepperItem step={2}>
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
          {SOURCE_COLUMNS.map((col) => (
            <div
              key={col.source}
              className="grid grid-cols-1 items-center gap-3 rounded-control bg-glaze-n0 px-3.5 py-2.5 sm:grid-cols-3"
            >
              <span className="font-glaze-mono text-[13px] font-semibold text-glaze-n900">
                {col.source}
              </span>
              <span className="truncate text-[12px] text-glaze-n600">示例：{col.sample}</span>
              <Select
                items={TARGET_FIELDS}
                value={mapping[col.source] ?? col.defaultTarget}
                onValueChange={(v) => setMapping((prev) => ({ ...prev, [col.source]: v ?? 'ignore' }))}
              >
                <SelectTrigger size="sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TARGET_FIELDS.map((f) => (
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
          <Alert status="warning">
            <AlertIcon />
            <AlertContent>
              <AlertTitle>发现 1 行格式异常</AlertTitle>
              <AlertDescription>2 行将正常导入，异常行默认自动跳过。</AlertDescription>
            </AlertContent>
          </Alert>
          <div className="flex flex-col gap-2">
            {PREVIEW_ROWS.map((r) => (
              <div
                key={r.row}
                className="flex flex-wrap items-center justify-between gap-2 rounded-control bg-glaze-n25 px-3.5 py-2.5 text-[13px]"
              >
                <div className="flex items-center gap-3">
                  <span className="font-glaze-mono text-[12px] text-glaze-n500">#{r.row}</span>
                  <span className="font-semibold text-glaze-n900">{r.name}</span>
                  <span className="font-glaze-mono text-[12px] text-glaze-n600">{r.email}</span>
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
              toast({ title: '已导入 2 条记录，跳过 1 条异常行', status: 'normal' })
              setStep(0)
            }}
          >
            确认导入
          </Button>
        )}
      </div>
    </Tile>
  )
}
