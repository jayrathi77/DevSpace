import type { HTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {}

/**
 * Placeholder block used while data is loading.
 * Compose multiple skeletons together to build page layouts.
 */
export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('animate-pulse rounded-md bg-elevated', className)}
      {...props}
    />
  )
}
