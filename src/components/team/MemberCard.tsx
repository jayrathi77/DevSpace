import { Mail } from 'lucide-react'
import type { TeamMember } from '@/types'
import { Avatar } from '@/components/ui/Avatar'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { roleLabels } from '@/utils/presentation'
import { formatRelativeTime } from '@/utils/format'

export interface MemberCardProps {
  member: TeamMember
}

const roleVariants: Record<TeamMember['role'], 'primary' | 'neutral' | 'info'> = {
  admin: 'primary',
  manager: 'info',
  developer: 'neutral',
}

/**
 * Team member card with presence, role, projects and last activity.
 */
export function MemberCard({ member }: MemberCardProps) {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <Avatar name={member.name} color={member.avatarColor} status={member.status} />
        <div className="min-w-0">
          <p className="flex items-center gap-2 font-semibold text-foreground">
            <span className="truncate">{member.name}</span>
            <Badge variant={roleVariants[member.role]}>{roleLabels[member.role]}</Badge>
          </p>
          <p className="flex items-center gap-1.5 truncate text-xs text-muted">
            <Mail className="size-3" aria-hidden="true" />
            {member.email}
          </p>
        </div>
      </div>

      <div className="min-h-[2.25rem]">
        <p className="mb-1.5 text-[11px] font-medium uppercase tracking-wide text-subtle">Projects</p>
        <div className="flex flex-wrap gap-1.5">
          {member.projects.map((project) => (
            <span key={project} className="rounded-md border border-border bg-elevated px-2 py-0.5 text-xs text-muted">
              {project}
            </span>
          ))}
        </div>
      </div>

      <p className="mt-auto border-t border-border pt-3 text-xs text-subtle">
        Active {formatRelativeTime(member.lastActive)}
      </p>
    </Card>
  )
}
