export interface Market {
  id: string
  title: string
  category: string
  yesPrice: number
  noPrice: number
  volume: number
  liquidity: number
  endDate: string
  resolved: boolean
  outcome?: 'YES' | 'NO'
}

export interface OrderBookEntry {
  price: number
  size: number
  total: number
}

export interface PricePoint {
  time: string
  yes: number
  no: number
}
