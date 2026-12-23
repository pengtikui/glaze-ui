# Glaze shadcn Registry 发布指南

Glaze 完全遵循 [shadcn/ui Custom Registry](https://ui.shadcn.com/docs/registry) 规范，所有组件、设计 Token、177 张业务卡片、50 个区块 与 19 个完整页面均编译为静态 JSON 文件输出到 `public/r/`。

---

## 1. Registry 产物结构

运行 `pnpm run build:registry` 后，会自动生成：

- `registry.json`（仓库根目录，符合 `https://ui.shadcn.com/schema/registry.json`）
- `public/r/registry.json`（对外静态托管的索引清单）
- `public/r/<name>.json`（共 1833 个独立 item JSON：403 个样式、工具库、组件、卡片、区块与页面，加 1430 个图标，符合 `https://ui.shadcn.com/schema/registry-item.json`）：
  - `style.json` (`registry:style`)：包含 `glaze.css`、明暗两套 `cssVars`（`light` / `dark`）与核心 `.glaze-grid` CSS 规则
  - `typeset.json` (`registry:item`)：`typeset.css` 富文本排版样式表（安装至 `src/styles/typeset.css`）
  - `tokens.json`、`motion.json`、`theme.json`、`topology.json`、`social.json`、`social-icons.json`、`finance.json`、`color.json`、`code-image.json`、`formatted-input.json`、`date-picker-root.json`、`date-picker-grid.json`、`glaze-icon.json` (`registry:lib`)：`lib/*`
  - 142 个 `registry:ui`：`button.json`、`calendar.json`、`data-table.json`、`resizable.json` 等
  - 177 个 `registry:component`：`status-card.json`、`date-range-card.json`、`split-compare-card.json` 等（安装至 `components/cards/`）
  - 50 个 `registry:block`：`auth-login-block.json`、`data-management-block.json`、`calendar-booking-block.json` 等（安装至 `components/blocks/`）
  - 19 个 `registry:block` 整页示例：`page-mail-desk.json` ~ `page-wealth-dashboard.json`（安装至 `components/pages/`）
  - 1430 个釉面图标：`icon-wallet.json`、`icon-bell.json` 等（安装至 `components/icons/`）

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
