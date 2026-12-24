import { FileDropzoneCard } from '@/components/cards/file-dropzone-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <FileDropzoneCard
    tone="white"
    title="上传财务凭证"
    subtitle="最多 5 个文件"
    accept=".pdf,.png,.jpg,.xlsx"
    maxFiles={5}
    maxSize={10 * 1024 * 1024}
    hint="PDF、PNG、JPG 或 XLSX · 单文件 ≤ 10 MB"
    onValueChange={(files) => {
      if (files.length > 0) {
        toast({ title: `已选择 ${files.length} 个文件`, status: 'normal' })
      }
    }}
  />
)

export default preview
