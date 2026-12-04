---
title: Registry 发布
navLabel: Registry 发布
description: 编译 284 项静态 Registry JSON，支持 GitHub Raw 与自托管部署。
order: 5
---

## 构建产物

执行 `pnpm run build:registry` 生成以下静态文件：

- `registry.json` 与 `public/r/registry.json`：根索引清单
- `public/r/<name>.json`：284 项独立 JSON（8 核心样式与预设库 + 84 组件 + 156 卡片 + 17 Blocks + 19 页面）
- `public/llms.txt`、`public/llms-full.txt` 与 `public/llms/*.md`：AI 检索索引

## 默认分发（GitHub Raw）

```json
{
  "registries": {
    "@glaze": "https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/{name}.json"
  }
}
```

## 自托管域名

```bash
# 命名空间模式（推荐）
REGISTRY_BASE_URL=https://ui.your-company.com pnpm run build

# 直链模式（无需配置 components.json）
REGISTRY_BASE_URL=https://ui.your-company.com REGISTRY_DEP_MODE=url pnpm run build
```

直链模式安装示例：

```bash
npx shadcn@latest add https://ui.your-company.com/r/button.json
```

## 部署要点

`pnpm run build` 将文档站与所有独立预览路由（`/view/{cards,blocks,pages}/*`）预渲染为静态产物至 `dist/client/`：

1. `/r/*.json` 需返回 `application/json` 并允许跨域。
2. `/llms.txt`、`/llms-full.txt` 与 `/llms/**/*.md` 保持静态可访问。
3. 根目录已包含 `wrangler.jsonc` 与 `@astrojs/cloudflare` 适配器配置，`pnpm run deploy` 即可部署至 Cloudflare Workers；推送到 `main` 时由 Cloudflare Workers Builds（在 Cloudflare 控制台把 Worker 连接到 Git 仓库）自动构建并部署，无需 CI 工作流或 API Token。
