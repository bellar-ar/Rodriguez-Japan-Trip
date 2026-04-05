'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Building2, MapPin, Calendar,
  CheckSquare, Train, UtensilsCrossed, FileText
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/stays', label: 'Stays', icon: Building2 },
  { href: '/places', label: 'Places', icon: MapPin },
  { href: '/itinerary', label: 'Itinerary', icon: Calendar },
  { href: '/bookings', label: 'Bookings', icon: CheckSquare },
  { href: '/transport', label: 'Transport', icon: Train },
  { href: '/food', label: 'Food', icon: UtensilsCrossed },
  { href: '/notes', label: 'Notes', icon: FileText },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 h-full w-60 bg-[var(--card)] border-r border-[var(--border)] flex flex-col z-40 shadow-sm">
      {/* Logo / Trip Name */}
      <div className="px-5 py-5 border-b border-[var(--border)]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[var(--accent)] flex items-center justify-center flex-shrink-0">
            <span className="text-white text-base">🗾</span>
          </div>
          <div className="min-w-0">
            <p className="font-bold text-sm text-[var(--foreground)] leading-tight truncate">Trip Bento</p>
            <p className="text-xs text-[var(--muted-foreground)] truncate">Japan 2026</p>
          </div>
        </div>
      </div>

      {/* Trip Dates */}
      <div className="px-5 py-3 border-b border-[var(--border)]">
        <p className="text-xs font-medium text-[var(--muted-foreground)] uppercase tracking-wider mb-1">Trip Dates</p>
        <p className="text-sm font-semibold text-[var(--foreground)]">Jun 11 – Jun 24, 2026</p>
        <p className="text-xs text-[var(--muted-foreground)]">14 days · 5 travelers</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <ul className="space-y-0.5">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const isActive = pathname === href || pathname.startsWith(href + '/')
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                    isActive
                      ? 'bg-[var(--accent)] text-white shadow-sm'
                      : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]'
                  )}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-[var(--border)]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[var(--coral)] flex items-center justify-center text-white text-xs font-bold">
            M
          </div>
          <div>
            <p className="text-xs font-medium text-[var(--foreground)]">Me</p>
            <p className="text-xs text-[var(--muted-foreground)]">Organizer</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
