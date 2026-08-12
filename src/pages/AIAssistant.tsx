import { useCallback, useState } from 'react'
import { AlertTriangle, Sparkles } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Select } from '@/components/ui/Select'
import { ChatWindow } from '@/components/chat/ChatWindow'
import { ChatInput } from '@/components/chat/ChatInput'
import { SuggestedQuestions } from '@/components/chat/SuggestedQuestions'
import { askQuestion } from '@/services/chatApi'
import { initialChatMessages, projects, suggestedQuestions } from '@/data/dummyData'
import type { ChatFeedback, ChatMessage } from '@/types'

/** Simulates RAG pipeline latency. Removed in the backend phase. */
function simulateLatency(): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, 1000))
}

export function AIAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialChatMessages)
  const [thinking, setThinking] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [projectId, setProjectId] = useState(projects[0].id)

  /** Generates an assistant answer for a question (no user bubble). */
  const generate = useCallback(
    async (question: string) => {
      setThinking(true)
      setError(null)

      try {
        // Calls the chat service stub — future: Node → FastAPI → vector search → LLM.
        await simulateLatency()
        const response = await askQuestion(question, projectId)

        const assistantMessage: ChatMessage = {
          id: `m-${Date.now()}`,
          role: 'assistant',
          content: response.content,
          sources: response.sources,
          timestamp: new Date().toISOString(),
          feedback: null,
        }
        setMessages((current) => [...current, assistantMessage])
      } catch {
        setError('Something went wrong while generating the answer. Please try again.')
      } finally {
        setThinking(false)
      }
    },
    [projectId],
  )

  /** Appends the user bubble, then asks the assistant. */
  const ask = useCallback(
    (question: string) => {
      if (thinking) return
      const userMessage: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'user',
        content: question,
        timestamp: new Date().toISOString(),
        feedback: null,
      }
      setMessages((current) => [...current, userMessage])
      void generate(question)
    },
    [thinking, generate],
  )

  const handleCopy = useCallback((message: ChatMessage) => {
    void navigator.clipboard?.writeText(message.content).catch(() => undefined)
  }, [])

  const handleRegenerate = useCallback(() => {
    if (thinking) return
    // Drop the last assistant answer, then re-generate from the last question.
    const lastUser = [...messages].reverse().find((message) => message.role === 'user')
    if (!lastUser) return
    setMessages((current) => current.slice(0, -1))
    void generate(lastUser.content)
  }, [messages, thinking, generate])

  const handleFeedback = useCallback((message: ChatMessage, feedback: ChatFeedback) => {
    setMessages((current) =>
      current.map((item) =>
        item.id === message.id ? { ...item, feedback: item.feedback === feedback ? null : feedback } : item,
      ),
    )
  }, [])

  const handleNewChat = useCallback(() => {
    setMessages([])
    setError(null)
  }, [])

  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Knowledge Assistant"
        description="Ask questions about your project's engineering knowledge."
        actions={
          <Select
            aria-label="Project"
            value={projectId}
            onChange={(event) => setProjectId(event.target.value)}
            className="w-56"
          >
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </Select>
        }
      />

      <div className="flex h-[calc(100dvh-19rem)] min-h-[480px] flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-subtle">
        {messages.length === 0 ? (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto px-4 py-10 text-center">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
              <Sparkles className="size-6" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-base font-semibold text-foreground">Ask anything about your project</h2>
            <p className="mt-1.5 max-w-md text-sm text-muted">
              Ask questions about your project documentation, architecture, APIs and engineering practices.
            </p>
            <SuggestedQuestions questions={suggestedQuestions} onPick={ask} disabled={thinking} />
          </div>
        ) : (
          <ChatWindow
            messages={messages}
            thinking={thinking}
            onNewChat={handleNewChat}
            onCopy={handleCopy}
            onRegenerate={handleRegenerate}
            onFeedback={handleFeedback}
          />
        )}

        {error && (
          <div
            className="flex items-center gap-2.5 border-t border-danger/30 bg-danger-soft px-4 py-2.5 text-sm text-danger"
            role="alert"
          >
            <AlertTriangle className="size-4 shrink-0" aria-hidden="true" />
            {error}
          </div>
        )}

        <ChatInput onSend={ask} disabled={thinking} />
      </div>
    </div>
  )
}
