# DesignEditorPage

> Page 38 · Design Editor — A poster artboard with floating layer and property panels.

- Drag, resize, and right-click shapes
- Panels that move and collapse
- Undo, redo, and SVG export

- Install: `npx shadcn@latest add @glaze/page-design-editor`
- Import: `import { DesignEditorPage } from '@/components/pages/design-editor-page'`
- Category: app
- Color mode and palette: harmonious / `glaze-studio` (see https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)
- Layout: fills the viewport (render it without an outer page frame)
- Preview route on the docs site: `/view/pages/design-editor?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/page-design-editor.json

## How to use

A page is a starting point, not a component with a data API: install it, then edit the file. Its sample data sits in constants near the top of the file; replace them with your data source. To reuse one section only, install the block or card it is built from (listed below); those take data through props.

```tsx
import { DesignEditorPage } from '@/components/pages/design-editor-page'

export default function Page() {
  return <DesignEditorPage />
}
```

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [color-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/color-picker.md), [context-menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/context-menu.md), [floating-panel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/floating-panel.md), [menubar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menubar.md), [number-field](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/number-field.md), [scrub-slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scrub-slider.md), [textarea](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/textarea.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md), [toolbar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toolbar.md), [tree-view](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tree-view.md)
- Styles and helpers: `@glaze/scenes`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
