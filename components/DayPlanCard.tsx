import { Sunrise, Sun, Sunset, Moon, StickyNote, Train, Lightbulb } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { DayPlan } from '@/types'
import { formatShortDate, formatDayOfWeek } from '@/lib/utils'

function getCityColor(city: string) {
  switch (city.toLowerCase()) {
    case 'tokyo': return 'bg-blue-600'
    case 'osaka': return 'bg-orange-500'
    case 'kyoto': return 'bg-purple-600'
    case 'hiroshima': return 'bg-green-600'
    default: return 'bg-gray-500'
  }
}

function getCityBadgeVariant(city: string): 'blue' | 'orange' | 'purple' | 'green' | 'gray' {
  switch (city.toLowerCase()) {
    case 'tokyo': return 'blue'
    case 'osaka': return 'orange'
    case 'kyoto': return 'purple'
    case 'hiroshima': return 'green'
    default: return 'gray'
  }
}

type Props = { plan: DayPlan }

export function DayPlanCard({ plan }: Props) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200 overflow-hidden">
      {/* Color strip by city */}
      <div className={`h-1.5 ${getCityColor(plan.city)}`} />
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[var(--muted-foreground)] uppercase tracking-widest">Day {plan.day_number}</span>
              <Badge variant={getCityBadgeVariant(plan.city)}>{plan.city}</Badge>
            </div>
            <h3 className="font-bold text-base text-[var(--foreground)] mt-1 leading-tight">{plan.title}</h3>
            <p className="text-sm text-[var(--muted-foreground)] mt-0.5">
              {formatDayOfWeek(plan.date)}, {formatShortDate(plan.date)}
            </p>
          </div>
          <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-[var(--muted)] flex items-center justify-center">
            <span className="text-xl font-black text-[var(--foreground)]">{plan.day_number}</span>
          </div>
        </div>

        <div className="space-y-3">
          {plan.morning && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-yellow-100 flex items-center justify-center mt-0.5">
                <Sunrise className="w-3.5 h-3.5 text-yellow-600" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Morning</p>
                <p className="text-sm text-[var(--foreground)] leading-relaxed mt-0.5">{plan.morning}</p>
              </div>
            </div>
          )}
          {plan.afternoon && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-100 flex items-center justify-center mt-0.5">
                <Sun className="w-3.5 h-3.5 text-orange-500" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Afternoon</p>
                <p className="text-sm text-[var(--foreground)] leading-relaxed mt-0.5">{plan.afternoon}</p>
              </div>
            </div>
          )}
          {plan.evening && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center mt-0.5">
                <Sunset className="w-3.5 h-3.5 text-indigo-500" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Evening</p>
                <p className="text-sm text-[var(--foreground)] leading-relaxed mt-0.5">{plan.evening}</p>
              </div>
            </div>
          )}
          {plan.late_night && (
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center mt-0.5">
                <Moon className="w-3.5 h-3.5 text-slate-500" />
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wide">Late Night</p>
                <p className="text-sm text-[var(--foreground)] leading-relaxed mt-0.5">{plan.late_night}</p>
              </div>
            </div>
          )}
        </div>

        {(plan.notes || plan.transport_notes || plan.backup_plan) && (
          <div className="mt-4 pt-4 border-t border-[var(--border)] space-y-2">
            {plan.notes && (
              <div className="flex gap-2">
                <StickyNote className="w-3.5 h-3.5 text-[var(--muted-foreground)] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">{plan.notes}</p>
              </div>
            )}
            {plan.transport_notes && (
              <div className="flex gap-2">
                <Train className="w-3.5 h-3.5 text-[var(--muted-foreground)] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">{plan.transport_notes}</p>
              </div>
            )}
            {plan.backup_plan && (
              <div className="flex gap-2">
                <Lightbulb className="w-3.5 h-3.5 text-[var(--warning)] flex-shrink-0 mt-0.5" />
                <p className="text-xs text-[var(--muted-foreground)] leading-relaxed"><span className="font-medium text-[var(--foreground)]">Backup: </span>{plan.backup_plan}</p>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
