import { PageHeader } from '@/components/PageHeader'
import { DayPlanCard } from '@/components/DayPlanCard'
import { DAY_PLANS, TRIP } from '@/data/seed'
import { formatShortDate } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'

function getCityVariant(city: string): 'blue' | 'orange' | 'purple' | 'green' | 'gray' {
  switch (city.toLowerCase()) {
    case 'tokyo': return 'blue'
    case 'osaka': return 'orange'
    case 'kyoto': return 'purple'
    case 'hiroshima': return 'green'
    default: return 'gray'
  }
}

// Group days by city
const cityGroups = [
  { city: 'Tokyo', days: [1, 2, 3, 4, 5], label: 'Tokyo — First Leg', dates: 'Jun 11–15' },
  { city: 'Osaka', days: [6, 7, 8], label: 'Osaka', dates: 'Jun 16–18' },
  { city: 'Kyoto', days: [9, 10, 11], label: 'Kyoto', dates: 'Jun 19–21' },
  { city: 'Tokyo', days: [12, 13, 14], label: 'Tokyo — Return', dates: 'Jun 22–24' },
]

export default function ItineraryPage() {
  const tokyoDays1 = DAY_PLANS.filter(d => d.day_number <= 5)
  const osakaDays = DAY_PLANS.filter(d => d.day_number >= 6 && d.day_number <= 8)
  const kyotoDays = DAY_PLANS.filter(d => d.day_number >= 9 && d.day_number <= 11)
  const tokyoDays2 = DAY_PLANS.filter(d => d.day_number >= 12)

  const sections = [
    { label: 'Tokyo — First Leg', city: 'Tokyo', dates: 'Jun 11–15', days: tokyoDays1, variant: 'blue' as const },
    { label: 'Osaka', city: 'Osaka', dates: 'Jun 16–18', days: osakaDays, variant: 'orange' as const },
    { label: 'Kyoto', city: 'Kyoto', dates: 'Jun 19–21', days: kyotoDays, variant: 'purple' as const },
    { label: 'Tokyo — Return', city: 'Tokyo', dates: 'Jun 22–24', days: tokyoDays2, variant: 'blue' as const },
  ]

  return (
    <div>
      <PageHeader
        title="Itinerary"
        subtitle={`${DAY_PLANS.length}-day plan · ${formatShortDate(TRIP.start_date)} – ${formatShortDate(TRIP.end_date)}`}
      />

      {/* Legend */}
      <div className="flex flex-wrap gap-2 mb-8">
        <Badge variant="blue">Tokyo</Badge>
        <Badge variant="orange">Osaka</Badge>
        <Badge variant="purple">Kyoto</Badge>
        <Badge variant="green">Hiroshima</Badge>
      </div>

      <div className="space-y-12">
        {sections.map((section) => (
          <div key={section.label}>
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-2">
                <Badge variant={section.variant} className="text-sm px-3 py-1">{section.city}</Badge>
                <h2 className="text-lg font-bold text-[var(--foreground)]">{section.label}</h2>
              </div>
              <span className="text-sm text-[var(--muted-foreground)]">{section.dates}</span>
            </div>

            <div className="space-y-4">
              {section.days.map((plan) => (
                <DayPlanCard key={plan.id} plan={plan} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
