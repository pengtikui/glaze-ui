import * as React from 'react'
import { HueTag } from '@/components/ui/hue-tag'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  type TableDensity,
} from '@/components/ui/table'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function TableDensityDemo() {
  const [density, setDensity] = React.useState<TableDensity>('comfortable')
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex justify-end">
        <SegmentedControl
          size="sm"
          aria-label="表格密度"
          value={density}
          onValueChange={setDensity}
          options={[
            { value: 'compact', label: '紧凑' },
            { value: 'comfortable', label: '标准' },
            { value: 'spacious', label: '宽松' },
          ]}
        />
      </div>
      <Table density={density}>
        <TableHeader>
          <TableRow>
            <TableHead>节点</TableHead>
            <TableHead>角色</TableHead>
            <TableHead className="text-right">CPU</TableHead>
            <TableHead className="text-right">内存</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-medium">k8s-sh-01</TableCell>
            <TableCell><HueTag size="sm">Ingress</HueTag></TableCell>
            <TableCell className="text-right font-glaze-mono">38%</TableCell>
            <TableCell className="text-right font-glaze-mono">12.4 GB</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium">k8s-sh-02</TableCell>
            <TableCell><HueTag hue="mint" size="sm">Postgres</HueTag></TableCell>
            <TableCell className="text-right font-glaze-mono">64%</TableCell>
            <TableCell className="text-right font-glaze-mono">48.2 GB</TableCell>
          </TableRow>
          <TableRow data-state="selected">
            <TableCell className="font-medium">k8s-sg-01</TableCell>
            <TableCell><HueTag hue="aqua" size="sm">Worker</HueTag></TableCell>
            <TableCell className="text-right font-glaze-mono">72%</TableCell>
            <TableCell className="text-right font-glaze-mono">29.8 GB</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    minHeight: 280,
    render: () => (
      <div className="w-full">
        <Table>
          <TableCaption>核心集群节点资源用量</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead>节点</TableHead>
              <TableHead>角色</TableHead>
              <TableHead>状态</TableHead>
              <TableHead className="text-right">CPU</TableHead>
              <TableHead className="text-right">内存</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">k8s-sh-01</TableCell>
              <TableCell><HueTag size="sm">Ingress</HueTag></TableCell>
              <TableCell><StatusPill status="normal">在线</StatusPill></TableCell>
              <TableCell className="text-right font-glaze-mono">38%</TableCell>
              <TableCell className="text-right font-glaze-mono">12.4 GB</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">k8s-sh-02</TableCell>
              <TableCell><HueTag hue="mint" size="sm">Postgres</HueTag></TableCell>
              <TableCell><StatusPill status="normal">在线</StatusPill></TableCell>
              <TableCell className="text-right font-glaze-mono">64%</TableCell>
              <TableCell className="text-right font-glaze-mono">48.2 GB</TableCell>
            </TableRow>
            <TableRow data-state="selected">
              <TableCell className="font-medium">k8s-sg-01</TableCell>
              <TableCell><HueTag hue="aqua" size="sm">Worker</HueTag></TableCell>
              <TableCell><StatusPill status="warning">高负载</StatusPill></TableCell>
              <TableCell className="text-right font-glaze-mono">72%</TableCell>
              <TableCell className="text-right font-glaze-mono">29.8 GB</TableCell>
            </TableRow>
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3}>集群合计</TableCell>
              <TableCell className="text-right font-glaze-mono">平均 58%</TableCell>
              <TableCell className="text-right font-glaze-mono">90.4 GB</TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </div>
    ),
    code: `import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { HueTag } from '@/components/ui/hue-tag'
import { StatusPill } from '@/components/ui/status-pill'

export function Example() {
  return (
    <Table>
      <TableCaption>核心集群节点资源用量</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>节点</TableHead>
          <TableHead>角色</TableHead>
          <TableHead>状态</TableHead>
          <TableHead className="text-right">CPU</TableHead>
          <TableHead className="text-right">内存</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">k8s-sh-01</TableCell>
          <TableCell><HueTag size="sm">Ingress</HueTag></TableCell>
          <TableCell><StatusPill status="normal">在线</StatusPill></TableCell>
          <TableCell className="text-right font-glaze-mono">38%</TableCell>
          <TableCell className="text-right font-glaze-mono">12.4 GB</TableCell>
        </TableRow>
        <TableRow data-state="selected">
          <TableCell className="font-medium">k8s-sg-01</TableCell>
          <TableCell><HueTag hue="aqua" size="sm">Worker</HueTag></TableCell>
          <TableCell><StatusPill status="warning">高负载</StatusPill></TableCell>
          <TableCell className="text-right font-glaze-mono">72%</TableCell>
          <TableCell className="text-right font-glaze-mono">29.8 GB</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>集群合计</TableCell>
          <TableCell className="text-right font-glaze-mono">平均 58%</TableCell>
          <TableCell className="text-right font-glaze-mono">90.4 GB</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}`,
  },
  examples: [
    {
      id: 'density-variants',
      title: '密度切换',
      description: 'density 可选 compact、comfortable、spacious。',
      align: 'start',
      render: () => <TableDensityDemo />,
      code: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function Example() {
  return (
    <Table density="compact">
      <TableHeader>
        <TableRow>
          <TableHead>节点</TableHead>
          <TableHead className="text-right">CPU</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">k8s-sh-01</TableCell>
          <TableCell className="text-right font-glaze-mono">38%</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}`,
    },
    {
      id: 'sticky-header',
      title: '固定表头滚动',
      description: '传 stickyHeader 并给 [data-slot=table-container] 限定最大高度，滚动时表头固定在顶部。',
      align: 'start',
      render: () => (
        <div className="w-full">
          <Table stickyHeader density="compact" className="[&_[data-slot=table-container]]:max-h-56">
            <TableHeader>
              <TableRow>
                <TableHead>节点</TableHead>
                <TableHead>区域</TableHead>
                <TableHead>状态</TableHead>
                <TableHead className="text-right">CPU</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {Array.from({ length: 10 }, (_, i) => (
                <TableRow key={i}>
                  <TableCell className="font-medium">edge-node-{String(i + 1).padStart(2, '0')}</TableCell>
                  <TableCell>{i % 2 === 0 ? '华东 · 上海' : '亚太 · 新加坡'}</TableCell>
                  <TableCell>
                    <StatusPill size="sm" status={i === 6 ? 'warning' : 'normal'}>
                      {i === 6 ? '高负载' : '在线'}
                    </StatusPill>
                  </TableCell>
                  <TableCell className="text-right font-glaze-mono">{22 + i * 6}%</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ),
      code: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export function Example() {
  return (
    <Table stickyHeader density="compact" className="[&_[data-slot=table-container]]:max-h-56">
      <TableHeader>
        <TableRow>
          <TableHead>节点</TableHead>
          <TableHead>区域</TableHead>
          <TableHead className="text-right">CPU</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: 10 }, (_, i) => (
          <TableRow key={i}>
            <TableCell className="font-medium">edge-node-0{i + 1}</TableCell>
            <TableCell>华东 · 上海</TableCell>
            <TableCell className="text-right font-glaze-mono">{22 + i * 6}%</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}`,
    },
  ],
}

export default demo
