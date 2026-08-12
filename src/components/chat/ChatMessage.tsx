import { useState } from 'react'
import type { ReactNode } from 'react'
import { Check, Copy, RefreshCw, Sparkles, ThumbsDown, ThumbsUp } from 'lucide-react'
import type { ChatMessage as ChatMessageType, ChatFeedback } from '@/types'
import { SourceCard } from '@/components/chat/SourceCard'
import { cn } from '@/utils/cn'

export interface ChatMessageProps {
  message: ChatMessageType
  isLast?: boolean
  onCopy: (message: ChatMessageType) => void
  onRegenerate?: () => void
  onFeedback: (message: ChatMessageType, feedback: ChatFeedback) => void
}

/**
 * A single chat bubble. User messages right-aligned, assistant
 * messages with avatar, sources and action controls.
 */
export function ChatMessage({ message, isLast, onCopy, onRegenerate, onFeedback }: ChatMessageProps) {
  const [copied, setCopied] = useState(false)
  const isUser = message.role === 'user'

  const handleCopy = () => {
    onCopy(message)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1500)
  }

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-xl rounded-br-sm bg-primary px-4 py-2.5 text-sm leading-relaxed text-primary-foreground sm:max-w-[75%]">
          {message.content}
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground" aria-hidden="true">
        <Sparkles className="size-4" />
      </span>

      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2">
          <span className="text-sm font-semibold text-foreground">DevSpace AI</span>
          <span className="text-[11px] text-subtle">
            {new Date(message.timestamp).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
          </span>
        </div>

        <div className="rounded-xl rounded-tl-sm border border-border bg-elevated/50 px-4 py-3 text-sm leading-relaxed text-foreground">
          {message.content}
        </div>

        {message.sources && message.sources.length > 0 && (
          <div className="mt-3">
            <p className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-subtle">
              Sources
              <span className="h-px flex-1 bg-border" aria-hidden="true" />
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {message.sources.map((source) => (
                <SourceCard key={source.id} source={source} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-2.5 flex items-center gap-1">
          <ActionButton label="Copy response" onClick={handleCopy}>
            {copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}
          </ActionButton>

          {isLast && onRegenerate && (
            <ActionButton label="Regenerate response" onClick={onRegenerate}>
              <RefreshCw className="size-3.5" />
            </ActionButton>
          )}

          <span className="mx-1 h-4 w-px bg-border" aria-hidden="true" />

          <ActionButton
            label="Helpful"
            onClick={() => onFeedback(message, 'up')}
            active={message.feedback === 'up'}
          >
            <ThumbsUp className="size-3.5" />
          </ActionButton>
          <ActionButton
            label="Not helpful"
            onClick={() => onFeedback(message, 'down')}
            active={message.feedback === 'down'}
          >
            <ThumbsDown className="size-3.5" />
          </ActionButton>
        </div>
      </div>
    </div>
  )
}

function ActionButton({
  label,
  onClick,
  children,
  active,
}: {
  label: string
  onClick: () => void
  children: ReactNode
  active?: boolean
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={cn(
        'rounded-md p-1.5 text-muted transition-colors hover:bg-elevated hover:text-foreground',
        active && 'bg-elevated text-primary',
      )}
    >
      {children}
    </button>
  )
}
