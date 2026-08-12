import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

export interface TooltipProps {
  label: string
  children: ReactNode
  side?: 'top' | 'bottom'
  className?: string
}

/**
 * Lightweight CSS-based tooltip. The child needs to accept focus
 * (or be a button) so keyboard users can trigger it too.
 */
export function Tooltip({ label, children, side = 'top', className }: TooltipProps) {
  return (
    <span className={cn('group/tooltip relative inline-flex', className)}>
      {children}
      <span
        role="tooltip"
        className={cn(
          'pointer-events-none absolute left-1/2 z-50 -translate-x-1/2 whitespace-nowrap',
          'rounded-md border border-border bg-surface px-2 py-1 text-xs font-medium text-foreground',
          'opacity-0 shadow-card transition-opacity duration-150',
          'group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100',
          side === 'top' ? '-top-2 -translate-y-full' : '-bottom-2 translate-y-full',
        )}
      >
        {label}
      </span>
    </span>
  )
}
