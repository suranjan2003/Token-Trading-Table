'use client'

import React, { useState } from 'react'
import { Search, Zap, Wifi, WifiOff, TrendingUp, Activity } from 'lucide-react'
import { cn } from '@/lib/utils'

interface HeaderProps {
  onSearch?: (query: string) => void
}

export function Header({ onSearch }: HeaderProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [isConnected, setIsConnected] = useState(true)

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchQuery(value)
    onSearch?.(value)
  }

  return (
    <header className="glass-card rounded-lg sm:rounded-xl p-4 sm:p-6 mb-4 sm:mb-8 fade-in">
      <div className="flex flex-col gap-4 sm:gap-6">
        {/* Logo and Title */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="relative flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-r from-positive via-primary to-[hsl(280,87%,65%)] rounded-lg sm:rounded-xl blur-md opacity-50 pulse-glow" />
              <div className="relative bg-gradient-to-br from-positive/20 to-[hsl(280,87%,65%)]/20 p-2 sm:p-3 rounded-lg sm:rounded-xl border border-positive/30">
                <Zap className="h-6 w-6 sm:h-8 sm:w-8 text-positive" />
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-positive via-primary to-[hsl(280,87%,65%)] bg-clip-text text-transparent truncate">
                Axiom Trade
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5 sm:mt-1">
                <Activity className="h-3 w-3 flex-shrink-0" />
                <span className="hidden sm:inline">Real-time Token Discovery Platform</span>
                <span className="sm:hidden">Token Discovery</span>
              </p>
            </div>
          </div>

          {/* Connection Status - Mobile optimized */}
          <div className={cn(
            'flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 sm:py-2.5 rounded-lg border flex-shrink-0',
            'transition-all duration-300',
            isConnected
              ? 'bg-positive/10 border-positive/30 text-positive'
              : 'bg-destructive/10 border-destructive/30 text-destructive'
          )}>
            {isConnected ? (
              <Wifi className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            ) : (
              <WifiOff className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            )}
            <span className="text-xs sm:text-sm font-medium hidden xs:inline">
              {isConnected ? 'Live' : 'Offline'}
            </span>
          </div>
        </div>

        {/* Search and Stats */}
        <div className="flex flex-col sm:flex-row items-stretch gap-3 sm:gap-4">
          {/* Search Bar */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              placeholder="Search tokens..."
              value={searchQuery}
              onChange={handleSearch}
              className={cn(
                'w-full pl-10 pr-4 py-2 sm:py-2.5 rounded-lg',
                'bg-secondary/50 border border-border/50',
                'text-sm text-foreground placeholder:text-muted-foreground',
                'focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50',
                'transition-all duration-200 touch-manipulation'
              )}
            />
          </div>

          {/* Stats Badge - Hidden on very small screens */}
          <div className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-lg bg-secondary/50 border border-border/50 flex-shrink-0">
            <TrendingUp className="h-4 w-4 text-positive" />
            <span className="text-sm font-medium whitespace-nowrap">24h Active</span>
          </div>
        </div>
      </div>
    </header>
  )
}
