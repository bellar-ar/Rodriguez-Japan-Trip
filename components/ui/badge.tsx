import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-[var(--accent)] text-white',
        secondary: 'border-transparent bg-[var(--muted)] text-[var(--muted-foreground)]',
        destructive: 'border-transparent bg-[var(--danger)] text-white',
        outline: 'border-[var(--border)] text-[var(--foreground)]',
        success: 'border-transparent bg-[#D1FAE5] text-[var(--success)]',
        warning: 'border-transparent bg-[#FEF3C7] text-[#92400E]',
        coral: 'border-transparent bg-[#FEE4D8] text-[var(--coral)]',
        blue: 'border-transparent bg-[#DBEAFE] text-[#1D4ED8]',
        purple: 'border-transparent bg-[#EDE9FE] text-[#6D28D9]',
        orange: 'border-transparent bg-[#FFEDD5] text-[#C2410C]',
        green: 'border-transparent bg-[#D1FAE5] text-[#065F46]',
        red: 'border-transparent bg-[#FEE2E2] text-[#991B1B]',
        gray: 'border-transparent bg-[var(--muted)] text-[var(--muted-foreground)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
