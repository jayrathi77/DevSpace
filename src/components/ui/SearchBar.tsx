import { Search, X } from 'lucide-react'
import { cn } from '@/utils/cn'

export interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  shortcut?: string
  'aria-label'?: string
}

/**
 * Search input with a clear button and optional "/" shortcut hint.
 */
export function SearchBar({
  value,
  onChange,
  placeholder = 'Search…',
  className,
  shortcut,
  'aria-label': ariaLabel = 'Search',
}: SearchBarProps) {
  return (
    <div className={cn('relative', className)}>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className={cn(
          'h-9 w-full rounded-lg border border-border-strong bg-surface pl-9 pr-14 text-sm text-foreground',
          'placeholder:text-subtle transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25',
        )}
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-0.5 text-muted hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      ) : (
        shortcut && (
          <kbd
            aria-hidden="true"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-border bg-elevated px-1.5 py-0.5 font-mono text-[11px] text-subtle"
          >
            {shortcut}
          </kbd>
        )
      )}
    </div>
  )
}
