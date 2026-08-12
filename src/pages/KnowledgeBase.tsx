import { useMemo, useState } from 'react'
import { BookOpen, UploadCloud } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { SearchBar } from '@/components/ui/SearchBar'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { Skeleton } from '@/components/ui/Skeleton'
import { DocumentFilters } from '@/components/documents/DocumentFilters'
import type { CategoryFilter, StatusFilter } from '@/components/documents/DocumentFilters'
import { DocumentTable } from '@/components/documents/DocumentTable'
import { DocumentCard } from '@/components/documents/DocumentCard'
import { UploadDocument } from '@/components/documents/UploadDocument'
import { useSimulatedLoading } from '@/hooks/useSimulatedLoading'
import { documents as seedDocuments } from '@/data/dummyData'
import type { Document } from '@/types'

export function KnowledgeBase() {
  const loading = useSimulatedLoading()
  const [documents, setDocuments] = useState<Document[]>(seedDocuments)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [status, setStatus] = useState<StatusFilter>('all')
  const [uploadOpen, setUploadOpen] = useState(false)

  const countByCategory = useMemo(() => {
    const counts: Record<CategoryFilter, number> = {
      all: documents.length,
      architecture: 0,
      api: 0,
      engineering: 0,
      troubleshooting: 0,
      project: 0,
    }
    documents.forEach((document) => {
      counts[document.category] += 1
    })
    return counts
  }, [documents])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return documents.filter((document) => {
      const matchesQuery = !q || document.name.toLowerCase().includes(q)
      const matchesCategory = category === 'all' || document.category === category
      const matchesStatus = status === 'all' || document.status === status
      return matchesQuery && matchesCategory && matchesStatus
    })
  }, [documents, query, category, status])

  const handleUpload = (document: Document) => {
    setDocuments((current) => [document, ...current])
  }

  const handleDelete = (document: Document) => {
    setDocuments((current) => current.filter((item) => item.id !== document.id))
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Knowledge Base"
        description="Centralize your team's technical knowledge — indexed and ready for AI retrieval."
        actions={
          <Button onClick={() => setUploadOpen(true)}>
            <UploadCloud className="size-4" aria-hidden="true" /> Upload Document
          </Button>
        }
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search documents…"
          className="lg:max-w-sm"
          shortcut="/"
        />
        <DocumentFilters
          category={category}
          status={status}
          onCategoryChange={setCategory}
          onStatusChange={setStatus}
          countByCategory={countByCategory}
        />
      </div>

      {loading ? (
        <Skeleton className="h-96" />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No documents found"
          description={
            documents.length === 0
              ? 'Upload your first document to start building the knowledge base.'
              : 'Try adjusting your search or filters.'
          }
          action={
            documents.length === 0 ? (
              <Button onClick={() => setUploadOpen(true)}>
                <UploadCloud className="size-4" aria-hidden="true" /> Upload Document
              </Button>
            ) : undefined
          }
        />
      ) : (
        <>
          <p className="text-sm text-muted">
            {filtered.length} indexed {filtered.length === 1 ? 'document' : 'documents'}
          </p>

          {/* Desktop table */}
          <div className="hidden md:block">
            <DocumentTable documents={filtered} onDelete={handleDelete} />
          </div>

          {/* Mobile cards */}
          <div className="grid gap-3 md:hidden">
            {filtered.map((document) => (
              <DocumentCard key={document.id} document={document} />
            ))}
          </div>
        </>
      )}

      <UploadDocument open={uploadOpen} onClose={() => setUploadOpen(false)} onUpload={handleUpload} />
    </div>
  )
}
