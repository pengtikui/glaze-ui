# WorkspaceLocalePreviewBlock

> Translation Preview — Source and translation side by side on two phones.

- Right-to-left layout
- Length warnings
- Large text

- Install: `npx shadcn@latest add @glaze/workspace-locale-preview-block`
- Import: `import { WorkspaceLocalePreviewBlock } from '@/components/blocks/workspace-locale-preview-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/workspace-locale-preview-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/workspace-locale-preview-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { WorkspaceLocalePreviewBlock } from '@/components/blocks/workspace-locale-preview-block'

export function Example() {
  return <WorkspaceLocalePreviewBlock />
}
```

## Props

### WorkspaceLocalePreviewBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Translation preview'` | Heading next to the language switch |
| `source?` | `Record<ScreenText, string>` | `DEFAULT_SOURCE` | Texts of the screen in the language they were written in |
| `locales?` | `PreviewLocale[]` | `DEFAULT_LOCALES` | Languages to check, each with its translation of the screen texts |
| `limits?` | `Record<ScreenText, number>` | `DEFAULT_LIMITS` | Longest text that fits, per field |
| `edits?` | `Record<string, Record<ScreenText, string>>` | — | Edited texts by language code, shown instead of the translation; pass it with onEditsChange |
| `defaultEdits?` | `Record<string, Record<ScreenText, string>>` | `{}` | Edits the block starts with when it manages them itself |
| `onEditsChange?` | `( edits: Record<string, Record<ScreenText, string>>, eventDetails: WorkspaceLocalePreviewBlockChangeEventDetails, ) => void` | — | Called with the next edits when a text is typed or a language is restored |
| `onTextsChange?` | `(locale: string, texts: Record<ScreenText, string>) => void` | — | Called with a language's texts after an edit |

### Types

**`PreviewLocale`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `code` | `string` | Yes | Language tag, set as `lang` on the preview |
| `name` | `string` | Yes | Name in its own language |
| `direction` | `'ltr' \| 'rtl'` | Yes | Writing direction of the preview and the inputs |
| `texts` | `Record<ScreenText, string>` | Yes | Translation of each screen text |

- `WorkspaceLocalePreviewBlockChangeEventDetails` = `ChangeEventDetails<'input-change' \| 'item-press'>`
- `ScreenText` = `'title' \| 'status' \| 'eta' \| 'tip' \| 'support' \| 'action'`

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [direction-provider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/direction-provider.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [segmented-control](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/segmented-control.md), [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`
- npm: `@phosphor-icons/react`, `cn`
