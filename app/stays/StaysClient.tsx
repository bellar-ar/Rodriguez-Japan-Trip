'use client'

import { useState, useEffect } from 'react'
import { MapPin, Info, Plus, Filter } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { HotelCard } from '@/components/HotelCard'
import { AddHotelForm } from '@/components/AddHotelForm'
import { StatusBadge } from '@/components/StatusBadge'
import { formatShortDate } from '@/lib/utils'
import type { CityStay, Hotel } from '@/types'

const STORAGE_KEY = 'trip-bento-custom-hotels'

const PRICE_LEVEL_OPTIONS = ['all', 'budget', 'mid', 'upscale', 'luxury'] as const
type PriceFilter = typeof PRICE_LEVEL_OPTIONS[number]

const neighborhoodPros: Record<string, { pros: string[]; cons: string[] }> = {
  'Shibuya': {
    pros: ['Walking distance to Harajuku & Takeshita', 'Shibuya Crossing steps away', 'Excellent transport hub'],
    cons: ['Noisy at night', 'Higher hotel prices'],
  },
  'Shinjuku': {
    pros: ['Best transport links (NEX, airport bus)', 'Wide hotel range', 'Great food scene, Golden Gai'],
    cons: ['Larger/busier area, can feel overwhelming', 'A bit far from Harajuku'],
  },
  'Asakusa': {
    pros: ['Quiet and traditional', 'Walk to Senso-ji', 'Authentic Tokyo neighborhood feel'],
    cons: ['30 min transit to Shibuya/Harajuku', 'Less modern infrastructure'],
  },
  'Ueno': {
    pros: ['Calm residential area', 'Ueno Park & museums', 'Central with easy transit'],
    cons: ['Less atmospheric than other areas', 'Not near Shibuya/Harajuku'],
  },
  'Ginza': {
    pros: ['Very quiet evenings', 'Upscale dining + shopping', 'Walkable to Tsukiji'],
    cons: ['Most expensive area', 'Corporate feel'],
  },
  'Namba': {
    pros: ['Heart of Dotonbori', 'Walk to Kuromon Market', 'USJ buses nearby'],
    cons: ['Very crowded weekends', 'Street noise 24/7'],
  },
  'Dotonbori': {
    pros: ['Step outside into the food scene', 'Iconic neon atmosphere'],
    cons: ['Very touristy', 'Noisy'],
  },
  'Umeda': {
    pros: ['Quieter than Namba', 'Best Shinkansen access', 'Great department stores'],
    cons: ['Less "Osaka" atmosphere', 'Farther from Dotonbori'],
  },
  'Kitahama': {
    pros: ['Riverside calm', 'Between Umeda and Namba', 'No tourist crowds'],
    cons: ['Less exciting area', 'Need subway for Dotonbori'],
  },
  'Tennoji': {
    pros: ['Tallest views in Osaka', 'Quiet local neighborhood', 'Authentic Osaka feel'],
    cons: ['Far from Dotonbori (25 min)', 'Less convenient for Shinkansen'],
  },
  'Gion': {
    pros: ['Most atmospheric Kyoto', 'Walk to Fushimi Inari & Kiyomizudera', 'Cobblestone streets'],
    cons: ['Transport requires bus/taxi', 'Pricier options'],
  },
  'Kawaramachi': {
    pros: ['Central and walkable', 'Best nightlife + dining', 'River walks'],
    cons: ['Busier area'],
  },
  'Kyoto Station': {
    pros: ['Maximum transport convenience', 'Easy day trips to Nara', 'Most hotel options'],
    cons: ['Less atmospheric', 'Far from north Kyoto temples'],
  },
  'Downtown': {
    pros: ['Station connected', 'Good budget options', 'Easy Osaka day trips'],
    cons: ['Less atmospheric than Gion'],
  },
  'Sanjo': {
    pros: ['Charming shopping arcade', 'Mix of local and tourist'],
    cons: ['Slightly less central'],
  },
  'Fushimi': {
    pros: ['Walking distance to Fushimi Inari', 'Very quiet area', 'Early-gate access'],
    cons: ['Far from central Kyoto', 'Simple facilities'],
  },
  'Arashiyama': {
    pros: ['Bamboo grove & river views', 'Scenic and peaceful', 'Unique ryokan options'],
    cons: ['Far from Kyoto Station (30 min)', 'Can be crowded daytime'],
  },
  'Higashiyama': {
    pros: ['Sannenzaka/Ninenzaka lanes', 'Walk to east temples', 'Atmospheric'],
    cons: ['Hilly with stairs', 'Far from Kyoto Station'],
  },
  'Akihabara': {
    pros: ['Anime & electronics shopping', 'Yamanote Line access', 'Easy airport access'],
    cons: ['Loud/bright at night', 'Very small rooms'],
  },
}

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
    default: return 'text-gray-700 bg-gray-50 border-gray-200'
  }
}

type Props = {
  cityStays: CityStay[]
  seedHotels: Hotel[]
}

export function StaysClient({ cityStays, seedHotels }: Props) {
  const [customHotels, setCustomHotels] = useState<Hotel[]>([])
  const [addingForStay, setAddingForStay] = useState<string | null>(null)
  const [priceFilters, setPriceFilters] = useState<Record<string, PriceFilter>>({})

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setCustomHotels(JSON.parse(saved))
    } catch {}
  }, [])

  const saveCustom = (hotels: Hotel[]) => {
    setCustomHotels(hotels)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hotels))
  }

  const handleAdd = (hotel: Hotel) => {
    const updated = [...customHotels, hotel]
    saveCustom(updated)
    setAddingForStay(null)
  }

  const handleDelete = (id: string) => {
    saveCustom(customHotels.filter(h => h.id !== id))
  }

  const setFilter = (stayId: string, filter: PriceFilter) => {
    setPriceFilters(prev => ({ ...prev, [stayId]: filter }))
  }

  return (
    <div className="space-y-10">
      {cityStays.map((stay) => {
        const nights = getDaysBetween(stay.start_date, stay.end_date)
        const allHotels = [
          ...seedHotels.filter(h => h.city_stay_id === stay.id),
          ...customHotels.filter(h => h.city_stay_id === stay.id),
        ]
        const activeFilter = priceFilters[stay.id] ?? 'all'
        const filteredHotels = activeFilter === 'all'
          ? allHotels
          : allHotels.filter(h => h.price_level === activeFilter)

        return (
          <section key={stay.id} className="space-y-5">
            {/* Section header */}
            <div className="flex items-start justify-between gap-3 flex-wrap">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`inline-flex items-center rounded-full border px-3 py-1 text-sm font-bold ${getCityBadgeColor(stay.city)}`}>
                    {stay.city}
                  </span>
                  <StatusBadge status={stay.booking_status} />
                </div>
                <p className="text-[var(--muted-foreground)] text-sm">
                  {formatShortDate(stay.start_date)} – {formatShortDate(stay.end_date)} ·{' '}
                  <span className="font-semibold text-[var(--foreground)]">{nights} nights</span>
                </p>
              </div>
              <button
                onClick={() => setAddingForStay(stay.id)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--accent)] text-white text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <Plus className="w-4 h-4" />
                Add Hotel
              </button>
            </div>

            {/* Notes */}
            {stay.notes && (
              <div className="flex gap-2 text-sm text-[var(--muted-foreground)] bg-[var(--muted)] rounded-xl p-3">
                <Info className="w-4 h-4 flex-shrink-0 mt-0.5 text-[var(--accent)]" />
                <span>{stay.notes}</span>
              </div>
            )}

            {/* Neighborhood comparison */}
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
                    <Card key={neighborhood} className={isSelected ? 'ring-2 ring-[var(--accent)] shadow-md' : ''}>
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-semibold text-sm text-[var(--foreground)]">{neighborhood}</p>
                          {isSelected && <Badge variant="default" className="text-xs">Leaning towards</Badge>}
                        </div>
                        {info ? (
                          <div className="space-y-2">
                            <div>
                              <p className="text-xs font-medium text-green-600 mb-1">Pros</p>
                              <ul className="space-y-0.5">
                                {info.pros.map((pro, i) => (
                                  <li key={i} className="text-xs text-[var(--muted-foreground)] flex gap-1.5">
                                    <span className="text-green-500 flex-shrink-0">+</span>{pro}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <p className="text-xs font-medium text-red-500 mb-1">Cons</p>
                              <ul className="space-y-0.5">
                                {info.cons.map((con, i) => (
                                  <li key={i} className="text-xs text-[var(--muted-foreground)] flex gap-1.5">
                                    <span className="text-red-400 flex-shrink-0">−</span>{con}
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

            {/* Hotel options */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
                <h3 className="text-sm font-semibold text-[var(--foreground)] flex items-center gap-2">
                  Hotel Options
                  <span className="text-[var(--muted-foreground)] font-normal">
                    ({filteredHotels.length}{activeFilter !== 'all' ? ` of ${allHotels.length}` : ''})
                  </span>
                </h3>
                {/* Price filter */}
                <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
                  <Filter className="w-3.5 h-3.5 text-[var(--muted-foreground)] flex-shrink-0" />
                  {PRICE_LEVEL_OPTIONS.map(level => (
                    <button
                      key={level}
                      onClick={() => setFilter(stay.id, level)}
                      className={`text-xs px-2.5 py-1 rounded-full whitespace-nowrap transition-colors flex-shrink-0 ${
                        activeFilter === level
                          ? 'bg-[var(--accent)] text-white font-semibold'
                          : 'bg-[var(--muted)] text-[var(--muted-foreground)] hover:bg-[var(--border)]'
                      }`}
                    >
                      {level === 'all' ? 'All' : level === 'budget' ? '¥ Budget' : level === 'mid' ? '¥¥ Mid' : level === 'upscale' ? '¥¥¥ Upscale' : '¥¥¥¥ Luxury'}
                    </button>
                  ))}
                </div>
              </div>

              {filteredHotels.length === 0 ? (
                <div className="text-center py-8 border border-dashed border-[var(--border)] rounded-2xl">
                  <p className="text-sm text-[var(--muted-foreground)]">No hotels match this filter</p>
                  <button
                    onClick={() => setFilter(stay.id, 'all')}
                    className="text-xs text-[var(--accent)] hover:underline mt-1"
                  >
                    Show all
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredHotels.map((hotel) => (
                    <HotelCard
                      key={hotel.id}
                      hotel={hotel}
                      onDelete={hotel.custom ? handleDelete : undefined}
                    />
                  ))}
                  {/* Add card */}
                  <button
                    onClick={() => setAddingForStay(stay.id)}
                    className="border-2 border-dashed border-[var(--border)] rounded-2xl p-6 flex flex-col items-center justify-center gap-2 hover:border-[var(--accent)] hover:bg-[var(--accent)]/5 transition-colors group min-h-[180px]"
                  >
                    <div className="w-9 h-9 rounded-full bg-[var(--muted)] flex items-center justify-center group-hover:bg-[var(--accent)]/10 transition-colors">
                      <Plus className="w-4 h-4 text-[var(--muted-foreground)] group-hover:text-[var(--accent)]" />
                    </div>
                    <p className="text-sm font-medium text-[var(--muted-foreground)] group-hover:text-[var(--accent)] transition-colors">
                      Add a hotel
                    </p>
                    <p className="text-xs text-[var(--muted-foreground)] text-center">
                      Found one you like? Add it here
                    </p>
                  </button>
                </div>
              )}
            </div>

            <Separator />
          </section>
        )
      })}

      {/* Add Hotel Modal */}
      {addingForStay && (() => {
        const stay = cityStays.find(s => s.id === addingForStay)!
        const nights = getDaysBetween(stay.start_date, stay.end_date)
        return (
          <AddHotelForm
            cityStayId={addingForStay}
            cityName={stay.city}
            nightCount={nights}
            onAdd={handleAdd}
            onClose={() => setAddingForStay(null)}
          />
        )
      })()}
    </div>
  )
}
