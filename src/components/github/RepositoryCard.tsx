import { GitBranch } from 'lucide-react'
import type { Repository } from '@/types'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { formatRelativeTime } from '@/utils/format'

export interface RepositoryCardProps {
  repository: Repository
}

const languageColors: Record<string, string> = {
  TypeScript: 'bg-primary',
  Python: 'bg-info',
  CSS: 'bg-success',
  JavaScript: 'bg-warning',
  Go: 'bg-danger',
}

/**
 * Connected repository summary with a language distribution bar.
 */
export function RepositoryCard({ repository }: RepositoryCardProps) {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle className="flex items-center gap-2 font-mono">
            <GitBranch className="size-4 text-muted" aria-hidden="true" />
            {repository.owner}/{repository.name}
          </CardTitle>
          <CardDescription>{repository.description}</CardDescription>
        </div>
        <Badge variant="success" dot>Connected</Badge>
      </CardHeader>

      <div className="mb-1.5 flex h-2 w-full overflow-hidden rounded-full bg-elevated" role="img" aria-label="Language distribution">
        {repository.languages.map((language) => (
          <div
            key={language.name}
            className={languageColors[language.name] ?? 'bg-muted'}
            style={{ width: `${language.percent}%` }}
          />
        ))}
      </div>

      <ul className="flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted">
        {repository.languages.map((language) => (
          <li key={language.name} className="flex items-center gap-1.5">
            <span className={`size-2 rounded-full ${languageColors[language.name] ?? 'bg-muted'}`} aria-hidden="true" />
            {language.name} <span className="font-semibold text-foreground">{language.percent}%</span>
          </li>
        ))}
      </ul>

      <p className="mt-3 border-t border-border pt-3 text-xs text-subtle">
        Last synced {formatRelativeTime(repository.updatedAt)}
      </p>
    </Card>
  )
}
