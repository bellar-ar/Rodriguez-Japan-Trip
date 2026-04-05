'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Building2, MapPin, Calendar,
  CheckSquare, Train, UtensilsCrossed, FileText
} from 'lucide-react'
import { Sidebar } from './Sidebar'
import { cn } from '@/lib/utils'

const mobileNavLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/stays', label: 'Stays', icon: Building2 },
  { href: '/places', label: 'Places', icon: MapPin },
  { href: '/itinerary', label: 'Itinerary', icon: Calendar },
  { href: '/bookings', label: 'Bookings', icon: CheckSquare },
  { href: '/transport', label: 'Transport', icon: Train },
  { href: '/food', label: 'Food', icon: UtensilsCrossed },
  { href: '/notes', label: 'Notes', icon: FileText },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="lg:pl-60 pb-20 lg:pb-0 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Tab Bar */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-[var(--card)] border-t border-[var(--border)] z-50 shadow-lg">
        <div className="flex items-center justify-around px-1 py-2">
          {mobileNavLinks.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + '/')
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  'flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg transition-colors min-w-0',
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'text-[var(--muted-foreground)]'
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-[10px] font-medium truncate max-w-full">{label}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
