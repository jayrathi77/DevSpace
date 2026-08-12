import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, FolderKanban, ListTodo, Search } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { createPortal } from 'react-dom'
import { projects, documents, tasks } from '@/data/dummyData'

interface SearchResult {
  id: string
  title: string
  subtitle: string
  href: string
  icon: LucideIcon
}

/**
 * Global search palette (⌘K-style). Searches across pages, projects,
 * tasks and documents. In the backend phase the same UI will call a
 * debounced search endpoint instead of filtering local dummy data.
 */
export function GlobalSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return

    setQuery('')
    window.setTimeout(() => inputRef.current?.focus(), 10)

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []

    const pages: SearchResult[] = [
      { id: 'page-projects', title: 'Projects', subtitle: 'Page', href: '/app/projects', icon: FolderKanban },
      { id: 'page-tasks', title: 'Tasks', subtitle: 'Page', href: '/app/tasks', icon: ListTodo },
      { id: 'page-knowledge', title: 'Knowledge Base', subtitle: 'Page', href: '/app/knowledge', icon: BookOpen },
    ].filter((page) => page.title.toLowerCase().includes(q))

    const projectResults: SearchResult[] = projects
      .filter((project) => project.name.toLowerCase().includes(q))
      .map((project) => ({
        id: project.id,
        title: project.name,
        subtitle: 'Project',
        href: `/app/projects/${project.id}`,
        icon: FolderKanban,
      }))

    const taskResults: SearchResult[] = tasks
      .filter((task) => task.title.toLowerCase().includes(q))
      .slice(0, 4)
      .map((task) => ({
        id: task.id,
        title: task.title,
        subtitle: `Task · ${task.projectId.toUpperCase()}`,
        href: '/app/tasks',
        icon: ListTodo,
      }))

    const documentResults: SearchResult[] = documents
      .filter((document) => document.name.toLowerCase().includes(q))
      .slice(0, 4)
      .map((document) => ({
        id: document.id,
        title: document.name,
        subtitle: `Document · ${document.category}`,
        href: '/app/knowledge',
        icon: BookOpen,
      }))

    return [...pages, ...projectResults, ...taskResults, ...documentResults]
  }, [query])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-24" role="dialog" aria-modal="true" aria-label="Global search">
      <button type="button" aria-label="Close search" className="absolute inset-0 cursor-default bg-slate-950/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative w-full max-w-lg overflow-hidden rounded-xl border border-border bg-surface shadow-popover animate-fade-in-up">
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-4 shrink-0 text-subtle" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pages, projects, tasks, documents…"
            aria-label="Search"
            className="h-12 w-full bg-transparent text-sm text-foreground placeholder:text-subtle focus:outline-none"
          />
          <kbd className="shrink-0 rounded border border-border bg-elevated px-1.5 py-0.5 font-mono text-[11px] text-subtle">ESC</kbd>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {query && results.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-muted">No results for “{query}”.</p>
          )}
          {!query && <p className="px-3 py-8 text-center text-sm text-muted">Start typing to search your workspace.</p>}
          {results.map((result) => (
            <button
              key={result.id}
              type="button"
              onClick={() => {
                onClose()
                navigate(result.href)
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-elevated"
            >
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-elevated text-muted">
                <result.icon className="size-4" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-foreground">{result.title}</span>
                <span className="block truncate text-xs text-muted">{result.subtitle}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}
