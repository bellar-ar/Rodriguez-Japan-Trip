import { NotesClient } from './NotesClient'
import { PageHeader } from '@/components/PageHeader'
import { NOTES } from '@/data/seed'

export default function NotesPage() {
  return (
    <div>
      <PageHeader
        title="Notes"
        subtitle="Travel tips, checklists, and essential Japan information"
      />
      <NotesClient notes={NOTES} />
    </div>
  )
}
