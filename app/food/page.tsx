import { FoodClient } from './FoodClient'
import { PageHeader } from '@/components/PageHeader'
import { FOOD_PLACES } from '@/data/seed'

export default function FoodPage() {
  return (
    <div>
      <PageHeader
        title="Food"
        subtitle={`${FOOD_PLACES.length} restaurants & food spots saved`}
      />
      <FoodClient places={FOOD_PLACES} />
    </div>
  )
}
