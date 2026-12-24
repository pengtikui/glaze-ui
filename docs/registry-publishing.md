# Glaze shadcn Registry 发布指南

Glaze 完全遵循 [shadcn/ui Custom Registry](https://ui.shadcn.com/docs/registry) 规范，所有组件、设计 Token、242 张业务卡片、90 个区块 与 41 个完整页面均编译为静态 JSON 文件输出到 `public/r/`。

---

## 1. Registry 产物结构

运行 `pnpm run build:registry` 后，会自动生成：

- `registry.json`（仓库根目录，符合 `https://ui.shadcn.com/schema/registry.json`）
- `public/r/registry.json`（对外静态托管的索引清单）
- `public/r/<name>.json`（每个条目一个 JSON，符合 `https://ui.shadcn.com/schema/registry-item.json`）：
  - `style.json` (`registry:style`)：包含 `glaze.css`、明暗两套 `cssVars`（`light` / `dark`）与核心 `.glaze-grid` CSS 规则
  - `typeset.json` (`registry:item`)：`typeset.css` 富文本排版样式表（安装至 `src/styles/typeset.css`）
  - `tokens.json`、`motion.json`、`theme.json`、`topology.json`、`social.json`、`social-icons.json`、`finance.json`、`color.json`、`code-image.json`、`scenes.json`、`controllable.json`、`formatted-input.json`、`date-picker-root.json`、`date-picker-grid.json` (`registry:lib`)：`lib/*`
  - 144 个 `registry:ui`：`button.json`、`calendar.json`、`data-table.json`、`resizable.json` 等
  - 242 个 `registry:component`：`status-card.json`、`date-range-card.json`、`split-compare-card.json` 等（安装至 `components/cards/`）
  - 90 个 `registry:block`：`auth-login-block.json`、`data-management-block.json`、`calendar-booking-block.json` 等（安装至 `components/blocks/`）
  - 41 个 `registry:block` 整页示例：`page-mail-desk.json` ~ `page-wealth-dashboard.json`（安装至 `components/pages/`）
  - 每个组件另有一个 `<slug>-demo.json`：它的全部示例，每个示例一个文件（安装至 `components/examples/<slug>/`）
  - `check.json`、`agent-rules.json`（`registry:file`）：装进用户项目的检查脚本 `scripts/glaze-check.mjs` 和给编码 Agent 的规则文件 `GLAZE.md`

条目的 `title`、`description` 和源码内容都以英文发布：源码里的中文默认文案和示例数据，在构建时按 `scripts/i18n/examples-en/` 的词典换成英文。把 `scripts/catalog/site.json` 的 `registryLanguage` 改成 `zh-CN` 可以改为发布中文原文。

---

## 2. 分发地址

`public/r/*.json` 随仓库提交到 GitHub（[`github.com/pengtikui/glaze-ui`](https://github.com/pengtikui/glaze-ui)），通过 GitHub Raw 分发：

```text
https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/{name}.json
```

---

## 3. 用户端安装方式

在目标项目 `components.json` 中添加：

```json
{
  "registries": {
    "@glaze": "https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/{name}.json"
  }
}
```

然后执行：

```bash
npx shadcn@latest add @glaze/style
npx shadcn@latest add @glaze/button @glaze/dialog @glaze/status-card
```
