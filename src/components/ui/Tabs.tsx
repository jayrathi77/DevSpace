import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

export interface TabItem {
  id: string
  label: string
  icon?: ReactNode
  badge?: number
}

export interface TabsProps {
  items: TabItem[]
  activeId: string
  onChange: (id: string) => void
  className?: string
}

/**
 * Underline-style tab bar (Linear-inspired).
 * Keyboard accessible: the buttons behave like a native tablist.
 */
export function Tabs({ items, activeId, onChange, className }: TabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Tabs"
      className={cn('flex items-center gap-1 overflow-x-auto border-b border-border', className)}
    >
      {items.map((item) => {
        const active = item.id === activeId
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            className={cn(
              'relative flex shrink-0 items-center gap-2 px-3.5 py-2.5 text-sm font-medium transition-colors',
              active ? 'text-foreground' : 'text-muted hover:text-foreground',
            )}
          >
            {item.icon && <span className="size-4">{item.icon}</span>}
            {item.label}
            {typeof item.badge === 'number' && item.badge > 0 && (
              <span className="rounded-full bg-elevated px-1.5 py-0.5 text-[11px] font-semibold text-muted">
                {item.badge}
              </span>
            )}
            <span
              aria-hidden="true"
              className={cn(
                'absolute inset-x-2 -bottom-px h-0.5 rounded-full transition-opacity',
                active ? 'bg-primary opacity-100' : 'opacity-0',
              )}
            />
          </button>
        )
      })}
    </div>
  )
}
