import type { Document } from '@/types'
import { documents } from '@/data/dummyData'

/**
 * documentApi — knowledge document contract.
 *
 * FUTURE BACKEND: these functions will call
 *   GET  /api/documents
 *   POST /api/documents          (multipart upload + RAG ingestion)
 *   DELETE /api/documents/:id
 */

export function listDocuments(): Promise<Document[]> {
  // TODO: replace with `GET /api/documents`.
  return Promise.resolve(documents)
}

export function uploadDocument(data: Pick<Document, 'name' | 'category' | 'size' | 'type'>): Promise<Document> {
  // TODO: replace with multipart `POST /api/documents`.
  const document: Document = {
    ...data,
    id: `d-${Date.now()}`,
    status: 'processing',
    updatedAt: new Date().toISOString(),
    uploadedBy: 'Jay Rathi',
  }
  return Promise.resolve(document)
}
