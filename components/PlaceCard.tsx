import { MapPin, Calendar, Users, Lock } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StatusBadge } from '@/components/StatusBadge'
import type { Place, PlaceCategory } from '@/types'

function getCategoryEmoji(category: PlaceCategory): string {
  const map: Record<PlaceCategory, string> = {
    food: '🍜',
    cafe: '☕',
    shopping: '🛍️',
    sightseeing: '👁️',
    anime: '⚡',
    temple_shrine: '⛩️',
    nightlife: '🌙',
    museum: '🏛️',
    theme_park: '🎢',
    day_trip: '🚄',
    practical: '📌',
  }
  return map[category] || '📍'
}

function getCategoryLabel(category: PlaceCategory): string {
  const map: Record<PlaceCategory, string> = {
    food: 'Food',
    cafe: 'Cafe',
    shopping: 'Shopping',
    sightseeing: 'Sightseeing',
    anime: 'Anime',
    temple_shrine: 'Temple/Shrine',
    nightlife: 'Nightlife',
    museum: 'Museum',
    theme_park: 'Theme Park',
    day_trip: 'Day Trip',
    practical: 'Practical',
  }
  return map[category] || category
}

function getCityColor(city: string) {
  switch (city.toLowerCase()) {
    case 'tokyo': return 'bg-blue-50 text-blue-700 border-blue-200'
    case 'osaka': return 'bg-orange-50 text-orange-700 border-orange-200'
    case 'kyoto': return 'bg-purple-50 text-purple-700 border-purple-200'
    case 'hiroshima': return 'bg-green-50 text-green-700 border-green-200'
    default: return 'bg-gray-50 text-gray-700 border-gray-200'
  }
}

type Props = { place: Place }

export function PlaceCard({ place }: Props) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200 h-full">
      <CardContent className="p-4 flex flex-col h-full">
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">{getCategoryEmoji(place.category)}</span>
            <div>
              <p className="font-semibold text-sm text-[var(--foreground)] leading-tight">{place.name}</p>
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin className="w-3 h-3 text-[var(--muted-foreground)]" />
                <span className="text-xs text-[var(--muted-foreground)]">{place.neighborhood}</span>
              </div>
            </div>
          </div>
          {place.age_restriction === 'adult_only' && (
            <Lock className="w-4 h-4 text-[var(--muted-foreground)] flex-shrink-0" />
          )}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${getCityColor(place.city)}`}>
            {place.city}
          </span>
          <Badge variant="secondary" className="text-xs">
            {getCategoryLabel(place.category)}
          </Badge>
          <StatusBadge status={place.status} />
        </div>

        {place.notes && (
          <p className="text-xs text-[var(--muted-foreground)] mb-3 leading-relaxed flex-1">{place.notes}</p>
        )}

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-[var(--border)]">
          <div className="flex items-center gap-2">
            {place.reservation_needed && (
              <Badge variant="warning" className="text-xs">Reservation</Badge>
            )}
            {place.planned_date && (
              <div className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
                <Calendar className="w-3 h-3" />
                <span>{new Date(place.planned_date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
            <Users className="w-3 h-3" />
            <span>{place.added_by}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
