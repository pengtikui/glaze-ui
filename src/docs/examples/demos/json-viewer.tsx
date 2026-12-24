import { JsonViewer } from '@/components/ui/json-viewer'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <JsonViewer
        className="max-w-lg"
        data={{
          service: 'order-api',
          healthy: true,
          latencyMs: { p50: 14, p95: 42, p99: 118 },
          nodes: ['edge-sh-01', 'edge-sh-02'],
          error: null,
        }}
      />
    ),
    code: `import { JsonViewer } from '@/components/ui/json-viewer'

export function Example() {
  return (
    <JsonViewer
      data={{
        service: 'order-api',
        healthy: true,
        latencyMs: { p50: 14, p95: 42, p99: 118 },
      }}
    />
  )
}`,
  },
  examples: [
    {
      id: 'expand-depth-and-root',
      title: '展开深度与根节点名',
      description: 'defaultExpandDepth 控制初始展开层级，rootName 显示最外层键名；悬停任意节点可复制 JSONPath。',
      render: () => (
        <div className="flex w-full max-w-lg flex-col gap-3">
          <JsonViewer
            rootName="payload"
            defaultExpandDepth={1}
            data={{
              requestId: 'req_01J9X4K2',
              status: 200,
              pagination: { page: 1, pageSize: 20, total: 148 },
              items: [
                { id: 'ord_101', amount: 299, paid: true },
                { id: 'ord_102', amount: 520, paid: false },
              ],
            }}
          />
        </div>
      ),
      code: `import { JsonViewer } from '@/components/ui/json-viewer'

export function Example() {
  return (
    <JsonViewer
      rootName="payload"
      defaultExpandDepth={1}
      data={{
        requestId: 'req_01J9X4K2',
        status: 200,
        pagination: { page: 1, pageSize: 20, total: 148 },
        items: [
          { id: 'ord_101', amount: 299, paid: true },
          { id: 'ord_102', amount: 520, paid: false },
        ],
      }}
    />
  )
}`,
    },
    {
      id: 'white-surface',
      title: '白色底面与全折叠',
      description: '放在页面背景或彩色卡片上用 surface="white"；defaultExpandDepth={0} 默认收起全部层级。',
      surface: 'canvas',
      render: () => (
        <JsonViewer
          className="max-w-lg"
          surface="white"
          rootName="config"
          defaultExpandDepth={0}
          data={{
            region: 'cn-shanghai',
            retries: 3,
            tls: true,
            fallback: null,
            endpoints: ['https://a.example.com', 'https://b.example.com'],
          }}
        />
      ),
      code: `import { JsonViewer } from '@/components/ui/json-viewer'

export function Example() {
  return (
    <JsonViewer
      surface="white"
      rootName="config"
      defaultExpandDepth={0}
      data={{
        region: 'cn-shanghai',
        retries: 3,
        tls: true,
        fallback: null,
        endpoints: ['https://a.example.com', 'https://b.example.com'],
      }}
    />
  )
}`,
    },
  ],
}

export default demo
