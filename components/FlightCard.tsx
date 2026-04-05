'use client'

import { useState, useEffect } from 'react'
import { Plane, Edit2, Check, X, ChevronRight, Clock, MapPin, Hash, Copy, CheckCheck } from 'lucide-react'
import { cn } from '@/lib/utils'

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

const EMPTY_LEG: FlightLeg = {
  reservation_code: '',
  airline: '',
  flight_number: '',
  departure_airport: '',
  departure_city: '',
  departure_time: '',
  arrival_airport: '',
  arrival_city: '',
  arrival_time: '',
  date: '',
  duration: '',
  notes: '',
}

const DEFAULT_DATA: FlightData = {
  outbound: { ...EMPTY_LEG, date: 'June 11, 2026', departure_city: 'Home', arrival_city: 'Tokyo' },
  return: { ...EMPTY_LEG, date: 'June 24, 2026', departure_city: 'Tokyo', arrival_city: 'Home' },
}

const STORAGE_KEY = 'trip-bento-flights'

function useCopied() {
  const [copied, setCopied] = useState(false)
  const copy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }
  return { copied, copy }
}

function Field({
  label,
  value,
  editing,
  onChange,
  placeholder,
  wide,
}: {
  label: string
  value: string
  editing: boolean
  onChange: (v: string) => void
  placeholder?: string
  wide?: boolean
}) {
  if (!editing && !value) return null
  return (
    <div className={cn('flex flex-col gap-0.5', wide ? 'col-span-2' : '')}>
      <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">{label}</span>
      {editing ? (
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder ?? label}
          className="text-sm border border-[var(--border)] rounded-lg px-2.5 py-1.5 bg-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent transition-all"
        />
      ) : (
        <span className="text-sm font-medium text-[var(--foreground)]">{value}</span>
      )}
    </div>
  )
}

function LegCard({
  label,
  direction,
  leg,
  editing,
  onChange,
}: {
  label: string
  direction: 'outbound' | 'return'
  leg: FlightLeg
  editing: boolean
  onChange: (field: keyof FlightLeg, value: string) => void
}) {
  const { copied, copy } = useCopied()
  const isOutbound = direction === 'outbound'
  const hasData = leg.reservation_code || leg.airline || leg.flight_number

  return (
    <div className={cn(
      'rounded-2xl border p-4 transition-all',
      isOutbound
        ? 'border-[var(--accent)]/20 bg-[var(--accent)]/5'
        : 'border-[var(--coral)]/20 bg-[var(--coral)]/5'
    )}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={cn(
            'w-7 h-7 rounded-full flex items-center justify-center',
            isOutbound ? 'bg-[var(--accent)]' : 'bg-[var(--coral)]'
          )}>
            <Plane className={cn('w-3.5 h-3.5 text-white', !isOutbound && 'rotate-180')} />
          </div>
          <div>
            <p className="text-xs font-bold text-[var(--foreground)]">{label}</p>
            {leg.date && <p className="text-[11px] text-[var(--muted-foreground)]">{leg.date}</p>}
          </div>
        </div>

        {/* Reservation code pill + copy */}
        {leg.reservation_code && !editing && (
          <button
            onClick={() => copy(leg.reservation_code)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[var(--border)] text-xs font-mono font-bold text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
            title="Copy reservation code"
          >
            {copied ? <CheckCheck className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3 text-[var(--muted-foreground)]" />}
            {leg.reservation_code}
          </button>
        )}
      </div>

      {/* Route display (view mode) */}
      {!editing && hasData && (leg.departure_airport || leg.arrival_airport) && (
        <div className="flex items-center gap-2 mb-3 py-2.5 px-3 rounded-xl bg-white/60 border border-white">
          <div className="text-center flex-1">
            <p className="text-xl font-bold text-[var(--foreground)]">{leg.departure_airport || '—'}</p>
            <p className="text-[11px] text-[var(--muted-foreground)]">{leg.departure_city}</p>
            {leg.departure_time && (
              <p className="text-xs font-semibold text-[var(--accent)] mt-0.5">{leg.departure_time}</p>
            )}
          </div>
          <div className="flex flex-col items-center gap-0.5 flex-shrink-0">
            <ChevronRight className="w-4 h-4 text-[var(--muted-foreground)]" />
            {leg.duration && (
              <span className="text-[10px] text-[var(--muted-foreground)] whitespace-nowrap">{leg.duration}</span>
            )}
          </div>
          <div className="text-center flex-1">
            <p className="text-xl font-bold text-[var(--foreground)]">{leg.arrival_airport || '—'}</p>
            <p className="text-[11px] text-[var(--muted-foreground)]">{leg.arrival_city}</p>
            {leg.arrival_time && (
              <p className="text-xs font-semibold text-[var(--accent)] mt-0.5">{leg.arrival_time}</p>
            )}
          </div>
        </div>
      )}

      {/* Fields grid */}
      <div className={cn('grid gap-3', editing ? 'grid-cols-2' : 'grid-cols-2')}>
        {editing && (
          <>
            <Field label="Reservation Code" value={leg.reservation_code} editing={editing} onChange={v => onChange('reservation_code', v)} placeholder="e.g. ABC123" wide />
            <Field label="Airline" value={leg.airline} editing={editing} onChange={v => onChange('airline', v)} placeholder="e.g. ANA" />
            <Field label="Flight Number" value={leg.flight_number} editing={editing} onChange={v => onChange('flight_number', v)} placeholder="e.g. NH006" />
            <Field label="Date" value={leg.date} editing={editing} onChange={v => onChange('date', v)} placeholder="e.g. June 11, 2026" />
            <Field label="From (Airport Code)" value={leg.departure_airport} editing={editing} onChange={v => onChange('departure_airport', v)} placeholder="e.g. LAX" />
            <Field label="From (City)" value={leg.departure_city} editing={editing} onChange={v => onChange('departure_city', v)} placeholder="e.g. Los Angeles" />
            <Field label="Departure Time" value={leg.departure_time} editing={editing} onChange={v => onChange('departure_time', v)} placeholder="e.g. 11:30 AM" />
            <Field label="To (Airport Code)" value={leg.arrival_airport} editing={editing} onChange={v => onChange('arrival_airport', v)} placeholder="e.g. NRT" />
            <Field label="To (City)" value={leg.arrival_city} editing={editing} onChange={v => onChange('arrival_city', v)} placeholder="e.g. Tokyo" />
            <Field label="Arrival Time" value={leg.arrival_time} editing={editing} onChange={v => onChange('arrival_time', v)} placeholder="e.g. 3:45 PM +1" />
            <Field label="Duration" value={leg.duration} editing={editing} onChange={v => onChange('duration', v)} placeholder="e.g. 13h 15m" />
            <Field label="Notes" value={leg.notes} editing={editing} onChange={v => onChange('notes', v)} placeholder="Seat numbers, meal pref, etc." wide />
          </>
        )}

        {/* View mode details */}
        {!editing && (
          <>
            {leg.airline && (
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">Airline</span>
                <span className="text-sm font-medium">{leg.airline}{leg.flight_number ? ` · ${leg.flight_number}` : ''}</span>
              </div>
            )}
            {leg.reservation_code && (
              <div className="flex flex-col gap-0.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">Reservation Code</span>
                <span className="text-sm font-mono font-bold text-[var(--accent)]">{leg.reservation_code}</span>
              </div>
            )}
            {leg.notes && (
              <div className="col-span-2 flex flex-col gap-0.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">Notes</span>
                <span className="text-sm text-[var(--muted-foreground)]">{leg.notes}</span>
              </div>
            )}
          </>
        )}
      </div>

      {/* Empty state (view mode, no data) */}
      {!editing && !hasData && (
        <p className="text-sm text-[var(--muted-foreground)] text-center py-3">
          No flight details yet — click Edit to add your info
        </p>
      )}
    </div>
  )
}

export function FlightCard() {
  const [data, setData] = useState<FlightData>(DEFAULT_DATA)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState<FlightData>(DEFAULT_DATA)

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved) as FlightData
        setData(parsed)
        setDraft(parsed)
      }
    } catch {}
  }, [])

  const startEdit = () => {
    setDraft(JSON.parse(JSON.stringify(data)))
    setEditing(true)
  }

  const save = () => {
    setData(draft)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
    setEditing(false)
  }

  const cancel = () => {
    setDraft(JSON.parse(JSON.stringify(data)))
    setEditing(false)
  }

  const updateLeg = (leg: 'outbound' | 'return', field: keyof FlightLeg, value: string) => {
    setDraft(prev => ({ ...prev, [leg]: { ...prev[leg], [field]: value } }))
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-base text-[var(--foreground)]">Flight Information</h3>
        <div className="flex items-center gap-2">
          {editing ? (
            <>
              <button
                onClick={cancel}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-[var(--border)] hover:bg-[var(--muted)] transition-colors"
              >
                <X className="w-3.5 h-3.5" /> Cancel
              </button>
              <button
                onClick={save}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg bg-[var(--accent)] text-white hover:opacity-90 transition-opacity font-medium"
              >
                <Check className="w-3.5 h-3.5" /> Save
              </button>
            </>
          ) : (
            <button
              onClick={startEdit}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-[var(--border)] hover:bg-[var(--muted)] transition-colors"
            >
              <Edit2 className="w-3.5 h-3.5" /> Edit
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3">
        <LegCard
          label="Outbound Flight"
          direction="outbound"
          leg={editing ? draft.outbound : data.outbound}
          editing={editing}
          onChange={(field, value) => updateLeg('outbound', field, value)}
        />
        <LegCard
          label="Return Flight"
          direction="return"
          leg={editing ? draft.return : data.return}
          editing={editing}
          onChange={(field, value) => updateLeg('return', field, value)}
        />
      </div>

      {/* Airport tips */}
      {!editing && (
        <div className="mt-4 rounded-xl bg-[var(--muted)] p-3.5">
          <p className="text-xs font-bold text-[var(--muted-foreground)] uppercase tracking-wider mb-2">Airport Tips</p>
          <div className="space-y-1.5">
            {[
              'NRT (Narita): ~60–90 min to central Tokyo. Take Narita Express (NEX).',
              'HND (Haneda): ~30–45 min to central Tokyo. Better for late arrivals.',
              'Pick up Suica card at airport IC card machines on arrival.',
              'Activate JR Pass at the airport JR office before leaving.',
            ].map((tip, i) => (
              <p key={i} className="text-xs text-[var(--muted-foreground)] flex gap-2">
                <span className="text-[var(--accent)] flex-shrink-0">•</span>
                {tip}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
