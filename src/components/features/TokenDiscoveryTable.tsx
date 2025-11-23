'use client'

import React, { useState, useCallback, useEffect, useMemo } from 'react'
import { Card } from '@/components/ui/card'
import { TableSkeleton } from '@/components/ui/skeleton'
import { ErrorBoundary } from '@/components/ui/error-boundary'
import { TableHeader } from '@/components/table/TableHeader'
import { TokenRow } from '@/components/table/TokenRow'
import { TokenCard } from '@/components/table/TokenCard'
import { TokenDetailModal } from '@/components/modals/TokenDetailModal'
import { StatsDashboard } from '@/components/features/StatsDashboard'
import { TokenFilters, type FilterOptions } from '@/components/features/TokenFilters'
import { useNewPairs, useFinalStretch, useMigrated } from '@/hooks/useTokens'
import { useWebSocket } from '@/hooks/useWebSocket'
import { useSortedTokens } from '@/hooks/useSortedTokens'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setTokens, setSorting } from '@/store/slices/tokensSlice'
import type { Token, SortColumn } from '@/types'

type TabType = 'new' | 'final' | 'migrated'

export function TokenDiscoveryTable() {
  const [activeTab, setActiveTab] = useState<TabType>('new')
  const [selectedToken, setSelectedToken] = useState<Token | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState<FilterOptions>({
    chains: [],
    priceRange: { min: 0, max: 1000000 },
    volumeRange: { min: 0, max: 100000000 },
    changeRange: { min: -100, max: 100 }
  })

  const dispatch = useAppDispatch()
  const { sortColumn, sortDirection, tokens } = useAppSelector((state) => state.tokens)

  // Fetch data based on active tab
  const newPairs = useNewPairs()
  const finalStretch = useFinalStretch()
  const migrated = useMigrated()

  const activeQuery = useMemo(() => {
    switch (activeTab) {
      case 'new':
        return newPairs
      case 'final':
        return finalStretch
      case 'migrated':
        return migrated
    }
  }, [activeTab, newPairs, finalStretch, migrated])

  // Update Redux store when data changes
  useEffect(() => {
    if (activeQuery.data) {
      dispatch(setTokens(activeQuery.data))
    }
  }, [activeQuery.data, dispatch])

  // Setup WebSocket for real-time updates
  const tokenIds = useMemo(() => tokens.map((t) => t.id), [tokens])
  useWebSocket(tokenIds)

  // Apply filters and search
  const filteredTokens = useMemo(() => {
    return tokens.filter((token) => {
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesSearch = 
          token.name.toLowerCase().includes(query) ||
          token.symbol.toLowerCase().includes(query) ||
          token.contractAddress.toLowerCase().includes(query)
        if (!matchesSearch) return false
      }

      // Chain filter
      if (filters.chains.length > 0 && !filters.chains.includes(token.chain)) {
        return false
      }

      // Price filter
      if (token.price < filters.priceRange.min || token.price > filters.priceRange.max) {
        return false
      }

      // Volume filter
      if (token.volume24h < filters.volumeRange.min || token.volume24h > filters.volumeRange.max) {
        return false
      }

      // Change filter
      if (token.priceChange24h < filters.changeRange.min || token.priceChange24h > filters.changeRange.max) {
        return false
      }

      return true
    })
  }, [tokens, searchQuery, filters])

  // Sort tokens
  const sortedTokens = useSortedTokens(filteredTokens, sortColumn, sortDirection)

  const handleFilterChange = useCallback((newFilters: FilterOptions) => {
    setFilters(newFilters)
  }, [])

  const handleSort = useCallback(
    (column: SortColumn) => {
      const newDirection =
        sortColumn === column && sortDirection === 'desc' ? 'asc' : 'desc'
      dispatch(setSorting({ column, direction: newDirection }))
    },
    [sortColumn, sortDirection, dispatch]
  )

  const handleRowClick = useCallback((token: Token) => {
    setSelectedToken(token)
    setIsModalOpen(true)
  }, [])

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false)
    setSelectedToken(null)
  }, [])

  if (activeQuery.isLoading) {
    return <TableSkeleton />
  }

  if (activeQuery.isError) {
    return (
      <Card className="p-8">
        <div className="text-center">
          <p className="text-destructive mb-4">
            Error loading tokens: {activeQuery.error?.message}
          </p>
          <button
            onClick={() => activeQuery.refetch()}
            className="text-sm text-primary hover:underline"
          >
            Try again
          </button>
        </div>
      </Card>
    )
  }

  return (
    <ErrorBoundary>
      <div className="space-y-6">
        {/* Stats Dashboard */}
        <StatsDashboard tokens={filteredTokens} />

        {/* Filters */}
        <TokenFilters onFilterChange={handleFilterChange} />

        {/* Tabs */}
        <div className="flex gap-1 sm:gap-2 border-b border-border overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setActiveTab('new')}
            className={`px-3 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium border-b-2 transition-all duration-300 whitespace-nowrap flex-shrink-0 touch-manipulation ${
              activeTab === 'new'
                ? 'border-positive text-positive shadow-lg shadow-positive/20'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
            }`}
          >
            <span className="hidden sm:inline">New Pairs</span>
            <span className="sm:hidden">New</span>
            {newPairs.data && (
              <span className="ml-1.5 sm:ml-2 rounded-full bg-positive/10 px-1.5 sm:px-2 py-0.5 text-xs">
                {newPairs.data.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('final')}
            className={`px-3 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium border-b-2 transition-all duration-300 whitespace-nowrap flex-shrink-0 touch-manipulation ${
              activeTab === 'final'
                ? 'border-primary text-primary shadow-lg shadow-primary/20'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
            }`}
          >
            <span className="hidden sm:inline">Final Stretch</span>
            <span className="sm:hidden">Final</span>
            {finalStretch.data && (
              <span className="ml-1.5 sm:ml-2 rounded-full bg-primary/10 px-1.5 sm:px-2 py-0.5 text-xs">
                {finalStretch.data.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('migrated')}
            className={`px-3 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-medium border-b-2 transition-all duration-300 whitespace-nowrap flex-shrink-0 touch-manipulation ${
              activeTab === 'migrated'
                ? 'border-[hsl(280,87%,65%)] text-[hsl(280,87%,65%)] shadow-lg shadow-[hsl(280,87%,65%)]/20'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
            }`}
          >
            Migrated
            {migrated.data && (
              <span className="ml-1.5 sm:ml-2 rounded-full bg-[hsl(280,87%,65%)]/10 px-1.5 sm:px-2 py-0.5 text-xs">
                {migrated.data.length}
              </span>
            )}
          </button>
        </div>

        {/* Table */}
        <Card className="glass-card overflow-hidden hover-glow fade-in">
          {/* Desktop Table View */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full min-w-[1000px]">
              <thead className="bg-muted/30 backdrop-blur-sm border-b border-border/50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                    Token
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                    Chain
                  </th>
                  <TableHeader
                    column="price"
                    currentSort={sortColumn}
                    direction={sortDirection}
                    onSort={handleSort}
                  >
                    Price
                  </TableHeader>
                  <TableHeader
                    column="priceChange24h"
                    currentSort={sortColumn}
                    direction={sortDirection}
                    onSort={handleSort}
                  >
                    24h %
                  </TableHeader>
                  <TableHeader
                    column="volume24h"
                    currentSort={sortColumn}
                    direction={sortDirection}
                    onSort={handleSort}
                  >
                    Volume
                  </TableHeader>
                  <TableHeader
                    column="marketCap"
                    currentSort={sortColumn}
                    direction={sortDirection}
                    onSort={handleSort}
                  >
                    Market Cap
                  </TableHeader>
                  <TableHeader
                    column="liquidity"
                    currentSort={sortColumn}
                    direction={sortDirection}
                    onSort={handleSort}
                  >
                    Liquidity
                  </TableHeader>
                  <TableHeader
                    column="createdAt"
                    currentSort={sortColumn}
                    direction={sortDirection}
                    onSort={handleSort}
                  >
                    Age
                  </TableHeader>
                  <th className="px-4 py-3 text-left text-sm font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedTokens.map((token) => (
                  <TokenRow key={token.id} token={token} onRowClick={handleRowClick} />
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="lg:hidden p-3 sm:p-4 space-y-3 sm:space-y-4">
            {sortedTokens.map((token) => (
              <TokenCard key={token.id} token={token} onCardClick={handleRowClick} />
            ))}
          </div>
        </Card>

        {/* Token Detail Modal */}
        <TokenDetailModal
          token={selectedToken}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </div>
    </ErrorBoundary>
  )
}
