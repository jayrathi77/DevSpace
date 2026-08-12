import { useEffect, useState } from 'react'

/**
 * Demo-only helper that simulates data loading so pages can showcase
 * skeleton states. In the backend phase this is removed — components
 * will receive `loading` from real async data fetching.
 */
export function useSimulatedLoading(ms = 650): boolean {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), ms)
    return () => window.clearTimeout(timer)
  }, [ms])

  return loading
}
