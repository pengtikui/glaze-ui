import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadList,
  FileUploadTrigger,
  formatFileSize,
  type FileRejection,
} from '@/components/ui/file-upload'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function FileUploadInteractiveDemo() {
  const [files, setFiles] = React.useState<File[]>(() => [
    new File(['quarterly-report'], 'Q4-运营报表.pdf', { type: 'application/pdf' }),
    new File(['schema'], 'orders-migration.sql', { type: 'text/plain' }),
  ])

  return (
    <FileUpload
      value={files}
      onValueChange={setFiles}
      maxFiles={5}
      className="w-full max-w-md"
    >
      <FileUploadDropzone />
      <FileUploadList>
        {files.map((file, idx) => (
          <FileUploadItem
            key={`${file.name}-${idx}`}
            value={file}
            status={idx === 0 ? 'done' : 'uploading'}
            progress={idx === 0 ? 100 : 64}
          >
            <FileUploadItemPreview />
            <div className="flex min-w-0 flex-1 flex-col">
              <FileUploadItemMetadata />
              {idx === 1 && <FileUploadItemProgress />}
            </div>
            <FileUploadItemDelete />
          </FileUploadItem>
        ))}
      </FileUploadList>
      <div className="flex items-center justify-between">
        <FileUploadTrigger>选择文件</FileUploadTrigger>
        <FileUploadClear />
      </div>
    </FileUpload>
  )
}

function FileUploadValidationDemo() {
  const [files, setFiles] = React.useState<File[]>([])
  const [rejections, setRejections] = React.useState<FileRejection[]>([])

  const reasonLabel: Record<FileRejection['reason'], string> = {
    type: '格式不支持',
    size: '超过 2 MB 上限',
    'max-files': '超出最多 3 个限制',
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-2.5">
      <FileUpload
        value={files}
        onValueChange={setFiles}
        accept="image/*,.pdf"
        maxFiles={3}
        maxSize={2 * 1024 * 1024}
        onFilesAccept={() => setRejections([])}
        onFilesReject={setRejections}
      >
        <FileUploadDropzone>
          <span className="font-glaze-display text-sm font-semibold text-glaze-n900">
            仅支持图片或 PDF
          </span>
          <span className="text-xs text-glaze-n600">
            单文件不超过 {formatFileSize(2 * 1024 * 1024)}，最多 3 个
          </span>
        </FileUploadDropzone>
        <FileUploadList>
          {files.map((file, i) => (
            <FileUploadItem key={`${file.name}-${i}`} value={file} status="done">
              <FileUploadItemPreview />
              <FileUploadItemMetadata />
              <FileUploadItemDelete />
            </FileUploadItem>
          ))}
        </FileUploadList>
        <div className="flex items-center justify-between">
          <FileUploadTrigger>选择文件</FileUploadTrigger>
          <FileUploadClear />
        </div>
      </FileUpload>
      {rejections.length > 0 && (
        <div className="flex flex-col gap-1 rounded-inner bg-glaze-coral-50 px-3.5 py-2.5 text-xs text-glaze-coral-700">
          {rejections.map((r, i) => (
            <span key={i}>
              {r.file.name}：{reasonLabel[r.reason]}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

function FileUploadStatesDemo() {
  const [sampleFiles] = React.useState<File[]>(() => [
    new File(['x'.repeat(24500)], '季度对账单.pdf', { type: 'application/pdf' }),
    new File(['x'.repeat(86000)], '产品宣传片.mp4', { type: 'video/mp4' }),
    new File(['x'.repeat(12800)], 'schema.json', { type: 'application/json' }),
    new File(['x'.repeat(54000)], '损坏的归档.zip', { type: 'application/zip' }),
  ])
  const [progress, setProgress] = React.useState(58)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <FileUpload value={sampleFiles}>
        <FileUploadList>
          <FileUploadItem value={sampleFiles[0]} status="done">
            <FileUploadItemPreview />
            <FileUploadItemMetadata />
          </FileUploadItem>
          <FileUploadItem value={sampleFiles[1]} status="uploading" progress={progress}>
            <FileUploadItemPreview />
            <div className="flex min-w-0 flex-1 flex-col">
              <FileUploadItemMetadata />
              <FileUploadItemProgress />
            </div>
          </FileUploadItem>
          <FileUploadItem value={sampleFiles[2]} status="idle">
            <FileUploadItemPreview />
            <FileUploadItemMetadata />
          </FileUploadItem>
          <FileUploadItem value={sampleFiles[3]} status="error" error="校验失败：压缩包已损坏">
            <FileUploadItemPreview />
            <FileUploadItemMetadata />
          </FileUploadItem>
        </FileUploadList>
      </FileUpload>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setProgress((p) => Math.min(100, p + 14))}>
          推进进度（{progress}%）
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setProgress(20)}>
          重置
        </Button>
      </div>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <FileUploadInteractiveDemo />,
    code: `import * as React from 'react'
import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadList,
  FileUploadTrigger,
} from '@/components/ui/file-upload'

export function Example() {
  const [files, setFiles] = React.useState<File[]>([])
  return (
    <FileUpload value={files} onValueChange={setFiles} maxFiles={5}>
      <FileUploadDropzone />
      <FileUploadList>
        {files.map((file, i) => (
          <FileUploadItem key={i} value={file} status="uploading" progress={64}>
            <FileUploadItemPreview />
            <div className="flex min-w-0 flex-1 flex-col">
              <FileUploadItemMetadata />
              <FileUploadItemProgress />
            </div>
            <FileUploadItemDelete />
          </FileUploadItem>
        ))}
      </FileUploadList>
      <div className="flex items-center justify-between">
        <FileUploadTrigger>选择文件</FileUploadTrigger>
        <FileUploadClear />
      </div>
    </FileUpload>
  )
}`,
  },
  examples: [
    {
      id: 'validation-and-limits',
      title: '格式、体积校验与拒绝回调',
      description: '通过 accept、maxSize、maxFiles 限制上传，onFilesReject 返回被拒绝文件与原因；formatFileSize 格式化字节数。',
      render: () => <FileUploadValidationDemo />,
      code: `import * as React from 'react'
import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadList,
  FileUploadTrigger,
  formatFileSize,
  type FileRejection,
} from '@/components/ui/file-upload'

export function Example() {
  const [files, setFiles] = React.useState<File[]>([])
  const [rejections, setRejections] = React.useState<FileRejection[]>([])

  return (
    <FileUpload
      value={files}
      onValueChange={setFiles}
      accept="image/*,.pdf"
      maxFiles={3}
      maxSize={2 * 1024 * 1024}
      onFilesAccept={() => setRejections([])}
      onFilesReject={setRejections}
    >
      <FileUploadDropzone>
        <span className="font-semibold">仅支持图片或 PDF</span>
        <span className="text-xs text-glaze-n600">
          单文件不超过 {formatFileSize(2 * 1024 * 1024)}，最多 3 个
        </span>
      </FileUploadDropzone>
      <FileUploadList>
        {files.map((file, i) => (
          <FileUploadItem key={i} value={file} status="done">
            <FileUploadItemPreview />
            <FileUploadItemMetadata />
            <FileUploadItemDelete />
          </FileUploadItem>
        ))}
      </FileUploadList>
      <div className="flex items-center justify-between">
        <FileUploadTrigger>选择文件</FileUploadTrigger>
        <FileUploadClear />
      </div>
      {rejections.length > 0 && (
        <span className="text-xs text-glaze-coral-700">
          已拒绝 {rejections.length} 个文件
        </span>
      )}
    </FileUpload>
  )
}`,
    },
    {
      id: 'upload-states',
      title: '文件类型图标、上传进度与错误态',
      description: 'FileUploadItem 支持 idle、uploading、done、error 四种状态，搭配 FileUploadItemProgress 与 error 文案展示。',
      render: () => <FileUploadStatesDemo />,
      code: `import {
  FileUpload,
  FileUploadItem,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadList,
} from '@/components/ui/file-upload'

export function Example({ files }: { files: File[] }) {
  return (
    <FileUpload value={files}>
      <FileUploadList>
        <FileUploadItem value={files[0]} status="done">
          <FileUploadItemPreview />
          <FileUploadItemMetadata />
        </FileUploadItem>
        <FileUploadItem value={files[1]} status="uploading" progress={58}>
          <FileUploadItemPreview />
          <div className="flex min-w-0 flex-1 flex-col">
            <FileUploadItemMetadata />
            <FileUploadItemProgress />
          </div>
        </FileUploadItem>
        <FileUploadItem value={files[2]} status="error" error="校验失败：压缩包已损坏">
          <FileUploadItemPreview />
          <FileUploadItemMetadata />
        </FileUploadItem>
      </FileUploadList>
    </FileUpload>
  )
}`,
    },
    {
      id: 'single-and-disabled',
      title: '单文件模式、自定义触发器与禁用',
      description: 'multiple={false} 每次替换已选文件；FileUploadTrigger 支持 render 组合自定义按钮，disabled 禁用整个区域。',
      render: () => (
        <div className="flex w-full max-w-md flex-col gap-4">
          <FileUpload multiple={false} accept=".csv,.xlsx">
            <div className="flex items-center gap-3">
              <FileUploadTrigger render={<Button variant="soft" size="sm" />}>
                导入表格（单文件）
              </FileUploadTrigger>
              <span className="text-xs text-glaze-n600">支持 CSV / XLSX</span>
            </div>
          </FileUpload>
          <FileUpload disabled>
            <FileUploadDropzone />
          </FileUpload>
        </div>
      ),
      code: `import { Button } from '@/components/ui/button'
import { FileUpload, FileUploadDropzone, FileUploadTrigger } from '@/components/ui/file-upload'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <FileUpload multiple={false} accept=".csv,.xlsx">
        <FileUploadTrigger render={<Button variant="soft" size="sm" />}>
          导入表格（单文件）
        </FileUploadTrigger>
      </FileUpload>
      <FileUpload disabled>
        <FileUploadDropzone />
      </FileUpload>
    </div>
  )
}`,
    },
  ],
}

export default demo
