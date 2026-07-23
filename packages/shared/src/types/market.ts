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
