import { useEffect, useRef } from 'react'
import { MessageSquarePlus, Sparkles } from 'lucide-react'
import type { ChatMessage as ChatMessageType, ChatFeedback } from '@/types'
import { ChatMessage } from '@/components/chat/ChatMessage'

export interface ChatWindowProps {
  messages: ChatMessageType[]
  thinking: boolean
  onNewChat: () => void
  onCopy: (message: ChatMessageType) => void
  onRegenerate: () => void
  onFeedback: (message: ChatMessageType, feedback: ChatFeedback) => void
}

/**
 * Scrollable conversation area with the AI header and a
 * "thinking" indicator while the answer is being generated.
 */
export function ChatWindow({ messages, thinking, onNewChat, onCopy, onRegenerate, onFeedback }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, thinking])

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-primary" aria-hidden="true" />
          <span className="text-sm font-semibold text-foreground">DevSpace AI</span>
          <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[11px] font-medium text-primary">
            RAG · Grounded
          </span>
        </div>
        <button
          type="button"
          onClick={onNewChat}
          className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-muted transition-colors hover:bg-elevated hover:text-foreground"
        >
          <MessageSquarePlus className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">New chat</span>
        </button>
      </div>

      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-4 py-6 sm:px-6">
        {messages.map((message, index) => (
          <ChatMessage
            key={message.id}
            message={message}
            isLast={index === messages.length - 1 && !thinking}
            onCopy={onCopy}
            onRegenerate={onRegenerate}
            onFeedback={onFeedback}
          />
        ))}

        {thinking && (
          <div className="flex gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground" aria-hidden="true">
              <Sparkles className="size-4" />
            </span>
            <div
              className="flex items-center gap-1.5 rounded-xl rounded-tl-sm border border-border bg-elevated/50 px-4 py-3.5"
              role="status"
              aria-label="DevSpace AI is thinking"
            >
              {[0, 1, 2].map((dot) => (
                <span
                  key={dot}
                  className="animate-typing-dot size-1.5 rounded-full bg-muted"
                  style={{ animationDelay: `${dot * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
    </div>
  )
}
