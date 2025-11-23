'use client'

import React, { useState } from 'react'
import { X, TrendingUp, TrendingDown, ExternalLink, Copy } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { cn, formatPrice, formatPercentage, formatMarketCap, formatTimeAgo } from '@/lib/utils'
import type { Token } from '@/types'

interface TokenDetailModalProps {
  token: Token | null
  isOpen: boolean
  onClose: () => void
}

export function TokenDetailModal({ token, isOpen, onClose }: TokenDetailModalProps) {
  const [copied, setCopied] = useState(false)

  if (!token) return null

  const isPricePositive = token.priceChange24h >= 0

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto glass-card p-4 sm:p-6">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 sm:gap-3">
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-positive/20 to-primary/20 border-2 border-positive/30">
              <span className="text-lg sm:text-xl font-bold">{token.symbol.charAt(0)}</span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-positive to-primary bg-clip-text text-transparent truncate">
                  {token.symbol}
                </span>
                <span className="inline-flex items-center rounded-full bg-gradient-to-r from-secondary to-secondary/80 px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-medium border border-border/30 flex-shrink-0">
                  {token.chain}
                </span>
              </div>
              <DialogDescription className="text-sm sm:text-base truncate">{token.name}</DialogDescription>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 sm:space-y-6 mt-3 sm:mt-4">
          {/* Price Section */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-lg sm:rounded-xl border border-border/50 bg-gradient-to-br from-card/80 to-card/40 p-3 sm:p-5 hover-glow transition-all duration-300">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1 sm:mb-2">Current Price</p>
              <p className="text-xl sm:text-3xl font-bold font-mono truncate">{formatPrice(token.price)}</p>
              <p className="text-xs text-muted-foreground mt-1 sm:mt-2">Real-time</p>
            </div>
            <div className="rounded-lg sm:rounded-xl border border-border/50 bg-gradient-to-br from-card/80 to-card/40 p-3 sm:p-5 hover-glow transition-all duration-300">
              <p className="text-xs sm:text-sm text-muted-foreground mb-1 sm:mb-2">24h Change</p>
              <div
                className={cn(
                  'flex items-center gap-1 sm:gap-2 text-xl sm:text-3xl font-bold transition-all duration-300',
                  isPricePositive ? 'text-positive' : 'text-negative'
                )}
              >
                {isPricePositive ? <TrendingUp className="h-6 w-6 sm:h-8 sm:w-8 flex-shrink-0" /> : <TrendingDown className="h-6 w-6 sm:h-8 sm:w-8 flex-shrink-0" />}
                <span className="truncate">{formatPercentage(token.priceChange24h)}</span>
              </div>
            </div>
          </div>

          {/* Price Chart Placeholder */}
          <div className="rounded-lg sm:rounded-xl border border-border/50 bg-gradient-to-br from-card/80 to-card/40 p-4 sm:p-6">
            <h3 className="text-sm font-semibold mb-3 sm:mb-4">Price Chart (24h)</h3>
            <div className="h-40 sm:h-48 flex items-center justify-center bg-muted/20 rounded-lg">
              <div className="text-center">
                <TrendingUp className="h-10 w-10 sm:h-12 sm:w-12 mx-auto mb-2 text-muted-foreground" />
                <p className="text-xs sm:text-sm text-muted-foreground">Chart visualization</p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
            <div className="rounded-lg border border-border/30 bg-card/50 p-3 sm:p-4 hover:border-positive/30 transition-colors">
              <p className="text-xs text-muted-foreground mb-1">Market Cap</p>
              <p className="text-sm sm:text-lg font-bold font-mono truncate">
                {formatMarketCap(token.marketCap)}
              </p>
            </div>
            <div className="rounded-lg border border-border/30 bg-card/50 p-3 sm:p-4 hover:border-primary/30 transition-colors">
              <p className="text-xs text-muted-foreground mb-1">24h Volume</p>
              <p className="text-sm sm:text-lg font-bold font-mono truncate">
                {formatMarketCap(token.volume24h)}
              </p>
            </div>
            <div className="rounded-lg border border-border/30 bg-card/50 p-3 sm:p-4 hover:border-primary/30 transition-colors">
              <p className="text-xs text-muted-foreground mb-1">Liquidity</p>
              <p className="text-sm sm:text-lg font-bold font-mono truncate">
                {formatMarketCap(token.liquidity)}
              </p>
            </div>
            <div className="rounded-lg border border-border/30 bg-card/50 p-3 sm:p-4 hover:border-primary/30 transition-colors">
              <p className="text-xs text-muted-foreground mb-1">Holders</p>
              <p className="text-sm sm:text-lg font-bold truncate">{token.holders.toLocaleString()}</p>
            </div>
            <div className="rounded-lg border border-border/30 bg-card/50 p-3 sm:p-4 hover:border-primary/30 transition-colors">
              <p className="text-xs text-muted-foreground mb-1">Age</p>
              <p className="text-sm sm:text-lg font-bold truncate">{formatTimeAgo(token.createdAt)}</p>
            </div>
            <div className="rounded-lg border border-border/30 bg-card/50 p-3 sm:p-4 hover:border-primary/30 transition-colors">
              <p className="text-xs text-muted-foreground mb-1">Chain</p>
              <p className="text-sm sm:text-lg font-bold">{token.chain}</p>
            </div>
          </div>

          {/* Contract Address */}
          <div className="rounded-lg sm:rounded-xl border border-border/50 bg-card/50 p-4 sm:p-5">
            <p className="text-sm font-semibold mb-3">Contract Address</p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <code className="flex-1 rounded-lg bg-muted/50 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm font-mono border border-border/30 overflow-x-auto scrollbar-hide">
                {token.contractAddress}
              </code>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard(token.contractAddress)}
                className="hover:bg-positive/10 hover:border-positive/30 transition-all touch-manipulation"
              >
                {copied ? 'Copied!' : <Copy className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {/* Migration Info */}
          {token.migration && (
            <div className="rounded-lg border bg-card p-4">
              <p className="text-sm text-muted-foreground mb-3">Migration Status</p>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Progress</span>
                    <span className="font-semibold">{token.migration.progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all duration-300"
                      style={{ width: `${token.migration.progress}%` }}
                    />
                  </div>
                </div>
                {token.migration.migratedAt && (
                  <p className="text-xs text-muted-foreground">
                    Migrated {formatTimeAgo(token.migration.migratedAt)}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button className="flex-1 touch-manipulation" asChild>
              <a
                href={`https://example.com/trade/${token.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Trade Now
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" className="flex-1 touch-manipulation" asChild>
              <a
                href={`https://example.com/chart/${token.id}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Chart
                <ExternalLink className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
