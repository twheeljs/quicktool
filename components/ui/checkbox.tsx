import * as React from 'react'
import { cn } from '@/lib/utils'

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(({ className, ...props }, ref) => {
  return (
    <input
      type="checkbox"
      ref={ref}
      className={cn(
        'h-4 w-4 rounded border border-gray-300 bg-white text-gray-900 accent-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500',
        'dark:border-gray-700 dark:bg-gray-900 dark:accent-gray-100',
        className
      )}
      {...props}
    />
  )
})
Checkbox.displayName = 'Checkbox'

export { Checkbox }

