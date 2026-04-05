'use client'

import { useState } from 'react'
import { X, Plus } from 'lucide-react'
import type { Hotel } from '@/types'

type Props = {
  cityStayId: string
  cityName: string
  nightCount: number
  onAdd: (hotel: Hotel) => void
  onClose: () => void
}

const PRICE_LEVELS = [
  { value: 'budget', label: '¥ Budget (under $100/night)' },
  { value: 'mid', label: '¥¥ Mid-range ($100–$180/night)' },
  { value: 'upscale', label: '¥¥¥ Upscale ($180–$300/night)' },
  { value: 'luxury', label: '¥¥¥¥ Luxury ($300+/night)' },
]

export function AddHotelForm({ cityStayId, cityName, nightCount, onAdd, onClose }: Props) {
  const [form, setForm] = useState({
    name: '',
    neighborhood: '',
    price_per_night: '',
    booking_url: '',
    station_distance_minutes: '',
    star_rating: '',
    price_level: 'mid',
    vibe: '',
    amenities: '',
    best_for: '',
    notes: '',
    pros: '',
    cons: '',
  })
  const [error, setError] = useState('')

  const set = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setError('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim()) { setError('Hotel name is required'); return }
    if (!form.neighborhood.trim()) { setError('Neighborhood is required'); return }
    if (!form.price_per_night || isNaN(Number(form.price_per_night))) {
      setError('Enter a valid price per night'); return
    }

    const pricePerNight = Number(form.price_per_night)
    const hotel: Hotel = {
      id: `custom-${Date.now()}`,
      city_stay_id: cityStayId,
      name: form.name.trim(),
      neighborhood: form.neighborhood.trim(),
      price_per_night: pricePerNight,
      total_price: pricePerNight * nightCount,
      booking_url: form.booking_url.trim(),
      booking_status: 'researching',
      confirmation_number: '',
      notes: form.notes.trim(),
      station_distance_minutes: Number(form.station_distance_minutes) || 0,
      star_rating: form.star_rating ? Number(form.star_rating) : undefined,
      price_level: form.price_level as Hotel['price_level'],
      vibe: form.vibe.trim() || undefined,
      amenities: form.amenities ? form.amenities.split(',').map(a => a.trim()).filter(Boolean) : undefined,
      best_for: form.best_for.trim() || undefined,
      pros: form.pros ? form.pros.split(',').map(p => p.trim()).filter(Boolean) : undefined,
      cons: form.cons ? form.cons.split(',').map(c => c.trim()).filter(Boolean) : undefined,
      custom: true,
    }
    onAdd(hotel)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[var(--border)] sticky top-0 bg-white rounded-t-2xl z-10">
          <div>
            <h2 className="font-bold text-base text-[var(--foreground)]">Add Hotel Option</h2>
            <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{cityName} · {nightCount} nights</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-[var(--muted)] transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Required fields */}
          <div className="space-y-3">
            <p className="text-xs font-bold text-[var(--muted-foreground)] uppercase tracking-wider">Required</p>
            <div>
              <label className="text-xs font-medium text-[var(--foreground)] block mb-1">Hotel Name *</label>
              <input
                type="text"
                value={form.name}
                onChange={e => set('name', e.target.value)}
                placeholder="e.g. Hotel Sunroute Plaza Shinjuku"
                className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] bg-[var(--background)]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-[var(--foreground)] block mb-1">Neighborhood *</label>
                <input
                  type="text"
                  value={form.neighborhood}
                  onChange={e => set('neighborhood', e.target.value)}
                  placeholder="e.g. Shinjuku"
                  className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] bg-[var(--background)]"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--foreground)] block mb-1">Price / Night ($) *</label>
                <input
                  type="number"
                  value={form.price_per_night}
                  onChange={e => set('price_per_night', e.target.value)}
                  placeholder="e.g. 120"
                  className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] bg-[var(--background)]"
                />
                {form.price_per_night && !isNaN(Number(form.price_per_night)) && (
                  <p className="text-[11px] text-[var(--muted-foreground)] mt-1">
                    Total: ${Number(form.price_per_night) * nightCount} for {nightCount} nights
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Optional fields */}
          <div className="space-y-3">
            <p className="text-xs font-bold text-[var(--muted-foreground)] uppercase tracking-wider">Details (optional)</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-[var(--foreground)] block mb-1">Star Rating</label>
                <select
                  value={form.star_rating}
                  onChange={e => set('star_rating', e.target.value)}
                  className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] bg-[var(--background)]"
                >
                  <option value="">—</option>
                  <option value="1">1 ★</option>
                  <option value="2">2 ★★</option>
                  <option value="3">3 ★★★</option>
                  <option value="4">4 ★★★★</option>
                  <option value="5">5 ★★★★★</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-[var(--foreground)] block mb-1">Station Distance (min)</label>
                <input
                  type="number"
                  value={form.station_distance_minutes}
                  onChange={e => set('station_distance_minutes', e.target.value)}
                  placeholder="e.g. 5"
                  className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] bg-[var(--background)]"
                />
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--foreground)] block mb-1">Price Level</label>
              <select
                value={form.price_level}
                onChange={e => set('price_level', e.target.value)}
                className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] bg-[var(--background)]"
              >
                {PRICE_LEVELS.map(pl => (
                  <option key={pl.value} value={pl.value}>{pl.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--foreground)] block mb-1">Booking URL</label>
              <input
                type="url"
                value={form.booking_url}
                onChange={e => set('booking_url', e.target.value)}
                placeholder="https://..."
                className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] bg-[var(--background)]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--foreground)] block mb-1">Vibe / One-liner</label>
              <input
                type="text"
                value={form.vibe}
                onChange={e => set('vibe', e.target.value)}
                placeholder="e.g. Cozy ryokan with garden views"
                className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] bg-[var(--background)]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--foreground)] block mb-1">Notes</label>
              <textarea
                value={form.notes}
                onChange={e => set('notes', e.target.value)}
                rows={3}
                placeholder="Anything useful — nearby landmarks, check-in notes, why you like it..."
                className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] bg-[var(--background)] resize-none"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--foreground)] block mb-1">Best For</label>
              <input
                type="text"
                value={form.best_for}
                onChange={e => set('best_for', e.target.value)}
                placeholder="e.g. Families, budget travelers, nightlife"
                className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] bg-[var(--background)]"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-[var(--foreground)] block mb-1">Amenities <span className="font-normal text-[var(--muted-foreground)]">(comma-separated)</span></label>
              <input
                type="text"
                value={form.amenities}
                onChange={e => set('amenities', e.target.value)}
                placeholder="e.g. Hot spring bath, Free breakfast, Rooftop bar"
                className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] bg-[var(--background)]"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-green-700 block mb-1">Pros <span className="font-normal text-[var(--muted-foreground)]">(comma-separated)</span></label>
                <textarea
                  value={form.pros}
                  onChange={e => set('pros', e.target.value)}
                  rows={2}
                  placeholder="e.g. Great views, Quiet area"
                  className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-green-400 bg-[var(--background)] resize-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-red-500 block mb-1">Cons <span className="font-normal text-[var(--muted-foreground)]">(comma-separated)</span></label>
                <textarea
                  value={form.cons}
                  onChange={e => set('cons', e.target.value)}
                  rows={2}
                  placeholder="e.g. Small rooms, Noisy street"
                  className="w-full text-sm border border-[var(--border)] rounded-xl px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-red-300 bg-[var(--background)] resize-none"
                />
              </div>
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-500 bg-red-50 rounded-xl px-3 py-2">{error}</p>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-[var(--border)] text-sm font-medium text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-xl bg-[var(--accent)] text-white text-sm font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              Add Hotel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
