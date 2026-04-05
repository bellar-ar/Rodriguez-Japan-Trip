import { ExternalLink, MapPin, Train, Star, Trash2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { StatusBadge } from '@/components/StatusBadge'
import { cn } from '@/lib/utils'
import type { Hotel } from '@/types'

const PRICE_LEVEL_LABELS: Record<string, string> = {
  budget: '¥ Budget',
  mid: '¥¥ Mid-range',
  upscale: '¥¥¥ Upscale',
  luxury: '¥¥¥¥ Luxury',
}
const PRICE_LEVEL_COLORS: Record<string, string> = {
  budget: 'text-green-700 bg-green-50',
  mid: 'text-blue-700 bg-blue-50',
  upscale: 'text-orange-700 bg-orange-50',
  luxury: 'text-purple-700 bg-purple-50',
}

type Props = {
  hotel: Hotel
  onDelete?: (id: string) => void
}

export function HotelCard({ hotel, onDelete }: Props) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200 flex flex-col h-full">
      <CardContent className="p-4 flex flex-col h-full">

        {/* Header row */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm text-[var(--foreground)] leading-tight">{hotel.name}</p>
            {hotel.custom && (
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--coral)] bg-orange-50 px-1.5 py-0.5 rounded mt-0.5 inline-block">
                Custom
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <StatusBadge status={hotel.booking_status} />
            {onDelete && hotel.custom && (
              <button
                onClick={() => onDelete(hotel.id)}
                className="p-1 rounded hover:bg-red-50 text-[var(--muted-foreground)] hover:text-red-500 transition-colors"
                title="Remove hotel"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Neighborhood + vibe */}
        <div className="flex items-center gap-1 mb-1 text-xs text-[var(--muted-foreground)]">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span>{hotel.neighborhood}</span>
        </div>
        {hotel.vibe && (
          <p className="text-xs text-[var(--muted-foreground)] italic mb-2 leading-relaxed">"{hotel.vibe}"</p>
        )}

        {/* Star rating + price level */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          {hotel.star_rating && (
            <div className="flex items-center gap-0.5">
              {Array.from({ length: hotel.star_rating }).map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
              ))}
              {Array.from({ length: 5 - hotel.star_rating }).map((_, i) => (
                <Star key={i} className="w-3 h-3 text-[var(--border)]" />
              ))}
            </div>
          )}
          {hotel.price_level && (
            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full', PRICE_LEVEL_COLORS[hotel.price_level])}>
              {PRICE_LEVEL_LABELS[hotel.price_level]}
            </span>
          )}
        </div>

        {/* Pricing row */}
        <div className="grid grid-cols-3 gap-2 mb-3">
          <div className="bg-[var(--muted)] rounded-xl p-2 text-center">
            <p className="text-[10px] text-[var(--muted-foreground)]">Per Night</p>
            <p className="text-sm font-bold text-[var(--foreground)]">${hotel.price_per_night}</p>
          </div>
          <div className="bg-[var(--muted)] rounded-xl p-2 text-center">
            <p className="text-[10px] text-[var(--muted-foreground)]">Total</p>
            <p className="text-sm font-bold text-[var(--foreground)]">${hotel.total_price}</p>
          </div>
          <div className="bg-[var(--muted)] rounded-xl p-2 text-center">
            <div className="flex items-center justify-center gap-0.5">
              <Train className="w-3 h-3 text-[var(--muted-foreground)]" />
            </div>
            <p className="text-sm font-bold text-[var(--foreground)]">{hotel.station_distance_minutes}min</p>
          </div>
        </div>

        {/* Amenities */}
        {hotel.amenities && hotel.amenities.length > 0 && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {hotel.amenities.map((a) => (
                <span key={a} className="text-[10px] bg-[var(--muted)] text-[var(--muted-foreground)] px-2 py-0.5 rounded-full">
                  {a}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Best for */}
        {hotel.best_for && (
          <p className="text-xs text-[var(--accent)] font-medium mb-2">
            Best for: {hotel.best_for}
          </p>
        )}

        {/* Notes */}
        {hotel.notes && (
          <p className="text-xs text-[var(--muted-foreground)] leading-relaxed mb-3">{hotel.notes}</p>
        )}

        {/* Pros / Cons */}
        {(hotel.pros?.length || hotel.cons?.length) && (
          <div className="grid grid-cols-2 gap-2 mb-3">
            {hotel.pros && hotel.pros.length > 0 && (
              <div>
                <p className="text-[10px] font-bold text-green-600 mb-1 uppercase tracking-wide">Pros</p>
                <ul className="space-y-0.5">
                  {hotel.pros.map((p, i) => (
                    <li key={i} className="text-[11px] text-[var(--muted-foreground)] flex gap-1">
                      <span className="text-green-500 flex-shrink-0">+</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {hotel.cons && hotel.cons.length > 0 && (
              <div>
                <p className="text-[10px] font-bold text-red-500 mb-1 uppercase tracking-wide">Cons</p>
                <ul className="space-y-0.5">
                  {hotel.cons.map((c, i) => (
                    <li key={i} className="text-[11px] text-[var(--muted-foreground)] flex gap-1">
                      <span className="text-red-400 flex-shrink-0">−</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Confirmation number */}
        {hotel.confirmation_number && (
          <p className="text-xs font-mono bg-green-50 text-green-700 px-2 py-1 rounded-lg mb-3 inline-block">
            Conf: {hotel.confirmation_number}
          </p>
        )}

        {/* Booking button — pushed to bottom */}
        <div className="mt-auto pt-3 border-t border-[var(--border)]">
          {hotel.booking_url ? (
            <a
              href={hotel.booking_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-lg border border-[var(--border)] text-xs font-medium text-[var(--foreground)] hover:bg-[var(--muted)] hover:border-[var(--accent)] transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View &amp; Book
            </a>
          ) : (
            <p className="text-xs text-center text-[var(--muted-foreground)]">No booking link yet</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
