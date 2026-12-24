import * as React from 'react'
import {
  AiDiffReview,
  AiDiffReviewActions,
  AiDiffReviewCode,
  AiDiffReviewHeader,
  AiDiffReviewHunk,
  AiDiffReviewHunkActions,
  AiDiffReviewHunkHeader,
  AiDiffReviewHunkTitle,
  type AiDiffDecision,
} from '@/components/ui/ai-diff-review'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function DiffReviewActionsDemo() {
  const [d1, setD1] = React.useState<AiDiffDecision>('accepted')
  const [d2, setD2] = React.useState<AiDiffDecision>('pending')

  return (
    <AiDiffReview filePath="src/api/rate-limit.ts" additions={5} deletions={2} className="max-w-xl">
      <AiDiffReviewHeader>
        <HueTag size="xs">2 处改动</HueTag>
      </AiDiffReviewHeader>
      <AiDiffReviewHunk decision={d1} onDecisionChange={setD1}>
        <AiDiffReviewHunkHeader>
          <AiDiffReviewHunkTitle>@@ -12,4 +12,5 @@ 放宽突发窗口</AiDiffReviewHunkTitle>
          <AiDiffReviewHunkActions />
        </AiDiffReviewHunkHeader>
        <AiDiffReviewCode diff={`- const burstLimit = 40\n+ const burstLimit = 120\n+ const windowMs = 60_000`} />
      </AiDiffReviewHunk>
      <AiDiffReviewHunk decision={d2} onDecisionChange={setD2}>
        <AiDiffReviewHunkHeader>
          <AiDiffReviewHunkTitle>@@ -38,3 +39,5 @@ 返回 Retry-After 响应头</AiDiffReviewHunkTitle>
          <AiDiffReviewHunkActions />
        </AiDiffReviewHunkHeader>
        <AiDiffReviewCode diff={`  if (exceeded) {\n-   return new Response('Too Many Requests', { status: 429 })\n+   return new Response('Too Many Requests', {\n+     status: 429,\n+     headers: { 'Retry-After': '30' },\n+   })\n  }`} />
      </AiDiffReviewHunk>
      <AiDiffReviewActions>
        <Button size="sm" variant="secondary" onClick={() => { setD1('rejected'); setD2('rejected') }}>
          全部拒绝
        </Button>
        <Button size="sm" variant="primary" onClick={() => { setD1('accepted'); setD2('accepted') }}>
          全部采纳
        </Button>
      </AiDiffReviewActions>
    </AiDiffReview>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <AiDiffReview filePath="src/services/orders.ts" additions={2} deletions={1} className="max-w-xl">
        <AiDiffReviewHeader />
        <AiDiffReviewHunk>
          <AiDiffReviewHunkHeader>
            <AiDiffReviewHunkTitle>@@ -42,4 +42,6 @@ 补充复合索引查询条件</AiDiffReviewHunkTitle>
            <AiDiffReviewHunkActions />
          </AiDiffReviewHunkHeader>
          <AiDiffReviewCode diff={`  const rows = await db.orders.findMany({
-   where: { userId },
+   where: { userId, createdAt: { gte: since } },
+   orderBy: { createdAt: 'desc' },
    take: 20,
  })`} />
        </AiDiffReviewHunk>
      </AiDiffReview>
    ),
    code: `import {
  AiDiffReview,
  AiDiffReviewCode,
  AiDiffReviewHeader,
  AiDiffReviewHunk,
  AiDiffReviewHunkActions,
  AiDiffReviewHunkHeader,
  AiDiffReviewHunkTitle,
} from '@/components/ui/ai-diff-review'

const patch = \`  const rows = await db.orders.findMany({
-   where: { userId },
+   where: { userId, createdAt: { gte: since } },
+   orderBy: { createdAt: 'desc' },
    take: 20,
  })\`

export function Example() {
  return (
    <AiDiffReview filePath="src/services/orders.ts" additions={2} deletions={1}>
      <AiDiffReviewHeader />
      <AiDiffReviewHunk>
        <AiDiffReviewHunkHeader>
          <AiDiffReviewHunkTitle>@@ -42,4 +42,6 @@</AiDiffReviewHunkTitle>
          <AiDiffReviewHunkActions />
        </AiDiffReviewHunkHeader>
        <AiDiffReviewCode diff={patch} />
      </AiDiffReviewHunk>
    </AiDiffReview>
  )
}`,
  },
  examples: [
    {
      id: 'multi-hunk-actions',
      title: '多块补丁审查与批量操作栏',
      description: '同一文件内可包含多个受控 AiDiffReviewHunk，搭配 AiDiffReviewActions 做批量采纳或拒绝。',
      render: () => <DiffReviewActionsDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  AiDiffReview,
  AiDiffReviewActions,
  AiDiffReviewCode,
  AiDiffReviewHeader,
  AiDiffReviewHunk,
  AiDiffReviewHunkActions,
  AiDiffReviewHunkHeader,
  AiDiffReviewHunkTitle,
  type AiDiffDecision,
} from '@/components/ui/ai-diff-review'
import { HueTag } from '@/components/ui/hue-tag'

const hunk1 = \`- const burstLimit = 40
+ const burstLimit = 120
+ const windowMs = 60_000\`

const hunk2 = \`  if (exceeded) {
-   return new Response('Too Many Requests', { status: 429 })
+   return new Response('Too Many Requests', {
+     status: 429,
+     headers: { 'Retry-After': '30' },
+   })
  }\`

export function Example() {
  const [d1, setD1] = React.useState<AiDiffDecision>('accepted')
  const [d2, setD2] = React.useState<AiDiffDecision>('pending')

  return (
    <AiDiffReview filePath="src/api/rate-limit.ts" additions={5} deletions={2}>
      <AiDiffReviewHeader>
        <HueTag size="xs">2 处改动</HueTag>
      </AiDiffReviewHeader>
      <AiDiffReviewHunk decision={d1} onDecisionChange={setD1}>
        <AiDiffReviewHunkHeader>
          <AiDiffReviewHunkTitle>@@ -12,4 +12,5 @@</AiDiffReviewHunkTitle>
          <AiDiffReviewHunkActions />
        </AiDiffReviewHunkHeader>
        <AiDiffReviewCode diff={hunk1} />
      </AiDiffReviewHunk>
      <AiDiffReviewHunk decision={d2} onDecisionChange={setD2}>
        <AiDiffReviewHunkHeader>
          <AiDiffReviewHunkTitle>@@ -38,3 +39,5 @@</AiDiffReviewHunkTitle>
          <AiDiffReviewHunkActions />
        </AiDiffReviewHunkHeader>
        <AiDiffReviewCode diff={hunk2} />
      </AiDiffReviewHunk>
      <AiDiffReviewActions>
        <Button size="sm" variant="secondary" onClick={() => { setD1('rejected'); setD2('rejected') }}>全部拒绝</Button>
        <Button size="sm" variant="primary" onClick={() => { setD1('accepted'); setD2('accepted') }}>全部采纳</Button>
      </AiDiffReviewActions>
    </AiDiffReview>
  )
}`,
    },
  ],
}

export default demo
