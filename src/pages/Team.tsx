import { useMemo, useState } from 'react'
import { UserPlus, UserRound } from 'lucide-react'
import type { TeamMember, UserRole } from '@/types'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { SearchBar } from '@/components/ui/SearchBar'
import { Select } from '@/components/ui/Select'
import { Skeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { MemberCard } from '@/components/team/MemberCard'
import { InviteMemberModal } from '@/components/team/InviteMemberModal'
import { useSimulatedLoading } from '@/hooks/useSimulatedLoading'
import { teamMembers } from '@/data/dummyData'

const roleFilterOptions: { value: 'all' | UserRole; label: string }[] = [
  { value: 'all', label: 'All roles' },
  { value: 'developer', label: 'Developers' },
  { value: 'manager', label: 'Managers' },
  { value: 'admin', label: 'Admins' },
]

export function Team() {
  const loading = useSimulatedLoading()
  const [members, setMembers] = useState<TeamMember[]>(teamMembers)
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState<'all' | UserRole>('all')
  const [inviteOpen, setInviteOpen] = useState(false)

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return members.filter((member) => {
      const matchesQuery =
        !normalized ||
        member.name.toLowerCase().includes(normalized) ||
        member.email.toLowerCase().includes(normalized)
      const matchesRole = roleFilter === 'all' || member.role === roleFilter
      return matchesQuery && matchesRole
    })
  }, [members, query, roleFilter])

  const handleInvite = (member: Omit<TeamMember, 'id'>) => {
    setMembers((current) => [{ id: `u-${Date.now()}`, ...member }, ...current])
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Team"
        description={`${members.length} members in your workspace`}
        actions={
          <Button onClick={() => setInviteOpen(true)}>
            <UserPlus className="size-4" aria-hidden="true" /> Invite Member
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search members by name or email…"
          aria-label="Search members"
          className="sm:max-w-xs"
        />
        <Select
          name="role-filter"
          aria-label="Filter by role"
          value={roleFilter}
          onChange={(event) => setRoleFilter(event.target.value as 'all' | UserRole)}
          className="sm:w-48"
        >
          {roleFilterOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <Skeleton className="h-56" />
          <Skeleton className="h-56" />
          <Skeleton className="h-56" />
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((member) => (
            <MemberCard key={member.id} member={member} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={UserRound}
          title="No members found"
          description="Try a different search term or role filter."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery('')
                setRoleFilter('all')
              }}
            >
              Clear filters
            </Button>
          }
        />
      )}

      <InviteMemberModal open={inviteOpen} onClose={() => setInviteOpen(false)} onInvite={handleInvite} />
    </div>
  )
}
