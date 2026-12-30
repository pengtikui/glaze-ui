import { Button } from '@/components/ui/button'
import { EmptyState, EmptyStateActions, EmptyStateTitle } from '@/components/ui/empty-state'
import { getUi } from '@/docs/i18n/ui'
import { useLocale } from '@/docs/router'

/** Shown when the search and filters of an index page match nothing. */
export function NoResults({ title, onReset }: { title: string; onReset: () => void }) {
  const ui = getUi(useLocale())
  return (
    <EmptyState className="rounded-tile border border-glaze-hairline bg-glaze-n0 py-16">
      <EmptyStateTitle>{title}</EmptyStateTitle>
      <EmptyStateActions>
        <Button variant="secondary" size="sm" onClick={onReset}>
          {ui.common.resetFilters}
        </Button>
      </EmptyStateActions>
    </EmptyState>
  )
}
