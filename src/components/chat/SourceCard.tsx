import { FileText } from 'lucide-react'
import type { ChatSource } from '@/types'

export interface SourceCardProps {
  source: ChatSource
}

/**
 * A retrieved knowledge source cited by an AI answer.
 * In the backend phase these point at the exact chunks retrieved
 * from the Qdrant vector database.
 */
export function SourceCard({ source }: SourceCardProps) {
  return (
    <button
      type="button"
      className="flex items-center gap-2.5 rounded-lg border border-border bg-surface px-3 py-2 text-left transition-colors hover:border-primary/40 hover:bg-elevated/50"
    >
      <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary-soft text-primary">
        <FileText className="size-3.5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-xs font-medium text-foreground">{source.title}</span>
        <span className="block truncate text-[11px] text-muted">
          {source.type} · {source.project}
        </span>
      </span>
    </button>
  )
}
