import { MessageSquare } from 'lucide-react'

export interface SuggestedQuestionsProps {
  questions: string[]
  onPick: (question: string) => void
  disabled?: boolean
}

/**
 * Clickable starter questions shown in the empty chat state.
 */
export function SuggestedQuestions({ questions, onPick, disabled }: SuggestedQuestionsProps) {
  return (
    <div className="mt-6 grid w-full max-w-2xl gap-2.5 sm:grid-cols-2">
      {questions.map((question) => (
        <button
          key={question}
          type="button"
          disabled={disabled}
          onClick={() => onPick(question)}
          className="group flex items-start gap-2.5 rounded-lg border border-border bg-surface p-3.5 text-left transition-colors hover:border-primary/40 hover:bg-elevated/40 disabled:opacity-60"
        >
          <MessageSquare className="mt-0.5 size-4 shrink-0 text-muted transition-colors group-hover:text-primary" aria-hidden="true" />
          <span className="text-sm text-foreground">{question}</span>
        </button>
      ))}
    </div>
  )
}
