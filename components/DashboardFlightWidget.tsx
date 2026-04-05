'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Plane, ArrowRight, ChevronRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

const STORAGE_KEY = 'trip-bento-flights'

type FlightLeg = {
  reservation_code: string
  airline: string
  flight_number: string
  departure_airport: string
  departure_city: string
  departure_time: string
  arrival_airport: string
  arrival_city: string
  arrival_time: string
  date: string
  duration: string
  notes: string
}

type FlightData = {
  outbound: FlightLeg
  return: FlightLeg
}

function MiniLeg({
  leg,
  label,
  isOutbound,
}: {
  leg: FlightLeg
  label: string
  isOutbound: boolean
}) {
  const hasAirports = leg.departure_airport || leg.arrival_airport
  const hasDetails = leg.airline || leg.reservation_code || hasAirports

  if (!hasDetails) {
    return (
      <div className="flex-1 rounded-xl border border-dashed border-[var(--border)] p-3 text-center">
        <Plane className={`w-4 h-4 mx-auto mb-1 text-[var(--muted-foreground)] ${!isOutbound ? 'rotate-180' : ''}`} />
        <p className="text-xs text-[var(--muted-foreground)]">{label}</p>
        <p className="text-[11px] text-[var(--muted-foreground)] mt-0.5">{leg.date || '—'}</p>
        <Link href="/notes" className="text-[11px] text-[var(--accent)] hover:underline mt-1 block">Add details →</Link>
      </div>
    )
  }

  return (
    <div className={`flex-1 rounded-xl border p-3 ${isOutbound ? 'border-[var(--accent)]/20 bg-[var(--accent)]/5' : 'border-[var(--coral)]/20 bg-[var(--coral)]/5'}`}>
      <div className="flex items-center gap-1.5 mb-2">
        <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${isOutbound ? 'bg-[var(--accent)]' : 'bg-[var(--coral)]'}`}>
          <Plane className={`w-2.5 h-2.5 text-white ${!isOutbound ? 'rotate-180' : ''}`} />
        </div>
        <span className="text-[11px] font-semibold text-[var(--muted-foreground)] uppercase tracking-wider">{label}</span>
      </div>

      {/* Airport route */}
      {hasAirports ? (
        <div className="flex items-center gap-1 mb-1.5">
          <span className="text-base font-black text-[var(--foreground)]">{leg.departure_airport || '?'}</span>
          <ChevronRight className="w-3 h-3 text-[var(--muted-foreground)] flex-shrink-0" />
          <span className="text-base font-black text-[var(--foreground)]">{leg.arrival_airport || '?'}</span>
        </div>
      ) : (
        <p className="text-sm font-semibold text-[var(--foreground)] mb-1.5">
          {leg.departure_city} → {leg.arrival_city}
        </p>
      )}

      <p className="text-[11px] text-[var(--muted-foreground)]">{leg.date}</p>
      {leg.departure_time && leg.arrival_time && (
        <p className="text-[11px] text-[var(--foreground)] font-medium mt-0.5">
          {leg.departure_time} → {leg.arrival_time}
        </p>
      )}
      {leg.airline && (
        <p className="text-[11px] text-[var(--muted-foreground)] mt-0.5">
          {leg.airline}{leg.flight_number ? ` · ${leg.flight_number}` : ''}
        </p>
      )}
      {leg.reservation_code && (
        <p className="text-[11px] font-mono font-bold text-[var(--accent)] mt-1 bg-white/60 rounded px-1.5 py-0.5 inline-block">
          {leg.reservation_code}
        </p>
      )}
    </div>
  )
}

export function DashboardFlightWidget() {
  const [flights, setFlights] = useState<FlightData | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) setFlights(JSON.parse(saved))
    } catch {}
  }, [])

  if (!mounted) return null

  const outboundDate = flights?.outbound?.date || 'June 11, 2026'
  const returnDate = flights?.return?.date || 'June 24, 2026'

  const defaultOutbound: FlightLeg = {
    reservation_code: '', airline: '', flight_number: '',
    departure_airport: '', departure_city: 'Home',
    departure_time: '', arrival_airport: '', arrival_city: 'Tokyo',
    arrival_time: '', date: outboundDate, duration: '', notes: '',
  }
  const defaultReturn: FlightLeg = {
    reservation_code: '', airline: '', flight_number: '',
    departure_airport: '', departure_city: 'Tokyo',
    departure_time: '', arrival_airport: '', arrival_city: 'Home',
    arrival_time: '', date: returnDate, duration: '', notes: '',
  }

  const outbound = flights?.outbound ?? defaultOutbound
  const ret = flights?.return ?? defaultReturn

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-bold text-[var(--foreground)] flex items-center gap-2">
          <Plane className="w-4 h-4 text-[var(--accent)]" />
          Flights
        </h2>
        <Link href="/notes" className="text-xs text-[var(--accent)] hover:underline font-medium flex items-center gap-1">
          Edit <ArrowRight className="w-3 h-3" />
        </Link>
      </div>
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-2.5">
            <MiniLeg leg={outbound} label="Outbound" isOutbound={true} />
            <MiniLeg leg={ret} label="Return" isOutbound={false} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
