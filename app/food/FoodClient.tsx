'use client'

import { useState, useMemo } from 'react'
import { MapPin, Calendar, Lock, ExternalLink } from 'lucide-react'
import { FilterBar } from '@/components/FilterBar'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { StatusBadge } from '@/components/StatusBadge'
import { EmptyState } from '@/components/EmptyState'
import { UtensilsCrossed } from 'lucide-react'
import type { FoodPlace } from '@/types'

const CITY_OPTIONS = [
  { value: 'all', label: 'All Cities' },
  { value: 'Tokyo', label: 'Tokyo' },
  { value: 'Osaka', label: 'Osaka' },
  { value: 'Kyoto', label: 'Kyoto' },
  { value: 'Hiroshima', label: 'Hiroshima' },
]

const MEAL_OPTIONS = [
  { value: 'all', label: 'All Meals' },
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
  { value: 'snack', label: 'Snack' },
  { value: 'bar', label: 'Bar' },
]

const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'want_to', label: 'Want To Go' },
  { value: 'must_do', label: 'Must Do' },
  { value: 'booked', label: 'Booked' },
  { value: 'done', label: 'Done' },
]

function getCityColor(city: string) {
  switch (city.toLowerCase()) {
    case 'tokyo': return 'bg-blue-50 text-blue-700 border-blue-200'
    case 'osaka': return 'bg-orange-50 text-orange-700 border-orange-200'
    case 'kyoto': return 'bg-purple-50 text-purple-700 border-purple-200'
    case 'hiroshima': return 'bg-green-50 text-green-700 border-green-200'
    default: return 'bg-gray-50 text-gray-700 border-gray-200'
  }
}

function getMealIcon(mealType: string): string {
  const map: Record<string, string> = {
    breakfast: '🌅',
    lunch: '☀️',
    dinner: '🍽️',
    snack: '🍡',
    bar: '🍻',
  }
  return map[mealType] || '🍜'
}

function getPriceColor(price: string) {
  switch (price) {
    case '¥': return 'text-green-700'
    case '¥¥': return 'text-yellow-700'
    case '¥¥¥': return 'text-orange-700'
    case '¥¥¥¥': return 'text-red-700'
    default: return 'text-gray-700'
  }
}

type Props = { places: FoodPlace[] }

export function FoodClient({ places }: Props) {
  const [cityFilter, setCityFilter] = useState('all')
  const [mealFilter, setMealFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = useMemo(() => {
    return places.filter(p => {
      if (cityFilter !== 'all' && p.city !== cityFilter) return false
      if (mealFilter !== 'all' && p.meal_type !== mealFilter) return false
      if (statusFilter !== 'all' && p.status !== statusFilter) return false
      return true
    })
  }, [places, cityFilter, mealFilter, statusFilter])

  return (
    <div>
      {/* Filters */}
      <div className="space-y-2 mb-6">
        <FilterBar options={CITY_OPTIONS} value={cityFilter} onChange={setCityFilter} label="City" />
        <FilterBar options={MEAL_OPTIONS} value={mealFilter} onChange={setMealFilter} label="Meal" />
        <FilterBar options={STATUS_OPTIONS} value={statusFilter} onChange={setStatusFilter} label="Status" />
      </div>

      <p className="text-xs text-[var(--muted-foreground)] mb-4">
        Showing {filtered.length} of {places.length} spots
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<UtensilsCrossed className="w-7 h-7" />}
          title="No food spots found"
          description="Try adjusting your filters"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((place) => (
            <Card key={place.id} className="hover:shadow-md transition-shadow duration-200 h-full">
              <CardContent className="p-4 flex flex-col h-full">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{getMealIcon(place.meal_type)}</span>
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
                  <Badge variant="secondary">{place.cuisine}</Badge>
                  <StatusBadge status={place.status} />
                </div>

                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-sm font-bold ${getPriceColor(place.price_range)}`}>{place.price_range}</span>
                  <Badge variant="secondary" className="text-xs capitalize">{place.meal_type}</Badge>
                  {place.reservation_needed && (
                    <Badge variant="warning" className="text-xs">Reservation</Badge>
                  )}
                </div>

                {place.notes && (
                  <p className="text-xs text-[var(--muted-foreground)] leading-relaxed flex-1">{place.notes}</p>
                )}

                <div className="mt-auto pt-2 border-t border-[var(--border)] flex items-center justify-between">
                  <div className="text-xs text-[var(--muted-foreground)]">Added by {place.added_by}</div>
                  {place.reservation_status === 'booked' || place.reservation_status === 'confirmed' ? (
                    <Badge variant="success" className="text-xs">Reserved</Badge>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
