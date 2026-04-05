import { PlacesClient } from './PlacesClient'
import { PageHeader } from '@/components/PageHeader'
import { PLACES } from '@/data/seed'

export default function PlacesPage() {
  return (
    <div>
      <PageHeader
        title="Places"
        subtitle={`${PLACES.length} places saved across Tokyo, Osaka, Hiroshima & Kyoto`}
      />
      <PlacesClient places={PLACES} />
    </div>
  )
}
