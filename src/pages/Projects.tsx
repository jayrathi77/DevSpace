import { useMemo, useState } from 'react'
import { ArrowUpDown, Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { SearchBar } from '@/components/ui/SearchBar'
import { Button } from '@/components/ui/Button'
import { Dropdown, DropdownTrigger } from '@/components/ui/Dropdown'
import { ProjectGrid } from '@/components/projects/ProjectGrid'
import { CreateProjectModal } from '@/components/projects/CreateProjectModal'
import { Skeleton } from '@/components/ui/Skeleton'
import { useSimulatedLoading } from '@/hooks/useSimulatedLoading'
import { projects as seedProjects, users } from '@/data/dummyData'
import type { Project } from '@/types'

type StatusFilter = 'all' | Project['status']
type SortKey = 'progress' | 'name' | 'recent'

const statusLabels: Record<StatusFilter, string> = {
  all: 'All',
  active: 'Active',
  'on-hold': 'On Hold',
  archived: 'Archived',
}

export function Projects() {
  const loading = useSimulatedLoading()
  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all')
  const [sortKey, setSortKey] = useState<SortKey>('progress')
  const [projects, setProjects] = useState<Project[]>(seedProjects)
  const [modalOpen, setModalOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = projects.filter((project) => {
      const matchesQuery =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(q))
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter
      return matchesQuery && matchesStatus
    })

    return [...list].sort((a, b) => {
      if (sortKey === 'name') return a.name.localeCompare(b.name)
      if (sortKey === 'recent') return new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime()
      return b.progress - a.progress
    })
  }, [projects, query, statusFilter, sortKey])

  const handleCreate = (project: Project) => {
    setProjects((current) => [project, ...current])
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Manage your team's software projects."
        actions={
          <Button onClick={() => setModalOpen(true)}>
            <Plus className="size-4" aria-hidden="true" /> New Project
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search projects by name, tech or description…"
          className="sm:max-w-sm"
          shortcut="/"
        />

        <div className="flex items-center gap-2">
          <Dropdown
            trigger={<DropdownTrigger label={statusLabels[statusFilter]} />}
            items={[
              { key: 'all', label: 'All', onClick: () => setStatusFilter('all') },
              { key: 'active', label: 'Active', onClick: () => setStatusFilter('active') },
              { key: 'on-hold', label: 'On Hold', onClick: () => setStatusFilter('on-hold') },
              { key: 'archived', label: 'Archived', onClick: () => setStatusFilter('archived') },
            ]}
          />
          <Dropdown
            trigger={
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                <ArrowUpDown className="size-4 text-muted" aria-hidden="true" />
                {sortKey === 'progress' ? 'Progress' : sortKey === 'name' ? 'Name' : 'Recently active'}
              </span>
            }
            items={[
              { key: 'progress', label: 'Progress', onClick: () => setSortKey('progress') },
              { key: 'name', label: 'Name', onClick: () => setSortKey('name') },
              { key: 'recent', label: 'Recently active', onClick: () => setSortKey('recent') },
            ]}
          />
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton key={index} className="h-64" />
          ))}
        </div>
      ) : (
        <>
          <p className="text-sm text-muted">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'project' : 'projects'}
          </p>
          <ProjectGrid projects={filtered} members={users} onCreate={() => setModalOpen(true)} />
        </>
      )}

      <CreateProjectModal open={modalOpen} onClose={() => setModalOpen(false)} onCreate={handleCreate} />
    </div>
  )
}
