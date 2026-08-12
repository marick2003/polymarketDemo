import type { OrderRecord } from '../types'

const mockOrders: OrderRecord[] = [
  {
    id: 1,
    marketTitle: 'BTC 是否於 2026 年底前突破 $100,000？',
    userName: 'Alice Chen',
    action: 'BUY',
    side: 'YES',
    price: 62,
    shares: 12.4,
    amount: 7.69,
    status: 'filled',
    createdAt: '2026-07-30 14:20',
  },
  {
    id: 2,
    marketTitle: '2026 年地方選舉投票率是否超過 65%？',
    userName: 'Bob Lin',
    action: 'SELL',
    side: 'NO',
    price: 59,
    shares: 5.0,
    amount: 2.95,
    status: 'filled',
    createdAt: '2026-07-29 09:15',
  },
  {
    id: 3,
    marketTitle: '連碼－三全中 01,09,17',
    userName: 'Cathy Wu',
    action: 'BUY',
    side: 'YES',
    price: 0.7,
    shares: 3.2,
    amount: 0.02,
    status: 'pending',
    createdAt: '2026-07-31 08:02',
  },
  {
    id: 4,
    marketTitle: 'BTC 是否於 2026 年底前突破 $100,000？',
    userName: 'Bob Lin',
    action: 'BUY',
    side: 'NO',
    price: 38,
    shares: 8.1,
    amount: 3.08,
    status: 'cancelled',
    createdAt: '2026-07-28 20:44',
  },
]

export function fetchOrders(): Promise<OrderRecord[]> {
  return new Promise((resolve) => setTimeout(() => resolve(mockOrders), 500))
}
