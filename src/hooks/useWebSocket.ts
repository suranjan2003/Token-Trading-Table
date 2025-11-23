'use client'

import { useEffect, useCallback } from 'react'
import { useAppDispatch } from '@/store/hooks'
import { updateTokenPrice } from '@/store/slices/tokensSlice'
import { getMockWebSocket } from '@/services/mockWebSocket'
import type { WebSocketMessage, PriceUpdate } from '@/types'

export function useWebSocket(tokenIds: string[]) {
  const dispatch = useAppDispatch()

  const handleMessage = useCallback(
    (message: WebSocketMessage) => {
      if (message.type === 'price_update') {
        const update = message.data as PriceUpdate
        dispatch(
          updateTokenPrice({
            tokenId: update.tokenId,
            price: update.price,
            change: update.change,
          })
        )
      }
    },
    [dispatch]
  )

  useEffect(() => {
    if (tokenIds.length === 0) return

    const ws = getMockWebSocket()
    ws.connect(tokenIds)

    const unsubscribe = ws.subscribe(handleMessage)

    return () => {
      unsubscribe()
      ws.disconnect()
    }
  }, [tokenIds, handleMessage])
}
