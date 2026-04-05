import { ArrowRight, Train, Bus, Plane, Clock, Ticket, CheckCircle2 } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { TransportLeg } from '@/types'
import { formatShortDate, formatDayOfWeek } from '@/lib/utils'

function getModeIcon(mode: string) {
  switch (mode) {
    case 'flight': return <Plane className="w-5 h-5" />
    case 'bus': return <Bus className="w-5 h-5" />
    default: return <Train className="w-5 h-5" />
  }
}

function getModeLabel(mode: string) {
  switch (mode) {
    case 'shinkansen': return 'Shinkansen'
    case 'train': return 'Train'
    case 'bus': return 'Bus'
    case 'flight': return 'Flight'
    case 'subway': return 'Subway'
    case 'taxi': return 'Taxi'
    default: return mode
  }
}

type Props = { leg: TransportLeg }

export function TransportCard({ leg }: Props) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[var(--accent)] flex items-center justify-center flex-shrink-0 text-white">
            {getModeIcon(leg.mode)}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[var(--foreground)]">{leg.from_city}</span>
                <ArrowRight className="w-4 h-4 text-[var(--muted-foreground)]" />
                <span className="font-bold text-[var(--foreground)]">{leg.to_city}</span>
              </div>
              <Badge variant="secondary" className="text-xs">
                {getModeLabel(leg.mode)}
              </Badge>
            </div>

            <div className="flex items-center gap-1 mt-1 text-xs text-[var(--muted-foreground)]">
              <span>{formatDayOfWeek(leg.date)}, {formatShortDate(leg.date)}</span>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div>
                <p className="text-xs text-[var(--muted-foreground)]">From</p>
                <p className="text-xs font-medium text-[var(--foreground)] mt-0.5">{leg.station_from}</p>
              </div>
              <div>
                <p className="text-xs text-[var(--muted-foreground)]">To</p>
                <p className="text-xs font-medium text-[var(--foreground)] mt-0.5">{leg.station_to}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-3">
              <div className="flex items-center gap-1 text-xs text-[var(--muted-foreground)]">
                <Clock className="w-3 h-3" />
                <span>{leg.duration}</span>
              </div>
              {leg.pass_coverage && (
                <Badge variant="success" className="text-xs">
                  <Ticket className="w-3 h-3 mr-1" />
                  JR Pass
                </Badge>
              )}
              {leg.reserved_seat && (
                <Badge variant="blue" className="text-xs">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  Seat Reserved
                </Badge>
              )}
              {!leg.reserved_seat && (
                <Badge variant="warning" className="text-xs">
                  Reserve Seat
                </Badge>
              )}
            </div>

            {leg.notes && (
              <p className="text-xs text-[var(--muted-foreground)] mt-2 leading-relaxed">{leg.notes}</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
