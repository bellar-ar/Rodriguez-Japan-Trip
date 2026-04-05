import { ExternalLink, Calendar, AlertCircle, Hotel, Train, Utensils, Star, Tag, Ticket } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StatusBadge } from '@/components/StatusBadge'
import { Button } from '@/components/ui/button'
import type { Booking, BookingCategory } from '@/types'
import { formatShortDate } from '@/lib/utils'

function getCategoryIcon(category: BookingCategory) {
  switch (category) {
    case 'hotel': return <Hotel className="w-4 h-4" />
    case 'transport': return <Train className="w-4 h-4" />
    case 'restaurant': return <Utensils className="w-4 h-4" />
    case 'attraction': return <Ticket className="w-4 h-4" />
    case 'experience': return <Star className="w-4 h-4" />
    default: return <Tag className="w-4 h-4" />
  }
}

function getUrgencyStyles(urgency: string) {
  switch (urgency) {
    case 'urgent': return 'border-l-4 border-l-[var(--danger)]'
    case 'soon': return 'border-l-4 border-l-[var(--warning)]'
    default: return ''
  }
}

type Props = { booking: Booking }

export function BookingCard({ booking }: Props) {
  return (
    <Card className={getUrgencyStyles(booking.urgency)}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[var(--muted)] flex items-center justify-center flex-shrink-0 text-[var(--muted-foreground)]">
              {getCategoryIcon(booking.category)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm text-[var(--foreground)] leading-tight">{booking.title}</p>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                <StatusBadge status={booking.urgency} />
                <StatusBadge status={booking.status} />
                {booking.payment_status !== 'unpaid' && (
                  <StatusBadge status={booking.payment_status} />
                )}
                <Badge variant="secondary" className="capitalize">{booking.category}</Badge>
              </div>
              {booking.due_date && (
                <div className="flex items-center gap-1 mt-2 text-xs text-[var(--muted-foreground)]">
                  <Calendar className="w-3 h-3" />
                  <span>Due by {formatShortDate(booking.due_date)}</span>
                </div>
              )}
              {booking.booking_window_note && (
                <div className="flex items-start gap-1 mt-1.5 text-xs text-[var(--muted-foreground)]">
                  <AlertCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                  <span>{booking.booking_window_note}</span>
                </div>
              )}
              {booking.notes && (
                <p className="text-xs text-[var(--muted-foreground)] mt-2 leading-relaxed">{booking.notes}</p>
              )}
              {booking.confirmation_number && (
                <p className="text-xs font-mono bg-[var(--muted)] px-2 py-1 rounded-lg mt-2 inline-block text-[var(--foreground)]">
                  Conf: {booking.confirmation_number}
                </p>
              )}
            </div>
          </div>
          {booking.official_url && (
            <Button
              variant="outline"
              size="sm"
              className="flex-shrink-0 text-xs h-8"
              asChild
            >
              <a href={booking.official_url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-3 h-3" />
                Book
              </a>
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
