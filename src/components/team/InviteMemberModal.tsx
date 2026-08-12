import { useState } from 'react'
import { MailPlus, UserRoundPlus } from 'lucide-react'
import type { TeamMember, UserRole } from '@/types'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'

export interface InviteMemberModalProps {
  open: boolean
  onClose: () => void
  onInvite: (member: Omit<TeamMember, 'id'>) => void
}

const roleOptions: { value: UserRole; label: string }[] = [
  { value: 'developer', label: 'Developer' },
  { value: 'manager', label: 'Manager' },
  { value: 'admin', label: 'Admin' },
]

/**
 * Invite-member modal. A real implementation would POST to the
 * team endpoint; here the member is appended to the local list.
 */
export function InviteMemberModal({ open, onClose, onInvite }: InviteMemberModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<UserRole>('developer')
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({})

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const nextErrors: { name?: string; email?: string } = {}
    if (!name.trim()) nextErrors.name = 'Name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) nextErrors.email = 'Enter a valid email address.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    onInvite({
      name: name.trim(),
      email: email.trim(),
      role,
      avatarColor: '#4f46e5',
      status: 'offline',
      projects: [],
      lastActive: new Date().toISOString(),
    })
    setName('')
    setEmail('')
    setRole('developer')
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Invite a teammate"
      description="They will receive an email invitation with a link to join the workspace."
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="invite-member-form">
            <MailPlus className="size-4" aria-hidden="true" /> Send Invitation
          </Button>
        </>
      }
    >
      <form id="invite-member-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        <Input
          label="Full name"
          name="name"
          placeholder="Ada Lovelace"
          startIcon={<UserRoundPlus className="size-4" />}
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            setErrors((current) => ({ ...current, name: undefined }))
          }}
          error={errors.name}
          autoFocus
        />
        <Input
          label="Email address"
          name="email"
          type="email"
          placeholder="ada@company.com"
          startIcon={<MailPlus className="size-4" />}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            setErrors((current) => ({ ...current, email: undefined }))
          }}
          error={errors.email}
        />
        <Select
          label="Role"
          name="role"
          value={role}
          onChange={(event) => setRole(event.target.value as UserRole)}
          hint={role === 'admin' ? 'Admins can manage the workspace, members and billing.' : undefined}
        >
          {roleOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </form>
    </Modal>
  )
}
