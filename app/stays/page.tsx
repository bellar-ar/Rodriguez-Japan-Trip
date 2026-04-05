import { PageHeader } from '@/components/PageHeader'
import { HotelCard } from '@/components/HotelCard'
import { StatusBadge } from '@/components/StatusBadge'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { CITY_STAYS, HOTELS } from '@/data/seed'
import { formatShortDate } from '@/lib/utils'
import { MapPin, Info } from 'lucide-react'

function getDaysBetween(start: string, end: string) {
  const s = new Date(start + 'T00:00:00')
  const e = new Date(end + 'T00:00:00')
  return Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24))
}

function getCityBadgeColor(city: string) {
  switch (city.toLowerCase()) {
    case 'tokyo': return 'text-blue-700 bg-blue-50 border-blue-200'
    case 'osaka': return 'text-orange-700 bg-orange-50 border-orange-200'
    case 'kyoto': return 'text-purple-700 bg-purple-50 border-purple-200'
    case 'hiroshima': return 'text-green-700 bg-green-50 border-green-200'
    default: return 'text-gray-700 bg-gray-50 border-gray-200'
  }
}

const neighborhoodPros: Record<string, { pros: string[]; cons: string[] }> = {
  'Shibuya': {
    pros: ['Walking distance to Harajuku, Takeshita', 'Shibuya Crossing is right there', 'Excellent transport hub'],
    cons: ['Can be noisy at night', 'Higher hotel prices']
  },
  'Shinjuku': {
    pros: ['Best transport links (NEX, airport bus)', 'Wide range of hotels + prices', 'Great food scene'],
    cons: ['Larger/busier area, can feel overwhelming', 'A bit far from Harajuku']
  },
  'Namba': {
    pros: ['Heart of the Dotonbori action', 'Walking to Kuromon Market', 'USJ direct bus nearby'],
    cons: ['Can be very crowded on weekends', 'Street noise']
  },
  'Dotonbori': {
    pros: ['Step outside and youre in the food scene', 'Iconic neon-lit atmosphere'],
    cons: ['Very touristy', 'Noisy 24/7']
  },
  'Gion': {
    pros: ['Beautifully atmospheric', 'Walk to Fushimi Inari, Kiyomizudera', 'Geisha district ambiance'],
    cons: ['Smaller neighborhood feel', 'Transport requires a bus or short taxi']
  },
  'Kawaramachi': {
    pros: ['Central and walkable', 'Excellent nightlife + dining', 'River walks along Kamogawa'],
    cons: ['Busier area']
  },
  'Downtown': {
    pros: ['Kyoto Station connected', 'Easy access to Nara + Osaka day trips', 'Lots of budget options'],
    cons: ['Less atmospheric than Gion', 'Far from Northern temples']
  },
  'Sanjo': {
    pros: ['Charming shopping arcade', 'Good mix of local and tourist areas'],
    cons: ['Slightly less central']
  },
}

export default function StaysPage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="Stays"
        subtitle="Hotel planning for each city leg of the trip"
      />

      {CITY_STAYS.map((stay) => {
        const nights = getDaysBetween(stay.start_date, stay.end_date)
        const cityHotels = HOTELS.filter(h => h.city_stay_id === stay.id)

        return (
          <section key={stay.id} className="space-y-5">
            {/* Section Header */}
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-bold ${getCityBadgeColor(stay.city)}`}>
                    {stay.city}
                  </span>
                  <StatusBadge status={stay.booking_status} />
                </div>
                <p className="text-[var(--muted-foreground)] text-sm">
                  {formatShortDate(stay.start_date)} – {formatShortDate(stay.end_date)} · <span className="font-semibold text-[var(--foreground)]">{nights} nights</span>
                </p>
              </div>
            </div>

            {/* Notes */}
            {stay.notes && (
              <div className="flex gap-2 text-sm text-[var(--muted-foreground)] bg-[var(--muted)] rounded-xl p-3">
                <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-[var(--accent)]" />
                <span>{stay.notes}</span>
              </div>
            )}

            {/* Neighborhood Comparison */}
            <div>
              <h3 className="text-sm font-semibold text-[var(--foreground)] mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[var(--accent)]" />
                Neighborhood Comparison
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {stay.recommended_neighborhoods.map((neighborhood) => {
                  const info = neighborhoodPros[neighborhood]
                  const isSelected = stay.selected_neighborhood === neighborhood
                  return (
                    <Card
                      key={neighborhood}
                      className={isSelected ? 'ring-2 ring-[var(--accent)] shadow-md' : ''}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-semibold text-sm text-[var(--foreground)]">{neighborhood}</p>
                          {isSelected && (
                            <Badge variant="default" className="text-xs">Selected</Badge>
                          )}
                        </div>
                        {info ? (
                          <div className="space-y-2">
                            <div>
                              <p className="text-xs font-medium text-[var(--success)] mb-1">Pros</p>
                              <ul className="space-y-0.5">
                                {info.pros.map((pro, i) => (
                                  <li key={i} className="text-xs text-[var(--muted-foreground)] flex gap-1.5">
                                    <span className="text-[var(--success)] flex-shrink-0">+</span>
                                    {pro}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="text-xs font-medium text-[var(--danger)] mb-1">Cons</p>
                              <ul className="space-y-0.5">
                                {info.cons.map((con, i) => (
                                  <li key={i} className="text-xs text-[var(--muted-foreground)] flex gap-1.5">
                                    <span className="text-[var(--danger)] flex-shrink-0">−</span>
                                    {con}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        ) : (
                          <p className="text-xs text-[var(--muted-foreground)]">Research needed</p>
                        )}
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            {/* Hotel Options */}
            {cityHotels.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-[var(--foreground)] mb-3">
                  Hotel Shortlist ({cityHotels.length} options)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {cityHotels.map((hotel) => (
                    <HotelCard key={hotel.id} hotel={hotel} />
                  ))}
                </div>
              </div>
            )}

            <Separator />
          </section>
        )
      })}
    </div>
  )
}
