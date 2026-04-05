'use client'

import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { FilterBar } from '@/components/FilterBar'
import { PlaceCard } from '@/components/PlaceCard'
import { EmptyState } from '@/components/EmptyState'
import { MapPin } from 'lucide-react'
import type { Place, PlaceCategory } from '@/types'

const CITY_OPTIONS = [
  { value: 'all', label: 'All Cities' },
  { value: 'Tokyo', label: 'Tokyo' },
  { value: 'Osaka', label: 'Osaka' },
  { value: 'Hiroshima', label: 'Hiroshima' },
  { value: 'Kyoto', label: 'Kyoto' },
]

const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All Types' },
  { value: 'sightseeing', label: 'Sightseeing' },
  { value: 'shopping', label: 'Shopping' },
  { value: 'food', label: 'Food' },
  { value: 'temple_shrine', label: 'Temples' },
  { value: 'anime', label: 'Anime' },
  { value: 'theme_park', label: 'Theme Parks' },
  { value: 'museum', label: 'Museums' },
  { value: 'nightlife', label: 'Nightlife' },
  { value: 'cafe', label: 'Cafes' },
  { value: 'day_trip', label: 'Day Trips' },
]

const STATUS_OPTIONS = [
  { value: 'all', label: 'All Status' },
  { value: 'must_do', label: 'Must Do' },
  { value: 'want_to', label: 'Want To' },
  { value: 'maybe', label: 'Maybe' },
  { value: 'booked', label: 'Booked' },
  { value: 'done', label: 'Done' },
]

type Props = { places: Place[] }

export function PlacesClient({ places }: Props) {
  const [search, setSearch] = useState('')
  const [cityFilter, setCityFilter] = useState('all')
  const [categoryFilter, setCategoryFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')

  const filtered = useMemo(() => {
    return places.filter((place) => {
      if (search && !place.name.toLowerCase().includes(search.toLowerCase()) &&
          !place.neighborhood.toLowerCase().includes(search.toLowerCase()) &&
          !place.notes.toLowerCase().includes(search.toLowerCase())) {
        return false
      }
      if (cityFilter !== 'all' && place.city !== cityFilter) return false
      if (categoryFilter !== 'all' && place.category !== categoryFilter) return false
      if (statusFilter !== 'all' && place.status !== statusFilter) return false
      return true
    })
  }, [places, search, cityFilter, categoryFilter, statusFilter])

  const mustDoCount = places.filter(p => p.status === 'must_do').length
  const bookedCount = places.filter(p => p.booked).length

  return (
    <div>
      {/* Summary row */}
      <div className="flex gap-3 mb-5 flex-wrap">
        <div className="bg-[var(--muted)] rounded-xl px-3 py-2 text-sm">
          <span className="font-bold text-[var(--foreground)]">{places.length}</span>
          <span className="text-[var(--muted-foreground)] ml-1">total</span>
        </div>
        <div className="bg-red-50 rounded-xl px-3 py-2 text-sm">
          <span className="font-bold text-red-700">{mustDoCount}</span>
          <span className="text-red-600 ml-1">must-do</span>
        </div>
        <div className="bg-green-50 rounded-xl px-3 py-2 text-sm">
          <span className="font-bold text-green-700">{bookedCount}</span>
          <span className="text-green-600 ml-1">booked</span>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--muted-foreground)]" />
        <Input
          placeholder="Search places..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Filters */}
      <div className="space-y-2 mb-6">
        <FilterBar options={CITY_OPTIONS} value={cityFilter} onChange={setCityFilter} label="City" />
        <FilterBar options={CATEGORY_OPTIONS} value={categoryFilter} onChange={setCategoryFilter} label="Type" />
        <FilterBar options={STATUS_OPTIONS} value={statusFilter} onChange={setStatusFilter} label="Status" />
      </div>

      {/* Results count */}
      <p className="text-xs text-[var(--muted-foreground)] mb-4">
        Showing {filtered.length} of {places.length} places
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={<MapPin className="w-7 h-7" />}
          title="No places found"
          description="Try adjusting your search or filters"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      )}
    </div>
  )
}
