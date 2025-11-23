'use client'

import React, { memo } from 'react'
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SortColumn, SortDirection } from '@/types'

interface TableHeaderProps {
  column: SortColumn
  currentSort: SortColumn
  direction: SortDirection
  onSort: (column: SortColumn) => void
  children: React.ReactNode
  className?: string
}

export const TableHeader = memo(function TableHeader({
  column,
  currentSort,
  direction,
  onSort,
  children,
  className,
}: TableHeaderProps) {
  const isActive = currentSort === column

  return (
    <th
      className={cn(
        'px-4 py-3 text-left text-sm font-medium text-muted-foreground cursor-pointer hover:text-foreground transition-colors',
        isActive && 'text-foreground',
        className
      )}
      onClick={() => onSort(column)}
    >
      <div className="flex items-center gap-2">
        {children}
        {isActive ? (
          direction === 'asc' ? (
            <ArrowUp className="h-4 w-4" />
          ) : (
            <ArrowDown className="h-4 w-4" />
          )
        ) : (
          <ArrowUpDown className="h-4 w-4 opacity-50" />
        )}
      </div>
    </th>
  )
})
