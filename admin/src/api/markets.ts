import type { Market } from '@polymarket/shared'

const mockMarkets: Market[] = [
  {
    id: 'btc-100k-2026',
    title: 'BTC 是否於 2026 年底前突破 $100,000？',
    category: '加密貨幣',
    yesPrice: 0.62,
    noPrice: 0.38,
    volume: 1_284_500,
    liquidity: 320_000,
    endDate: '2026-12-31',
    resolved: false,
  },
  {
    id: 'tw-election-2026',
    title: '2026 年地方選舉投票率是否超過 65%？',
    category: '政治',
    yesPrice: 0.41,
    noPrice: 0.59,
    volume: 452_100,
    liquidity: 98_000,
    endDate: '2026-11-30',
    resolved: false,
  },
  {
    id: 'lakers-2026-6',
    title: '連碼－三全中 01,09,17',
    category: '六合彩',
    yesPrice: 0.007,
    noPrice: 0.994,
    volume: 134_921,
    liquidity: 50_000,
    endDate: '2026-12-31',
    resolved: false,
  },
]

export function fetchMarkets(): Promise<Market[]> {
  return new Promise((resolve) => setTimeout(() => resolve(mockMarkets), 600))
}

export function resolveMarket(id: string, outcome: 'YES' | 'NO'): Promise<Market> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const market = mockMarkets.find((m) => m.id === id)
      if (!market) {
        reject(new Error(`market ${id} not found`))
        return
      }
      market.resolved = true
      market.outcome = outcome
      resolve(market)
    }, 400)
  })
}

export function reopenMarket(id: string): Promise<Market> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const market = mockMarkets.find((m) => m.id === id)
      if (!market) {
        reject(new Error(`market ${id} not found`))
        return
      }
      market.resolved = false
      market.outcome = undefined
      resolve(market)
    }, 400)
  })
}
