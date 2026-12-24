import { AiWorkspaceConsoleCard } from '@/components/cards/ai-workspace-console-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AiWorkspaceConsoleCard
    tree={[
      {
        path: 'src',
        name: 'src/api',
        type: 'folder',
        children: [
          { path: 'src/api/orders.ts', name: 'orders.ts', type: 'file', status: 'added' },
          { path: 'src/api/export.ts', name: 'export.ts', type: 'file', status: 'added' },
          { path: 'src/api/rate-limit.ts', name: 'rate-limit.ts', type: 'file', status: 'modified' },
        ],
      },
    ]}
    defaultPath="src/api/rate-limit.ts"
    terminalCommand="pnpm run typecheck && pnpm test"
    terminalOutput={'✓ 0 TypeScript diagnostics\n✓ 42/42 assertions passed in 1.18s'}
    files={{
      'src/api/orders.ts': {
        path: 'src/api/orders.ts',
        language: 'ts',
        code: `export async function listOrders(page = 1) {\n  return db.order.findMany({ skip: (page - 1) * 20, take: 20 })\n}`,
      },
      'src/api/export.ts': {
        path: 'src/api/export.ts',
        language: 'ts',
        code: `export async function exportOrders(month: string) {\n  const rows = await listOrders()\n  return toCsv(rows, month)\n}`,
      },
      'src/api/rate-limit.ts': {
        path: 'src/api/rate-limit.ts',
        language: 'diff',
        diff: true,
        code: `--- a/rate-limit.ts\n+++ b/rate-limit.ts\n- const LIMIT = 60\n+ const LIMIT = 120\n+ const WINDOW_MS = 60_000`,
      },
    }}
  />
)

export default preview
