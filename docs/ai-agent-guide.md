# 给 AI Agent 用的内容在哪里

这份说明只指路，正文不在这里维护，免得和别处写的不一致。

| 想看什么 | 在哪里 |
| --- | --- |
| 给使用者看的说明（Skill、规则文件、文档地址、MCP） | `src/content/docs/zh-CN/ai-agent.md`、`src/content/docs/en/ai-agent.md`，文档站 `/zh-CN/docs/ai-agent`、`/en/docs/ai-agent` |
| Agent 读的规则文件 `GLAZE.md` 和检查脚本 | `registry/glaze/tools/`，由构建生成，用 `npx shadcn@latest add @glaze/agent-rules` 安装 |
| Agent Skill | `skills/glaze-ui/`，由构建生成，用 `npx skills add pengtikui/glaze-ui` 安装 |
| 每个条目的文档、目录和规范 | `public/llms.txt`、`public/llms/**`，由构建生成 |
| 这些内容怎么生成、改哪里 | 仓库根目录的 `AGENTS.md` |

以上生成的内容全部是英文。要改文字，改 `scripts/build/agent-docs.mjs`、`scripts/build-registry.mjs` 里的模板，或条目自己的 `*.meta.json`，然后运行 `pnpm run build:registry`。
