import { useState } from 'react'
import {
  Bell,
  Building2,
  LockKeyhole,
  Moon,
  Palette,
  Plug,
  UserRound,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import {
  AccountSection,
  AppearanceSection,
  IntegrationsSection,
  NotificationsSection,
  ProfileSection,
  SecuritySection,
  WorkspaceSection,
} from '@/components/settings/SettingsSections'
import { cn } from '@/utils/cn'

type SettingsSectionId =
  | 'profile'
  | 'account'
  | 'security'
  | 'notifications'
  | 'appearance'
  | 'workspace'
  | 'integrations'

const sections: { id: SettingsSectionId; label: string; icon: LucideIcon }[] = [
  { id: 'profile', label: 'Profile', icon: UserRound },
  { id: 'account', label: 'Account', icon: Building2 },
  { id: 'security', label: 'Security', icon: LockKeyhole },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Moon },
  { id: 'workspace', label: 'Workspace', icon: Palette },
  { id: 'integrations', label: 'Integrations', icon: Plug },
]

export function Settings() {
  const [active, setActive] = useState<SettingsSectionId>('profile')

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your profile, workspace and preferences." />

      <div className="grid gap-6 lg:grid-cols-[220px_1fr] lg:items-start">
        <nav aria-label="Settings sections" className="flex gap-1 overflow-x-auto lg:flex-col">
          {sections.map((section) => {
            const selected = active === section.id
            const Icon = section.icon
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActive(section.id)}
                aria-current={selected ? 'page' : undefined}
                className={cn(
                  'flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/25',
                  selected ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-elevated hover:text-foreground',
                )}
              >
                <Icon className="size-4" aria-hidden="true" />
                {section.label}
              </button>
            )
          })}
        </nav>

        <div className="min-w-0">
          {active === 'profile' && <ProfileSection />}
          {active === 'account' && <AccountSection />}
          {active === 'security' && <SecuritySection />}
          {active === 'notifications' && <NotificationsSection />}
          {active === 'appearance' && <AppearanceSection />}
          {active === 'workspace' && <WorkspaceSection />}
          {active === 'integrations' && <IntegrationsSection />}
        </div>
      </div>
    </div>
  )
}
