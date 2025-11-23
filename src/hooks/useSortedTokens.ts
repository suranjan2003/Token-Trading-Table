'use client'

import { useMemo } from 'react'
import type { Token, SortColumn, SortDirection } from '@/types'

export function useSortedTokens(
  tokens: Token[],
  sortColumn: SortColumn,
  sortDirection: SortDirection
): Token[] {
  return useMemo(() => {
    const sorted = [...tokens].sort((a, b) => {
      let aValue: number | string = a[sortColumn]
      let bValue: number | string = b[sortColumn]

      // Handle undefined values
      if (aValue === undefined) return 1
      if (bValue === undefined) return -1

      // Numeric comparison
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortDirection === 'asc' ? aValue - bValue : bValue - aValue
      }

      // String comparison
      const aStr = String(aValue).toLowerCase()
      const bStr = String(bValue).toLowerCase()

      if (sortDirection === 'asc') {
        return aStr < bStr ? -1 : aStr > bStr ? 1 : 0
      } else {
        return bStr < aStr ? -1 : bStr > aStr ? 1 : 0
      }
    })

    return sorted
  }, [tokens, sortColumn, sortDirection])
}
