# WorkspaceDocEditorBlock

> Document Editor — A paper-style document editor with a menu bar, formatting toolbar and comments.

- Slash menu for styles
- @ mentions
- Floating comments

- Install: `npx shadcn@latest add @glaze/workspace-doc-editor-block`
- Import: `import { WorkspaceDocEditorBlock } from '@/components/blocks/workspace-doc-editor-block'`
- Category: workspace
- Preview route on the docs site: `/view/blocks/workspace-doc-editor-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/workspace-doc-editor-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { WorkspaceDocEditorBlock } from '@/components/blocks/workspace-doc-editor-block'

export function Example() {
  return <WorkspaceDocEditorBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { WorkspaceDocEditorBlock, type DocComment, type DocParagraph } from '@/components/blocks/workspace-doc-editor-block'

export function Example({ initialContent, initialComments }: { initialContent: DocParagraph[]; initialComments: DocComment[] }) {
  const [content, setContent] = React.useState(initialContent)
  const [comments, setComments] = React.useState(initialComments)
  return (
    <WorkspaceDocEditorBlock
      content={content}
      onContentChange={setContent}
      comments={comments}
      onCommentsChange={setComments}
    />
  )
}
```

## Props

### WorkspaceDocEditorBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onChange' \| 'content'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Old Mill Conversion'` | File name in the top bar |
| `content?` | `DocParagraph[]` | — | Paragraphs of the document; pass it together with onContentChange to control the text |
| `defaultContent?` | `DocParagraph[]` | `DEFAULT_CONTENT` | Paragraphs the editor starts with when it manages the document itself |
| `comments?` | `DocComment[]` | — | Comments in the panel; pass it together with onCommentsChange to control the list |
| `defaultComments?` | `DocComment[]` | `DEFAULT_COMMENTS` | Comments the panel starts with when it manages the list itself |
| `members?` | `DocMember[]` | `DEFAULT_MEMBERS` | People who have the file open; also the suggestions after `@` |
| `onContentChange?` | `(content: DocParagraph[], eventDetails: WorkspaceDocEditorBlockChangeEventDetails) => void` | — | Called with the whole document after every edit, undo and redo |
| `onCommentsChange?` | `(comments: DocComment[], eventDetails: WorkspaceDocEditorBlockChangeEventDetails) => void` | — | Called with the remaining comments when one is marked as resolved |

### Types

**`DocParagraph`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `kind` | `DocParagraphKind` | Yes | Decides the tag and the style of the paragraph |
| `text` | `string` | Yes | — |
| `bold` | `boolean` | No | — |
| `italic` | `boolean` | No | — |
| `underline` | `boolean` | No | — |
| `align` | `'left' \| 'center'` | No | — |

**`DocComment`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | — |
| `paragraphId` | `string` | Yes | Paragraph the comment is about |
| `author` | `string` | Yes | — |
| `hue` | `Hue` | Yes | Avatar color |
| `text` | `string` | Yes | — |
| `time` | `string` | Yes | Formatted time |

**`DocMember`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `role` | `string` | Yes | Shown next to the name in the `@` suggestions |
| `hue` | `Hue` | Yes | Avatar color |

- `WorkspaceDocEditorBlockChangeEventDetails` = `ChangeEventDetails< 'item-press' \| 'input-change' \| 'keyboard' \| 'none' >`
- `DocParagraphKind` = `'title' \| 'heading' \| 'text' \| 'quote' \| 'bullet'`

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [floating-panel](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/floating-panel.md), [menubar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/menubar.md), [toolbar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toolbar.md), [trigger-menu](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/trigger-menu.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`, `@glaze/typeset`
- npm: `@phosphor-icons/react`, `cn`
