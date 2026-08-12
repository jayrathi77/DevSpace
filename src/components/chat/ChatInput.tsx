import { useEffect, useRef, useState } from 'react'
import { ArrowUp, Sparkles } from 'lucide-react'
import { cn } from '@/utils/cn'

export interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
}

/**
 * Chat composer with an auto-growing textarea.
 * Enter sends, Shift+Enter adds a new line.
 */
export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return
    textarea.style.height = 'auto'
    textarea.style.height = `${Math.min(textarea.scrollHeight, 140)}px`
  }, [value])

  const submit = () => {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
  }

  return (
    <div className="border-t border-border bg-surface p-3 sm:p-4">
      <div
        className={cn(
          'flex items-end gap-2 rounded-xl border border-border-strong bg-background px-3 py-2.5',
          'transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/25',
        )}
      >
        <Sparkles className="mb-2 size-4 shrink-0 text-primary" aria-hidden="true" />
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              submit()
            }
          }}
          placeholder="Ask about your project…"
          aria-label="Message the AI assistant"
          rows={1}
          disabled={disabled}
          className="max-h-[140px] flex-1 resize-none bg-transparent py-1 text-sm text-foreground placeholder:text-subtle focus:outline-none disabled:opacity-60"
        />
        <button
          type="button"
          onClick={submit}
          disabled={!value.trim() || disabled}
          aria-label="Send message"
          className={cn(
            'flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors',
            value.trim() && !disabled
              ? 'bg-primary text-primary-foreground hover:bg-primary-hover'
              : 'bg-elevated text-subtle',
          )}
        >
          <ArrowUp className="size-4" aria-hidden="true" />
        </button>
      </div>
      <p className="mt-2 text-center text-[11px] text-subtle">
        AI answers are grounded in your indexed documents and can be wrong — always verify.
      </p>
    </div>
  )
}
