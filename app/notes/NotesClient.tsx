'use client'

import { useState } from 'react'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2, Circle } from 'lucide-react'
import { FlightCard } from '@/components/FlightCard'
import type { Note, NoteSection } from '@/types'

const SECTION_LABELS: Record<NoteSection, string> = {
  flights: '✈️ Flights',
  packing: '🎒 Packing',
  airport: '🛬 Airport',
  shopping: '🛍️ Shopping',
  money: '💴 Money',
  etiquette: '🙏 Etiquette',
  emergency: '🚨 Emergency',
  souvenirs: '🎁 Souvenirs',
  misc: '💡 Misc',
  checklist: '✅ Checklist',
}

// Pre-trip checklist items parsed from the checklist note
const CHECKLIST_ITEMS = [
  { id: 'c1', text: 'Book international flights', group: 'Booking Tasks' },
  { id: 'c2', text: 'Book PokePark KANTO tickets (urgent)', group: 'Booking Tasks' },
  { id: 'c3', text: 'Book USJ Express Pass + Entry Tickets', group: 'Booking Tasks' },
  { id: 'c4', text: 'Book Tokyo Hotel 1st leg (Jun 11-16)', group: 'Booking Tasks' },
  { id: 'c5', text: 'Book Osaka Hotel (Jun 16-19)', group: 'Booking Tasks' },
  { id: 'c6', text: 'Book Kyoto Hotel (Jun 19-22)', group: 'Booking Tasks' },
  { id: 'c7', text: 'Book Tokyo Hotel 2nd leg (Jun 22-24)', group: 'Booking Tasks' },
  { id: 'c8', text: 'Purchase JR Pass (14-day, 5 passes)', group: 'Booking Tasks' },
  { id: 'c9', text: 'Reserve Shinkansen seats', group: 'Booking Tasks' },
  { id: 'c10', text: 'Book Capybara Cafe reservation', group: 'Booking Tasks' },
  { id: 'c11', text: 'Book teamLab Planets tickets', group: 'Booking Tasks' },
  { id: 'c12', text: 'Book Baseball game tickets', group: 'Booking Tasks' },
  { id: 'c13', text: 'Set up eSIM (Airalo/Ubigi) or order Pocket WiFi', group: 'Tech Setup' },
  { id: 'c14', text: 'Download Google Maps offline (Tokyo, Osaka, Kyoto, Hiroshima)', group: 'Tech Setup' },
  { id: 'c15', text: 'Download Navitime Japan app', group: 'Tech Setup' },
  { id: 'c16', text: 'Download Google Translate + Japanese language pack', group: 'Tech Setup' },
  { id: 'c17', text: 'Install Tabelog app', group: 'Tech Setup' },
  { id: 'c18', text: 'Download PokePark official app', group: 'Tech Setup' },
  { id: 'c19', text: 'Learn IC Card system (Suica/PASMO/ICOCA)', group: 'Tech Setup' },
  { id: 'c20', text: 'Verify passport validity (6+ months past Jun 24)', group: 'Documents' },
  { id: 'c21', text: 'Travel insurance purchased', group: 'Documents' },
  { id: 'c22', text: 'Photo copies of all passports saved offline', group: 'Documents' },
  { id: 'c23', text: 'Hotel confirmations saved offline', group: 'Documents' },
  { id: 'c24', text: 'Emergency contacts list created', group: 'Documents' },
  { id: 'c25', text: 'Notify all banks of Japan travel dates', group: 'Financial' },
  { id: 'c26', text: 'Research best cash withdrawal strategy (7-Eleven ATM)', group: 'Financial' },
  { id: 'c27', text: 'Exchange initial cash or plan for airport exchange', group: 'Financial' },
]

const checklistGroups = [...new Set(CHECKLIST_ITEMS.map(i => i.group))]

type Props = { notes: Note[] }

export function NotesClient({ notes }: Props) {
  const [activeTab, setActiveTab] = useState<NoteSection>('flights')
  const [checked, setChecked] = useState<Set<string>>(new Set())

  const toggle = (id: string) => {
    setChecked(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const sections = Object.keys(SECTION_LABELS) as NoteSection[]

  return (
    <div>
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as NoteSection)}>
        <div className="overflow-x-auto pb-2 mb-2">
          <TabsList className="flex w-max gap-1">
            {sections.map(section => (
              <TabsTrigger key={section} value={section} className="text-xs whitespace-nowrap">
                {SECTION_LABELS[section]}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        {sections.map(section => {
          const note = notes.find(n => n.section === section)

          if (section === 'checklist') {
            const completedCount = checked.size
            const totalCount = CHECKLIST_ITEMS.length
            const progress = Math.round((completedCount / totalCount) * 100)

            return (
              <TabsContent key={section} value={section}>
                <Card>
                  <CardContent className="p-5">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-bold text-base text-[var(--foreground)]">Pre-Trip Checklist</h3>
                      <span className="text-sm font-bold text-[var(--accent)]">{progress}% done</span>
                    </div>

                    {/* Progress */}
                    <div className="h-2 w-full bg-[var(--muted)] rounded-full mb-5">
                      <div
                        className="h-2 rounded-full bg-[var(--accent)] transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    <p className="text-xs text-[var(--muted-foreground)] mb-5">{completedCount} of {totalCount} completed</p>

                    {checklistGroups.map(group => {
                      const items = CHECKLIST_ITEMS.filter(i => i.group === group)
                      const groupDone = items.filter(i => checked.has(i.id)).length

                      return (
                        <div key={group} className="mb-6">
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-xs font-bold text-[var(--muted-foreground)] uppercase tracking-wider">{group}</p>
                            <span className="text-xs text-[var(--muted-foreground)]">{groupDone}/{items.length}</span>
                          </div>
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
                                  {item.text}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )
                    })}
                  </CardContent>
                </Card>
              </TabsContent>
            )
          }

          if (section === 'flights') {
            return (
              <TabsContent key={section} value={section}>
                <Card>
                  <CardContent className="p-5">
                    <FlightCard />
                  </CardContent>
                </Card>
              </TabsContent>
            )
          }

          return (
            <TabsContent key={section} value={section}>
              <Card>
                <CardContent className="p-5">
                  {note ? (
                    <div>
                      <h3 className="font-bold text-base text-[var(--foreground)] mb-4">{note.title}</h3>
                      <div className="prose prose-sm max-w-none">
                        {note.content.split('\n').map((line, i) => {
                          if (!line.trim()) return <div key={i} className="h-3" />
                          if (line.match(/^[A-Z][A-Z\s&]+:$/)) {
                            return (
                              <p key={i} className="text-xs font-bold text-[var(--muted-foreground)] uppercase tracking-wider mt-4 mb-1">
                                {line.replace(':', '')}
                              </p>
                            )
                          }
                          if (line.startsWith('- ') || line.startsWith('• ')) {
                            return (
                              <p key={i} className="text-sm text-[var(--foreground)] leading-relaxed flex gap-2 items-start">
                                <span className="text-[var(--accent)] flex-shrink-0">•</span>
                                <span>{line.replace(/^[-•]\s+/, '')}</span>
                              </p>
                            )
                          }
                          if (line.startsWith('[ ] ')) {
                            const text = line.replace('[ ] ', '')
                            return (
                              <p key={i} className="text-sm text-[var(--muted-foreground)] leading-relaxed flex gap-2 items-center">
                                <span className="w-4 h-4 rounded border border-[var(--border)] flex-shrink-0 inline-block" />
                                {text}
                              </p>
                            )
                          }
                          return (
                            <p key={i} className="text-sm text-[var(--foreground)] leading-relaxed">{line}</p>
                          )
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="text-center py-8 text-[var(--muted-foreground)]">
                      <p className="text-sm">No notes for this section yet</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          )
        })}
      </Tabs>
    </div>
  )
}
