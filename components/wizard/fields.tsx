import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils'

type FieldProps<T extends 'input' | 'textarea'> = ComponentPropsWithoutRef<T> & {
  invalid?: boolean
}

const fieldClassName =
  'w-full rounded-2xl border bg-white px-4 py-3 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/10'

export function TextInput({ className, invalid, ...props }: FieldProps<'input'>) {
  return (
    <input
      {...props}
      className={cn(
        fieldClassName,
        invalid ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200',
        className,
      )}
    />
  )
}

export function TextAreaInput({ className, invalid, ...props }: FieldProps<'textarea'>) {
  return (
    <textarea
      {...props}
      className={cn(
        fieldClassName,
        'min-h-[140px] resize-y leading-relaxed',
        invalid ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/10' : 'border-slate-200',
        className,
      )}
    />
  )
}
