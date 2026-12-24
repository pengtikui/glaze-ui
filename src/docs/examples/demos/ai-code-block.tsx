import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
  AiCodeBlockWrapButton,
  AiTerminal,
} from '@/components/ui/ai-code-block'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex w-full max-w-2xl flex-col gap-3">
        <AiCodeBlock
          language="diff"
          diff
          code={`--- a/skeleton.css\n+++ b/skeleton.css\n- .skeleton { opacity: 0.5; }\n+ .skeleton {\n+   animation: shimmer 2.2s linear infinite;\n+ }`}
        >
          <AiCodeBlockHeader>
            <AiCodeBlockTitle>src/styles/skeleton.css</AiCodeBlockTitle>
            <AiCodeBlockActions>
              <AiCodeBlockWrapButton />
              <AiCodeBlockCopyButton />
            </AiCodeBlockActions>
          </AiCodeBlockHeader>
          <AiCodeBlockContent />
        </AiCodeBlock>
        <AiTerminal
          command="pnpm run lint && pnpm test"
          output={`✓ Lint passed (0 errors)\n✓ 18 test suites passed\n✓ Done in 12.4s`}
          status="success"
          exitCode={0}
        />
      </div>
    ),
    code: `import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
  AiCodeBlockWrapButton,
  AiTerminal,
} from '@/components/ui/ai-code-block'

const DIFF = \`--- a/skeleton.css
+++ b/skeleton.css
- .skeleton { opacity: 0.5; }
+ .skeleton {
+   animation: shimmer 2.2s linear infinite;
+ }\`

export function Example() {
  return (
    <>
      <AiCodeBlock language="diff" diff code={DIFF}>
        <AiCodeBlockHeader>
          <AiCodeBlockTitle>src/styles/skeleton.css</AiCodeBlockTitle>
          <AiCodeBlockActions>
            <AiCodeBlockWrapButton />
            <AiCodeBlockCopyButton />
          </AiCodeBlockActions>
        </AiCodeBlockHeader>
        <AiCodeBlockContent className="max-h-60" />
      </AiCodeBlock>
      <AiTerminal
        command="pnpm run lint && pnpm test"
        output="✓ 18 test suites passed"
        status="success"
        exitCode={0}
        className="max-h-50"
      />
    </>
  )
}`,
  },
  examples: [
    {
      id: 'dark-code-block',
      title: '深色与终端',
      description: 'variant="dark" 用深色背景；status="running" 显示光标。',
      render: () => (
        <div className="flex w-full max-w-2xl flex-col gap-3">
          <AiCodeBlock
            variant="dark"
            language="ts"
            code={`const result = await streamText({\n  model: google('gemini-3-pro'),\n  prompt: '总结上周的订单告警',\n})`}
          >
            <AiCodeBlockHeader>
              <AiCodeBlockTitle>agent.ts</AiCodeBlockTitle>
              <AiCodeBlockActions>
                <AiCodeBlockCopyButton />
              </AiCodeBlockActions>
            </AiCodeBlockHeader>
            <AiCodeBlockContent />
          </AiCodeBlock>
          <AiTerminal
            command="pnpm test --watch"
            output="Running 18 test suites..."
            status="running"
          />
        </div>
      ),
      code: `import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
  AiTerminal,
} from '@/components/ui/ai-code-block'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <AiCodeBlock
        variant="dark"
        language="ts"
        code={"const result = await streamText({ model: google('gemini-3-pro') })"}
      >
        <AiCodeBlockHeader>
          <AiCodeBlockTitle>agent.ts</AiCodeBlockTitle>
          <AiCodeBlockActions>
            <AiCodeBlockCopyButton />
          </AiCodeBlockActions>
        </AiCodeBlockHeader>
        <AiCodeBlockContent />
      </AiCodeBlock>
      <AiTerminal command="pnpm test --watch" output="Running 18 test suites..." status="running" />
    </div>
  )
}`,
    },
    {
      id: 'line-numbers-and-error-terminal',
      title: '隐藏行号与终端报错状态',
      description: 'AiCodeBlock 设 showLineNumbers={false} 隐藏行号；AiTerminal 支持 status="error"、exitCode 与自定义 cwd。',
      render: () => (
        <div className="flex w-full max-w-2xl flex-col gap-3">
          <AiCodeBlock
            language="bash"
            showLineNumbers={false}
            code={`curl -X POST https://api.example.com/v2/deployments \\\n  -H "Authorization: Bearer $TOKEN" -d '{"env":"prod"}'`}
          >
            <AiCodeBlockHeader>
              <AiCodeBlockTitle />
              <AiCodeBlockActions>
                <AiCodeBlockWrapButton />
                <AiCodeBlockCopyButton />
              </AiCodeBlockActions>
            </AiCodeBlockHeader>
            <AiCodeBlockContent />
          </AiCodeBlock>
          <AiTerminal
            cwd="~/services/order-api"
            command="pnpm run typecheck"
            output={`src/routes/orders.ts(42,18): error TS2339: Property 'tenantId' does not exist on type 'OrderQuery'.\nELIFECYCLE Command failed with exit code 1.`}
            status="error"
            exitCode={1}
          />
        </div>
      ),
      code: `import {
  AiCodeBlock,
  AiCodeBlockActions,
  AiCodeBlockContent,
  AiCodeBlockCopyButton,
  AiCodeBlockHeader,
  AiCodeBlockTitle,
  AiCodeBlockWrapButton,
  AiTerminal,
} from '@/components/ui/ai-code-block'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <AiCodeBlock language="bash" showLineNumbers={false} code="curl https://api.example.com/health">
        <AiCodeBlockHeader>
          <AiCodeBlockTitle />
          <AiCodeBlockActions>
            <AiCodeBlockWrapButton />
            <AiCodeBlockCopyButton />
          </AiCodeBlockActions>
        </AiCodeBlockHeader>
        <AiCodeBlockContent />
      </AiCodeBlock>
      <AiTerminal
        cwd="~/services/order-api"
        command="pnpm run typecheck"
        output="error TS2339: Property 'tenantId' does not exist."
        status="error"
        exitCode={1}
      />
    </div>
  )
}`,
    },
  ],
}

export default demo
