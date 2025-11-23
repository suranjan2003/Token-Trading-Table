'use client'

import { useQuery, UseQueryResult } from '@tanstack/react-query'
import type { Token } from '@/types'
import { fetchTokens } from '@/services/mockData'

export function useTokens(
  category: 'new' | 'final' | 'migrated'
): UseQueryResult<Token[], Error> {
  return useQuery({
    queryKey: ['tokens', category],
    queryFn: () => fetchTokens(category),
    staleTime: 30000, // 30 seconds
    refetchInterval: 60000, // Refetch every minute
    retry: 3,
  })
}

export function useNewPairs() {
  return useTokens('new')
}

export function useFinalStretch() {
  return useTokens('final')
}

export function useMigrated() {
  return useTokens('migrated')
}
