'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2, Circle } from 'lucide-react'

const checklistItems = [
  { id: 'jrpass', label: 'Purchase JR Pass (14-day) × 5', category: 'JR Pass' },
  { id: 'activate', label: 'Activate JR Pass at airport JR office on arrival', category: 'JR Pass' },
  { id: 'reserve-all', label: 'Reserve all Shinkansen seats at JR ticket office', category: 'JR Pass' },
  { id: 'suica', label: 'Pick up Suica/PASMO IC cards at airport', category: 'IC Cards' },
  { id: 'load-suica', label: 'Load initial ¥2,000–3,000 on each Suica', category: 'IC Cards' },
  { id: 'icoca', label: '(Osaka/Kyoto) ICOCA card also works everywhere', category: 'IC Cards' },
  { id: 'esim', label: 'Activate eSIM before departure or get Pocket WiFi', category: 'Connectivity' },
  { id: 'navitime', label: 'Download Navitime Japan app (offline capable)', category: 'Apps' },
  { id: 'google-maps', label: 'Download Google Maps offline for all cities', category: 'Apps' },
  { id: 'google-translate', label: 'Download Google Translate + Japanese language pack', category: 'Apps' },
  { id: 'pokepark-app', label: 'Download PokePark KANTO official app', category: 'Apps' },
  { id: 'nex', label: 'Check Narita Express (NEX) schedule from Narita', category: 'Airport' },
  { id: 'airport-bus', label: 'Book airport Limousine Bus if preferred with luggage', category: 'Airport' },
  { id: 'hiroshima-ferry', label: 'Note: Miyajima Ferry is JR Pass covered', category: 'Day Trip' },
  { id: 'usj-shuttle', label: 'Check USJ shuttle bus from Namba hotel', category: 'Day Trip' },
]

const categories = [...new Set(checklistItems.map(i => i.category))]

export function TransportChecklist() {
  const [checked, setChecked] = useState<Set<string>>(new Set())

  const toggle = (id: string) => {
    setChecked(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const completedCount = checked.size
  const totalCount = checklistItems.length
  const progress = Math.round((completedCount / totalCount) * 100)

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-medium text-[var(--foreground)]">
            {completedCount} / {totalCount} completed
          </p>
          <p className="text-sm font-bold text-[var(--accent)]">{progress}%</p>
        </div>

        {/* Progress bar */}
        <div className="h-2 w-full bg-[var(--muted)] rounded-full mb-5">
          <div
            className="h-2 rounded-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {categories.map(category => {
          const items = checklistItems.filter(i => i.category === category)
          return (
            <div key={category} className="mb-4">
              <p className="text-xs font-semibold text-[var(--muted-foreground)] uppercase tracking-wider mb-2">{category}</p>
              <div className="space-y-2">
                {items.map(item => (
                  <button
                    key={item.id}
                    onClick={() => toggle(item.id)}
                    className="flex items-center gap-3 w-full text-left group"
                  >
                    {checked.has(item.id) ? (
                      <CheckCircle2 className="w-4 h-4 text-[var(--success)] flex-shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-[var(--border)] group-hover:text-[var(--muted-foreground)] flex-shrink-0 transition-colors" />
                    )}
                    <span className={`text-sm transition-colors ${checked.has(item.id) ? 'line-through text-[var(--muted-foreground)]' : 'text-[var(--foreground)]'}`}>
                      {item.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
