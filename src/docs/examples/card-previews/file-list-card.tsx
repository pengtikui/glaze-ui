import { FileListCard } from '@/components/cards/file-list-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <FileListCard
                  tone="white"
                  title="最近文件"
                  files={[
                    { name: 'Q4-报价单.pdf', type: 'pdf', size: '4.2 MB', updated: '10 分钟前' },
                    { name: 'billing.ts', type: 'code', size: '3.8 KB', updated: '1 小时前' },
                    { name: '首页改版.png', type: 'img', size: '1.6 MB', updated: '昨天' },
                    { name: '发布说明.md', type: 'doc', size: '18 KB', updated: '2 天前' },
                  ]}
                />
)

export default preview
