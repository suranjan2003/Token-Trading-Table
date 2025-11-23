export interface Token {
  id: string
  symbol: string
  name: string
  price: number
  priceChange24h: number
  volume24h: number
  marketCap: number
  liquidity: number
  holders: number
  createdAt: number
  contractAddress: string
  chain: 'SOL' | 'ETH' | 'BASE'
  migration?: {
    from: string
    to: string
    progress: number
    migratedAt?: number
  }
}

export interface PriceUpdate {
  tokenId: string
  price: number
  change: number
  timestamp: number
}

export type SortColumn = 
  | 'price' 
  | 'priceChange24h' 
  | 'volume24h' 
  | 'marketCap' 
  | 'liquidity' 
  | 'holders' 
  | 'createdAt'

export type SortDirection = 'asc' | 'desc'

export interface TableState {
  sortColumn: SortColumn
  sortDirection: SortDirection
  selectedTokens: string[]
  filters: {
    chain?: string
    minMarketCap?: number
    maxMarketCap?: number
  }
}

export interface WebSocketMessage {
  type: 'price_update' | 'new_token' | 'migration'
  data: PriceUpdate | Token | any
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error'

export interface ErrorState {
  message: string
  code?: string
  timestamp: number
}
