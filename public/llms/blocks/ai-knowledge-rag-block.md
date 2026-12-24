# AiKnowledgeRagBlock

> AI Knowledge Base & RAG Debugger — Drag-and-drop document ingestion, index toggles, semantic recall, and retrieval latency trace.

- Add knowledge files via FileDropzoneCard
- Toggle individual document sources in the search scope
- Live query linked to matched sources and latency waterfall

- Install: `npx shadcn@latest add @glaze/ai-knowledge-rag-block`
- Import: `import { AiKnowledgeRagBlock } from '@/components/blocks/ai-knowledge-rag-block'`
- Category: ai
- Preview route on the docs site: `/view/blocks/ai-knowledge-rag-block?lang=en`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-knowledge-rag-block.json

## Usage

With no props the block renders its sample data:

```tsx
import { AiKnowledgeRagBlock } from '@/components/blocks/ai-knowledge-rag-block'

export function Example() {
  return <AiKnowledgeRagBlock />
}
```

To keep the data in your own state or store, pass the value and its change callback (the callback also gets `eventDetails`; call `eventDetails.cancel()` to reject a change):

```tsx
import * as React from 'react'
import { AiKnowledgeRagBlock, type RagDocumentItem, type RagSourceChunk } from '@/components/blocks/ai-knowledge-rag-block'

export function Example({ initialDocuments, initialSources }: { initialDocuments: RagDocumentItem[]; initialSources: RagSourceChunk[] }) {
  const [documents, setDocuments] = React.useState(initialDocuments)
  const [sources, setSources] = React.useState(initialSources)
  return (
    <AiKnowledgeRagBlock
      documents={documents}
      onDocumentsChange={setDocuments}
      sources={sources}
      onSourcesChange={setSources}
    />
  )
}
```

## Props

### AiKnowledgeRagBlock

Also takes the props of [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section). Narrowed as `Omit<React.ComponentProps<'section'>, 'title' \| 'onSelect' \| 'onSubmit' \| 'onChange'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Knowledge base and retrieval'` | Block title |
| `subtitle?` | `string` | — | Optional subtitle (knowledge base stats) |
| `documents?` | `RagDocumentItem[]` | — | Indexed documents; pass it together with onDocumentsChange to control the list |
| `defaultDocuments?` | `RagDocumentItem[]` | `DEFAULT_DOCUMENTS` | Indexed documents the block starts with when it manages the list itself |
| `onDocumentsChange?` | `(documents: RagDocumentItem[], eventDetails: AiKnowledgeRagBlockChangeEventDetails) => void` | — | Called with the next list when a document is switched on or off, uploaded or synced |
| `defaultQuery?` | `string` | `SAMPLE_QUERIES[0]` | Query the search field starts with and the first results are shown for |
| `sampleQueries?` | `string[]` | `SAMPLE_QUERIES` | Questions offered as one-click queries under the search field |
| `sources?` | `RagSourceChunk[]` | — | Chunks the retrieval matched; pass it together with onSourcesChange to control the list |
| `defaultSources?` | `RagSourceChunk[]` | `DEFAULT_SOURCES` | Matched chunks the block starts with when it manages the list itself |
| `onSourcesChange?` | `(sources: RagSourceChunk[], eventDetails: AiKnowledgeRagBlockChangeEventDetails) => void` | — | Called with the next list when an uploaded document adds its chunks |
| `traceSpans?` | `AiTraceSpanItem[]` | `DEFAULT_TRACE_SPANS` | Spans of the retrieval pipeline shown in the trace waterfall |
| `traceTotalMs?` | `number` | `1240` | Duration in ms that the trace waterfall is scaled to |
| `onUpload?` | `(files: File[]) => void` | — | Called with the dropped files when documents are uploaded |
| `onQuery?` | `(payload: { query: string; activeDocIds: string[] }) => void` | — | Called with the query and the ids of the enabled documents when a search runs |
| `onSync?` | `(documents: RagDocumentItem[]) => void` | — | Called with the current documents when the sync index button is pressed |

### Types

**`RagDocumentItem`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | Yes | Unique document ID |
| `name` | `string` | Yes | Document file name |
| `format` | `'PDF' \| 'MD' \| 'DOCX' \| 'TXT'` | Yes | Document format label |
| `hue` | `Hue` | Yes | Format badge color |
| `chunks` | `number` | Yes | Number of chunks |
| `status` | `Status` | Yes | Index status |
| `statusLabel` | `string` | Yes | Status text |
| `enabled` | `boolean` | Yes | Whether the document is included in retrieval |
| `updatedAt` | `string` | Yes | Last updated time |

**`RagSourceChunk`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `docId` | `string` | Yes | ID of the source document |
| `keywords` | `string[]` | Yes | Retrieval keyword labels |

- `AiKnowledgeRagBlockChangeEventDetails` = `ChangeEventDetails<'item-press' \| 'none'>`

## Built from

- Cards: [ai-sources-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-sources-card.md), [ai-trace-waterfall-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/ai-trace-waterfall-card.md), [file-dropzone-card](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/file-dropzone-card.md)
- UI components: [ai-sources](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-sources.md), [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [input](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/input.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [switch](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/switch.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
