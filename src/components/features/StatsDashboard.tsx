'use client'

import React, { useMemo } from 'react'
import { TrendingUp, TrendingDown, DollarSign, Activity, Droplet, Clock } from 'lucide-react'
import { cn, formatMarketCap, formatPrice } from '@/lib/utils'
import type { Token } from '@/types'

interface StatsCardProps {
  title: string
  value: string
  change?: number
  icon: React.ReactNode
  trend?: 'up' | 'down' | 'neutral'
}

function StatsCard({ title, value, change, icon, trend = 'neutral' }: StatsCardProps) {
  return (
    <div className="glass-card rounded-lg sm:rounded-xl p-3 sm:p-5 hover-glow transition-all duration-300 sm:hover:scale-[1.02] active:scale-[0.98] slide-in">
      <div className="flex items-start justify-between mb-2 sm:mb-3">
        <div className={cn(
          'p-2 sm:p-2.5 rounded-lg flex-shrink-0',
          trend === 'up' && 'bg-positive/10',
          trend === 'down' && 'bg-negative/10',
          trend === 'neutral' && 'bg-primary/10'
        )}>
          {icon}
        </div>
        {change !== undefined && (
          <div className={cn(
            'flex items-center gap-0.5 sm:gap-1 text-xs font-medium flex-shrink-0',
            change >= 0 ? 'text-positive' : 'text-negative'
          )}>
            {change >= 0 ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {Math.abs(change).toFixed(2)}%
          </div>
        )}
      </div>
      <div className="min-w-0">
        <h3 className="text-xs text-muted-foreground mb-0.5 sm:mb-1 truncate">{title}</h3>
        <p className="text-lg sm:text-2xl font-bold truncate">{value}</p>
      </div>
    </div>
  )
}

interface StatsDashboardProps {
  tokens: Token[]
}

export function StatsDashboard({ tokens }: StatsDashboardProps) {
  const stats = useMemo(() => {
    if (!tokens.length) {
      return {
        totalVolume: 0,
        avgMarketCap: 0,
        topGainer: 0,
        totalLiquidity: 0,
        activeTokens: 0,
        avgChange: 0
      }
    }

    const totalVolume = tokens.reduce((sum, t) => sum + t.volume24h, 0)
    const avgMarketCap = tokens.reduce((sum, t) => sum + t.marketCap, 0) / tokens.length
    const topGainer = Math.max(...tokens.map(t => t.priceChange24h))
    const totalLiquidity = tokens.reduce((sum, t) => sum + t.liquidity, 0)
    const activeTokens = tokens.length
    const avgChange = tokens.reduce((sum, t) => sum + t.priceChange24h, 0) / tokens.length

    return {
      totalVolume,
      avgMarketCap,
      topGainer,
      totalLiquidity,
      activeTokens,
      avgChange
    }
  }, [tokens])

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-2 sm:gap-4 mb-4 sm:mb-6">
      <StatsCard
        title="Total Volume"
        value={formatMarketCap(stats.totalVolume)}
        change={8.5}
        trend="up"
        icon={<DollarSign className="h-5 w-5 text-positive" />}
      />
      <StatsCard
        title="Avg Market Cap"
        value={formatMarketCap(stats.avgMarketCap)}
        change={-2.3}
        trend="down"
        icon={<Activity className="h-5 w-5 text-negative" />}
      />
      <StatsCard
        title="Top Gainer"
        value={`${stats.topGainer.toFixed(2)}%`}
        trend="up"
        icon={<TrendingUp className="h-5 w-5 text-positive" />}
      />
      <StatsCard
        title="Total Liquidity"
        value={formatMarketCap(stats.totalLiquidity)}
        change={5.7}
        trend="up"
        icon={<Droplet className="h-5 w-5 text-primary" />}
      />
      <StatsCard
        title="Active Tokens"
        value={stats.activeTokens.toString()}
        trend="neutral"
        icon={<Activity className="h-5 w-5 text-primary" />}
      />
      <StatsCard
        title="Avg Change"
        value={`${stats.avgChange.toFixed(2)}%`}
        change={stats.avgChange}
        trend={stats.avgChange >= 0 ? 'up' : 'down'}
        icon={<Clock className="h-5 w-5 text-muted-foreground" />}
      />
    </div>
  )
}
