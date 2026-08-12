import { useEffect, useState } from 'react'

/**
 * Returns a debounced copy of `value`. Useful for search inputs so we
 * only filter after the user stops typing, avoiding work on every keypress.
 */
export function useDebounce<T>(value: T, delay = 250): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delay)
    return () => window.clearTimeout(timer)
  }, [value, delay])

  return debounced
}
