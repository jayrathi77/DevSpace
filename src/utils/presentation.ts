import type { BadgeVariant } from '@/components/ui/Badge'
import type {
  DocumentCategory,
  DocumentStatus,
  TaskPriority,
  TaskStatus,
} from '@/types'

/**
 * Presentation maps shared across pages so every status/priority/
 * category renders with the same label, badge variant and color.

 * Keeping these in one place means the UI stays consistent when a
 * new status or category is added — or when the backend sends them.
 */

export const taskStatusLabels: Record<TaskStatus, string> = {
  backlog: 'Backlog',
  todo: 'Todo',
  'in-progress': 'In Progress',
  'code-review': 'Code Review',
  done: 'Done',
}

export const taskStatusVariants: Record<TaskStatus, BadgeVariant> = {
  backlog: 'neutral',
  todo: 'info',
  'in-progress': 'primary',
  'code-review': 'warning',
  done: 'success',
}

export const taskStatusColors: Record<TaskStatus, string> = {
  backlog: 'bg-muted',
  todo: 'bg-info',
  'in-progress': 'bg-primary',
  'code-review': 'bg-warning',
  done: 'bg-success',
}

export const taskPriorityLabels: Record<TaskPriority, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
}

export const taskPriorityVariants: Record<TaskPriority, BadgeVariant> = {
  high: 'danger',
  medium: 'warning',
  low: 'neutral',
}

export const documentStatusLabels: Record<DocumentStatus, string> = {
  ready: 'Ready',
  processing: 'Processing',
  failed: 'Failed',
}

export const documentStatusVariants: Record<DocumentStatus, BadgeVariant> = {
  ready: 'success',
  processing: 'warning',
  failed: 'danger',
}

export const documentStatusDots: Record<DocumentStatus, boolean> = {
  ready: true,
  processing: true,
  failed: true,
}

export const documentCategoryLabels: Record<DocumentCategory, string> = {
  architecture: 'Architecture',
  api: 'API Documentation',
  engineering: 'Engineering',
  troubleshooting: 'Troubleshooting',
  project: 'Project',
}

export const roleLabels: Record<'admin' | 'developer' | 'manager', string> = {
  admin: 'Admin',
  developer: 'Developer',
  manager: 'Manager',
}
