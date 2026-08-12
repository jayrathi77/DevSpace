import { useState } from 'react'
import { AlertCircle, CheckCircle2, GitBranch, Loader2 } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Skeleton } from '@/components/ui/Skeleton'
import { RepositoryCard } from '@/components/github/RepositoryCard'
import { GitHubStats } from '@/components/github/GitHubStats'
import { RepositoryActivity } from '@/components/github/RepositoryActivity'
import { ConnectRepositoryModal } from '@/components/github/ConnectRepositoryModal'
import { useSimulatedLoading } from '@/hooks/useSimulatedLoading'
import { indexedKnowledge, repository, repositoryActivity } from '@/data/dummyData'
import type { IndexedKnowledge, Repository } from '@/types'

const statusConfig = {
  indexed: { icon: CheckCircle2, classes: 'text-success', label: 'Indexed' },
  processing: { icon: Loader2, classes: 'text-warning', label: 'Processing' },
  failed: { icon: AlertCircle, classes: 'text-danger', label: 'Failed' },
} as const

export function GitHub() {
  const loading = useSimulatedLoading()
  const [repositories, setRepositories] = useState<Repository[]>([repository])
  const [modalOpen, setModalOpen] = useState(false)
  const [knowledge, setKnowledge] = useState<IndexedKnowledge[]>(indexedKnowledge)

  const primary = repositories[0]

  const handleConnect = (repositoryUrl: string) => {
    const [owner, name] = repositoryUrl.split('/')
    const newRepository: Repository = {
      id: `r-${Date.now()}`,
      name,
      owner,
      description: 'Connected repository — syncing issues, PRs and documentation.',
      stars: 0,
      forks: 0,
      issues: 0,
      pullRequests: 0,
      languages: [{ name: 'TypeScript', percent: 100 }],
      updatedAt: new Date().toISOString(),
    }
    setRepositories((current) => [...current, newRepository])
    setKnowledge((current) => [
      ...current,
      { name: `${name} (${owner})`, status: 'processing' },
    ])
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="GitHub Integration"
        description="Connect repositories and index their knowledge for the AI assistant."
        actions={
          <Button onClick={() => setModalOpen(true)}>
            <GitBranch className="size-4" aria-hidden="true" /> Connect Repository
          </Button>
        }
      />

      {loading ? (
        <div className="space-y-6">
          <Skeleton className="h-56" />
          <Skeleton className="h-40" />
          <Skeleton className="h-72" />
        </div>
      ) : (
        <>
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {repositories.map((repo) => (
                <RepositoryCard key={repo.id} repository={repo} />
              ))}
            </div>

            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Knowledge Indexing</CardTitle>
                  <CardDescription>Sources synced for AI retrieval</CardDescription>
                </div>
              </CardHeader>
              <ul className="space-y-3">
                {knowledge.map((item) => {
                  const config = statusConfig[item.status]
                  const Icon = config.icon
                  return (
                    <li key={item.name} className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5">
                      <span className="truncate font-mono text-sm text-foreground">{item.name}</span>
                      <span className="flex shrink-0 items-center gap-1.5 text-xs font-medium text-muted">
                        <Icon className={`size-3.5 ${config.classes} ${item.status === 'processing' ? 'animate-spin' : ''}`} aria-hidden="true" />
                        {config.label}
                      </span>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-4 border-t border-border pt-3">
                <Badge variant="neutral">3 of {knowledge.length} sources indexed</Badge>
              </div>
            </Card>
          </div>

          <GitHubStats
            stars={primary.stars}
            forks={primary.forks}
            issues={primary.issues}
            pullRequests={primary.pullRequests}
          />

          <Card>
            <CardHeader>
              <div>
                <CardTitle>Repository Activity</CardTitle>
                <CardDescription>Weekly commits, issues and pull requests — last 6 weeks</CardDescription>
              </div>
            </CardHeader>
            <RepositoryActivity data={repositoryActivity} />
          </Card>
        </>
      )}

      <ConnectRepositoryModal open={modalOpen} onClose={() => setModalOpen(false)} onConnect={handleConnect} />
    </div>
  )
}
