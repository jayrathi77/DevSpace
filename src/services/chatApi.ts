import type { ChatMessage, ChatSource } from '@/types'
import { initialChatMessages, suggestedQuestions } from '@/data/dummyData'

/**
 * chatApi — AI assistant contract.
 *
 * FUTURE BACKEND: this will call the Node.js backend, which in turn
 * calls the Python FastAPI RAG service:
 *
 *   GET  /api/chat/messages
 *   GET  /api/chat/suggestions
 *   POST /api/chat/ask    →  Node → FastAPI → Qdrant (vector search) → LLM
 */

export function getChatMessages(): Promise<ChatMessage[]> {
  // TODO: replace with `GET /api/chat/messages`.
  return Promise.resolve(initialChatMessages)
}

export function getSuggestedQuestions(): Promise<string[]> {
  // TODO: replace with `GET /api/chat/suggestions`.
  return Promise.resolve(suggestedQuestions)
}

export interface AskResponse {
  content: string
  sources: ChatSource[]
}

/**
 * Simulates the RAG answer pipeline. In the backend phase this
 * request will travel Node → FastAPI → vector search → LLM.
 */
export function askQuestion(_question: string, _projectId?: string): Promise<AskResponse> {
  // TODO: replace with `POST /api/chat/ask`.
  return Promise.resolve({
    content:
      'Based on the retrieved knowledge, the system follows a service-oriented architecture. Authentication is handled centrally and all services communicate over an internal API gateway.',
    sources: [
      { id: 's3', title: 'system-architecture.pdf', type: 'PDF', project: 'Developer Platform' },
      { id: 's4', title: 'api-reference.yaml', type: 'YAML', project: 'Developer Platform' },
    ],
  })
}
