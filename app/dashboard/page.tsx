import Link from 'next/link'
import { Building2, MapPin, Calendar, CheckSquare, Train, UtensilsCrossed, FileText, ArrowRight, AlertCircle, Clock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StatusBadge } from '@/components/StatusBadge'
import { DashboardFlightWidget } from '@/components/DashboardFlightWidget'
import { TRIP, CITY_STAYS, BOOKINGS, TRANSPORT_LEGS, PLACES, DAY_PLANS } from '@/data/seed'
import { getDaysUntil, formatShortDate } from '@/lib/utils'

function getDaysBetween(start: string, end: string) {
  const s = new Date(start + 'T00:00:00')
  const e = new Date(end + 'T00:00:00')
  return Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24))
}

function getCityColor(city: string) {
  switch (city.toLowerCase()) {
    case 'tokyo': return 'text-blue-700 bg-blue-50 border-blue-200'
    case 'osaka': return 'text-orange-700 bg-orange-50 border-orange-200'
    case 'kyoto': return 'text-purple-700 bg-purple-50 border-purple-200'
    case 'hiroshima': return 'text-green-700 bg-green-50 border-green-200'
    default: return 'text-gray-700 bg-gray-50 border-gray-200'
  }
}

const quickLinks = [
  { href: '/stays', label: 'Stays', icon: Building2, desc: 'Hotels & neighborhoods', color: 'bg-blue-50 text-blue-600' },
  { href: '/places', label: 'Places', icon: MapPin, desc: '30 places saved', color: 'bg-purple-50 text-purple-600' },
  { href: '/itinerary', label: 'Itinerary', icon: Calendar, desc: '14-day plan', color: 'bg-orange-50 text-orange-600' },
  { href: '/bookings', label: 'Bookings', icon: CheckSquare, desc: '14 items to book', color: 'bg-red-50 text-red-600' },
  { href: '/transport', label: 'Transport', icon: Train, desc: '5 transport legs', color: 'bg-teal-50 text-teal-600' },
  { href: '/food', label: 'Food', icon: UtensilsCrossed, desc: '17 restaurants', color: 'bg-yellow-50 text-yellow-600' },
  { href: '/notes', label: 'Notes', icon: FileText, desc: 'Tips & checklists', color: 'bg-stone-50 text-stone-600' },
]

export default function DashboardPage() {
  const daysUntil = getDaysUntil(TRIP.start_date)
  const totalDays = getDaysBetween(TRIP.start_date, TRIP.end_date)
  const urgentBookings = BOOKINGS.filter(b => b.urgency === 'urgent')
  const soonBookings = BOOKINGS.filter(b => b.urgency === 'soon')
  const bookedCount = BOOKINGS.filter(b => b.status === 'booked' || b.status === 'confirmed' || b.status === 'paid').length
  const nextTransportLeg = TRANSPORT_LEGS[0]
  const mustDoPlaces = PLACES.filter(p => p.status === 'must_do').length
  const todayDayPlan = DAY_PLANS[0]

  return (
    <div className="space-y-8">
      {/* Hero Card */}
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #264653 0%, #1a3240 60%, #0f1f26 100%)' }}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-8 text-8xl">🗾</div>
        </div>
        <div className="relative p-7 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🇯🇵</span>
                <Badge className="bg-white/20 text-white border-white/30 text-xs">Family Trip</Badge>
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">{TRIP.name}</h1>
              <p className="text-white/70 mt-1.5 text-base">
                {formatShortDate(TRIP.start_date)} – {formatShortDate(TRIP.end_date)} · {totalDays} days
              </p>
              <p className="text-white/60 text-sm mt-1">Tokyo · Osaka · Hiroshima · Kyoto</p>
            </div>
            <div className="flex-shrink-0 text-center bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/20 min-w-[120px]">
              {daysUntil > 0 ? (
                <>
                  <p className="text-5xl font-black text-white leading-none">{daysUntil}</p>
                  <p className="text-white/70 text-sm mt-1 font-medium">days to go</p>
                </>
              ) : daysUntil === 0 ? (
                <>
                  <p className="text-3xl font-black text-white leading-none">Today!</p>
                  <p className="text-white/70 text-sm mt-1 font-medium">Depart now</p>
                </>
              ) : (
                <>
                  <p className="text-3xl font-black text-white leading-none">Live</p>
                  <p className="text-white/70 text-sm mt-1 font-medium">In Japan!</p>
                </>
              )}
            </div>
          </div>

          {/* City Sequence Strip */}
          <div className="mt-6 flex items-center gap-2 flex-wrap">
            {['Tokyo (5 nights)', 'Osaka (3 nights)', 'Hiroshima day trip', 'Kyoto (3 nights)', 'Tokyo (2 nights)'].map((city, i, arr) => (
              <div key={city} className="flex items-center gap-2">
                <span className="text-sm text-white/90 bg-white/10 px-3 py-1.5 rounded-full border border-white/20 font-medium">{city}</span>
                {i < arr.length - 1 && (
                  <ArrowRight className="w-3.5 h-3.5 text-white/50 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-black text-[var(--accent)]">{PLACES.length}</p>
            <p className="text-xs text-[var(--muted-foreground)] mt-0.5">Places Saved</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-black text-[var(--coral)]">{urgentBookings.length}</p>
            <p className="text-xs text-[var(--muted-foreground)] mt-0.5">Urgent Bookings</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-black text-[var(--success)]">{bookedCount}</p>
            <p className="text-xs text-[var(--muted-foreground)] mt-0.5">Booked</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-black text-[var(--foreground)]">{mustDoPlaces}</p>
            <p className="text-xs text-[var(--muted-foreground)] mt-0.5">Must-Do Places</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* City Summary Cards */}
          <div>
            <h2 className="text-base font-bold text-[var(--foreground)] mb-3 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[var(--accent)]" />
              City Stays
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CITY_STAYS.map((stay) => {
                const nights = getDaysBetween(stay.start_date, stay.end_date)
                return (
                  <Link key={stay.id} href="/stays">
                    <Card className="hover:shadow-md transition-all duration-200 cursor-pointer group h-full">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold mb-2 ${getCityColor(stay.city)}`}>
                              {stay.city}
                            </span>
                            <p className="text-xs text-[var(--muted-foreground)]">
                              {formatShortDate(stay.start_date)} – {formatShortDate(stay.end_date)}
                            </p>
                            <p className="text-xs font-medium text-[var(--foreground)] mt-0.5">{nights} nights</p>
                          </div>
                          <StatusBadge status={stay.booking_status} />
                        </div>
                        {stay.selected_neighborhood && (
                          <p className="text-xs text-[var(--muted-foreground)] mt-2">
                            📍 {stay.selected_neighborhood}
                          </p>
                        )}
                        <p className="text-xs text-[var(--muted-foreground)] mt-1 line-clamp-2 leading-relaxed">{stay.notes}</p>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Urgent Bookings */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-[var(--foreground)] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[var(--danger)]" />
                Urgent Bookings
              </h2>
              <Link href="/bookings" className="text-xs text-[var(--accent)] hover:underline font-medium flex items-center gap-1">
                View all <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-2">
              {urgentBookings.slice(0, 3).map((booking) => (
                <Card key={booking.id} className="border-l-4 border-l-[var(--danger)]">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-[var(--foreground)] leading-tight">{booking.title}</p>
                        <p className="text-xs text-[var(--muted-foreground)] mt-1 line-clamp-1">{booking.booking_window_note}</p>
                        {booking.due_date && (
                          <p className="text-xs text-[var(--danger)] font-medium mt-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Due: {formatShortDate(booking.due_date)}
                          </p>
                        )}
                      </div>
                      <Badge variant="red">Urgent</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {soonBookings.length > 0 && (
                <p className="text-xs text-[var(--muted-foreground)] text-center pt-1">
                  + {soonBookings.length} items due soon
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Next Transport */}
          <div>
            <h2 className="text-base font-bold text-[var(--foreground)] mb-3 flex items-center gap-2">
              <Train className="w-4 h-4 text-[var(--accent)]" />
              First Transport Leg
            </h2>
            {nextTransportLeg && (
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-xl bg-[var(--accent)] flex items-center justify-center text-white flex-shrink-0">
                      <Train className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs text-[var(--muted-foreground)]">Shinkansen</p>
                      <p className="font-bold text-sm text-[var(--foreground)]">{nextTransportLeg.from_city} → {nextTransportLeg.to_city}</p>
                    </div>
                  </div>
                  <div className="space-y-1.5 text-xs text-[var(--muted-foreground)]">
                    <p>📅 {formatShortDate(nextTransportLeg.date)}</p>
                    <p>🚉 {nextTransportLeg.station_from}</p>
                    <p>⏱️ {nextTransportLeg.duration}</p>
                    <p className="text-[var(--success)] font-medium">✓ JR Pass covered</p>
                  </div>
                  <Link href="/transport">
                    <button className="w-full mt-3 text-xs text-[var(--accent)] hover:underline font-medium flex items-center justify-center gap-1">
                      View transport plan <ArrowRight className="w-3 h-3" />
                    </button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Flights Widget */}
          <DashboardFlightWidget />

          {/* Day 1 Snapshot */}
          <div>
            <h2 className="text-base font-bold text-[var(--foreground)] mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[var(--accent)]" />
              Day 1 Snapshot
            </h2>
            <Card>
              <CardContent className="p-4">
                <p className="text-xs font-bold text-[var(--muted-foreground)] uppercase tracking-wide mb-2">Jun 11 · Tokyo</p>
                <p className="font-semibold text-sm text-[var(--foreground)] mb-2">{todayDayPlan.title}</p>
                <div className="space-y-1.5 text-xs text-[var(--muted-foreground)]">
                  <p>🌅 {todayDayPlan.morning.substring(0, 60)}...</p>
                  <p>☀️ {todayDayPlan.afternoon.substring(0, 60)}...</p>
                  <p>🌆 {todayDayPlan.evening.substring(0, 60)}...</p>
                </div>
                <Link href="/itinerary">
                  <button className="w-full mt-3 text-xs text-[var(--accent)] hover:underline font-medium flex items-center justify-center gap-1">
                    Full 14-day itinerary <ArrowRight className="w-3 h-3" />
                  </button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Quick Nav */}
          <div>
            <h2 className="text-base font-bold text-[var(--foreground)] mb-3">Quick Links</h2>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map(({ href, label, icon: Icon, desc, color }) => (
                <Link key={href} href={href}>
                  <Card className="hover:shadow-md transition-all duration-200 cursor-pointer group">
                    <CardContent className="p-3">
                      <div className={`w-8 h-8 rounded-xl ${color} flex items-center justify-center mb-2`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <p className="text-xs font-semibold text-[var(--foreground)]">{label}</p>
                      <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{desc}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
