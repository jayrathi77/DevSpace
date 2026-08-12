import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Sidebar } from '@/components/layout/Sidebar'
import { MobileSidebar } from '@/components/layout/MobileSidebar'
import { Navbar } from '@/components/layout/Navbar'
import { useDisclosure } from '@/hooks/useDisclosure'

/**
 * Shared shell for every /app/* page.
 * Desktop: collapsible sidebar + topbar + content.
 * Mobile: drawer navigation + topbar + content.
 */
export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const mobileNav = useDisclosure()

  return (
    <div className="flex h-dvh overflow-hidden bg-background text-foreground">
      <div className="hidden lg:block">
        <Sidebar collapsed={collapsed} />
      </div>

      <MobileSidebar open={mobileNav.isOpen} onClose={mobileNav.close} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          collapsed={collapsed}
          onMenuClick={mobileNav.open}
          onCollapseToggle={() => setCollapsed((current) => !current)}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
