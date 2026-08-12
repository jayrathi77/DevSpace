import { useState } from 'react'
import { GithubIcon } from '@/components/ui/GithubIcon'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export interface ConnectRepositoryModalProps {
  open: boolean
  onClose: () => void
  onConnect: (repositoryUrl: string) => void
}

/**
 * Connect-repository modal. Real integration will use GitHub OAuth
 * in the backend phase; for now it records the repository URL.
 */
export function ConnectRepositoryModal({ open, onClose, onConnect }: ConnectRepositoryModalProps) {
  const [url, setUrl] = useState('')
  const [error, setError] = useState<string>()

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const trimmed = url.trim()
    if (!/^[a-zA-Z0-9-]+\/[a-zA-Z0-9-_.]+$/.test(trimmed)) {
      setError('Enter a repository in the format "owner/repository".')
      return
    }
    onConnect(trimmed)
    setUrl('')
    setError(undefined)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Connect a repository"
      description="Index a GitHub repository so the AI assistant can answer from its codebase."
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="connect-repo-form">
            Connect Repository
          </Button>
        </>
      }
    >
      <form id="connect-repo-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="flex items-start gap-3 rounded-lg border border-border bg-elevated/50 p-4">
          <GithubIcon className="mt-0.5 size-5 shrink-0 text-foreground" />
          <p className="text-sm leading-relaxed text-muted">
            DevSpace will sync the README, documentation, issues and pull requests, then index them for
            retrieval-augmented answers.
          </p>
        </div>
        <Input
          label="Repository"
          name="repository"
          placeholder="nimbus-labs/developer-platform"
          startIcon={<GithubIcon className="size-4" />}
          value={url}
          onChange={(event) => {
            setUrl(event.target.value)
            setError(undefined)
          }}
          error={error}
          hint="For the demo, any value in owner/repository format works."
          autoFocus
        />
      </form>
    </Modal>
  )
}
