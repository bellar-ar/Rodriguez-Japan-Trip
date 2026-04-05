import { PageHeader } from '@/components/PageHeader'
import { TransportCard } from '@/components/TransportCard'
import { TransportChecklist } from './TransportChecklist'
import { TRANSPORT_LEGS } from '@/data/seed'
import { Card, CardContent } from '@/components/ui/card'
import { Info, Ticket, Train } from 'lucide-react'

export default function TransportPage() {
  const coveredLegs = TRANSPORT_LEGS.filter(l => l.pass_coverage).length
  const reservedLegs = TRANSPORT_LEGS.filter(l => l.reserved_seat).length

  return (
    <div className="space-y-8">
      <PageHeader
        title="Transport"
        subtitle="Shinkansen legs, JR Pass planning, and travel prep"
      />

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-[var(--muted)] rounded-2xl p-4 text-center">
          <p className="text-2xl font-black text-[var(--foreground)]">{TRANSPORT_LEGS.length}</p>
          <p className="text-xs text-[var(--muted-foreground)] font-medium">Total Legs</p>
        </div>
        <div className="bg-green-50 rounded-2xl p-4 text-center">
          <p className="text-2xl font-black text-green-700">{coveredLegs}</p>
          <p className="text-xs text-green-600 font-medium">JR Pass Covered</p>
        </div>
        <div className="bg-yellow-50 rounded-2xl p-4 text-center">
          <p className="text-2xl font-black text-yellow-700">{TRANSPORT_LEGS.length - reservedLegs}</p>
          <p className="text-xs text-yellow-600 font-medium">Seats To Reserve</p>
        </div>
      </div>

      {/* Transport Timeline */}
      <section>
        <h2 className="text-base font-bold text-[var(--foreground)] mb-4 flex items-center gap-2">
          <Train className="w-4 h-4 text-[var(--accent)]" />
          Shinkansen Timeline
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 top-8 bottom-8 w-0.5 bg-[var(--border)] hidden sm:block" />

          <div className="space-y-4">
            {TRANSPORT_LEGS.map((leg, index) => (
              <div key={leg.id} className="sm:pl-12 relative">
                <div className="hidden sm:flex absolute left-3.5 top-4 w-3 h-3 rounded-full bg-[var(--accent)] ring-4 ring-[var(--background)] items-center justify-center" />
                <TransportCard leg={leg} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JR Pass Info */}
      <section>
        <h2 className="text-base font-bold text-[var(--foreground)] mb-4 flex items-center gap-2">
          <Ticket className="w-4 h-4 text-[var(--accent)]" />
          JR Pass Guide
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-5">
              <h3 className="font-semibold text-sm text-[var(--foreground)] mb-3">What is the JR Pass?</h3>
              <ul className="space-y-2 text-xs text-[var(--muted-foreground)]">
                <li className="flex gap-2"><span className="text-[var(--success)] font-bold">✓</span> Unlimited travel on JR trains nationwide</li>
                <li className="flex gap-2"><span className="text-[var(--success)] font-bold">✓</span> Covers Hikari and Kodama Shinkansen</li>
                <li className="flex gap-2"><span className="text-[var(--success)] font-bold">✓</span> Free seat reservations at JR offices</li>
                <li className="flex gap-2"><span className="text-[var(--danger)] font-bold">✗</span> Does NOT cover Nozomi or Mizuho trains</li>
                <li className="flex gap-2"><span className="text-[var(--danger)] font-bold">✗</span> Does NOT cover most Tokyo subway lines</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5">
              <h3 className="font-semibold text-sm text-[var(--foreground)] mb-3">Pass Details</h3>
              <ul className="space-y-2 text-xs text-[var(--muted-foreground)]">
                <li>📋 <span className="font-medium text-[var(--foreground)]">Type:</span> 14-day Ordinary Pass</li>
                <li>💰 <span className="font-medium text-[var(--foreground)]">Cost:</span> ~¥50,000/person (5 passes needed)</li>
                <li>🛒 <span className="font-medium text-[var(--foreground)]">Buy:</span> Must purchase BEFORE Japan</li>
                <li>🔄 <span className="font-medium text-[var(--foreground)]">Exchange:</span> At JR office in airport</li>
                <li>📅 <span className="font-medium text-[var(--foreground)]">Activate:</span> Choose start date at exchange</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="mt-4 bg-blue-50 rounded-2xl p-4 flex gap-3">
          <Info className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-blue-800">
            <p className="font-semibold mb-1">Seat Reservation Tip</p>
            <p>After activating your JR Pass, go straight to any JR ticket office (Midori-no-madoguchi) and reserve all your Shinkansen seats for free. Do this on arrival day to secure your preferred seats and schedule.</p>
          </div>
        </div>
      </section>

      {/* Transport Prep Checklist */}
      <section>
        <h2 className="text-base font-bold text-[var(--foreground)] mb-4">
          Transport Prep Checklist
        </h2>
        <TransportChecklist />
      </section>
    </div>
  )
}
