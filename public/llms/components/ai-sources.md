# AiSources

> Reference source list and inline citation badges for AI answers.

- Install: `npx shadcn@latest add @glaze/ai-sources`
- Import from: `@/components/ui/ai-sources`
- Exports: `AiSources`, `AiSourcesTrigger`, `AiSourcesContent`, `AiSourceItem`, `AiInlineCitation`
- npm dependencies: `@base-ui/react`, `@phosphor-icons/react`, `cn`
- Registry dependencies: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-sources.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-sources-demo.json

## Usage

```tsx
import {
  AiInlineCitation,
  AiSourceItem,
  AiSources,
  AiSourcesContent,
  AiSourcesTrigger,
} from '@/components/ui/ai-sources'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <p className="m-0 text-sm">
        Using CONCURRENTLY to create an index doesn’t block writes to the table
        <AiInlineCitation
          index={1}
          title="PostgreSQL docs: CREATE INDEX"
          href="https://www.postgresql.org/docs/current/sql-createindex.html"
          domain="postgresql.org"
          snippet="Building an index concurrently does not block inserts, updates, or deletes on the table."
        />.
      </p>
      <AiSources defaultOpen>
        <AiSourcesTrigger count={1} />
        <AiSourcesContent>
          <AiSourceItem
            title="PostgreSQL docs: CREATE INDEX"
            href="https://www.postgresql.org/docs/current/sql-createindex.html"
            domain="postgresql.org"
            score={0.97}
          />
        </AiSourcesContent>
      </AiSources>
    </div>
  )
}
```

## Examples

### Collapsed by default, auto domain, and string badges

AiInlineCitation accepts string values for index; AiSourceItem extracts the domain from href when domain is omitted.

```tsx
import {
  AiInlineCitation,
  AiSourceItem,
  AiSources,
  AiSourcesContent,
  AiSourcesTrigger,
} from '@/components/ui/ai-sources'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <p>
        HTTP/3 uses QUIC for zero round-trip handshakes
        <AiInlineCitation index="RFC" title="RFC 9114: HTTP/3" href="https://datatracker.ietf.org/doc/html/rfc9114" />.
      </p>
      <AiSources defaultOpen={false}>
        <AiSourcesTrigger>Show references (2)</AiSourcesTrigger>
        <AiSourcesContent>
          <AiSourceItem title="RFC 9114: HTTP/3" href="https://datatracker.ietf.org/doc/html/rfc9114" />
        </AiSourcesContent>
      </AiSources>
    </div>
  )
}
```

## When to Use & Alternatives

- Inline citation badges and footer source lists for RAG or web-search answers

| Alternative | When to Choose It Instead |
| --- | --- |
| [PreviewCard](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/preview-card.md) | General hover preview card for standard links |

## API Reference

### AiSources

Also takes the props of [Base UI Collapsible.Root](https://base-ui.com/react/components/collapsible.md).

### AiSourcesTrigger

Also takes the props of [Base UI Collapsible.Trigger](https://base-ui.com/react/components/collapsible.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count?` | `number` | — | Number of sources; shown as a Chinese "N sources" label when children is omitted |

### AiSourcesContent

Also takes the props of [Base UI Collapsible.Panel](https://base-ui.com/react/components/collapsible.md).

### AiSourceItem

Also takes the props of [`<a>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a). Narrowed as `Omit<React.ComponentProps<'a'>, 'title' \| 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `React.ReactNode` | — | Title of the source |
| `domain?` | `string` | — | Defaults to the domain of href |
| `snippet?` | `React.ReactNode` | — | Short excerpt from the source |
| `score?` | `number` | — | Relevance, 0–1 |
| `hue?` | `Hue` | `'accent'` | Color of the source icon and score |

### AiInlineCitation

Also takes the props of [`<a>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a). Narrowed as `Omit<React.ComponentProps<'a'>, 'title' \| 'children'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `index` | `number \| string` | — | Badge text, e.g. `1` |
| `title` | `React.ReactNode` | — | Title of the source |
| `domain?` | `string` | — | Defaults to the domain of href |
| `snippet?` | `React.ReactNode` | — | Short excerpt from the source |
| `hue?` | `Hue` | `'accent'` | Color of the badge and the domain tag |

### Types

**`AiSourceEntry`**

| Field | Type | Required |
| --- | --- | --- |
| `id` | `string` | Yes |
| `title` | `string` | Yes |
| `url` | `string` | Yes |
| `domain` | `string` | No |
| `snippet` | `string` | No |
| `score` | `number` | No |
| `hue` | `Hue` | No |

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-panel-open` | Present when the sources list is expanded |

### CSS Variables

- `--collapsible-panel-height`
- `--radius-inner`
