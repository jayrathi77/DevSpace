import { Tabs } from '@/components/ui/Tabs'
import { Dropdown, DropdownTrigger } from '@/components/ui/Dropdown'
import type { DocumentCategory, DocumentStatus } from '@/types'

export type CategoryFilter = 'all' | DocumentCategory
export type StatusFilter = 'all' | DocumentStatus

export interface DocumentFiltersProps {
  category: CategoryFilter
  status: StatusFilter
  onCategoryChange: (category: CategoryFilter) => void
  onStatusChange: (status: StatusFilter) => void
  countByCategory: Record<CategoryFilter, number>
}

const statusLabels: Record<StatusFilter, string> = {
  all: 'All statuses',
  ready: 'Ready',
  processing: 'Processing',
  failed: 'Failed',
}

/**
 * Filter bar for the knowledge base: category tabs + status dropdown.
 */
export function DocumentFilters({
  category,
  status,
  onCategoryChange,
  onStatusChange,
  countByCategory,
}: DocumentFiltersProps) {
  const categories = Object.keys(countByCategory) as CategoryFilter[]

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Tabs
        items={categories.map((item) => ({
          id: item,
          label: item === 'all' ? 'All' : item === 'api' ? 'API Documentation' : item.charAt(0).toUpperCase() + item.slice(1),
          badge: countByCategory[item],
        }))}
        activeId={category}
        onChange={(id) => onCategoryChange(id as CategoryFilter)}
      />
      <Dropdown
        trigger={<DropdownTrigger label={statusLabels[status]} />}
        items={[
          { key: 'all', label: 'All statuses', onClick: () => onStatusChange('all') },
          { key: 'ready', label: 'Ready', onClick: () => onStatusChange('ready') },
          { key: 'processing', label: 'Processing', onClick: () => onStatusChange('processing') },
          { key: 'failed', label: 'Failed', onClick: () => onStatusChange('failed') },
        ]}
      />
    </div>
  )
}
