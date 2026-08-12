import { useCallback, useState } from 'react'

/**
 * Small helper for open/close state — modals, dropdowns, drawers.
 * Keeps component code readable instead of repeating useState + handlers.
 */
export function useDisclosure(initial = false) {
  const [isOpen, setIsOpen] = useState(initial)

  const open = useCallback(() => setIsOpen(true), [])
  const close = useCallback(() => setIsOpen(false), [])
  const toggle = useCallback(() => setIsOpen((current) => !current), [])

  return { isOpen, open, close, toggle, setIsOpen }
}
