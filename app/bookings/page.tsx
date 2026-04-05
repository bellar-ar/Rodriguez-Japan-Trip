import { PageHeader } from '@/components/PageHeader'
import { BookingCard } from '@/components/BookingCard'
import { BookingsClient } from './BookingsClient'
import { BOOKINGS } from '@/data/seed'

export default function BookingsPage() {
  const urgentCount = BOOKINGS.filter(b => b.urgency === 'urgent').length
  const bookedCount = BOOKINGS.filter(b => b.status === 'booked' || b.status === 'confirmed' || b.status === 'paid').length
  const pendingCount = BOOKINGS.filter(b => b.status === 'not_started').length

  return (
    <div>
      <PageHeader
        title="Bookings"
        subtitle="Track and manage all reservations and ticket purchases"
      />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-green-50 rounded-2xl p-4 text-center">
          <p className="text-2xl font-black text-green-700">{bookedCount}</p>
          <p className="text-xs text-green-600 font-medium">Booked</p>
        </div>
        <div className="bg-red-50 rounded-2xl p-4 text-center">
          <p className="text-2xl font-black text-red-700">{urgentCount}</p>
          <p className="text-xs text-red-600 font-medium">Urgent</p>
        </div>
        <div className="bg-[var(--muted)] rounded-2xl p-4 text-center">
          <p className="text-2xl font-black text-[var(--foreground)]">{pendingCount}</p>
          <p className="text-xs text-[var(--muted-foreground)] font-medium">Pending</p>
        </div>
      </div>

      <BookingsClient bookings={BOOKINGS} />
    </div>
  )
}
