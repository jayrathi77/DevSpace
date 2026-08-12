import {
  Download,
  Eye,
  FileCode2,
  File as FileIcon,
  FileText,
  MoreHorizontal,
  Trash2,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Document } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { Dropdown } from '@/components/ui/Dropdown'
import { formatRelativeTime } from '@/utils/format'
import { documentCategoryLabels, documentStatusLabels, documentStatusVariants } from '@/utils/presentation'

export interface DocumentTableProps {
  documents: Document[]
  onDelete?: (document: Document) => void
}

function fileIcon(type: string): LucideIcon {
  const lowered = type.toLowerCase()
  if (lowered === 'yaml' || lowered === 'json' || lowered === 'yml') return FileCode2
  if (lowered === 'pdf') return FileIcon
  return FileText
}

/**
 * Desktop document table (hidden on small screens where cards are used).
 */
export function DocumentTable({ documents, onDelete }: DocumentTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-subtle">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-elevated/60 text-xs uppercase tracking-wider text-muted">
              <th scope="col" className="px-5 py-3 font-semibold">Name</th>
              <th scope="col" className="px-4 py-3 font-semibold">Category</th>
              <th scope="col" className="px-4 py-3 font-semibold">Size</th>
              <th scope="col" className="px-4 py-3 font-semibold">Status</th>
              <th scope="col" className="px-4 py-3 font-semibold">Updated</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {documents.map((document) => {
              const Icon = fileIcon(document.type)
              return (
                <tr key={document.id} className="transition-colors hover:bg-elevated/50">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-elevated text-muted">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      <span className="max-w-52 truncate font-mono text-sm font-medium text-foreground">
                        {document.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-muted">{documentCategoryLabels[document.category]}</td>
                  <td className="px-4 py-3.5 text-muted">{document.size}</td>
                  <td className="px-4 py-3.5">
                    <Badge variant={documentStatusVariants[document.status]} dot>
                      {documentStatusLabels[document.status]}
                    </Badge>
                  </td>
                  <td className="px-4 py-3.5 text-muted">{formatRelativeTime(document.updatedAt)}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex justify-end">
                      <Dropdown
                        trigger={
                          <span className="rounded-lg p-1.5 text-muted transition-colors hover:bg-elevated hover:text-foreground">
                            <MoreHorizontal className="size-4" aria-hidden="true" />
                          </span>
                        }
                        items={[
                          { key: 'view', label: 'View', icon: <Eye className="size-4" /> },
                          { key: 'download', label: 'Download', icon: <Download className="size-4" /> },
                          { key: 'divider', divider: true as const },
                          {
                            key: 'delete',
                            label: 'Delete',
                            icon: <Trash2 className="size-4" />,
                            danger: true,
                            onClick: () => onDelete?.(document),
                          },
                        ]}
                      />
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
