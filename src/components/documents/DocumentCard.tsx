import { FileCode2, FileText, File as FileIcon } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Document } from '@/types'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { formatRelativeTime } from '@/utils/format'
import { cn } from '@/utils/cn'
import { documentCategoryLabels, documentStatusLabels, documentStatusVariants } from '@/utils/presentation'

export interface DocumentCardProps {
  document: Document
}

function fileIcon(type: string): { icon: LucideIcon; classes: string } {
  const lowered = type.toLowerCase()
  if (lowered === 'yaml' || lowered === 'json' || lowered === 'yml') {
    return { icon: FileCode2, classes: 'bg-primary-soft text-primary' }
  }
  if (lowered === 'pdf') {
    return { icon: FileIcon, classes: 'bg-danger-soft text-danger' }
  }
  return { icon: FileText, classes: 'bg-info-soft text-info' }
}

/**
 * Compact knowledge document card — shown in mobile layouts and
 * as the fallback when a list is empty.
 */
export function DocumentCard({ document }: DocumentCardProps) {
  const { icon: Icon, classes } = fileIcon(document.type)

  return (
    <Card className="flex items-start gap-3.5">
      <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', classes)}>
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <p className="truncate font-mono text-sm font-medium text-foreground">{document.name}</p>
          <Badge variant={documentStatusVariants[document.status]} dot>
            {documentStatusLabels[document.status]}
          </Badge>
        </div>
        <p className="mt-1 text-xs text-muted">
          {documentCategoryLabels[document.category]} · {document.type} · {document.size}
        </p>
        <p className="mt-1 text-xs text-subtle">Updated {formatRelativeTime(document.updatedAt)}</p>
      </div>
    </Card>
  )
}
