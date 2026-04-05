import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

type StatusBadgeProps = {
  status: string
  className?: string
}

function getStatusConfig(status: string): {
  label: string
  variant: 'success' | 'blue' | 'red' | 'orange' | 'gray' | 'warning' | 'green' | 'purple' | 'coral'
} {
  switch (status) {
    case 'booked':
      return { label: 'Booked', variant: 'blue' }
    case 'confirmed':
      return { label: 'Confirmed', variant: 'green' }
    case 'done':
      return { label: 'Done', variant: 'success' }
    case 'paid':
      return { label: 'Paid', variant: 'success' }
    case 'in_progress':
      return { label: 'In Progress', variant: 'blue' }
    case 'researching':
      return { label: 'Researching', variant: 'blue' }
    case 'urgent':
      return { label: 'Urgent', variant: 'red' }
    case 'soon':
      return { label: 'Soon', variant: 'orange' }
    case 'normal':
      return { label: 'Normal', variant: 'gray' }
    case 'not_started':
      return { label: 'Not Started', variant: 'gray' }
    case 'must_do':
      return { label: 'Must Do', variant: 'coral' }
    case 'want_to':
      return { label: 'Want To', variant: 'blue' }
    case 'maybe':
      return { label: 'Maybe', variant: 'gray' }
    case 'skip':
      return { label: 'Skip', variant: 'gray' }
    case 'must':
    case 'high':
      return { label: 'High', variant: 'orange' }
    case 'medium':
      return { label: 'Medium', variant: 'warning' }
    case 'low':
      return { label: 'Low', variant: 'gray' }
    case 'unpaid':
      return { label: 'Unpaid', variant: 'gray' }
    case 'partial':
      return { label: 'Partial', variant: 'warning' }
    default:
      return { label: status.replace(/_/g, ' '), variant: 'gray' }
  }
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { label, variant } = getStatusConfig(status)
  return (
    <Badge variant={variant} className={cn('capitalize', className)}>
      {label}
    </Badge>
  )
}
