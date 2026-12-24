import { DataTableCard, type DataTableRow } from '@/components/cards/data-table-card'
import type { CardPreview } from '@/docs/examples/types'

const SAMPLE_TABLE_ROWS: DataTableRow[] = [
  {
    id: '1',
    name: '季度规划',
    group: '规划',
    groupHue: 'periwinkle',
    owner: '林一',
    ownerAvatar: '林',
    ownerHue: 'rose',
    progress: 100,
    stateKey: 'done',
    stateLabel: '已完成',
    status: 'normal',
    updatedAt: '11月20日',
  },
  {
    id: '2',
    name: '设计评审',
    group: '设计',
    groupHue: 'lilac',
    owner: '周舟',
    ownerAvatar: '周',
    ownerHue: 'aqua',
    progress: 75,
    stateKey: 'doing',
    stateLabel: '进行中',
    status: 'info',
    updatedAt: '今天 11:00',
  },
  {
    id: '3',
    name: '性能回归',
    group: '工程',
    groupHue: 'sky',
    owner: '陈晨',
    ownerAvatar: '陈',
    ownerHue: 'lemon',
    progress: 40,
    stateKey: 'risk',
    stateLabel: '有风险',
    status: 'error',
    updatedAt: '今天 09:20',
  },
]

const preview: CardPreview = () => (
  <DataTableCard tone="white" title="交付物" rows={SAMPLE_TABLE_ROWS} />
)

export default preview
