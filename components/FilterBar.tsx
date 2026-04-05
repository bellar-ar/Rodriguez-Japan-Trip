'use client'

import { cn } from '@/lib/utils'

type FilterOption = {
  value: string
  label: string
}

type Props = {
  options: FilterOption[]
  value: string
  onChange: (value: string) => void
  label?: string
}

export function FilterBar({ options, value, onChange, label }: Props) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {label && (
        <span className="text-xs font-medium text-[var(--muted-foreground)] whitespace-nowrap flex-shrink-0">
          {label}:
        </span>
      )}
      <div className="flex gap-1.5 flex-shrink-0">
        {options.map((option) => (
          <button
            key={option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              'px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-150 border',
              value === option.value
                ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-sm'
                : 'bg-[var(--card)] text-[var(--muted-foreground)] border-[var(--border)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]'
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}
