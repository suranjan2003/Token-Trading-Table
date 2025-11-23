import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { Token, SortColumn, SortDirection, TableState } from '@/types'

interface TokensState extends TableState {
  tokens: Token[]
  priceHistory: Record<string, number[]>
}

const initialState: TokensState = {
  tokens: [],
  priceHistory: {},
  sortColumn: 'createdAt',
  sortDirection: 'desc',
  selectedTokens: [],
  filters: {},
}

const tokensSlice = createSlice({
  name: 'tokens',
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      state.tokens = action.payload
    },
    addToken: (state, action: PayloadAction<Token>) => {
      state.tokens.unshift(action.payload)
    },
    updateTokenPrice: (
      state,
      action: PayloadAction<{ tokenId: string; price: number; change: number }>
    ) => {
      const token = state.tokens.find((t) => t.id === action.payload.tokenId)
      if (token) {
        token.price = action.payload.price
        token.priceChange24h = action.payload.change
        
        // Update price history
        if (!state.priceHistory[action.payload.tokenId]) {
          state.priceHistory[action.payload.tokenId] = []
        }
        state.priceHistory[action.payload.tokenId].push(action.payload.price)
        
        // Keep only last 100 prices
        if (state.priceHistory[action.payload.tokenId].length > 100) {
          state.priceHistory[action.payload.tokenId].shift()
        }
      }
    },
    setSorting: (
      state,
      action: PayloadAction<{ column: SortColumn; direction: SortDirection }>
    ) => {
      state.sortColumn = action.payload.column
      state.sortDirection = action.payload.direction
    },
    toggleTokenSelection: (state, action: PayloadAction<string>) => {
      const index = state.selectedTokens.indexOf(action.payload)
      if (index > -1) {
        state.selectedTokens.splice(index, 1)
      } else {
        state.selectedTokens.push(action.payload)
      }
    },
    setFilters: (state, action: PayloadAction<TableState['filters']>) => {
      state.filters = action.payload
    },
  },
})

export const {
  setTokens,
  addToken,
  updateTokenPrice,
  setSorting,
  toggleTokenSelection,
  setFilters,
} = tokensSlice.actions

export default tokensSlice.reducer
