import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Sidebar } from '@/components/layout/Sidebar'

export interface MobileSidebarProps {
  open: boolean
  onClose: () => void
}

/**
 * Slide-in drawer shown on mobile/tablet. Renders the same Sidebar
 * navigation, closing itself after any navigation.
 */
export function MobileSidebar({ open, onClose }: MobileSidebarProps) {
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <button
        type="button"
        aria-label="Close navigation menu"
        className="absolute inset-0 cursor-default bg-slate-950/50 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="absolute inset-y-0 left-0 w-64 animate-fade-in-up shadow-popover">
        <Sidebar collapsed={false} onNavigate={onClose} />
      </div>
    </div>,
    document.body,
  )
}
