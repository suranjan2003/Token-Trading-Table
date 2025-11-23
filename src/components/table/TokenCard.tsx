'use client'

import React, { memo } from 'react'
import { TrendingUp, TrendingDown, ExternalLink, Info } from 'lucide-react'
import { cn, formatPrice, formatPercentage, formatMarketCap, formatTimeAgo } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import type { Token } from '@/types'

interface TokenCardProps {
  token: Token
  onCardClick: (token: Token) => void
}

export const TokenCard = memo(function TokenCard({ token, onCardClick }: TokenCardProps) {
  const isPricePositive = token.priceChange24h >= 0

  return (
    <div
      className="glass-card rounded-lg p-3 sm:p-4 hover-glow transition-all duration-300 active:scale-[0.98] sm:hover:scale-[1.01] cursor-pointer fade-in touch-manipulation"
      onClick={() => onCardClick(token)}
    >
      {/* Header - Compact on mobile */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 min-w-0 flex-1">
          <div className="flex h-10 w-10 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/10 to-positive/10 border border-positive/20">
            <span className="text-base sm:text-lg font-bold">{token.symbol.charAt(0)}</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-bold truncate">{token.symbol}</h3>
              <span className="inline-flex items-center rounded-full bg-gradient-to-r from-secondary to-secondary/80 px-2 py-0.5 text-xs font-medium border border-border/30 flex-shrink-0">
                {token.chain}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground truncate">{token.name}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="flex-shrink-0 h-8 w-8 p-0 sm:h-9 sm:w-9"
          onClick={(e) => {
            e.stopPropagation()
            window.open(`https://example.com/token/${token.id}`, '_blank')
          }}
        >
          <ExternalLink className="h-4 w-4" />
        </Button>
      </div>

      {/* Price and Change - Side by side on mobile */}
      <div className="flex gap-2 mb-3">
        <div className="rounded-lg bg-card/50 border border-border/30 p-2 sm:p-3 flex-1">
          <p className="text-xs text-muted-foreground mb-0.5">Price</p>
          <p className="text-sm sm:text-lg font-bold font-mono truncate">{formatPrice(token.price)}</p>
        </div>
        <div className="rounded-lg bg-card/50 border border-border/30 p-2 sm:p-3 flex-1">
          <p className="text-xs text-muted-foreground mb-0.5">24h</p>
          <div
            className={cn(
              'flex items-center gap-1 text-sm sm:text-lg font-bold',
              isPricePositive ? 'text-positive' : 'text-negative'
            )}
          >
            {isPricePositive ? (
              <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
            ) : (
              <TrendingDown className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" />
            )}
            <span className="truncate">{formatPercentage(token.priceChange24h)}</span>
          </div>
        </div>
      </div>

      {/* Stats - Responsive grid */}
      <div className="grid grid-cols-3 gap-2 mb-2">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground mb-0.5 truncate">Vol</p>
          <p className="text-xs sm:text-sm font-semibold font-mono truncate">{formatMarketCap(token.volume24h)}</p>
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground mb-0.5 truncate">MCap</p>
          <p className="text-xs sm:text-sm font-semibold font-mono truncate">{formatMarketCap(token.marketCap)}</p>
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground mb-0.5 truncate">Liq</p>
          <p className="text-xs sm:text-sm font-semibold font-mono truncate">{formatMarketCap(token.liquidity)}</p>
        </div>
      </div>

      {/* Footer - Compact */}
      <div className="flex items-center justify-between pt-2 border-t border-border/30">
        <div className="flex items-center gap-1 text-xs text-muted-foreground min-w-0">
          <Info className="h-3 w-3 flex-shrink-0" />
          <span className="truncate">{formatTimeAgo(token.createdAt)}</span>
        </div>
        <div className="text-xs text-muted-foreground flex-shrink-0">
          {token.holders > 999 ? `${(token.holders / 1000).toFixed(1)}k` : token.holders} holders
        </div>
      </div>
    </div>
  )
})
