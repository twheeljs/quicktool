"use client"
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { ChevronDown, Check } from 'lucide-react'

export type SelectOption = { value: string; label: string }

export interface SelectProps {
  value?: string
  onValueChange?: (value: string) => void
  options: SelectOption[]
  placeholder?: string
  className?: string
  'aria-label'?: string
}

export function Select({ value, onValueChange, options, placeholder = 'Select…', className, ...props }: SelectProps) {
  const current = options.find(o => o.value === value)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className={cn('inline-flex items-center gap-1', className)} aria-label={props['aria-label']}>
          <span className="text-sm">{current ? current.label : placeholder}</span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="min-w-[12rem]">
        {options.map(opt => (
          <DropdownMenuItem key={opt.value} onSelect={(e) => { e.preventDefault(); onValueChange?.(opt.value) }} className="flex items-center justify-between">
            <span>{opt.label}</span>
            {value === opt.value ? <Check className="h-4 w-4" /> : null}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

