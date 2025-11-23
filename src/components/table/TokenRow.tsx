'use client'

import React, { memo } from 'react'
import { TrendingUp, TrendingDown, Info, ExternalLink } from 'lucide-react'
import { cn, formatPrice, formatPercentage, formatMarketCap, formatTimeAgo } from '@/lib/utils'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Button } from '@/components/ui/button'
import type { Token } from '@/types'

interface TokenRowProps {
  token: Token
  onRowClick: (token: Token) => void
}

export const TokenRow = memo(function TokenRow({ token, onRowClick }: TokenRowProps) {
  const isPricePositive = token.priceChange24h >= 0

  return (
    <tr
      className="group border-b border-border hover:bg-gradient-to-r hover:from-accent/50 hover:to-accent/30 transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-primary/5"
      onClick={() => onRowClick(token)}
    >
      {/* Token Info */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary/10 to-positive/10 group-hover:from-primary/20 group-hover:to-positive/20 transition-all duration-300 group-hover:scale-110">
            <span className="text-sm font-bold">{token.symbol.charAt(0)}</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold">{token.symbol}</span>
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Info className="h-3 w-3 text-muted-foreground cursor-help" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">{token.name}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Contract: {token.contractAddress}
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span className="text-xs text-muted-foreground">{token.name}</span>
          </div>
        </div>
      </td>

      {/* Chain */}
      <td className="px-4 py-3">
        <span className="inline-flex items-center rounded-full bg-gradient-to-r from-secondary to-secondary/80 px-2.5 py-0.5 text-xs font-medium border border-border/30 group-hover:border-primary/30 transition-colors">
          {token.chain}
        </span>
      </td>

      {/* Price */}
      <td className="px-4 py-3">
        <Popover>
          <PopoverTrigger asChild>
            <button className="text-left hover:text-primary transition-all duration-200 group-hover:scale-105">
              <span className="font-mono text-sm font-semibold">{formatPrice(token.price)}</span>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-64 glass-card">
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Price Details</h4>
              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Current:</span>
                  <span className="font-mono font-semibold">{formatPrice(token.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">24h High:</span>
                  <span className="font-mono text-positive">
                    {formatPrice(token.price * 1.15)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">24h Low:</span>
                  <span className="font-mono text-negative">
                    {formatPrice(token.price * 0.85)}
                  </span>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </td>

      {/* 24h Change */}
      <td className="px-4 py-3">
        <div
          className={cn(
            'flex items-center gap-1 font-semibold text-sm transition-all duration-300 group-hover:scale-110',
            isPricePositive ? 'text-positive' : 'text-negative'
          )}
        >
          {isPricePositive ? (
            <TrendingUp className="h-4 w-4 animate-pulse" />
          ) : (
            <TrendingDown className="h-4 w-4 animate-pulse" />
          )}
          {formatPercentage(token.priceChange24h)}
        </div>
      </td>

      {/* Volume */}
      <td className="px-4 py-3">
        <span className="font-mono text-sm">{formatMarketCap(token.volume24h)}</span>
      </td>

      {/* Market Cap */}
      <td className="px-4 py-3">
        <span className="font-mono text-sm">{formatMarketCap(token.marketCap)}</span>
      </td>

      {/* Liquidity */}
      <td className="px-4 py-3">
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="font-mono text-sm cursor-help">
                {formatMarketCap(token.liquidity)}
              </span>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs">Available Liquidity</p>
              <p className="text-xs font-mono">{token.liquidity.toLocaleString()}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </td>

      {/* Age */}
      <td className="px-4 py-3">
        <span className="text-sm text-muted-foreground">
          {formatTimeAgo(token.createdAt)}
        </span>
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation()
            window.open(`https://example.com/token/${token.id}`, '_blank')
          }}
        >
          <ExternalLink className="h-4 w-4" />
        </Button>
      </td>
    </tr>
  )
})
