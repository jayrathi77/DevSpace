import { useEffect, useId, useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'
import { useDisclosure } from '@/hooks/useDisclosure'

export type DropdownItem =
  | {
      key: string
      label: string
      icon?: ReactNode
      danger?: boolean
      onClick?: () => void
    }
  | { key: string; divider: true }

export interface DropdownProps {
  trigger: ReactNode
  items: DropdownItem[]
  align?: 'left' | 'right'
  className?: string
  menuClassName?: string
  header?: ReactNode
}

/**
 * Accessible dropdown menu with outside-click and Escape handling.
 * The trigger is any ReactNode wrapped in a button.
 */
export function Dropdown({ trigger, items, align = 'right', className, menuClassName, header }: DropdownProps) {
  const { isOpen, close, toggle } = useDisclosure()
  const rootRef = useRef<HTMLDivElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!isOpen) return

    const handleOutsideClick = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) close()
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

    document.addEventListener('mousedown', handleOutsideClick)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, close])

  return (
    <div ref={rootRef} className={cn('relative inline-block', className)}>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-controls={menuId}
        className="flex items-center"
      >
        {trigger}
      </button>

      {isOpen && (
        <div
          id={menuId}
          role="menu"
          className={cn(
            'absolute z-40 mt-2 min-w-44 rounded-lg border border-border bg-surface py-1.5 shadow-popover',
            'animate-fade-in-up',
            align === 'right' ? 'right-0' : 'left-0',
            menuClassName,
          )}
        >
          {header && (
            <div className="border-b border-border px-3 py-2.5">{header}</div>
          )}
          {items.map((item) =>
            'divider' in item ? (
              <div key={item.key} className="my-1.5 h-px bg-border" role="separator" />
            ) : (
              <button
                key={item.key}
                type="button"
                role="menuitem"
                onClick={() => {
                  close()
                  item.onClick?.()
                }}
                className={cn(
                  'flex w-full items-center gap-2.5 px-3 py-2 text-left text-sm transition-colors',
                  'hover:bg-elevated',
                  item.danger ? 'text-danger' : 'text-foreground',
                )}
              >
                {item.icon && <span className="text-subtle">{item.icon}</span>}
                {item.label}
              </button>
            ),
          )}
        </div>
      )}
    </div>
  )
}

/** Compact trigger: a text label with a chevron. */
export function DropdownTrigger({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
      {label}
      <ChevronDown className="size-4 text-muted" />
    </span>
  )
}
