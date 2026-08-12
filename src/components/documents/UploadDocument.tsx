import { useEffect, useRef, useState } from 'react'
import { FileUp, UploadCloud } from 'lucide-react'
import type { Document, DocumentCategory } from '@/types'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { cn } from '@/utils/cn'

export interface UploadDocumentProps {
  open: boolean
  onClose: () => void
  onUpload: (document: Document) => void
}

/**
 * Document upload modal. The dropzone is visual only for now — in the
 * backend phase the selected file is sent to a multipart upload
 * endpoint which feeds the RAG ingestion pipeline.
 */
export function UploadDocument({ open, onClose, onUpload }: UploadDocumentProps) {
  const [file, setFile] = useState<File | null>(null)
  const [category, setCategory] = useState<DocumentCategory>('engineering')
  const [dragging, setDragging] = useState(false)
  const [progress, setProgress] = useState(0)
  const [uploading, setUploading] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) {
      setFile(null)
      setCategory('engineering')
      setProgress(0)
      setUploading(false)
      setDragging(false)
    }
  }, [open])

  useEffect(() => {
    if (!uploading) return
    const timer = window.setInterval(() => {
      setProgress((current) => {
        if (current >= 100) {
          window.clearInterval(timer)
          return 100
        }
        return current + 20
      })
    }, 180)
    return () => window.clearInterval(timer)
  }, [uploading])

  useEffect(() => {
    if (uploading && progress === 100 && file) {
      const newDocument: Document = {
        id: `d-${Date.now()}`,
        name: file.name,
        type: file.name.split('.').pop()?.toUpperCase() ?? 'Unknown',
        category,
        size: `${(file.size / 1024).toFixed(file.size > 1024 * 1024 ? 1 : 0)} ${file.size > 1024 * 1024 ? 'MB' : 'KB'}`,
        status: 'processing',
        updatedAt: new Date().toISOString(),
        uploadedBy: 'Jay Rathi',
      }
      onUpload(newDocument)
      onClose()
    }
  }, [uploading, progress, file, category, onUpload, onClose])

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragging(false)
    const dropped = event.dataTransfer.files[0]
    if (dropped) setFile(dropped)
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Upload document"
      description="Add a document to your knowledge base for indexing and AI retrieval."
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={uploading}>
            Cancel
          </Button>
          <Button onClick={() => setUploading(true)} disabled={!file || uploading} loading={uploading}>
            Upload Document
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div
          role="button"
          tabIndex={0}
          aria-label="Select a file to upload"
          onClick={() => !uploading && inputRef.current?.click()}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              inputRef.current?.click()
            }
          }}
          onDragOver={(event) => {
            event.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={cn(
            'flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-12 text-center transition-colors',
            dragging ? 'border-primary bg-primary-soft' : 'border-border-strong hover:border-primary/60 hover:bg-elevated/40',
          )}
        >
          <input
            ref={inputRef}
            type="file"
            className="sr-only"
            accept=".md,.pdf,.yaml,.yml,.txt,.json"
            onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          />
          <span
            className={cn(
              'flex size-11 items-center justify-center rounded-xl',
              dragging ? 'bg-primary text-primary-foreground' : 'bg-primary-soft text-primary',
            )}
          >
            <UploadCloud className="size-5" aria-hidden="true" />
          </span>

          {file ? (
            <div className="mt-4 flex items-center gap-3">
              <FileUp className="size-4 text-muted" aria-hidden="true" />
              <p className="text-sm font-medium text-foreground">{file.name}</p>
              <p className="text-xs text-subtle">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
          ) : (
            <>
              <p className="mt-4 text-sm font-medium text-foreground">
                Drop a file here, or <span className="text-primary">browse</span>
              </p>
              <p className="mt-1 text-xs text-muted">
                Markdown, PDF, YAML, JSON, TXT — up to 10 MB
              </p>
            </>
          )}
        </div>

        {uploading && (
          <div>
            <div className="mb-1.5 flex justify-between text-xs">
              <span className="text-muted">Uploading &amp; chunking…</span>
              <span className="font-semibold text-foreground">{progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-elevated">
              <div className="h-full rounded-full bg-primary transition-[width] duration-150" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        <Select
          label="Category"
          name="category"
          value={category}
          onChange={(event) => setCategory(event.target.value as DocumentCategory)}
        >
          <option value="architecture">Architecture</option>
          <option value="api">API Documentation</option>
          <option value="engineering">Engineering</option>
          <option value="troubleshooting">Troubleshooting</option>
          <option value="project">Project</option>
        </Select>
      </div>
    </Modal>
  )
}
