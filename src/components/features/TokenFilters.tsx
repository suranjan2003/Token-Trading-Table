'use client'

import React, { useState } from 'react'
import { Filter, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export interface FilterOptions {
  chains: string[]
  priceRange: { min: number; max: number }
  volumeRange: { min: number; max: number }
  changeRange: { min: number; max: number }
}

interface TokenFiltersProps {
  onFilterChange: (filters: FilterOptions) => void
}

export function TokenFilters({ onFilterChange }: TokenFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedChains, setSelectedChains] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000000 })
  const [volumeRange, setVolumeRange] = useState({ min: 0, max: 100000000 })
  const [changeRange, setChangeRange] = useState({ min: -100, max: 100 })

  const chains = ['Ethereum', 'Solana', 'BSC', 'Polygon', 'Base', 'Arbitrum']

  const toggleChain = (chain: string) => {
    const newChains = selectedChains.includes(chain)
      ? selectedChains.filter(c => c !== chain)
      : [...selectedChains, chain]
    setSelectedChains(newChains)
    applyFilters(newChains, priceRange, volumeRange, changeRange)
  }

  const applyFilters = (
    chains: string[],
    price: { min: number; max: number },
    volume: { min: number; max: number },
    change: { min: number; max: number }
  ) => {
    onFilterChange({
      chains,
      priceRange: price,
      volumeRange: volume,
      changeRange: change
    })
  }

  const clearFilters = () => {
    setSelectedChains([])
    setPriceRange({ min: 0, max: 1000000 })
    setVolumeRange({ min: 0, max: 100000000 })
    setChangeRange({ min: -100, max: 100 })
    onFilterChange({
      chains: [],
      priceRange: { min: 0, max: 1000000 },
      volumeRange: { min: 0, max: 100000000 },
      changeRange: { min: -100, max: 100 }
    })
  }

  const activeFilterCount = selectedChains.length +
    (priceRange.min > 0 || priceRange.max < 1000000 ? 1 : 0) +
    (volumeRange.min > 0 || volumeRange.max < 100000000 ? 1 : 0) +
    (changeRange.min > -100 || changeRange.max < 100 ? 1 : 0)

  return (
    <div className="mb-3 sm:mb-4">
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="relative text-sm touch-manipulation"
      >
        <Filter className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1.5 sm:mr-2" />
        Filters
        {activeFilterCount > 0 && (
          <span className="ml-1.5 sm:ml-2 px-1.5 py-0.5 text-xs bg-primary text-primary-foreground rounded-full">
            {activeFilterCount}
          </span>
        )}
        <ChevronDown className={cn(
          'h-3.5 w-3.5 sm:h-4 sm:w-4 ml-1.5 sm:ml-2 transition-transform duration-200',
          isOpen && 'rotate-180'
        )} />
      </Button>

      {isOpen && (
        <div className="glass-card rounded-lg sm:rounded-xl p-4 sm:p-6 mt-3 sm:mt-4 fade-in">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <h3 className="text-base sm:text-lg font-semibold">Filter Tokens</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              disabled={activeFilterCount === 0}
              className="text-xs sm:text-sm touch-manipulation"
            >
              <X className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1" />
              Clear All
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Chain Filter */}
            <div>
              <label className="text-sm font-medium mb-3 block">Blockchain</label>
              <div className="space-y-2">
                {chains.map(chain => (
                  <label
                    key={chain}
                    className="flex items-center gap-2 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={selectedChains.includes(chain)}
                      onChange={() => toggleChain(chain)}
                      className="rounded border-border text-primary focus:ring-primary"
                    />
                    <span className="text-sm group-hover:text-primary transition-colors">
                      {chain}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="text-sm font-medium mb-3 block">Price Range</label>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-muted-foreground">Min ($)</label>
                  <input
                    type="number"
                    value={priceRange.min}
                    onChange={(e) => {
                      const newRange = { ...priceRange, min: Number(e.target.value) }
                      setPriceRange(newRange)
                      applyFilters(selectedChains, newRange, volumeRange, changeRange)
                    }}
                    className="w-full mt-1 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Max ($)</label>
                  <input
                    type="number"
                    value={priceRange.max}
                    onChange={(e) => {
                      const newRange = { ...priceRange, max: Number(e.target.value) }
                      setPriceRange(newRange)
                      applyFilters(selectedChains, newRange, volumeRange, changeRange)
                    }}
                    className="w-full mt-1 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
            </div>

            {/* Volume Range */}
            <div>
              <label className="text-sm font-medium mb-3 block">24h Volume</label>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-muted-foreground">Min ($)</label>
                  <input
                    type="number"
                    value={volumeRange.min}
                    onChange={(e) => {
                      const newRange = { ...volumeRange, min: Number(e.target.value) }
                      setVolumeRange(newRange)
                      applyFilters(selectedChains, priceRange, newRange, changeRange)
                    }}
                    className="w-full mt-1 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Max ($)</label>
                  <input
                    type="number"
                    value={volumeRange.max}
                    onChange={(e) => {
                      const newRange = { ...volumeRange, max: Number(e.target.value) }
                      setVolumeRange(newRange)
                      applyFilters(selectedChains, priceRange, newRange, changeRange)
                    }}
                    className="w-full mt-1 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
            </div>

            {/* Change Range */}
            <div>
              <label className="text-sm font-medium mb-3 block">24h Change (%)</label>
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-muted-foreground">Min (%)</label>
                  <input
                    type="number"
                    value={changeRange.min}
                    onChange={(e) => {
                      const newRange = { ...changeRange, min: Number(e.target.value) }
                      setChangeRange(newRange)
                      applyFilters(selectedChains, priceRange, volumeRange, newRange)
                    }}
                    className="w-full mt-1 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground">Max (%)</label>
                  <input
                    type="number"
                    value={changeRange.max}
                    onChange={(e) => {
                      const newRange = { ...changeRange, max: Number(e.target.value) }
                      setChangeRange(newRange)
                      applyFilters(selectedChains, priceRange, volumeRange, newRange)
                    }}
                    className="w-full mt-1 px-3 py-2 rounded-lg bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
