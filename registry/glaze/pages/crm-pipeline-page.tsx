import * as React from 'react'
import { UploadSimple } from '@phosphor-icons/react'
import { CommerceOrderFulfillmentBlock } from '@/components/blocks/commerce-order-fulfillment-block'
import {
  CsvImportBlock,
  type CsvPreviewRow,
  type CsvSourceColumn,
  type CsvTargetField,
} from '@/components/blocks/csv-import-block'
import { DataManagementBlock } from '@/components/blocks/data-management-block'
import {
  KanbanBoardBlock,
  type KanbanBoardState,
  type KanbanColumn,
} from '@/components/blocks/kanban-board-block'
import { ComposedChartCard } from '@/components/cards/composed-chart-card'
import { ExperimentCard } from '@/components/cards/experiment-card'
import { FunnelCard } from '@/components/cards/funnel-card'
import { GeoRegionCard } from '@/components/cards/geo-region-card'
import { NpsScoreCard } from '@/components/cards/nps-score-card'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { useToast } from '@/components/ui/toast'

type CrmView = 'table' | 'board' | 'fulfillment' | 'forecast'

const CRM_COLUMNS: KanbanColumn[] = [
  { id: 'lead', title: '线索跟进', hue: 'sky' },
  { id: 'demo', title: '方案演示', hue: 'periwinkle', limit: 4 },
  { id: 'approval', title: '商务审批', hue: 'peach', limit: 3 },
  { id: 'won', title: '已签约', hue: 'mint' },
]

const CRM_DEALS: KanbanBoardState = {
  lead: [
    {
      id: 'D-101',
      title: '星海智算科技 · 私有云算力采购',
      tag: '¥12万',
      tagHue: 'sky',
      priority: 'medium',
      assignee: '陈',
      assigneeHue: 'sky',
      due: '12-14',
      comments: 3,
      points: 12,
    },
    {
      id: 'D-102',
      title: '青云物流集团 · 多仓调度中台',
      tag: '¥12.5万',
      tagHue: 'sky',
      priority: 'low',
      assignee: '许',
      assigneeHue: 'mint',
      due: '12-18',
      comments: 2,
      points: 13,
    },
  ],
  demo: [
    {
      id: 'D-103',
      title: '华东商业银行 · 企业版年度席位',
      tag: '¥34万',
      tagHue: 'periwinkle',
      priority: 'high',
      assignee: '周',
      assigneeHue: 'periwinkle',
      due: '12-09',
      comments: 7,
      points: 34,
    },
    {
      id: 'D-104',
      title: '极光零售云 · 门店数据同步套件',
      tag: '¥17万',
      tagHue: 'periwinkle',
      priority: 'medium',
      assignee: '林',
      assigneeHue: 'lilac',
      due: '12-12',
      comments: 4,
      points: 17,
    },
  ],
  approval: [
    {
      id: 'D-105',
      title: '明远医药研发 · 合规审计模块',
      tag: '¥22.6万',
      tagHue: 'peach',
      priority: 'high',
      assignee: '周',
      assigneeHue: 'peach',
      due: '12-06',
      comments: 6,
      points: 23,
    },
    {
      id: 'D-106',
      title: '智联汽车工厂 · 边缘节点集群',
      tag: '¥16万',
      tagHue: 'peach',
      priority: 'medium',
      assignee: '陆',
      assigneeHue: 'aqua',
      due: '12-10',
      comments: 2,
      points: 16,
    },
  ],
  won: [
    {
      id: 'D-107',
      title: '云帆跨境支付 · 全球风控引擎',
      tag: '¥41.2万',
      tagHue: 'mint',
      priority: 'high',
      assignee: '陈',
      assigneeHue: 'mint',
      due: '12-01',
      comments: 9,
      points: 41,
    },
    {
      id: 'D-108',
      title: '天枢能源监控 · 全网遥测平台',
      tag: '¥28万',
      tagHue: 'mint',
      priority: 'medium',
      assignee: '林',
      assigneeHue: 'sky',
      due: '12-03',
      comments: 5,
      points: 28,
    },
  ],
}

const LEAD_CSV_COLUMNS: CsvSourceColumn[] = [
  { source: 'company_name', sample: '星海智算科技', defaultTarget: 'company' },
  { source: 'contact_email', sample: 'cto@xinghai.ai', defaultTarget: 'email' },
  { source: 'region_name', sample: '华东大区', defaultTarget: 'region' },
]

const LEAD_TARGET_FIELDS: CsvTargetField[] = [
  { value: 'company', label: '客户公司' },
  { value: 'email', label: '联系人邮箱' },
  { value: 'region', label: '所属区域' },
  { value: 'ignore', label: '忽略此列' },
]

const LEAD_PREVIEW_ROWS: CsvPreviewRow[] = [
  { row: 2, name: '星海智算科技', email: 'cto@xinghai.ai', dept: '华东大区', ok: true, note: '校验通过' },
  { row: 3, name: '北辰生物医药', email: 'ops@beichen.bio', dept: '华北大区', ok: true, note: '校验通过' },
  { row: 4, name: '南湾智能制造', email: 'bad-format', dept: '华南大区', ok: false, note: '邮箱格式无效，将跳过' },
]

export function CrmPipelinePage() {
  const toast = useToast()
  const [view, setView] = React.useState<CrmView>('table')
  const [importOpen, setImportOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      <div className="mx-auto flex max-w-312 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="m-0 font-glaze-display text-[32px] leading-[36px] font-semibold tracking-[-0.015em] text-glaze-sky-900 sm:text-[38px] sm:leading-[46px]">
            订单与商机
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <StatusPill status="normal">Q4 达成率 114%</StatusPill>
            <SegmentedControl
              size="sm"
              value={view}
              onValueChange={setView}
              options={[
                { value: 'table', label: '订单台账' },
                { value: 'board', label: '商机看板' },
                { value: 'fulfillment', label: '订单履约' },
                { value: 'forecast', label: '转化与分析' },
              ]}
            />
            <Button variant="secondary" size="sm" onClick={() => setImportOpen(true)}>
              <UploadSimple size={15} weight="bold" />
              <span>导入线索</span>
            </Button>
          </div>
        </header>

        {view === 'table' && <DataManagementBlock />}

        {view === 'board' && (
          <KanbanBoardBlock
            title="商机阶段看板"
            subtitle="8 个活跃商机 · 合计 ¥183.3万"
            columns={CRM_COLUMNS}
            defaultTasks={CRM_DEALS}
            onTaskOpen={(task) =>
              toast({
                title: `${task.id} · ${task.title}`,
                description: `预估金额 ${task.tag} · 预计成交 ${task.due}`,
                status: 'info',
              })
            }
          />
        )}

        {view === 'fulfillment' && <CommerceOrderFulfillmentBlock />}

        {view === 'forecast' && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-3">
              <div className="flex [&>*]:w-full [&>*]:flex-1">
                <FunnelCard
                  tone="white"
                  title="转化漏斗"
                  steps={[
                    { label: '有效线索', count: '420', pct: 100 },
                    { label: '方案演示', count: '218', pct: 52 },
                    { label: '商务审批', count: '94', pct: 22 },
                    { label: '正式签约', count: '58', pct: 14 },
                  ]}
                />
              </div>
              <div className="flex lg:col-span-2 [&>*]:w-full [&>*]:flex-1">
                <ComposedChartCard
                  tone="white"
                  title="月度回款与客单价"
                  xKey="month"
                  data={[
                    { month: '7月', revenue: 42, arp: 8.4 },
                    { month: '8月', revenue: 51, arp: 9.2 },
                    { month: '9月', revenue: 58, arp: 9.8 },
                    { month: '10月', revenue: 64, arp: 11.1 },
                    { month: '11月', revenue: 79, arp: 12.6 },
                  ]}
                  series={[
                    { type: 'bar', dataKey: 'revenue', label: '回款额', hue: 'periwinkle', unit: '万' },
                    { type: 'line', dataKey: 'arp', label: '平均客单', hue: 'mint', yAxisId: 'right', unit: '万' },
                  ]}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
              <div className="flex lg:col-span-5 [&>*]:w-full [&>*]:flex-1">
                <GeoRegionCard
                  tone="white"
                  title="区域营收分布"
                  subtitle="本季度"
                  totalValue="¥294.0"
                  unit="万"
                  regions={[
                    { code: 'EC', name: '华东大区', value: '¥118.4万', percent: 40, delta: '+16.2%', deltaStatus: 'normal', hue: 'periwinkle' },
                    { code: 'NC', name: '华北大区', value: '¥76.5万', percent: 26, delta: '+9.8%', deltaStatus: 'normal', hue: 'sky' },
                    { code: 'SC', name: '华南大区', value: '¥61.2万', percent: 21, delta: '+11.4%', deltaStatus: 'normal', hue: 'mint' },
                    { code: 'SW', name: '西南大区', value: '¥37.9万', percent: 13, delta: '+4.1%', deltaStatus: 'info', hue: 'peach' },
                  ]}
                  onSelect={(code) =>
                    toast({ title: `已筛选区域 ${code}`, status: 'info' })
                  }
                />
              </div>

              <div className="flex flex-col gap-4 lg:col-span-7">
                <ExperimentCard
                  tone="white"
                  title="企业报价页分步引导实验"
                  confidence="98.6%"
                  uplift="+14.8%"
                  variants={[
                    { id: 'a', name: '对照组 · 传统表单', rate: '4.12%', percent: 62, samples: '3,840 访客', hue: 'sky' },
                    { id: 'b', name: '实验组 · 席位试算器', rate: '4.73%', percent: 84, samples: '3,910 访客', winner: true, hue: 'mint' },
                  ]}
                  onShip={(variantId) =>
                    toast({
                      title: '已推送全量发布',
                      description: `胜出分组 ${variantId.toUpperCase()} 将覆盖全部线索入口`,
                      status: 'normal',
                    })
                  }
                />

                <NpsScoreCard
                  tone="sky"
                  title="企业客户净推荐值"
                  score={64}
                  delta="+6"
                  deltaStatus="normal"
                  responses={328}
                  promoters={72}
                  passives={20}
                  detractors={8}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      <Dialog open={importOpen} onOpenChange={setImportOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>批量导入线索</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <CsvImportBlock
              title="线索 CSV 导入"
              defaultFileName="crm-leads-2026q4.csv"
              sourceColumns={LEAD_CSV_COLUMNS}
              targetFields={LEAD_TARGET_FIELDS}
              previewRows={LEAD_PREVIEW_ROWS}
              onImport={() => setImportOpen(false)}
            />
          </DialogBody>
        </DialogContent>
      </Dialog>
    </div>
  )
}
