---
title: 自托管
navLabel: 自托管
description: 把 Registry 构建成静态文件，放到自己的域名下。
order: 5
---

## 构建产物

`pnpm run build:registry` 会生成：

- `registry.json` 与 `public/r/registry.json`：总清单
- `public/r/<name>.json`：每个条目一个文件，共 284 个（8 个样式与工具库 + 84 组件 + 156 卡片 + 17 区块 + 19 页面）
- `public/llms.txt`、`public/llms-full.txt` 与 `public/llms/*.md`：给 AI 读的文档

## 默认地址（GitHub Raw）

```json
{
  "registries": {
    "@glaze": "https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/{name}.json"
  }
}
```

## 用自己的域名

```bash
# 推荐：使用方在 components.json 里配置 @glaze
REGISTRY_BASE_URL=https://ui.your-company.com pnpm run build

# 或者：依赖写成完整 URL，使用方不用配置 components.json
REGISTRY_BASE_URL=https://ui.your-company.com REGISTRY_DEP_MODE=url pnpm run build
```

第二种方式下这样安装：

```bash
npx shadcn@latest add https://ui.your-company.com/r/button.json
```

## 部署

`pnpm run build` 把文档站和所有预览页输出成静态文件，放在 `dist/client/`。部署时注意：

1. `/r/*.json` 要返回 `application/json` 并允许跨域。
2. `/llms.txt`、`/llms-full.txt` 与 `/llms/**/*.md` 要能直接访问。
3. 仓库已配好 Cloudflare Workers：`pnpm run deploy` 手动部署；在 Cloudflare 控制台把 Worker 连到 Git 仓库后，推送 `main` 会自动部署。
