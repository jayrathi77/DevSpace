import { useState } from 'react'
import type { Project, ProjectStatus } from '@/types'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { cn } from '@/utils/cn'

export interface CreateProjectModalProps {
  open: boolean
  onClose: () => void
  onCreate: (project: Project) => void
}

interface ProjectForm {
  name: string
  description: string
  technologies: string
}

const EMPTY: ProjectForm = { name: '', description: '', technologies: '' }

/**
 * Create-project modal. Uses frontend-only state — in the backend
 * phase the form payload is sent to POST /api/projects.
 */
export function CreateProjectModal({ open, onClose, onCreate }: CreateProjectModalProps) {
  const [form, setForm] = useState<ProjectForm>(EMPTY)
  const [error, setError] = useState<string>()

  const reset = () => {
    setForm(EMPTY)
    setError(undefined)
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.name.trim()) {
      setError('Project name is required')
      return
    }

    onCreate({
      id: `p-${Date.now()}`,
      name: form.name.trim(),
      description: form.description.trim() || 'No description provided.',
      technologies: form.technologies
        .split(',')
        .map((tech) => tech.trim())
        .filter(Boolean),
      progress: 0,
      memberIds: [],
      taskCount: 0,
      lastActivity: new Date().toISOString(),
      status: 'active' as ProjectStatus,
      repository: 'new-project',
    })
    reset()
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={() => {
        reset()
        onClose()
      }}
      title="Create a new project"
      description="Set up a project workspace for your team."
      footer={
        <>
          <Button
            variant="outline"
            onClick={() => {
              reset()
              onClose()
            }}
          >
            Cancel
          </Button>
          <Button type="submit" form="create-project-form">
            Create Project
          </Button>
        </>
      }
    >
      <form id="create-project-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        <Input
          label="Project name"
          name="name"
          placeholder="e.g. E-Commerce Platform"
          value={form.name}
          onChange={(event) => {
            setForm((current) => ({ ...current, name: event.target.value }))
            setError(undefined)
          }}
          error={error}
        />
        <Input
          label="Description"
          name="description"
          placeholder="What does this project do?"
          value={form.description}
          onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))}
        />
        <Input
          label="Technologies"
          name="technologies"
          placeholder="React, Node.js, MongoDB (comma separated)"
          hint="Comma-separated list of technologies"
          value={form.technologies}
          onChange={(event) => setForm((current) => ({ ...current, technologies: event.target.value }))}
        />
        <p className={cn('text-xs text-muted')}>
          The project starts at 0% progress. You can add members and tasks next.
        </p>
      </form>
    </Modal>
  )
}
