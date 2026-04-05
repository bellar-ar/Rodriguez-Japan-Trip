'use client'

import { useState } from 'react'
import { FilterBar } from '@/components/FilterBar'
import { BookingCard } from '@/components/BookingCard'
import type { Booking, BookingCategory } from '@/types'
import { AlertCircle, Clock, Calendar } from 'lucide-react'

const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'attraction', label: 'Attractions' },
  { value: 'hotel', label: 'Hotels' },
  { value: 'transport', label: 'Transport' },
  { value: 'restaurant', label: 'Restaurants' },
  { value: 'experience', label: 'Experiences' },
  { value: 'misc', label: 'Misc' },
]

type Props = { bookings: Booking[] }

export function BookingsClient({ bookings }: Props) {
  const [categoryFilter, setCategoryFilter] = useState('all')

  const filtered = bookings.filter(b => {
    if (categoryFilter !== 'all' && b.category !== categoryFilter) return false
    return true
  })

  const urgent = filtered.filter(b => b.urgency === 'urgent')
  const soon = filtered.filter(b => b.urgency === 'soon')
  const normal = filtered.filter(b => b.urgency === 'normal')

  return (
    <div>
      <div className="mb-5">
        <FilterBar options={CATEGORY_OPTIONS} value={categoryFilter} onChange={setCategoryFilter} label="Category" />
      </div>

      {/* Urgent */}
      {urgent.length > 0 && (
        <section className="mb-8">
          <h2 className="text-base font-bold text-[var(--foreground)] mb-3 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-[var(--danger)]" />
            Urgent — Act Now
            <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">{urgent.length}</span>
          </h2>
          <div className="space-y-3">
            {urgent.map(b => <BookingCard key={b.id} booking={b} />)}
          </div>
        </section>
      )}

      {/* Soon */}
      {soon.length > 0 && (
        <section className="mb-8">
          <h2 className="text-base font-bold text-[var(--foreground)] mb-3 flex items-center gap-2">
            <Clock className="w-4 h-4 text-[var(--warning)]" />
            Soon — Book in Next Few Weeks
            <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">{soon.length}</span>
          </h2>
          <div className="space-y-3">
            {soon.map(b => <BookingCard key={b.id} booking={b} />)}
          </div>
        </section>
      )}

      {/* Normal */}
      {normal.length > 0 && (
        <section>
          <h2 className="text-base font-bold text-[var(--foreground)] mb-3 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[var(--muted-foreground)]" />
            Normal Priority
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{normal.length}</span>
          </h2>
          <div className="space-y-3">
            {normal.map(b => <BookingCard key={b.id} booking={b} />)}
          </div>
        </section>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-12 text-[var(--muted-foreground)]">No bookings found</div>
      )}
    </div>
  )
}
