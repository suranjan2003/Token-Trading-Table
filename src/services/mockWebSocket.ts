import type { PriceUpdate, WebSocketMessage } from '@/types'

type MessageHandler = (message: WebSocketMessage) => void

export class MockWebSocket {
  private handlers: Set<MessageHandler> = new Set()
  private intervalId: NodeJS.Timeout | null = null
  private tokenIds: string[] = []
  private isConnected = false

  constructor(private updateInterval: number = 2000) {}

  connect(tokenIds: string[]) {
    this.tokenIds = tokenIds
    this.isConnected = true
    this.startUpdates()
  }

  disconnect() {
    this.isConnected = false
    if (this.intervalId) {
      clearInterval(this.intervalId)
      this.intervalId = null
    }
  }

  subscribe(handler: MessageHandler) {
    this.handlers.add(handler)
    return () => this.handlers.delete(handler)
  }

  private startUpdates() {
    if (this.intervalId) {
      clearInterval(this.intervalId)
    }

    this.intervalId = setInterval(() => {
      if (!this.isConnected || this.tokenIds.length === 0) return

      // Random number of tokens to update (1-3)
      const numUpdates = Math.floor(Math.random() * 3) + 1
      
      for (let i = 0; i < numUpdates; i++) {
        const randomToken = this.tokenIds[
          Math.floor(Math.random() * this.tokenIds.length)
        ]

        const priceUpdate: PriceUpdate = {
          tokenId: randomToken,
          price: Math.random() * 0.1,
          change: -10 + Math.random() * 20,
          timestamp: Date.now(),
        }

        const message: WebSocketMessage = {
          type: 'price_update',
          data: priceUpdate,
        }

        this.notifyHandlers(message)
      }
    }, this.updateInterval)
  }

  private notifyHandlers(message: WebSocketMessage) {
    this.handlers.forEach((handler) => {
      try {
        handler(message)
      } catch (error) {
        console.error('Error in WebSocket handler:', error)
      }
    })
  }

  updateTokenIds(tokenIds: string[]) {
    this.tokenIds = tokenIds
  }
}

// Singleton instance
let instance: MockWebSocket | null = null

export function getMockWebSocket(): MockWebSocket {
  if (!instance) {
    instance = new MockWebSocket()
  }
  return instance
}
