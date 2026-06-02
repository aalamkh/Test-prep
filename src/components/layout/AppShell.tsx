import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'

interface AppShellProps {
  children: ReactNode
}

/** Fixed-sidebar + scrollable-content frame shared by every module view. */
export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-navy-50">
      <Sidebar />
      <main className="scrollbar-slim flex-1 overflow-y-auto">{children}</main>
    </div>
  )
}
