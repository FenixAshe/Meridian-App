import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

type OptionCardProps = {
  label: string
  description: string
  icon: LucideIcon
  selected: boolean
  invalid?: boolean
  onSelect: () => void
}

export function OptionCard({ label, description, icon: Icon, selected, invalid, onSelect }: OptionCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        'flex min-h-[132px] w-full flex-col items-start rounded-2xl border bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-teal-500/40 hover:shadow-lg hover:shadow-slate-200/60',
        selected && 'border-teal-600 bg-teal-50 ring-1 ring-teal-600/30',
        invalid && !selected && 'border-rose-300',
      )}
    >
      <span
        className={cn(
          'mb-4 flex size-10 items-center justify-center rounded-xl border',
          selected ? 'border-teal-600 bg-teal-600 text-white' : 'border-slate-200 bg-slate-50 text-slate-500',
        )}
      >
        <Icon className="size-5" />
      </span>
      <span className="font-semibold text-slate-900">{label}</span>
      <span className="mt-1.5 text-sm leading-6 text-slate-500">{description}</span>
    </button>
  )
}
