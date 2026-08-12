export interface OrderRecord {
  id: number
  marketTitle: string
  userName: string
  action: 'BUY' | 'SELL'
  side: 'YES' | 'NO'
  price: number
  shares: number
  amount: number
  status: 'filled' | 'pending' | 'cancelled'
  createdAt: string
}
