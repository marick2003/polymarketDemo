import type { OrderBookEntry } from '#shared/types/market'

function genOrders(basePrice: number, side: 'ask' | 'bid', count = 8): OrderBookEntry[] {
  const orders: OrderBookEntry[] = []
  let total = 0
  for (let i = 0; i < count; i++) {
    const price =
      side === 'ask' ? +(basePrice + i * 0.01).toFixed(2) : +(basePrice - i * 0.01).toFixed(2)
    const size = Math.floor(Math.random() * 5000 + 500)
    total += size
    orders.push({ price, size, total })
  }
  return orders
}

export function useOrderBook(yesPrice: number) {
  const asks = ref<OrderBookEntry[]>(genOrders(yesPrice, 'ask'))
  const bids = ref<OrderBookEntry[]>(genOrders(yesPrice - 0.01, 'bid'))

  // Simulate live updates every 2s
  if (import.meta.client) {
    setInterval(() => {
      asks.value = genOrders(yesPrice + (Math.random() - 0.5) * 0.02, 'ask')
      bids.value = genOrders(yesPrice - 0.01 + (Math.random() - 0.5) * 0.02, 'bid')
    }, 2000)
  }

  return { asks, bids }
}
